<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

namespace enrol_apply\form;

use context_course;
use core_form\dynamic_form;
use enrol_apply\local\answers;
use enrol_apply\local\customfield;
use enrol_apply\local\fields;
use enrol_apply\local\groupchoice;
use enrol_apply\local\groupkey;
use enrol_apply\local\instanceoptions;
use enrol_apply\local\keyattempts;
use moodle_url;

/**
 * The form an applicant fills in, rendered either in a modal or on a page of its own.
 *
 * One class, two transports. The modal reaches it through core's
 * core_form_dynamic_form web service; apply.php renders the same class outside AJAX for a
 * browser with no JavaScript. Every authorisation decision therefore lives in
 * check_access_for_dynamic_submission(), which both transports run.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class application_form extends dynamic_form {
    /**
     * Above this many editable fields, one confirmation replaces the per-field ones.
     *
     * A checkbox against each field reads well for two or three and turns into a wall of
     * ticking for a set the size of fields::DEFAULT_SET. Past the threshold the applicant
     * confirms the block once instead.
     *
     * @var int
     */
    public const CONFIRM_EACH_UP_TO = 3;

    /** @var \stdClass|null Memoised enrol instance the form is bound to. */
    protected $instance = null;

    /** @var array|null Memoised per-key classification, keyed by field key. */
    protected $states = null;

    /** @var array Memoised group key resolutions: posted key => group id, or null for none. */
    protected $resolved = [];

    /** @var int|null Memoised step of a key-only form: 0 for one form, 1 the key, 2 the rest. */
    protected $keystep = null;

    /** @var int|null The group a key-only form's step 2 joins. */
    protected $keygroupid = null;

    /**
     * The enrol instance this form belongs to.
     *
     * @return \stdClass The {enrol} record.
     */
    protected function get_instance(): \stdClass {
        global $CFG;

        require_once($CFG->dirroot . '/lib/enrollib.php');

        if ($this->instance === null) {
            global $DB;

            $instanceid = $this->optional_param('instance', 0, PARAM_INT);

            /* The course id is derived from the instance rather than required alongside it:
               the enrolment page's button links to apply.php with the instance id alone. */
            $courseid = (int) $DB->get_field('enrol', 'courseid', ['id' => $instanceid, 'enrol' => 'apply']);
            if (!$courseid) {
                throw new \moodle_exception('invalidenrolinstance', 'enrol');
            }

            /* enrol_get_instances($courseid, true) also validates that the enrolment method
               and the instance are enabled, which a plain get_record() would not - so a
               disabled instance cannot be reached by posting its id. */
            $instances = enrol_get_instances($courseid, true);
            $instance = $instances[$instanceid] ?? null;
            if (empty($instance) || $instance->enrol !== 'apply') {
                throw new \moodle_exception('invalidenrolinstance', 'enrol');
            }
            $this->instance = $instance;
        }

        return $this->instance;
    }

    /**
     * The plugin instance driving the application.
     *
     * @return \enrol_apply_plugin The plugin.
     */
    protected function get_plugin(): \enrol_apply_plugin {
        return enrol_get_plugin('apply');
    }

    /**
     * How each picked field should be treated for the current user.
     *
     * Decided once, before any element is created, and reused by both definition() and
     * validation(), so the two agree on which fields are shown and which are checked.
     *
     * @return array Field key => one of the fields::STATE_ constants.
     */
    protected function get_states(): array {
        global $USER;

        if ($this->states === null) {
            $this->states = [];
            foreach (fields::resolve($this->get_instance())->keys() as $key) {
                $this->states[$key] = fields::classify($key, $USER);
            }
        }

        return $this->states;
    }

    /**
     * Build the form.
     *
     * @return void
     */
    public function definition() {
        global $USER;

        $mform = $this->_form;
        $instance = $this->get_instance();
        $resolved = fields::resolve($instance);

        $mform->addElement('hidden', 'instance');
        $mform->setType('instance', PARAM_INT);

        $mform->addElement('hidden', 'id');
        $mform->setType('id', PARAM_INT);

        if (!empty($instance->customtext1)) {
            $mform->addElement('html', format_text($instance->customtext1, FORMAT_HTML));
        }

        /* A key-only instance asks in two steps (docs/design/group-key-only.md, Q0.1): the key
           alone, then, once it resolves, the rest. The step is the form attribute enrol_page.js
           reads to show or hide the modal's own submit button. Continue is a no-submit button
           on both steps, because the post that carries a resolving key builds step 2. */
        $step = $this->key_step();
        if ($step !== 0) {
            $mform->updateAttributes([
                'data-enrol-apply-step' => $step,
                'data-enrol-apply-submit' => $this->step_two_label($instance),
            ]);
            $mform->registerNoSubmitButton('keycontinue');
        }
        if ($step === 1) {
            $this->add_group_key($instance, true);
            return;
        }
        if ($step === 2) {
            $this->add_key_confirmation();
        } else {
            $this->add_group_key($instance);
        }
        $this->add_group_chooser($instance);

        $editable = [];
        $locked = [];
        foreach ($this->get_states() as $key => $state) {
            if ($state === fields::STATE_EDITABLE) {
                $editable[] = $key;
            } else if ($state === fields::STATE_LOCKED) {
                $locked[] = $key;
            }
        }

        $this->add_editable_section($editable, $resolved);
        $this->add_locked_section($locked, $USER);
        $hasanswers = (bool) answers::fields($instance);
        answers::add_to_form($mform, $instance);

        /* An instance can legitimately ask for nothing at all: no profile fields, no comment
           and no introduction. Both section builders above return early when their list is
           empty, so without this the form would be two hidden inputs. There is still an action
           to confirm, so the form says what it is. */
        if (!$editable && !$locked && !$hasanswers && empty($instance->customint7) && empty($instance->customtext1)) {
            $mform->addElement(
                'static',
                'nothingtoprovide',
                '',
                get_string('nothingtoprovide', 'enrol_apply', format_string($this->get_course_name()))
            );
        }

        if ($instance->customint7) {
            /* The escaped spelling: a moodleform element label renders through a triple stash
               in element-template.mustache. */
            $label = \enrol_apply\local\commentlabel::custom($instance);
            $mform->addElement('textarea', 'applydescription', $label, ['cols' => 80, 'rows' => 5]);
            $mform->setType('applydescription', PARAM_TEXT);
        }

        if (!empty($this->_customdata['showbuttons'])) {
            /* A dynamic_form carries no action buttons of its own, because the modal supplies
               its own Save and Cancel. Rendered on a page, it needs them, so the page transport
               asks for them explicitly. */
            $this->add_action_buttons(
                true,
                $step === 2 ? $this->step_two_label($instance) : get_string('submitapplication', 'enrol_apply')
            );
        }
    }

    /**
     * What the submit button of step 2 says: the decision the mode makes, so the modal's script
     * never has to know the modes.
     *
     * Where a valid key admits, step 2 enrols the applicant; where it sends the application for
     * review (groupkey::admits() is false), it enrols nobody.
     *
     * @param \stdClass $instance Course enrol instance.
     * @return string The button label.
     */
    protected function step_two_label(\stdClass $instance): string {
        return groupkey::admits($instance)
            ? get_string('enrolme', 'core_enrol')
            : get_string('submitapplication', 'enrol_apply');
    }

    /**
     * Which step of a key-only form this request builds.
     *
     * Step 2 needs a key that resolves now, with a place and every seat it would take free, and
     * no lock on the applicant's tries: a locked form never shows the rest, whatever it posts.
     * The key is read from a real submission only (see posted_key()), so a link cannot reveal
     * whether a key exists without spending a try.
     *
     * @return int 0 for an instance where a key is not mandatory, 1 for the key, 2 for the rest.
     */
    protected function key_step(): int {
        global $USER;

        if ($this->keystep === null) {
            $instance = $this->get_instance();
            $this->keystep = 0;
            if (groupkey::mandatory($instance)) {
                $this->keystep = 1;
                $groupid = $this->resolve_key($this->posted_key());
                if (
                    $groupid !== null
                    && !keyattempts::locked((int) $instance->courseid, (int) $USER->id)
                    && $this->capacity_refusal($groupid) === null
                ) {
                    $this->keystep = 2;
                    $this->keygroupid = $groupid;
                }
            }
        }

        return $this->keystep;
    }

    /**
     * The key this request submitted, trimmed, or '' when it is not a submission of this form.
     *
     * Read from the submission itself, the web service's form data or the page's POST, and only
     * when it carries this form's marker: a submission is always validated, which is where a
     * wrong key is counted. optional_param() would also read the query string, through which a
     * key could be tested with no submission and so with no try spent.
     *
     * trim() strips exactly what passwordunmask refuses on the group page (Q0.3), so no key a
     * group can store changes here.
     *
     * @return string The key.
     */
    protected function posted_key(): string {
        $submission = $this->submission();
        $key = $submission['groupkey'] ?? '';

        return is_string($key) ? trim($key) : '';
    }

    /**
     * This form's submission, as formslib will read it, or an empty array when there is none.
     *
     * @return array Submitted values.
     */
    protected function submission(): array {
        $submission = !empty($this->_ajaxformdata) ? (array) $this->_ajaxformdata : $_POST;

        /* The same test as formslib's: only a marker equal to 1 makes it a submission, with the
           sesskey check that comes with it. Any other truthy marker is no submission to core, so
           it must not build step 2 or drop the way out for a key it was never asked to judge. */
        $marker = '_qf__' . $this->_formname;

        return array_key_exists($marker, $submission) && $submission[$marker] == 1 ? $submission : [];
    }

    /**
     * Whether this request is the key-only form's Continue.
     *
     * Read from the submission rather than from no_submit_button_pressed(), whose answer core
     * caches in a static for the whole process.
     *
     * @return bool True when Continue was pressed on a key-only form.
     */
    protected function is_continue(): bool {
        $submission = $this->submission();

        return $this->key_step() !== 0 && isset($submission['keycontinue']) && $submission['keycontinue'] !== '';
    }

    /**
     * The group a key names, memoised for the request.
     *
     * @param string $key The trimmed key.
     * @return int|null The group id, or null.
     */
    protected function resolve_key(string $key): ?int {
        if (!array_key_exists($key, $this->resolved)) {
            $this->resolved[$key] = groupkey::resolve($this->get_instance(), $key);
        }

        return $this->resolved[$key];
    }

    /**
     * Why a valid key cannot be used on a key-only instance right now, read without the locks.
     *
     * Advisory, so the applicant is told while the form is still open: the write door checks
     * both again and refuses in the same words, under lock_admission() where the key admits and
     * in apply_for_review() where it sends the application for review.
     *
     * @param int $groupid The group the key resolved to.
     * @return string|null The reason, or null when a place and every seat are free.
     */
    protected function capacity_refusal(int $groupid): ?string {
        $instance = $this->get_instance();
        if (\enrol_apply\local\capacity::places_full($instance)) {
            return get_string('keynoplace', 'enrol_apply');
        }
        $plugin = $this->get_plugin();
        $full = \enrol_apply\local\groupseats::full($plugin->key_route_groups($instance, $groupid));

        return $full ? $plugin->group_full_refusal($instance, $groupid, $full) : null;
    }

    /**
     * The sentence for a missing key, worded for what the key does on this instance.
     *
     * @return string The message.
     */
    protected function key_required_message(): string {
        return \enrol_apply\local\groupkey::admits($this->get_instance())
            ? get_string('groupkeyrequired', 'enrol_apply')
            : get_string('groupkeyrequired_review', 'enrol_apply');
    }

    /**
     * What is wrong with a submitted key, or null when nothing is.
     *
     * @param string $posted The trimmed key.
     * @param bool $mandatory Whether the key is mandatory on the instance (groupkey::mandatory()),
     *     where no key is an error and a valid key must also find a place and its seats.
     * @return string|null The message to show on the key field.
     */
    protected function key_error(string $posted, bool $mandatory): ?string {
        if ($posted === '') {
            return $mandatory ? $this->key_required_message() : null;
        }
        if ($this->has_unusual_edge($posted)) {
            return get_string('groupkeyunusualspace', 'enrol_apply');
        }
        $groupid = $this->resolve_key($posted);
        if ($groupid === null) {
            return get_string($mandatory ? 'groupkeyinvalid_required' : 'groupkeyinvalid', 'enrol_apply');
        }

        return $mandatory ? $this->capacity_refusal($groupid) : null;
    }

    /**
     * Whether a trimmed key still starts or ends with a space trim() does not strip.
     *
     * A non-breaking space is what a key copied from a web page or an e-mail usually carries
     * (Q0.3). It is not a guess at a key, so it is told apart and costs no try.
     *
     * @param string $key The trimmed key.
     * @return bool True for a Unicode space or a zero-width character at either end.
     */
    protected function has_unusual_edge(string $key): bool {
        return (bool) preg_match('/^[\p{Z}\x{200B}\x{FEFF}]|[\p{Z}\x{200B}\x{FEFF}]$/u', $key);
    }

    /**
     * Step 2 of a key-only form: the key carried on, and the group it joins, or is reviewed for,
     * said aloud.
     *
     * The group is named to the person holding its key (G9). The escaped spelling: an html
     * element renders raw.
     *
     * @return void
     */
    protected function add_key_confirmation(): void {
        $mform = $this->_form;
        $mform->addElement('hidden', 'groupkey');
        $mform->setType('groupkey', PARAM_RAW);
        $mform->setConstant('groupkey', $this->posted_key());

        $group = groups_get_group($this->keygroupid, 'id, name');
        $name = format_string($group ? (string) $group->name : '', true, [
            'context' => context_course::instance($this->get_instance()->courseid),
        ]);
        // Where the key sends the application for review, it joins nothing yet.
        $sentence = groupkey::admits($this->get_instance())
            ? get_string('keyjoins', 'enrol_apply', $name)
            : get_string('keyjoinsforreview', 'enrol_apply', $name);
        $mform->addElement('html', '<div class="alert alert-success enrol_apply-keyjoins">' . $sentence . '</div>');
    }

    /**
     * Judge the key on Continue, which never validates.
     *
     * Core skips validation on a no-submit post, so the key is judged here: the message is set
     * by definition_after_data(), which the web service runs again on the copy it renders, and
     * the try is counted here, which runs once per request.
     *
     * @return bool False on Continue; otherwise formslib's answer.
     */
    public function is_validated() {
        global $USER;

        if (!$this->is_continue()) {
            return parent::is_validated();
        }
        if (!$this->_definition_finalized) {
            $this->_definition_finalized = true;
            $this->definition_after_data();
        }
        if ($this->is_wrong_key($this->posted_key())) {
            keyattempts::record_failure((int) $this->get_instance()->courseid, (int) $USER->id);
        }

        return false;
    }

    /**
     * Offer the group enrolment key, first, since it decides what submitting does.
     *
     * A block of its own, opened and closed by html elements rather than a header: a header stays
     * open over every element that follows, and an instance asking for no fields would then render
     * its questions and comment inside it. The block carries one sentence saying what the key does
     * on this instance.
     *
     * A plain text field, not passwordunmask: the key is not the applicant's secret but a code
     * copied from a teacher, and a password field invites the browser to fill in the account's
     * password. The value is trimmed where it is read (posted_key()).
     *
     * After too many wrong keys the field gives way to a sentence, and on the key-or-review mode the
     * application itself stays possible; with no field, get_data() carries no key, so a crafted
     * post cannot test one past the lock either. On a key-only instance nothing else is possible,
     * so the field is required and the locked form cannot be submitted at all (see validation()).
     *
     * @param \stdClass $instance The {enrol} record.
     * @param bool $continue Whether to end the block with Continue, step 1 of a key-only form.
     * @return void
     */
    protected function add_group_key(\stdClass $instance, bool $continue = false): void {
        global $USER;

        if (!groupkey::enabled($instance)) {
            return;
        }

        $required = groupkey::mandatory($instance);
        $mform = $this->_form;
        $mform->addElement('html', '<div class="enrol_apply-keyblock">');
        $mform->addElement('static', 'groupkeyintro', '', match (true) {
            groupkey::required($instance) => get_string('groupkeyblock_required', 'enrol_apply'),
            $required => get_string('groupkeyblock_review', 'enrol_apply'),
            default => get_string('groupkeyblock_any', 'enrol_apply'),
        });

        if (keyattempts::locked((int) $instance->courseid, (int) $USER->id)) {
            $mform->addElement(
                'static',
                'groupkeylocked',
                get_string('groupkey', 'enrol_apply'),
                get_string($required ? 'groupkeylocked_required' : 'groupkeylocked', 'enrol_apply')
            );
            $mform->addElement('html', '</div>');
            return;
        }

        $mform->addElement('text', 'groupkey', get_string('groupkey', 'enrol_apply'), [
            'autocomplete' => 'off',
            'spellcheck' => 'false',
            'autocapitalize' => 'off',
            'size' => 40,
        ]);
        $mform->setType('groupkey', PARAM_RAW);
        if ($required) {
            $mform->addRule('groupkey', $this->key_required_message(), 'required', null, 'client');
            if (groupkey::admits($instance)) {
                $mform->addHelpButton('groupkey', 'groupkeyonly', 'enrol_apply');
            } else {
                $mform->addHelpButton('groupkey', 'groupkeyreview', 'enrol_apply');
            }
        } else {
            $mform->addHelpButton('groupkey', 'groupkey', 'enrol_apply');
        }

        if ($continue) {
            /* The first submit button of the form, so Enter in the key field presses it. On the
               page the form also needs its own way back; in the modal the footer has Cancel. */
            $buttons = [$mform->createElement('submit', 'keycontinue', get_string('continue'))];
            if (!empty($this->_customdata['showbuttons'])) {
                $buttons[] = $mform->createElement('cancel');
            }
            $mform->addGroup($buttons, 'keybuttons', '', ' ', false);
        }
        $mform->addElement('html', '</div>');
    }

    /**
     * Offer the groups the applicant may choose, after the key and before everything else.
     *
     * The first thing the applicant decides, and the comment may refer to it, so it comes before
     * the details and the comment (docs/design/applicant-group-choice.md, "The applicant's side").
     * A plain select: it is the transport on apply.php without JavaScript, and in the modal
     * amd/src/group_chooser.js enhances it into a searchable list while it stays in the form,
     * hidden, carrying the posted value. Every option carries what that script reads: the plain
     * name, the places left and whether the group is full. A full group is listed and disabled
     * (C-D8), so the applicant learns why it cannot be chosen.
     *
     * Required by a client rule only where no key is read: in the 'any' key mode a valid key wins
     * over the chooser (C-D5), so a key holder must be able to submit without choosing, and
     * validation() asks for a group only when no key wins.
     *
     * @param \stdClass $instance The {enrol} record.
     * @return void
     */
    protected function add_group_chooser(\stdClass $instance): void {
        global $USER;

        $mode = groupchoice::mode($instance);
        if ($mode === instanceoptions::CHOICE_OFF) {
            return;
        }

        $required = $mode === instanceoptions::CHOICE_REQUIRED;
        $context = context_course::instance($instance->courseid);
        $mform = $this->_form;
        $select = $mform->createElement('select', 'chosengroup', get_string('chosengroup', 'enrol_apply'), [], [
            'data-enrol-apply-groupchooser' => '1',
            'data-required' => $required ? '1' : '0',
        ]);
        if ($required) {
            $select->addOption(get_string('choosedots'), '');
        } else {
            $select->addOption(get_string('chosengroupnone', 'enrol_apply'), '0', ['data-none' => '1']);
        }
        foreach (groupchoice::offered($instance, (int) $USER->id) as $group) {
            // The plain spelling: core writes an option's other attributes through s().
            $attributes = ['data-name' => format_string($group->name, true, ['context' => $context, 'escape' => false])];
            if ($group->hasseats) {
                $attributes['data-places'] = (string) $group->places;
            }
            if ($group->full) {
                $attributes['data-full'] = '1';
                $attributes['disabled'] = 'disabled';
            }
            $select->addOption(groupchoice::option_text($group, $context), (string) $group->id, $attributes);
        }
        $mform->addElement($select);
        $mform->setType('chosengroup', PARAM_INT);
        $mform->addHelpButton('chosengroup', 'chosengroup', 'enrol_apply');
        if ($required && !groupkey::enabled($instance)) {
            $mform->addRule('chosengroup', get_string('chosengrouprequired', 'enrol_apply'), 'required', null, 'client');
        }
    }

    /**
     * Whether a valid key wins over the chosen group on this submission (C-D5).
     *
     * Only where a key is read and not set aside by "without the key": the write door then
     * records the key's group, and the chosen one is neither judged nor recorded.
     *
     * @param array $data Submitted data.
     * @return bool True when the posted key names a group of the course.
     */
    protected function key_wins(array $data): bool {
        if (!$this->_form->elementExists('groupkey') || !empty($data['withoutkey'])) {
            return false;
        }
        $posted = is_string($data['groupkey'] ?? null) ? trim($data['groupkey']) : '';

        return $posted !== '' && $this->resolve_key($posted) !== null;
    }

    /**
     * After a wrong key, offer the way out: send the application for review without it.
     *
     * Added here rather than in definition() so it appears only once a key has failed: this runs
     * on the submitted data, before validation, on both transports (measured on 5.1 to 5.3, K0.1 in
     * docs/design/group-enrolment-key.md). Ticking it disables the field, and the write door ignores
     * a key posted with it either way, because the page transport has no JavaScript to disable
     * anything.
     *
     * Where the key is mandatory there is no application without it to send for review; instead,
     * on Continue, this is where the key's message is set (see is_validated()).
     *
     * @return void
     */
    public function definition_after_data() {
        parent::definition_after_data();

        $mform = $this->_form;
        if (!$mform->elementExists('groupkey')) {
            return;
        }
        $posted = $this->posted_key();
        if (groupkey::mandatory($this->get_instance())) {
            if ($this->is_continue() && $mform->getElementType('groupkey') === 'text') {
                $error = $this->key_error($posted, true);
                if ($error !== null) {
                    $mform->setElementError('groupkey', $error);
                }
            }
            return;
        }
        /* A post that ticked the way out gets the checkbox whether or not the key is right, so
           the form never shows which it was. */
        if (!$this->is_wrong_key($posted) && !$this->posted_without_key()) {
            return;
        }

        $box = $mform->createElement('advcheckbox', 'withoutkey', '', get_string('withoutkey', 'enrol_apply'));
        $next = $this->element_after('groupkey');
        if ($next === null) {
            $mform->addElement($box);
        } else {
            $mform->insertElementBefore($box, $next);
        }
        $mform->disabledIf('groupkey', 'withoutkey', 'checked');
    }

    /**
     * Whether this submission ticked "send without a key".
     *
     * @return bool True when the posted withoutkey value is set and not '0'.
     */
    protected function posted_without_key(): bool {
        $value = $this->submission()['withoutkey'] ?? '';

        return is_scalar($value) && $value !== '' && $value !== '0' && $value !== 0 && $value !== false;
    }

    /**
     * Whether a submitted key is a guess that names no group, the only kind that costs a try.
     *
     * A key with an unusual space at either end is not judged: it is a paste, not a guess (Q0.3).
     *
     * @param string $posted The trimmed key.
     * @return bool True for a non-empty key that resolves to nothing.
     */
    protected function is_wrong_key(string $posted): bool {
        if ($posted === '' || $this->has_unusual_edge($posted)) {
            return false;
        }

        return $this->resolve_key($posted) === null;
    }

    /**
     * The name of the element that follows another in the form, for inserting after it.
     *
     * @param string $name The element to insert after.
     * @return string|null The next element's name, or null when it is the last one.
     */
    protected function element_after(string $name): ?string {
        $found = false;
        foreach ($this->_form->_elements as $element) {
            $current = (string) $element->getName();
            if ($found && $current !== '') {
                return $current;
            }
            if ($current === $name) {
                $found = true;
            }
        }

        return null;
    }

    /**
     * The name of the course being applied to.
     *
     * Read through get_course() rather than carried on the instance, because an enrol row holds
     * only the course id. Kept as its own method so definition() reads as one thing.
     *
     * @return string The course full name, unformatted.
     */
    protected function get_course_name(): string {
        return (string) get_course($this->get_instance()->courseid)->fullname;
    }

    /**
     * Add the fields the applicant may edit, and however they are asked to confirm them.
     *
     * @param array $editable Field keys in the editable state.
     * @param \enrol_apply\local\fieldset $resolved The instance's resolved field set.
     * @return void
     */
    protected function add_editable_section(array $editable, $resolved): void {
        if (!$editable) {
            return;
        }

        $mform = $this->_form;
        $keyonly = groupkey::required($this->get_instance());
        $mform->addElement('header', 'detailsheader', get_string(
            $keyonly ? 'detailsthattravel_required' : 'detailsthattravel',
            'enrol_apply'
        ));
        $mform->setExpanded('detailsheader', true);
        // Nobody reviews a key-only enrolment: the details are kept with it, not sent to anybody.
        $mform->addElement('static', 'detailsintro', '', get_string(
            $keyonly ? 'detailsthattravel_desc_required' : 'detailsthattravel_desc',
            'enrol_apply'
        ));

        $confirmeach = count($editable) <= self::CONFIRM_EACH_UP_TO;
        foreach ($editable as $key) {
            $this->add_editable_field($key, $resolved->is_required($key), $confirmeach);
        }
        if (!$confirmeach) {
            $mform->addElement('advcheckbox', 'confirmall', '', get_string('confirmalldetails', 'enrol_apply'));
        }
    }

    /**
     * Add the fields the applicant may see but not change.
     *
     * Rendered read-only rather than hidden. Hiding one would still snapshot it and mail it
     * to an approver, disclosing a value the applicant was never shown.
     *
     * @param array $locked Field keys in the locked state.
     * @param \stdClass $user The applicant.
     * @return void
     */
    protected function add_locked_section(array $locked, \stdClass $user): void {
        if (!$locked) {
            return;
        }

        $mform = $this->_form;
        $mform->addElement('header', 'lockedheader', get_string('lockedby', 'enrol_apply'));
        $mform->setExpanded('lockedheader', true);
        foreach ($locked as $key) {
            $mform->addElement(
                'static',
                'locked_' . $key,
                fields::label($key, true),
                s(fields::current_display($key, $user))
            );
        }
    }

    /**
     * Add one editable field and the checkbox confirming it is up to date.
     *
     * The checkbox text names the field rather than being shared. With an empty element label,
     * element-advcheckbox.mustache exposes the text only through aria-describedby, so a shared
     * text would make every confirmation announce identically.
     *
     * A custom field is drawn by its own type, with the instance's "required" handed to the type
     * so it marks whichever of its elements it means; see customfield::add_to_form().
     *
     * @param string $key Field key.
     * @param bool $required Whether an application cannot be submitted without it.
     * @param bool $confirmeach Whether this field carries its own confirmation checkbox.
     * @return void
     */
    protected function add_editable_field(string $key, bool $required, bool $confirmeach): void {
        global $USER;

        $mform = $this->_form;
        $name = fields::form_element_name($key);
        if ($name === '') {
            return;
        }
        $label = fields::label($key, true);

        if (!fields::is_standard($key)) {
            $field = customfield::field((int) fields::key_target($key), (int) $USER->id, $required);
            if ($field === null) {
                return;
            }
            customfield::add_to_form($mform, $field);
        } else if ($key === fields::standard_key('country')) {
            $countries = ['' => get_string('selectacountry')] + get_string_manager()->get_list_of_countries();
            $mform->addElement('select', $name, $label, $countries);
        } else {
            // The column's own length, which validation() holds the post to.
            $attributes = ['size' => 30];
            if (fields::max_length($key) > 0) {
                $attributes['maxlength'] = fields::max_length($key);
            }
            $mform->addElement('text', $name, $label, $attributes);
            $mform->setType($name, PARAM_TEXT);
        }

        if ($required && fields::is_standard($key)) {
            /* addRule paints the marker and blocks in the browser; validation() is what makes
               it stick, because a client-side rule never blocks a POST. A custom field's type
               attached its own in add_to_form(). */
            $mform->addRule($name, get_string('requiredtoapply', 'enrol_apply'), 'required', null, 'client');
        }

        if ($confirmeach) {
            $mform->addElement(
                'advcheckbox',
                'confirm_' . $key,
                '',
                get_string('confirmfield', 'enrol_apply', fields::label($key, true))
            );
        }
    }

    /**
     * Reject a submission that the browser would have let through.
     *
     * @param array $data Submitted data.
     * @param array $files Submitted files.
     * @return array Errors keyed by element name.
     */
    public function validation($data, $files) {
        global $USER;

        $errors = parent::validation($data, $files);
        $errors = array_merge($errors, answers::validate($this->get_instance(), $data, $files));
        $resolved = fields::resolve($this->get_instance());
        $data = $this->with_posted_extras($data);

        $editable = array_keys(array_filter(
            $this->get_states(),
            static function (string $state): bool {
                return $state === fields::STATE_EDITABLE;
            }
        ));
        $confirmeach = count($editable) <= self::CONFIRM_EACH_UP_TO;
        $anyvalue = false;

        foreach ($editable as $key) {
            $name = fields::form_element_name($key);
            if ($name === '' || !$this->_form->elementExists($name)) {
                continue;
            }

            if (fields::is_standard($key)) {
                /* trim() before deciding. $CFG->strictformsrequired defaults to off, and with it
                   off MoodleQuickForm_Rule_Required::validate() does not strip whitespace at all,
                   so a single space satisfies a required field. */
                $value = trim((string) ($data[$name] ?? ''));
                /* The browser's maxlength is a hint a post ignores; past the column's length the
                   write would throw halfway through. Trimmed, as the write stores it. */
                $maxlength = fields::max_length($key);
                if ($maxlength > 0 && \core_text::strlen($value) > $maxlength) {
                    $errors[$name] = get_string('maximumchars', '', $maxlength);
                    continue;
                }
            } else {
                $field = customfield::field((int) fields::key_target($key), (int) $USER->id, $resolved->is_required($key));
                if ($field === null) {
                    continue;
                }
                $errors = array_merge($errors, $this->custom_field_errors($field, $data));
                $value = customfield::display($field, customfield::stored_value($field, $data));
            }

            if ($resolved->is_required($key) && $value === '') {
                /* Never onto a hidden element, where nobody would see why the form will not
                   submit: a type that draws one beside its visible elements (as
                   profilefield_brasilufmunicipio does) marks the visible ones required itself. */
                if ($this->_form->getElementType($name) !== 'hidden') {
                    $errors[$name] = get_string('requiredtoapply', 'enrol_apply');
                }
                continue;
            }
            if ($value === '') {
                continue;
            }
            $anyvalue = true;
            if ($confirmeach && empty($data['confirm_' . $key])) {
                $errors['confirm_' . $key] = get_string('confirmfieldrequired', 'enrol_apply', fields::label($key, true));
            }
        }

        /* A key that names no group is refused unless the applicant chose to go on without it,
           and counted: the form answers whether a key exists, and a wrong one costs nothing else.
           On a key-only instance a missing key, or one that finds no place or seat, is refused
           too. The write door resolves the key again itself; this is the message, not the guard.
           A key-only form never has the "without the key" element, so formslib exports no such
           value there and a posted one cannot skip this check. Step 2 carries the key as a
           hidden field, judged the same way. */
        $required = groupkey::mandatory($this->get_instance());
        if ($this->_form->elementExists('groupkey') && empty($data['withoutkey'])) {
            $posted = is_string($data['groupkey'] ?? null) ? trim($data['groupkey']) : '';
            $keyerror = $this->key_error($posted, $required);
            if ($keyerror !== null) {
                $errors['groupkey'] = $keyerror;
            }
            if ($this->is_wrong_key($posted)) {
                keyattempts::record_failure((int) $this->get_instance()->courseid, (int) $USER->id);
            }
        }
        /* A locked key-only form has nothing it could submit: the write door would refuse it,
           and this keeps the applicant on the sentence that says why. */
        if ($required && $this->_form->elementExists('groupkeylocked')) {
            $errors['groupkeylocked'] = get_string('groupkeylocked_required', 'enrol_apply');
        }

        /* The chosen group, judged as the write door judges it (groupchoice::resolve()): offered,
           visible to the applicant, with a place where seats count, or "none" where optional. The
           value is read raw from the submission (getSubmitValue() cleans nothing; posted() takes
           only an id or "none" from it), not from $data: a select exports nothing for a value
           outside its options, so a forged id would reach $data as no group at all and an
           optional chooser would accept it in silence. The door resolves it again inside its
           lock; this is the message on the element. */
        if ($this->_form->elementExists('chosengroup') && !$this->key_wins($data)) {
            $choice = groupchoice::resolve(
                $this->get_instance(),
                (int) $USER->id,
                groupchoice::posted((object) ['chosengroup' => $this->_form->getSubmitValue('chosengroup')])
            );
            if ($choice->refusal !== null) {
                $errors['chosengroup'] = $choice->refusal;
            }
        }

        /* One confirmation for the whole block, and only when there is something to confirm -
           the same rule the per-field mode applies, so the two modes agree about a form with
           nothing filled in. */
        if (!$confirmeach && $anyvalue && empty($data['confirmall'])) {
            $errors['confirmall'] = get_string('confirmalldetailsrequired', 'enrol_apply');
        }

        return $errors;
    }

    /**
     * The submitted data, with each custom field's extra elements as the browser posted them.
     *
     * A type that draws more than its own element reads the others from the request, raw, on
     * core's profile page, and formslib's export can lose them: MoodleQuickForm_select exports
     * nothing for a select that has no options on the server, which is what
     * profilefield_brasilufmunicipio's municipality select is until its JavaScript fills it. So
     * the extra elements of each drawn custom field are taken from the submitted values
     * themselves, on both transports, and the type cleans them as it does on the profile page.
     *
     * @param array $data Data as formslib exported it.
     * @return array The same data, each custom field's extra elements as posted.
     */
    protected function with_posted_extras(array $data): array {
        global $USER;

        $posted = (array) $this->_form->getSubmitValues();
        if (!$posted) {
            return $data;
        }
        foreach ($this->get_states() as $key => $state) {
            if ($state !== fields::STATE_EDITABLE || fields::is_standard($key)) {
                continue;
            }
            $field = customfield::field((int) fields::key_target($key), (int) $USER->id);
            if ($field === null) {
                continue;
            }
            foreach (customfield::own_values($field, $posted) as $name => $value) {
                if ($name !== $field->inputname) {
                    $data[$name] = $value;
                }
            }
        }

        return $data;
    }

    /**
     * What a custom field's own type says is wrong with a submission.
     *
     * Core runs edit_validate_field() for every field from profile_validation(), which also
     * walks fields this form never drew, so a forceunique field nobody asked for would block it
     * with an error shown nowhere. Each drawn field is asked on its own instead, and only errors
     * naming an element on this form are kept.
     *
     * @param \profile_field_base $field The field.
     * @param array $data Submitted data.
     * @return array Errors keyed by element name.
     */
    protected function custom_field_errors(\profile_field_base $field, array $data): array {
        global $USER;

        $usernew = (object) $data;
        $usernew->id = $USER->id;

        $errors = [];
        foreach ($field->edit_validate_field($usernew) as $element => $message) {
            if ($this->_form->elementExists($element)) {
                $errors[$element] = $message;
            }
        }

        return $errors;
    }

    /**
     * Refuse the form to whoever may not apply, as the parent does when the AJAX web service built it.
     *
     * The page transport asks {@see self::require_may_apply()} itself, before there is a form.
     *
     * @return void
     */
    public function check_access_for_dynamic_submission(): void {
        self::require_may_apply($this->get_instance());
    }

    /**
     * Everything that decides whether the current user may apply, on both transports.
     *
     * Static, because apply.php asks it before it builds the form: a form starts the page's theme,
     * and the page may name the course only once the reader is known to be admitted.
     *
     * @param \stdClass $instance The {enrol} record of the method.
     * @return void
     * @throws \moodle_exception When they may not, worded for the applicant.
     */
    public static function require_may_apply(\stdClass $instance): void {
        global $CFG, $DB, $USER;

        $course = get_course($instance->courseid);
        $context = context_course::instance($instance->courseid);

        /* Stricter than core's guard on enrol/index.php, which fires only when the log-in-as
           context is a course, so a "Log in as" started from a profile page passes it.
           Submitting an application in somebody else's name is refused whatever the context. */
        if (\core\session\manager::is_loggedinas()) {
            throw new \moodle_exception('loginasnoenrol', '', $CFG->wwwroot . '/course/view.php?id=' . $instance->courseid);
        }

        if (isguestuser()) {
            throw new \moodle_exception('noguestaccess', 'enrol');
        }

        $hasaccess = is_enrolled($context, $USER, '', true);
        if (!\core_course_category::can_view_course_info($course) && !$hasaccess) {
            throw new \moodle_exception('coursehidden', '', $CFG->wwwroot . '/');
        }

        /* The applicant's own row is tested before allow_apply(), as on the enrolment page, so
           somebody reopening the form is told the state of their own application rather than
           that the method has stopped accepting applications (new applications switched off,
           window closed, cohort changed).
           The refusal is worded by that row's state; see applicantstate::message_key().

           The access fact is passed rather than derived: an ACTIVE row that grants access means
           "you are enrolled", not "your enrolment is broken". */
        $ownrow = $DB->get_record(
            'user_enrolments',
            ['userid' => $USER->id, 'enrolid' => $instance->id],
            'id, status, timeend',
            IGNORE_MULTIPLE
        );
        if ($ownrow) {
            throw new \moodle_exception(
                \enrol_apply\local\applicantstate::message_key($ownrow, $hasaccess),
                'enrol_apply',
                '',
                \enrol_apply\local\applicantstate::message_param($ownrow, $hasaccess)
            );
        }

        if (enrol_get_plugin('apply')->allow_apply($instance) !== true) {
            throw new \moodle_exception('cantenrol', 'enrol_apply');
        }

        if (\enrol_apply\local\capacity::applications_closed($instance)) {
            throw new \moodle_exception('maxenrolledreached', 'enrol_apply');
        }
    }

    /**
     * The context permission checks run against.
     *
     * The course CATEGORY, not the course. dynamic_form's constructor runs
     * external_api::validate_context(), which ends in require_login() - and for an applicant
     * who is not yet enrolled that throws "Not enrolled", so the modal would fail for exactly
     * the people it exists for. Every authorisation decision is still made in the course
     * context, resolved server side from the instance id inside
     * check_access_for_dynamic_submission(). Both of core's own enrolment forms do the same.
     *
     * @return \context The course category context.
     */
    protected function get_context_for_dynamic_submission(): \context {
        return context_course::instance($this->get_instance()->courseid)->get_parent_context();
    }

    /**
     * Where the non-AJAX transport lives.
     *
     * @return moodle_url The page url.
     */
    protected function get_page_url_for_dynamic_submission(): moodle_url {
        return new moodle_url('/enrol/apply/apply.php', ['instance' => $this->get_instance()->id]);
    }

    /**
     * Pre-fill from the applicant's own record.
     *
     * @return void
     */
    public function set_data_for_dynamic_submission(): void {
        global $USER;

        $instance = $this->get_instance();
        $data = [
            'instance' => $instance->id,
            'id' => $instance->courseid,
        ];

        foreach ($this->get_states() as $key => $state) {
            if ($state !== fields::STATE_EDITABLE) {
                continue;
            }
            if (!fields::is_standard($key)) {
                // The type fills its own elements, in its own shape.
                $field = customfield::field((int) fields::key_target($key), (int) $USER->id);
                if ($field !== null) {
                    $data = array_merge($data, customfield::form_values($field));
                }
                continue;
            }
            $name = fields::form_element_name($key);
            if ($name !== '') {
                $data[$name] = fields::current_value($key, $USER);
            }
        }

        $data = (object) $data;
        answers::set_defaults($instance, $data);
        $this->set_data($data);
    }

    /**
     * Submit the application.
     *
     * Two destinations, chosen by what the write door actually did: the acknowledgement page
     * when there is an application to acknowledge, and back to the course enrolment page with
     * a notification when there is not.
     *
     * @return string Url the client should go to next.
     */
    public function process_dynamic_submission() {
        global $USER;

        $instance = $this->get_instance();
        $data = $this->get_data();
        if ($data) {
            $data = (object) $this->with_posted_extras((array) $data);
        }
        // The door compares keys exactly; the form hands it the key as the applicant meant it.
        if ($data && isset($data->groupkey) && is_string($data->groupkey)) {
            $data->groupkey = trim($data->groupkey);
        }
        $result = $this->get_plugin()->submit_application($instance, $USER->id, $data);

        if ($result->is_refusal()) {
            /* Nothing was written, so applied.php is the wrong destination: its access gate
               finds no enrolment row and throws 'invalidaccess'. The reason goes out as a
               session notification rendered by whichever page comes next, which serves both
               transports: apply.php redirect()s to this url, and the modal assigns it to
               window.location. */
            \core\notification::error($result->reason());

            return (string) new moodle_url('/enrol/index.php', ['id' => $instance->courseid]);
        }

        if ($result->was_admitted()) {
            /* Straight into the course: nobody decided, so the acknowledgement page's "approved"
               would claim a review that never happened. The group is named in the HTML sink's
               escaped spelling. */
            $group = groups_get_group($result->key_group(), 'id, name');
            \core\notification::success(get_string(
                'admittedbykey',
                'enrol_apply',
                $group ? format_string($group->name, true, ['context' => context_course::instance($instance->courseid)]) : ''
            ));
            return (string) new moodle_url('/course/view.php', ['id' => $instance->courseid]);
        }

        /* What the applicant typed is carried to the acknowledgement page so it can offer to
           save it. Nothing is written here: the offer is theirs to accept. Not reached on the
           refused path above, so no offer is left in the session for an application that does
           not exist. */
        \enrol_apply\local\offer::stash($instance, $USER, (array) $data);

        return (string) new moodle_url('/enrol/apply/applied.php', ['instance' => $instance->id]);
    }
}
