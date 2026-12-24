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

/**
 * Tests for the application form and the gates it applies.
 *
 * @package    enrol_apply
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace enrol_apply\form;

use enrol_apply\local\fields;
use enrol_apply\local\fieldset;
use enrol_apply\local\groupkey;
use enrol_apply\local\keyattempts;
use enrol_apply\local\submission;
use enrol_apply\local\offer;
use PHPUnit\Framework\Attributes\CoversClass;

defined('MOODLE_INTERNAL') || die();

global $CFG;
require_once($CFG->dirroot . '/enrol/apply/tests/fixtures/testable_application_form.php');
require_once($CFG->dirroot . '/enrol/apply/tests/fixtures/municipality_field.php');
require_once($CFG->dirroot . '/enrol/apply/tests/fixtures/fake_lock_factory.php');

/**
 * Tests for the application form and the gates it applies.
 *
 * @package    enrol_apply
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(application_form::class)]
final class application_form_test extends \advanced_testcase {
    use \enrol_apply\municipality_field;

    /** @var \stdClass Course the instance belongs to. */
    protected $course;

    /** @var \stdClass The enrol_apply instance. */
    protected $instance;

    /** @var \enrol_apply_plugin The plugin. */
    protected $plugin;

    /** @var \stdClass The applicant. */
    protected $applicant;

    /**
     * An instance that asks for nothing still renders something the applicant can act on.
     *
     * With no profile fields, no comment and no introduction the form would otherwise be two
     * hidden inputs, and the modal blank apart from its Save button. The assertion is on the
     * element name rather than the rendered text, so it does not pin the English wording.
     *
     * @return void
     */
    public function test_an_instance_that_asks_for_nothing_still_says_what_submitting_does(): void {
        global $DB;

        $this->ask_for([]);
        $DB->set_field('enrol', 'customint7', 0, ['id' => $this->instance->id]);
        $DB->set_field('enrol', 'customtext1', '', ['id' => $this->instance->id]);
        $this->instance = $DB->get_record('enrol', ['id' => $this->instance->id], '*', MUST_EXIST);

        $names = $this->element_names($this->make_form());

        $this->assertContains('nothingtoprovide', $names);
    }

    /**
     * That line appears only when there really is nothing else.
     *
     * The control for the test above: adding the line to every form must make this test fail.
     *
     * @return void
     */
    public function test_the_nothing_to_provide_line_is_absent_when_a_field_is_asked_for(): void {
        $this->ask_for([fields::standard_key('city')]);

        $names = $this->element_names($this->make_form());

        $this->assertContains(fields::form_element_name(fields::standard_key('city')), $names);
        $this->assertNotContains('nothingtoprovide', $names);
    }

    /**
     * Nor when the only thing asked for is the comment.
     *
     * The comment is the other reason a form can have content, and it is checked separately
     * because it is a different branch of the same condition.
     *
     * @return void
     */
    public function test_the_nothing_to_provide_line_is_absent_when_only_the_comment_is_asked_for(): void {
        global $DB;

        $this->ask_for([]);
        $DB->set_field('enrol', 'customint7', 1, ['id' => $this->instance->id]);
        $DB->set_field('enrol', 'customtext1', '', ['id' => $this->instance->id]);
        $this->instance = $DB->get_record('enrol', ['id' => $this->instance->id], '*', MUST_EXIST);

        $names = $this->element_names($this->make_form());

        $this->assertContains('applydescription', $names);
        $this->assertNotContains('nothingtoprovide', $names);
    }

    /**
     * Course, instance, applicant, and a field set worth rendering.
     *
     * @return void
     */
    protected function setUp(): void {
        global $DB;

        parent::setUp();
        $this->resetAfterTest();

        $enabled = enrol_get_plugins(true);
        $enabled['apply'] = true;
        set_config('enrol_plugins_enabled', implode(',', array_keys($enabled)));

        $this->plugin = enrol_get_plugin('apply');
        $this->course = $this->getDataGenerator()->create_course();
        $instanceid = $this->plugin->add_instance($this->course, $this->plugin->get_instance_defaults());

        set_config('allowedfields', 's_city,s_institution,s_department', 'enrol_apply');
        $DB->set_field(
            'enrol',
            'customtext4',
            fieldset::from_keys(['s_city', 's_institution'], ['s_institution'])->to_json(),
            ['id' => $instanceid]
        );
        $this->instance = $DB->get_record('enrol', ['id' => $instanceid], '*', MUST_EXIST);

        $this->applicant = $this->getDataGenerator()->create_user(['city' => 'Campinas']);
        $this->setUser($this->applicant);
    }

    /**
     * End the simulated request: the throttle's lock is held until then.
     *
     * @return void
     */
    protected function tearDown(): void {
        keyattempts::release_all();
        parent::tearDown();
    }

    /**
     * Point the instance at a given set of fields, allowing them all at site level.
     *
     * @param array $keys Field keys to ask for.
     * @param array $required Keys among them that are required.
     * @return void
     */
    protected function ask_for(array $keys, array $required = []): void {
        global $DB;

        set_config('allowedfields', implode(',', $keys), 'enrol_apply');
        $DB->set_field(
            'enrol',
            'customtext4',
            fieldset::from_keys($keys, $required)->to_json(),
            ['id' => $this->instance->id]
        );
        $this->instance = $DB->get_record('enrol', ['id' => $this->instance->id], '*', MUST_EXIST);
    }

    /**
     * Build the form the way both transports do.
     *
     * @return application_form The form bound to this test's instance.
     */
    protected function make_form(): application_form {
        return new application_form(null, null, 'post', '', null, true, [
            'instance' => $this->instance->id,
            'id' => $this->course->id,
        ]);
    }

    /**
     * The element names the form actually created.
     *
     * @param application_form $form Form to inspect.
     * @return array List of element names.
     */
    protected function element_names(application_form $form): array {
        $mform = (new \ReflectionProperty(\moodleform::class, '_form'))->getValue($form);
        $names = [];
        foreach ($mform->_elements as $element) {
            $name = $element->getName();
            if ($name !== null && $name !== '') {
                $names[] = $name;
            }
        }

        return $names;
    }

    /**
     * A log-in-as session may never submit an application in somebody else's name.
     *
     * Stricter than core's own guard on enrol/index.php, which fires only when the log-in-as
     * context is a course - so an administrator who used "Log in as" from a profile page
     * walks straight past it.
     *
     * @return void
     */
    public function test_check_access_refuses_a_login_as_session(): void {
        $form = $this->make_form();

        // The control: the same applicant, not logged in as anybody, is admitted.
        $form->check_access_for_dynamic_submission();

        $admin = get_admin();
        $this->setUser($admin);
        \core\session\manager::loginas($this->applicant->id, \context_system::instance());

        $this->expectException(\moodle_exception::class);
        $this->make_form()->check_access_for_dynamic_submission();
    }

    /**
     * The instance id alone is enough to build the form.
     *
     * The enrolment page's button links to apply.php with the instance id and nothing else; the
     * course is derived from it. A form that also required a course id would throw on every real
     * entry point while a hand-built url carrying both ids still worked.
     *
     * @return void
     */
    public function test_the_form_builds_from_the_instance_id_alone(): void {
        $form = new application_form(null, null, 'post', '', null, true, [
            'instance' => $this->instance->id,
        ]);

        $this->assertContains('city', $this->element_names($form));
    }

    /**
     * An instance id naming nothing is refused rather than resolved to something else.
     *
     * @return void
     */
    public function test_an_unknown_instance_id_is_refused(): void {
        global $DB;

        $missing = (int) $DB->get_field_sql('SELECT COALESCE(MAX(id), 0) FROM {enrol}') + 1;

        $this->expectException(\moodle_exception::class);
        new application_form(null, null, 'post', '', null, true, ['instance' => $missing]);
    }

    /**
     * A guest may not apply.
     *
     * @return void
     */
    public function test_check_access_refuses_a_guest(): void {
        $this->setGuestUser();

        $this->expectException(\moodle_exception::class);
        $this->make_form()->check_access_for_dynamic_submission();
    }

    /**
     * When allow_apply() refuses, so does the form.
     *
     * @return void
     */
    public function test_check_access_refuses_when_allow_apply_refuses(): void {
        global $DB;

        // The control: with new enrolments allowed, access is granted.
        $this->make_form()->check_access_for_dynamic_submission();

        $DB->set_field('enrol', 'customint6', 0, ['id' => $this->instance->id]);

        $this->expectException(\moodle_exception::class);
        $this->make_form()->check_access_for_dynamic_submission();
    }

    /**
     * A second application from the same user is refused.
     *
     * @return void
     */
    public function test_check_access_refuses_a_second_application(): void {
        $this->make_form()->check_access_for_dynamic_submission();

        $this->plugin->submit_application($this->instance, $this->applicant->id, (object) []);

        $this->expectException(\moodle_exception::class);
        $this->make_form()->check_access_for_dynamic_submission();
    }

    /**
     * The refusal names the applicant's OWN state rather than one fixed wording.
     *
     * Covers the pending, deferred and approved states; the full mapping, including the fourth
     * state, is pinned in applicantstate_test. The assertion is on the exception's string
     * identifier, which is what moodle_exception carries.
     *
     * @return void
     */
    public function test_the_refusal_names_the_applicants_own_state(): void {
        global $DB;

        $this->plugin->submit_application($this->instance, $this->applicant->id, (object) []);
        $ueid = (int) $DB->get_field(
            'user_enrolments',
            'id',
            ['userid' => $this->applicant->id, 'enrolid' => $this->instance->id],
            MUST_EXIST
        );

        $cases = [
            ENROL_USER_SUSPENDED => 'applicationsubmitted_body',
            ENROL_APPLY_USER_WAIT => 'applicationdeferred_body',
            ENROL_USER_ACTIVE => 'applicationapproved_body',
        ];

        foreach ($cases as $status => $expected) {
            $DB->set_field('user_enrolments', 'status', $status, ['id' => $ueid]);
            try {
                $this->make_form()->check_access_for_dynamic_submission();
                $this->fail('status ' . $status . ' must be refused');
            } catch (\moodle_exception $e) {
                $this->assertSame($expected, $e->errorcode, 'status ' . $status);
            }
        }
    }

    /**
     * Reopening the form after a group key admitted the applicant refuses with the admission's
     * own sentence, and hands the exception the key group's name to fill it in.
     *
     * Changes that must make it fail: the refusal thrown without the string's parameter.
     *
     * @return void
     */
    public function test_the_refusal_after_an_admission_names_the_key_group(): void {
        $group = $this->accept_group_keys();
        $sink = $this->redirectMessages();
        $this->plugin->submit_application(
            $this->instance,
            (int) $this->applicant->id,
            (object) ['groupkey' => 'Turma-B-2027', 'applydescription' => '']
        );
        $sink->close();

        try {
            $this->make_form()->check_access_for_dynamic_submission();
            $this->fail('an admitted applicant must be refused');
        } catch (\moodle_exception $e) {
            $this->assertSame('applicationadmittedbykey_body', $e->errorcode);
            $this->assertSame($group->name, $e->a);
            $this->assertStringContainsString('Turma B', $e->getMessage());
        }
    }

    /**
     * The refusal does not say a decision is awaited when the row has lapsed.
     *
     * A suspending expiredaction leaves status 1 with a timeend in the past. The control is the same
     * row with no end, which is refused as still pending, so the test also fails if the form stops
     * reading timeend off the row.
     *
     * @return void
     */
    public function test_the_refusal_of_a_lapsed_row_does_not_say_a_decision_is_awaited(): void {
        global $DB;

        $this->plugin->submit_application($this->instance, $this->applicant->id, (object) []);
        $ueid = (int) $DB->get_field(
            'user_enrolments',
            'id',
            ['userid' => $this->applicant->id, 'enrolid' => $this->instance->id],
            MUST_EXIST
        );

        $expected = [
            0 => 'applicationsubmitted_body',
            time() - DAYSECS => 'applicationinactive_body',
        ];
        foreach ($expected as $timeend => $errorcode) {
            $DB->set_field('user_enrolments', 'timeend', $timeend, ['id' => $ueid]);
            try {
                $this->make_form()->check_access_for_dynamic_submission();
                $this->fail('timeend ' . $timeend . ' must be refused');
            } catch (\moodle_exception $e) {
                $this->assertSame($errorcode, $e->errorcode, 'timeend ' . $timeend);
            }
        }
    }

    /**
     * The refusal of a lapsed waiting-list row says the enrolment is not active, not deferred.
     *
     * The control is the same row with no end, which is refused as deferred, so the test also fails
     * if the form stops reading timeend off the row.
     *
     * @return void
     */
    public function test_the_refusal_of_a_lapsed_waiting_list_row_does_not_say_it_is_deferred(): void {
        global $DB;

        $this->plugin->submit_application($this->instance, $this->applicant->id, (object) []);
        $ueid = (int) $DB->get_field(
            'user_enrolments',
            'id',
            ['userid' => $this->applicant->id, 'enrolid' => $this->instance->id],
            MUST_EXIST
        );
        $DB->set_field('user_enrolments', 'status', ENROL_APPLY_USER_WAIT, ['id' => $ueid]);

        $expected = [
            0 => 'applicationdeferred_body',
            time() - DAYSECS => 'applicationinactive_body',
        ];
        foreach ($expected as $timeend => $errorcode) {
            $DB->set_field('user_enrolments', 'timeend', $timeend, ['id' => $ueid]);
            try {
                $this->make_form()->check_access_for_dynamic_submission();
                $this->fail('timeend ' . $timeend . ' must be refused');
            } catch (\moodle_exception $e) {
                $this->assertSame($errorcode, $e->errorcode, 'timeend ' . $timeend);
            }
        }
    }

    /**
     * A method that has stopped taking applications still tells its applicants about theirs.
     *
     * Pins that the applicant's own row is read before allow_apply(), so an applicant is not
     * refused with "Enrolment is disabled or inactive". The control is in the same run: a user
     * with no row still gets that refusal, so the test fails if the form stops calling
     * allow_apply().
     *
     * @return void
     */
    public function test_an_applicant_is_not_refused_with_somebody_elses_reason(): void {
        global $DB;

        $this->plugin->submit_application($this->instance, $this->applicant->id, (object) []);
        $DB->set_field('enrol', 'customint6', 0, ['id' => $this->instance->id]);

        try {
            $this->make_form()->check_access_for_dynamic_submission();
            $this->fail('an applicant with a row must still be refused');
        } catch (\moodle_exception $e) {
            $this->assertSame('applicationsubmitted_body', $e->errorcode);
        }

        // The control: somebody with no application reads the method's own refusal.
        $this->setUser($this->getDataGenerator()->create_user());
        try {
            $this->make_form()->check_access_for_dynamic_submission();
            $this->fail('a closed method must refuse a stranger');
        } catch (\moodle_exception $e) {
            $this->assertSame('cantenrol', $e->errorcode);
        }
    }

    /**
     * The applicant limit (customint3) is enforced before the form opens.
     *
     * @return void
     */
    public function test_check_access_refuses_when_the_applicant_limit_is_reached(): void {
        global $DB;

        $other = $this->getDataGenerator()->create_user();
        $this->plugin->enrol_user($this->instance, $other->id, null, 0, 0, ENROL_USER_SUSPENDED);
        $DB->set_field('enrol', 'customint3', 1, ['id' => $this->instance->id]);

        /* The message, not just the type: the type alone cannot tell this refusal from the
           earlier throws in the same method, such as coursehidden and cantenrol. */
        $this->expectException(\moodle_exception::class);
        $this->expectExceptionMessage(get_string('maxenrolledreached', 'enrol_apply'));
        $this->make_form()->check_access_for_dynamic_submission();
    }

    /**
     * Permissions are validated against the course category, not the course.
     *
     * dynamic_form's constructor runs external_api::validate_context(), which ends in
     * require_login() - and an applicant is by definition not yet enrolled, so a course
     * context would throw for exactly the people the form exists for.
     *
     * @return void
     */
    public function test_form_context_is_the_course_category(): void {
        $method = new \ReflectionMethod(application_form::class, 'get_context_for_dynamic_submission');
        $method->setAccessible(true);
        $context = $method->invoke($this->make_form());

        $this->assertInstanceOf(\context_coursecat::class, $context);
        $this->assertEquals(\context_course::instance($this->course->id)->get_parent_context()->id, $context->id);
    }

    /**
     * Only the resolved fields are rendered, each with its own confirmation checkbox.
     *
     * @return void
     */
    public function test_definition_renders_only_the_resolved_fields(): void {
        $names = $this->element_names($this->make_form());

        $this->assertContains('city', $names);
        $this->assertContains('institution', $names);
        $this->assertContains('confirm_s_city', $names);
        $this->assertContains('confirm_s_institution', $names);

        // Allowed at site level but not picked by this instance.
        $this->assertNotContains('department', $names);
        $this->assertNotContains('confirm_s_department', $names);
    }

    /**
     * A locked field is shown read-only and never gets a confirmation checkbox.
     *
     * See application_form::add_locked_section() for why it is not hidden instead.
     *
     * @return void
     */
    public function test_a_locked_field_is_rendered_static_and_never_gets_a_confirm_checkbox(): void {
        set_config('field_lock_city', 'locked', 'auth_manual');

        $names = $this->element_names($this->make_form());

        $this->assertContains('locked_s_city', $names);
        $this->assertNotContains('city', $names);
        $this->assertNotContains('confirm_s_city', $names);

        // The control: the unlocked field in the same form still has both.
        $this->assertContains('institution', $names);
        $this->assertContains('confirm_s_institution', $names);
    }

    /**
     * An absent field produces no element at all, and no confirmation checkbox either.
     *
     * @return void
     */
    public function test_an_absent_field_produces_no_element_and_no_confirm_checkbox(): void {
        global $DB;

        $categoryid = $DB->insert_record('user_info_category', (object) ['name' => 'Extra', 'sortorder' => 1]);
        $fieldid = $DB->insert_record('user_info_field', (object) [
            'shortname' => 'hiddenfield', 'name' => 'Hidden field', 'datatype' => 'text',
            'categoryid' => $categoryid, 'sortorder' => 1, 'required' => 0, 'locked' => 0,
            'visible' => PROFILE_VISIBLE_NONE, 'forceunique' => 0, 'signup' => 0,
            'defaultdata' => '', 'param1' => 30, 'param2' => 2048,
        ]);
        $key = fields::custom_key((int) $fieldid);

        set_config('allowedfields', 's_city,' . $key, 'enrol_apply');
        $DB->set_field(
            'enrol',
            'customtext4',
            fieldset::from_keys(['s_city', $key])->to_json(),
            ['id' => $this->instance->id]
        );

        $names = $this->element_names($this->make_form());

        $this->assertNotContains('profile_field_hiddenfield', $names);
        $this->assertNotContains('confirm_' . $key, $names);
        $this->assertNotContains('locked_' . $key, $names);
        // The control: the visible field beside it is still rendered.
        $this->assertContains('city', $names);
    }

    /**
     * A required field filled with nothing but spaces is rejected server side.
     *
     * $CFG->strictformsrequired defaults to off, and with it off core's required rule does
     * not strip whitespace at all, so a single space satisfies it in the browser.
     *
     * @return void
     */
    public function test_a_whitespace_only_required_value_is_rejected(): void {
        $errors = $this->make_form()->validation([
            'city' => 'Campinas',
            'confirm_s_city' => 1,
            'institution' => '   ',
            'confirm_s_institution' => 1,
        ], []);

        $this->assertArrayHasKey('institution', $errors);

        // The control: a real value in the same field passes.
        $errors = $this->make_form()->validation([
            'city' => 'Campinas',
            'confirm_s_city' => 1,
            'institution' => 'UFMG',
            'confirm_s_institution' => 1,
        ], []);
        $this->assertArrayNotHasKey('institution', $errors);
    }

    /**
     * A field carrying a value must be confirmed before the application is submitted.
     *
     * @return void
     */
    public function test_an_unconfirmed_value_is_rejected(): void {
        $errors = $this->make_form()->validation([
            'city' => 'Campinas',
            'confirm_s_city' => 0,
            'institution' => 'UFMG',
            'confirm_s_institution' => 1,
        ], []);

        // The message says what to do: the checkbox's own text beside it would only be read twice.
        $this->assertSame("Check that 'City/town' is up to date, then tick this box.", $errors['confirm_s_city'] ?? null);
        $this->assertArrayNotHasKey('confirm_s_institution', $errors);
    }

    /**
     * At the threshold, every field still carries its own confirmation.
     *
     * @return void
     */
    public function test_three_fields_each_carry_their_own_confirmation(): void {
        $this->ask_for(['s_city', 's_institution', 's_department']);

        $names = $this->element_names($this->make_form());

        $this->assertContains('confirm_s_city', $names);
        $this->assertContains('confirm_s_institution', $names);
        $this->assertContains('confirm_s_department', $names);
        $this->assertNotContains('confirmall', $names);
    }

    /**
     * One field past the threshold, a single confirmation replaces all of them.
     *
     * A checkbox against each field reads well for two or three and turns into a wall of
     * ticking at the size of the default field set.
     *
     * @return void
     */
    public function test_more_than_three_fields_share_one_confirmation(): void {
        $this->ask_for(['s_city', 's_institution', 's_department', 's_phone1']);

        $names = $this->element_names($this->make_form());

        $this->assertContains('confirmall', $names);
        foreach (['s_city', 's_institution', 's_department', 's_phone1'] as $key) {
            $this->assertNotContains('confirm_' . $key, $names);
        }
    }

    /**
     * Only editable fields count towards the threshold.
     *
     * A locked field is rendered read-only and never confirmed, so it must not push a form
     * of three editable fields into the shared-confirmation mode.
     *
     * @return void
     */
    public function test_a_locked_field_does_not_count_towards_the_threshold(): void {
        $this->ask_for(['s_city', 's_institution', 's_department', 's_phone1']);
        set_config('field_lock_phone1', 'locked', 'auth_manual');

        $names = $this->element_names($this->make_form());

        $this->assertContains('confirm_s_city', $names);
        $this->assertNotContains('confirmall', $names);
        // The control: the locked field is present, read-only, and unconfirmed.
        $this->assertContains('locked_s_phone1', $names);
        $this->assertNotContains('confirm_s_phone1', $names);
    }

    /**
     * In the shared mode, the single confirmation is what blocks the submission.
     *
     * @return void
     */
    public function test_the_shared_confirmation_is_enforced(): void {
        $this->ask_for(['s_city', 's_institution', 's_department', 's_phone1']);

        $submitted = [
            'city' => 'Campinas',
            'institution' => 'UFMG',
            'department' => '',
            'phone1' => '',
        ];

        $errors = $this->make_form()->validation($submitted, []);
        $this->assertSame('Check that these details are up to date, then tick this box.', $errors['confirmall'] ?? null);

        // The control: ticked, the same submission is accepted.
        $errors = $this->make_form()->validation($submitted + ['confirmall' => 1], []);
        $this->assertArrayNotHasKey('confirmall', $errors);
    }

    /**
     * With nothing filled in there is nothing to confirm, in either mode.
     *
     * @return void
     */
    public function test_an_empty_form_needs_no_confirmation(): void {
        $this->ask_for(['s_city', 's_institution', 's_department', 's_phone1']);
        $empty = ['city' => '', 'institution' => '', 'department' => '', 'phone1' => ''];
        $this->assertArrayNotHasKey('confirmall', $this->make_form()->validation($empty, []));

        $this->ask_for(['s_city', 's_institution']);
        $empty = ['city' => '', 'institution' => ''];
        $errors = $this->make_form()->validation($empty, []);
        $this->assertArrayNotHasKey('confirm_s_city', $errors);
        $this->assertArrayNotHasKey('confirm_s_institution', $errors);
    }

    /**
     * The comment label uses the escaped spelling, because a moodleform label renders raw.
     *
     * @return void
     */
    public function test_the_comment_label_uses_the_escaped_spelling(): void {
        global $DB;

        $DB->set_field('enrol', 'customint7', 1, ['id' => $this->instance->id]);
        $DB->set_field('enrol', 'customtext2', 'Why you & who referred you', ['id' => $this->instance->id]);

        $form = $this->make_form();
        $mform = (new \ReflectionProperty(\moodleform::class, '_form'))->getValue($form);
        $label = $mform->getElement('applydescription')->getLabel();

        $this->assertSame('Why you &amp; who referred you', $label);
    }

    /**
     * A standard field is held to its {user} column's length, in characters, in the browser and on the server.
     *
     * Past the column's length the profile write throws halfway through, after the auth plugin
     * was told. phone1 is 20 long and city 120, so one maxlength for every field fits neither.
     *
     * @return void
     */
    public function test_a_value_longer_than_its_column_is_refused(): void {
        $this->ask_for(['s_city', 's_phone1']);
        $mform = (new \ReflectionProperty(\moodleform::class, '_form'))->getValue($this->make_form());
        $this->assertEquals(20, $mform->getElement('phone1')->getAttribute('maxlength'));
        $this->assertEquals(120, $mform->getElement('city')->getAttribute('maxlength'));

        $submitted = ['city' => 'Campinas', 'confirm_s_city' => 1, 'confirm_s_phone1' => 1];
        $errors = $this->make_form()->validation($submitted + ['phone1' => str_repeat('9', 21)], []);
        $this->assertSame(get_string('maximumchars', '', 20), $errors['phone1'] ?? null);
        $errors = $this->make_form()->validation(['city' => str_repeat('ã', 121)] + $submitted + ['phone1' => ''], []);
        $this->assertSame(get_string('maximumchars', '', 120), $errors['city'] ?? null);

        // The control: at the column's length, in characters rather than bytes, both pass.
        $atlength = ['city' => str_repeat('ã', 120), 'phone1' => str_repeat('9', 20)];
        $errors = $this->make_form()->validation($atlength + $submitted, []);
        $this->assertArrayNotHasKey('phone1', $errors);
        $this->assertArrayNotHasKey('city', $errors);
    }

    /**
     * A custom field's name reaches its confirmation checkbox and that checkbox's error escaped exactly once.
     *
     * element-advcheckbox.mustache renders both the text and the error through a triple stash.
     *
     * @return void
     */
    public function test_a_field_name_is_escaped_once_in_its_confirmation(): void {
        global $CFG, $DB;
        require_once($CFG->dirroot . '/user/profile/lib.php');

        $categoryid = $DB->insert_record('user_info_category', (object) ['name' => 'Extra', 'sortorder' => 1]);
        $fieldid = (int) $DB->insert_record('user_info_field', (object) [
            'shortname' => 'lab',
            'name' => 'R&D < Lab',
            'datatype' => 'text',
            'categoryid' => $categoryid,
            'sortorder' => 1,
            'required' => 0,
            'locked' => 0,
            'visible' => PROFILE_VISIBLE_ALL,
            'forceunique' => 0,
            'signup' => 0,
            'defaultdata' => '',
            'param1' => 30,
            'param2' => 2048,
        ]);
        $key = fields::custom_key($fieldid);
        $this->ask_for([$key]);
        $name = 'R&amp;D &lt; Lab';

        $mform = (new \ReflectionProperty(\moodleform::class, '_form'))->getValue($this->make_form());
        $this->assertSame(get_string('confirmfield', 'enrol_apply', $name), $mform->getElement('confirm_' . $key)->getText());

        $errors = $this->make_form()->validation(['profile_field_lab' => 'Physics', 'confirm_' . $key => 0], []);
        $this->assertSame(get_string('confirmfieldrequired', 'enrol_apply', $name), $errors['confirm_' . $key] ?? null);
    }

    /**
     * A second submission by the same user creates nothing, and is not a refusal.
     *
     * @return void
     */
    public function test_a_second_submission_for_the_same_user_creates_nothing(): void {
        global $DB;

        $first = $this->plugin->submit_application($this->instance, $this->applicant->id, (object) []);
        $second = $this->plugin->submit_application($this->instance, $this->applicant->id, (object) []);

        $this->assertTrue($first->was_created());
        $this->assertFalse($second->was_created());
        $this->assertFalse($second->is_refusal());

        $this->assertEquals(1, $DB->count_records('user_enrolments', [
            'enrolid' => $this->instance->id,
            'userid' => $this->applicant->id,
        ]));
    }

    /**
     * A submission never writes the applicant's profile.
     *
     * @return void
     */
    public function test_submitting_does_not_write_the_profile(): void {
        global $DB;

        $this->plugin->submit_application($this->instance, $this->applicant->id, (object) [
            'city' => 'Somewhere else entirely',
            'institution' => 'Another institution',
        ]);

        $this->assertSame('Campinas', $DB->get_field('user', 'city', ['id' => $this->applicant->id]));
    }

    /**
     * Build a form whose submitted data the test controls.
     *
     * @param array $submitted Values the form should report as submitted.
     * @return testable_application_form
     */
    protected function make_form_submitting(array $submitted): testable_application_form {
        $form = new testable_application_form(null, null, 'post', '', null, true, [
            'instance' => $this->instance->id,
            'id' => $this->course->id,
        ]);
        $form->set_test_data((object) $submitted);

        return $form;
    }

    /**
     * A refused application goes back to the enrolment page and says why.
     *
     * The fixture reproduces the race: the form is built while the applicant limit (customint3)
     * still has room, and the last slot is taken before the write. applied.php would reject such
     * a request, because its gate requires an enrolment row.
     *
     * @return void
     */
    public function test_a_refused_application_goes_back_to_the_enrolment_page_with_a_reason(): void {
        global $DB;

        $DB->set_field('enrol', 'customint3', 1, ['id' => $this->instance->id]);
        $form = $this->make_form_submitting([]);

        $other = $this->getDataGenerator()->create_user();
        $this->plugin->enrol_user($this->instance, $other->id, null, 0, 0, ENROL_USER_SUSPENDED);

        // Drain anything the fixture queued, so the assertion below is about this submission.
        \core\notification::fetch();

        $url = $form->process_dynamic_submission();

        $this->assertStringContainsString('/enrol/index.php', $url);
        $this->assertStringNotContainsString('/enrol/apply/applied.php', $url);

        $notifications = \core\notification::fetch();
        $this->assertCount(1, $notifications);
        $this->assertSame(\core\output\notification::NOTIFY_ERROR, $notifications[0]->get_message_type());
        $this->assertSame(get_string('maxenrolledreached', 'enrol_apply'), $notifications[0]->get_message());

        /* Nothing was written for the applicant, which is why the acknowledgement page would
           have refused them. */
        $this->assertFalse($DB->record_exists('user_enrolments', [
            'userid' => $this->applicant->id,
            'enrolid' => $this->instance->id,
        ]));
    }

    /**
     * An application that goes through still reaches the acknowledgement, silently.
     *
     * The control for the test above. Without it, routing every outcome to the enrolment page
     * would pass the refusal test while breaking every successful application.
     *
     * @return void
     */
    public function test_a_created_application_still_reaches_the_acknowledgement(): void {
        /* The submitting fixture rather than the plain form: get_data() returns null on a
           unit-built form, and the created path hands it to the typed submission::create().
           Production never passes null - apply.php calls this only inside
           `else if ($form->get_data())` and the web service only after is_validated(). */
        $form = $this->make_form_submitting([]);

        \core\notification::fetch();

        $sink = $this->redirectMessages();
        $url = $form->process_dynamic_submission();
        $sink->close();

        $this->assertStringContainsString('/enrol/apply/applied.php', $url);
        $this->assertStringNotContainsString('/enrol/index.php', $url);
        $this->assertCount(0, \core\notification::fetch());
    }

    /**
     * A refusal leaves no profile-update offer behind in the session.
     *
     * The fixture form supplies submitted data on purpose; see testable_application_form for why
     * a plain form would make this test pass vacuously. The test below is the control.
     *
     * @return void
     */
    public function test_a_refused_application_stashes_no_profile_offer(): void {
        global $DB;

        set_config('allowprofilewrite', 1, 'enrol_apply');
        $DB->set_field('enrol', 'customint8', 1, ['id' => $this->instance->id]);
        $DB->set_field('enrol', 'customint3', 1, ['id' => $this->instance->id]);

        $refusedform = $this->make_form_submitting(['city' => 'Somewhere else entirely']);

        $other = $this->getDataGenerator()->create_user();
        $this->plugin->enrol_user($this->instance, $other->id, null, 0, 0, ENROL_USER_SUSPENDED);

        $refusedform->process_dynamic_submission();

        $this->assertSame([], offer::peek((int) $this->instance->id));
    }

    /**
     * An application that goes through does leave a profile-update offer.
     *
     * The control for the test above: it proves the stash can happen under this fixture, so its
     * absence there means the refusal skipped it.
     *
     * @return void
     */
    public function test_a_created_application_does_stash_a_profile_offer(): void {
        global $DB;

        set_config('allowprofilewrite', 1, 'enrol_apply');
        $DB->set_field('enrol', 'customint8', 1, ['id' => $this->instance->id]);

        $form = $this->make_form_submitting(['city' => 'Somewhere else entirely']);

        $sink = $this->redirectMessages();
        $form->process_dynamic_submission();
        $sink->close();

        $this->assertNotSame([], offer::peek((int) $this->instance->id));
    }

    /**
     * Make the instance accept group keys, ask for nothing else, and create a keyed group.
     *
     * @param string $mode The customchar1 mode: key or review, or key only.
     * @return \stdClass The keyed group.
     */
    protected function accept_group_keys(string $mode = groupkey::MODE_ANY): \stdClass {
        global $DB;

        $this->ask_for([]);
        $DB->set_field('enrol', 'customchar1', $mode, ['id' => $this->instance->id]);
        $this->instance = $DB->get_record('enrol', ['id' => $this->instance->id], '*', MUST_EXIST);

        return $this->getDataGenerator()->create_group([
            'courseid' => $this->course->id,
            'name' => 'Turma B',
            'enrolmentkey' => 'Turma-B-2027',
        ]);
    }

    /**
     * Submit the form through the web service the modal calls, the real path for validation and
     * for definition_after_data().
     *
     * @param array $posted Posted values on top of the instance and course ids.
     * @return array The web service's result: 'submitted', and 'data' or 'html'.
     */
    protected function submit_through_the_modal(array $posted): array {
        $_POST['sesskey'] = sesskey();
        $query = http_build_query($posted + [
            'instance' => $this->instance->id,
            'id' => $this->course->id,
            'sesskey' => sesskey(),
            '_qf__enrol_apply_form_application_form' => 1,
        ], '', '&');

        ob_start();
        try {
            return \core_form\external\dynamic_form::execute(application_form::class, $query);
        } finally {
            ob_end_clean();
        }
    }

    /**
     * The key field is offered exactly where a key can count.
     *
     * Changes that must make it fail: the field added whatever the instance's option says.
     *
     * @return void
     */
    public function test_the_key_field_is_offered_only_where_a_key_counts(): void {
        $this->assertNotContains('groupkey', $this->element_names($this->make_form()));

        $this->accept_group_keys();

        $this->assertContains('groupkey', $this->element_names($this->make_form()));
        $this->assertNotContains('withoutkey', $this->element_names($this->make_form()), 'the way out waits for a wrong key');
    }

    /**
     * After too many wrong keys the field gives way to a sentence.
     *
     * Changes that must make it fail: the field offered whatever the count.
     *
     * @return void
     */
    public function test_too_many_wrong_keys_replace_the_field(): void {
        $this->accept_group_keys();
        for ($i = 0; $i < keyattempts::LIMIT; $i++) {
            keyattempts::record_failure((int) $this->course->id, (int) $this->applicant->id);
        }

        $names = $this->element_names($this->make_form());

        $this->assertNotContains('groupkey', $names);
        $this->assertContains('groupkeylocked', $names);
    }

    /**
     * A wrong key is refused with the way out offered, and counted; the count locks the field.
     *
     * Changes that must make it fail: validation not refusing a wrong key, not counting it, or the
     * checkbox not added after it.
     *
     * @return void
     */
    public function test_a_wrong_key_is_refused_counted_and_offers_the_way_out(): void {
        $this->accept_group_keys();

        $result = $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027']);

        $this->assertFalse($result['submitted']);
        $this->assertStringContainsString(get_string('groupkeyinvalid', 'enrol_apply'), $result['html']);
        $this->assertStringContainsString('name="withoutkey"', $result['html']);

        for ($i = 1; $i < keyattempts::LIMIT; $i++) {
            $this->assertFalse(keyattempts::locked((int) $this->course->id, (int) $this->applicant->id), "after {$i}");
            $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027']);
        }
        $this->assertTrue(keyattempts::locked((int) $this->course->id, (int) $this->applicant->id));
    }

    /**
     * The two ways a valid key is accepted and then let go, so the applicant may apply again.
     *
     * @return array The key mode, keyed by case name.
     */
    public static function accepted_key_modes(): array {
        return [
            'a key that admits, then unenrolself.php' => [groupkey::MODE_ANY],
            'a key sent for review, then a cancellation' => [groupkey::MODE_REVIEW],
        ];
    }

    /**
     * Present the group's valid key through the modal, then leave the method again.
     *
     * On the mode that admits, the applicant leaves as unenrolself.php does it ($plugin->unenrol_user()
     * on the instance; the student archetype holds enrol/apply:unenrolself, and core's
     * get_unenrolself_link() asks only for an active row). On the reviewed mode the application waits,
     * and a decider's cancellation unenrols it. Either way nothing of the method is left, so the
     * applicant may apply again.
     *
     * @param string $mode groupkey::MODE_ANY or groupkey::MODE_REVIEW.
     * @return void
     */
    protected function present_the_key_and_leave(string $mode): void {
        global $DB;

        $sink = $this->redirectMessages();
        $result = $this->submit_through_the_modal(['groupkey' => 'Turma-B-2027']);
        $this->assertTrue($result['submitted'], 'the valid key was accepted');
        $ueid = (int) $DB->get_field(
            'user_enrolments',
            'id',
            ['enrolid' => $this->instance->id, 'userid' => $this->applicant->id],
            MUST_EXIST
        );
        if ($mode === groupkey::MODE_ANY) {
            $this->assertSame(ENROL_USER_ACTIVE, (int) $DB->get_field('user_enrolments', 'status', ['id' => $ueid]), 'admitted');
            $this->plugin->unenrol_user($this->instance, (int) $this->applicant->id);
        } else {
            $this->assertSame(
                submission::KEY_FOR_REVIEW,
                (int) $DB->get_field('enrol_apply_submission', 'keyoutcome', ['userenrolmentid' => $ueid], MUST_EXIST),
                'sent for review'
            );
            $this->setAdminUser();
            $this->assertSame(1, $this->plugin->cancel_enrolment([$ueid]));
            $this->setUser($this->applicant);
        }
        $sink->close();

        $this->assertFalse(
            $DB->record_exists('user_enrolments', ['enrolid' => $this->instance->id, 'userid' => $this->applicant->id]),
            'the method holds nothing of the applicant any more'
        );
    }

    /**
     * An accepted key gives no wrong keys back: four wrong keys, the valid key accepted, the method
     * left again, and ONE more wrong key lock the field.
     *
     * The cycle a holder of one valid key could repeat for ever while the acceptance reset the count:
     * four guesses at another group's key, admitted (or sent for review) with their own, unenrolled
     * (or cancelled), applying again, four more guesses. The count now only rises inside its window
     * and expires with it ({@see keyattempts}).
     *
     * Changes that must make it fail: the wrong-key count cleared after an admission (gate TK1) or
     * after an application a key sent for review (gate TK2).
     *
     * @param string $mode groupkey::MODE_ANY or groupkey::MODE_REVIEW.
     * @return void
     */
    #[\PHPUnit\Framework\Attributes\DataProvider('accepted_key_modes')]
    public function test_an_accepted_key_gives_no_wrong_keys_back(string $mode): void {
        $this->accept_group_keys($mode);
        for ($i = 1; $i < keyattempts::LIMIT; $i++) {
            $this->assertFalse($this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027'])['submitted'], "wrong key {$i}");
        }
        $this->assertFalse(
            keyattempts::locked((int) $this->course->id, (int) $this->applicant->id),
            'the precondition: one try left'
        );

        $this->present_the_key_and_leave($mode);

        $wrong = $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027']);
        $this->assertFalse($wrong['submitted']);
        $this->assertTrue(keyattempts::locked((int) $this->course->id, (int) $this->applicant->id));
        $names = $this->element_names($this->make_form());
        $this->assertNotContains('groupkey', $names);
        $this->assertContains('groupkeylocked', $names);
    }

    /**
     * The control for the test above: an applicant with no wrong key behind them who is accepted,
     * leaves and comes back still has the field after one wrong key.
     *
     * So the lock above comes from the four earlier tries, not from applying a second time.
     *
     * @param string $mode groupkey::MODE_ANY or groupkey::MODE_REVIEW.
     * @return void
     */
    #[\PHPUnit\Framework\Attributes\DataProvider('accepted_key_modes')]
    public function test_an_accepted_key_leaves_an_unspent_budget_alone(string $mode): void {
        $this->accept_group_keys($mode);

        $this->present_the_key_and_leave($mode);

        $wrong = $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027']);
        $this->assertFalse($wrong['submitted']);
        $this->assertFalse(keyattempts::locked((int) $this->course->id, (int) $this->applicant->id));
        $this->assertContains('groupkey', $this->element_names($this->make_form()));
    }

    /**
     * Ticking the way out sends an ordinary application for review, with no key recorded and no
     * try counted.
     *
     * @return void
     */
    public function test_the_way_out_sends_the_application_for_review(): void {
        global $DB;

        $this->accept_group_keys();

        $sink = $this->redirectMessages();
        $result = $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027', 'withoutkey' => 1]);
        $sink->close();

        $this->assertTrue($result['submitted']);
        $this->assertStringContainsString('/enrol/apply/applied.php', json_decode($result['data']));
        $record = $DB->get_record('enrol_apply_submission', ['userid' => $this->applicant->id], '*', MUST_EXIST);
        $this->assertSame(submission::KEY_NONE, (int) $record->keyoutcome);
        $this->assertFalse(is_enrolled(\context_course::instance($this->course->id), $this->applicant, '', true));
    }

    /**
     * A valid key goes straight into the course, naming the group, instead of the acknowledgement
     * page, whose "approved" would claim a review that never happened.
     *
     * Changes that must make it fail: routing an admission to applied.php.
     *
     * @return void
     */
    public function test_a_valid_key_goes_straight_into_the_course(): void {
        $this->accept_group_keys();
        \core\notification::fetch();

        $sink = $this->redirectMessages();
        $result = $this->submit_through_the_modal(['groupkey' => 'Turma-B-2027']);
        $sink->close();

        $this->assertTrue($result['submitted']);
        $this->assertStringContainsString('/course/view.php', json_decode($result['data']));
        $this->assertTrue(is_enrolled(\context_course::instance($this->course->id), $this->applicant, '', true));
        $notifications = \core\notification::fetch();
        $this->assertCount(1, $notifications);
        $this->assertStringContainsString('Turma B', $notifications[0]->get_message());
    }

    /**
     * On a key-only instance the key is required, a wrong one is refused with no way out offered
     * and counted, and a valid one goes straight into the course.
     *
     * Changes that must make it fail: the checkbox added on this mode, the key not required, or
     * the "send for review" wording kept in the refusal.
     *
     * @return void
     */
    public function test_a_key_only_form_requires_the_key_and_offers_no_way_out(): void {
        global $DB;

        $this->accept_group_keys(groupkey::MODE_REQUIRED);

        $empty = $this->submit_through_the_modal([]);
        $this->assertFalse($empty['submitted']);
        $this->assertStringContainsString(get_string('groupkeyrequired', 'enrol_apply'), $empty['html']);

        $wrong = $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027']);
        $this->assertFalse($wrong['submitted']);
        $this->assertStringContainsString(get_string('groupkeyinvalid_required', 'enrol_apply'), $wrong['html']);
        $this->assertStringNotContainsString('name="withoutkey"', $wrong['html']);
        $ticked = $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027', 'withoutkey' => 1]);
        $this->assertFalse($ticked['submitted'], 'a posted "without the key" does not let a wrong key through');
        $this->assertFalse($DB->record_exists('user_enrolments', ['userid' => $this->applicant->id]));

        $sink = $this->redirectMessages();
        $valid = $this->submit_through_the_modal(['groupkey' => 'Turma-B-2027']);
        $sink->close();
        $this->assertTrue($valid['submitted'], 'the control: a valid key still submits');
        $this->assertStringContainsString('/course/view.php', json_decode($valid['data']));
    }

    /**
     * A locked key-only form cannot be submitted at all: there is no review to fall back on.
     *
     * The control is the same locked form on the other mode, which still sends an application.
     *
     * Changes that must make it fail: validation not refusing the locked form on this mode.
     *
     * @return void
     */
    public function test_a_locked_key_only_form_cannot_be_submitted(): void {
        global $DB;

        $this->accept_group_keys(groupkey::MODE_REQUIRED);
        for ($i = 0; $i < keyattempts::LIMIT; $i++) {
            keyattempts::record_failure((int) $this->course->id, (int) $this->applicant->id);
        }

        $result = $this->submit_through_the_modal([]);

        $this->assertFalse($result['submitted']);
        $this->assertStringContainsString(get_string('groupkeylocked_required', 'enrol_apply'), $result['html']);
        $withkey = $this->submit_through_the_modal(['groupkey' => 'Turma-B-2027']);
        $this->assertFalse($withkey['submitted'], 'a valid key posted past the lock builds no step 2');
        $this->assertFalse($DB->record_exists('user_enrolments', ['userid' => $this->applicant->id]));

        $DB->set_field('enrol', 'customchar1', groupkey::MODE_ANY, ['id' => $this->instance->id]);
        $sink = $this->redirectMessages();
        $control = $this->submit_through_the_modal([]);
        $sink->close();
        $this->assertTrue($control['submitted'], 'the control: the other mode still takes the application');
    }

    /**
     * While another request of the applicant holds the throttle's lock, the key field gives way to
     * the locked sentence, and a key-only form refuses even a valid key.
     *
     * The control is the same valid key once the lock is free, which enrols.
     *
     * Changes that must make it fail: a lock not obtained read as unlocked, or the lock never
     * asked for.
     *
     * @return void
     */
    public function test_a_valid_key_is_refused_while_another_request_holds_the_lock(): void {
        global $DB;

        $this->accept_group_keys(groupkey::MODE_REQUIRED);
        \enrol_apply\fake_lock_factory::install([keyattempts::LOCK_TYPE]);

        $result = $this->submit_through_the_modal(['groupkey' => 'Turma-B-2027']);

        $this->assertFalse($result['submitted']);
        $this->assertStringContainsString(get_string('groupkeylocked_required', 'enrol_apply'), $result['html']);
        $this->assertStringNotContainsString('name="groupkey"', $result['html']);
        $this->assertFalse($DB->record_exists('user_enrolments', ['userid' => $this->applicant->id]));

        keyattempts::release_all();
        \enrol_apply\fake_lock_factory::$refused = [];
        $sink = $this->redirectMessages();
        $control = $this->submit_through_the_modal(['groupkey' => 'Turma-B-2027']);
        $sink->close();
        $this->assertTrue($control['submitted'], 'the control: with the lock free the same key enrols');
    }

    /**
     * On the mode that also takes applications the field gives way too, while the lock is held
     * elsewhere.
     *
     * @return void
     */
    public function test_the_key_field_gives_way_while_another_request_holds_the_lock(): void {
        $this->accept_group_keys();
        \enrol_apply\fake_lock_factory::install([keyattempts::LOCK_TYPE]);

        $names = $this->element_names($this->make_form());
        $this->assertNotContains('groupkey', $names);
        $this->assertContains('groupkeylocked', $names);

        keyattempts::release_all();
        \enrol_apply\fake_lock_factory::$refused = [];
        $this->assertContains('groupkey', $this->element_names($this->make_form()), 'the control: the lock free');
    }

    /**
     * One Continue takes the applicant's lock once, on this instance and applicant, although the
     * web service builds the form twice and the throttle is read and written more than once.
     *
     * Changes that must make it fail: the lock taken on every call instead of once per request.
     *
     * @return void
     */
    public function test_one_continue_takes_the_lock_once(): void {
        $this->accept_only_group_keys();
        $this->settle_the_no_submit_cache();
        keyattempts::release_all();
        \enrol_apply\fake_lock_factory::install();

        $result = $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027', 'keycontinue' => 'Continue']);

        $this->assertStringContainsString(s(get_string('groupkeyinvalid_required', 'enrol_apply')), $result['html']);
        $this->assertSame(
            [$this->course->id . '_' . $this->applicant->id],
            \enrol_apply\fake_lock_factory::requests_for(keyattempts::LOCK_TYPE)
        );
    }

    /**
     * Build the form from a post, the way a page transport reads one.
     *
     * @param array $posted Posted values on top of the instance id and sesskey.
     * @param int|string $marker The value of the form's submission marker.
     * @return application_form The form, built from that post.
     */
    protected function form_from_post(array $posted, $marker): application_form {
        return $this->rendered_from_post($posted, $marker)[0];
    }

    /**
     * Build the form from a post and render it while that post is still the request's.
     *
     * Rendering runs definition_after_data(), which reads the submission again, so it has to
     * happen before the post is put back.
     *
     * @param array $posted Posted values on top of the instance id and sesskey.
     * @param int|string $marker The value of the form's submission marker.
     * @return array The form and its rendered markup.
     */
    protected function rendered_from_post(array $posted, $marker): array {
        $saved = $_POST;
        try {
            $_POST = $posted + [
                'instance' => $this->instance->id,
                'sesskey' => sesskey(),
                '_qf__enrol_apply_form_application_form' => $marker,
            ];
            $form = new application_form(null, ['showbuttons' => true]);
            return [$form, $form->render()];
        } finally {
            $_POST = $saved;
        }
    }

    /**
     * Modes that read a key, for the marker test.
     *
     * @return array Mode name to the mode argument.
     */
    public static function key_modes(): array {
        return [
            'any' => [groupkey::MODE_ANY],
            'required' => [groupkey::MODE_REQUIRED],
            'review' => [groupkey::MODE_REVIEW],
        ];
    }

    /**
     * A marker that is not 1 is no submission: a valid key and a wrong one render the same, and
     * no try is counted.
     *
     * Formslib processes a submission only when the marker equals 1; a 2 once built step 2 for a
     * valid key (or left the way out off a wrong one) with no sesskey check and no count, so the
     * form told a guesser whether a key exists for free.
     *
     * Changes that must make it fail: submission() accepting any truthy marker.
     *
     * @param string $mode The key mode.
     * @return void
     */
    #[\PHPUnit\Framework\Attributes\DataProvider('key_modes')]
    public function test_a_marker_that_is_not_one_is_no_submission(string $mode): void {
        $this->accept_group_keys($mode);
        $city = fields::standard_key('city');
        $this->ask_for([$city], [$city]);
        $cityname = fields::form_element_name($city);
        $this->settle_the_no_submit_cache();

        // Rendering runs definition_after_data(), which is where the way out is added.
        [$valid, $validhtml] = $this->rendered_from_post(['groupkey' => 'Turma-B-2027'], 2);
        [$wrong, $wronghtml] = $this->rendered_from_post(['groupkey' => 'Turma-Z-2027'], 2);

        // Formslib gives the hidden expand-state elements a random suffix on every build.
        $stable = static fn(array $names): array => array_values(array_filter(
            $names,
            static fn(string $name): bool => strpos($name, 'mform_isexpanded_') !== 0
        ));
        $this->assertSame(
            $stable($this->element_names($valid)),
            $stable($this->element_names($wrong)),
            'the same form for both keys'
        );
        $this->assertStringNotContainsString('name="withoutkey"', $wronghtml);
        if ($mode !== groupkey::MODE_ANY) {
            $this->assertNotContains($cityname, $this->element_names($valid), 'no step 2');
        }
        $this->assertStringNotContainsString('Turma B', $validhtml, 'no group name');
        for ($i = 0; $i < keyattempts::LIMIT; $i++) {
            $this->form_from_post(['groupkey' => 'Turma-Z-2027'], 2);
        }
        $this->assertFalse(keyattempts::locked((int) $this->course->id, (int) $this->applicant->id));

        // The control: the marker 1 is a submission, and a valid key does build what the 2 did not.
        keyattempts::release_all();
        if ($mode !== groupkey::MODE_ANY) {
            $this->assertContains($cityname, $this->element_names($this->form_from_post(['groupkey' => 'Turma-B-2027'], 1)));
        } else {
            $this->assertStringContainsString(
                'name="withoutkey"',
                $this->rendered_from_post(['groupkey' => 'Turma-Z-2027'], 1)[1]
            );
            keyattempts::release_all();
            $this->assertStringNotContainsString(
                'name="withoutkey"',
                $this->rendered_from_post(['groupkey' => 'Turma-B-2027'], 1)[1],
                'the control: with marker 1 a valid key adds no way out'
            );
        }
    }

    /**
     * Posting the way out with a field missing renders the way out for a valid key as for a wrong
     * one, so the page never shows which the key was.
     *
     * Changes that must make it fail: the checkbox added only for a wrong key.
     *
     * @return void
     */
    public function test_the_way_out_is_rendered_the_same_for_a_valid_and_a_wrong_key(): void {
        $this->accept_group_keys();
        $city = fields::standard_key('city');
        $this->ask_for([$city], [$city]);

        $valid = $this->submit_through_the_modal(['groupkey' => 'Turma-B-2027', 'withoutkey' => 1]);
        $wrong = $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027', 'withoutkey' => 1]);

        $this->assertFalse($valid['submitted']);
        $this->assertFalse($wrong['submitted']);
        $this->assertStringContainsString('name="withoutkey"', $wrong['html']);
        $this->assertStringContainsString('name="withoutkey"', $valid['html']);
        $this->assertFalse(keyattempts::locked((int) $this->course->id, (int) $this->applicant->id));
    }

    /**
     * Two keyed apply instances of one course share one wrong-key budget: keys are course-wide.
     *
     * Changes that must make it fail: the count and lock kept per instance.
     *
     * @return void
     */
    public function test_two_instances_of_one_course_share_the_wrong_key_budget(): void {
        global $DB;

        $this->accept_group_keys();
        $first = $this->instance;
        $secondid = $this->plugin->add_instance($this->course, $this->plugin->get_instance_defaults());
        $DB->set_field('enrol', 'customchar1', groupkey::MODE_ANY, ['id' => $secondid]);
        $second = $DB->get_record('enrol', ['id' => $secondid], '*', MUST_EXIST);

        $this->instance = $second;
        $this->assertContains('groupkey', $this->element_names($this->make_form()), 'the control: the second is open');
        keyattempts::release_all();

        $this->instance = $first;
        for ($i = 0; $i < keyattempts::LIMIT; $i++) {
            $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027']);
        }
        keyattempts::release_all();

        $this->instance = $second;
        $names = $this->element_names($this->make_form());
        $this->assertNotContains('groupkey', $names);
        $this->assertContains('groupkeylocked', $names);
    }

    /**
     * A pasted key is trimmed of the whitespace the group page never stores, and one ending in an
     * unusual space, which trim() leaves, is told apart and costs no try.
     *
     * Changes that must make it fail: comparing the untrimmed key, or counting a key with an
     * unusual space as a guess.
     *
     * @return void
     */
    public function test_a_pasted_key_is_trimmed_and_an_unusual_space_costs_no_try(): void {
        $this->accept_group_keys();

        for ($i = 0; $i < keyattempts::LIMIT; $i++) {
            $result = $this->submit_through_the_modal(['groupkey' => "Turma-B-2027\u{00A0}"]);
            $this->assertFalse($result['submitted']);
        }
        $this->assertFalse(keyattempts::locked((int) $this->course->id, (int) $this->applicant->id));
        $this->assertStringContainsString(s(get_string('groupkeyunusualspace', 'enrol_apply')), $result['html']);

        $sink = $this->redirectMessages();
        $result = $this->submit_through_the_modal(['groupkey' => "  Turma-B-2027\t"]);
        $sink->close();
        $this->assertTrue($result['submitted']);
        $this->assertStringContainsString('/course/view.php', json_decode($result['data']));
    }

    /**
     * Make the instance key-only, asking for one required field besides the key.
     *
     * @return \stdClass The keyed group.
     */
    protected function accept_only_group_keys(): \stdClass {
        $group = $this->accept_group_keys(groupkey::MODE_REQUIRED);
        $city = fields::standard_key('city');
        $this->ask_for([$city], [$city]);

        return $group;
    }

    /**
     * Read formslib's process-wide no-submit answer once, on a form that was not submitted.
     *
     * moodleform::no_submit_button_pressed() caches its first answer in a function static for the
     * whole PHP process (Q0.1). The web service consults it after a Continue to decide whether to
     * rebuild the form, so a test pressing Continue first in a process would otherwise fix it at
     * true for every later submission. Read here first, it is false for the rest of the run, which
     * is the real request's answer for every submission but a Continue; the form itself never
     * relies on it (is_continue()).
     *
     * @return void
     */
    protected function settle_the_no_submit_cache(): void {
        $this->make_form()->no_submit_button_pressed();
    }

    /**
     * Step 1 of a key-only form asks for the key alone, and a key in the query string reveals
     * nothing: only a real submission is read.
     *
     * The control is the same key posted as a submission, which builds step 2.
     *
     * Changes that must make it fail: building the rest on step 1, or reading the key from the
     * query string.
     *
     * @return void
     */
    public function test_step_one_asks_for_the_key_alone_and_reads_no_query_string(): void {
        $this->accept_only_group_keys();
        $city = fields::form_element_name(fields::standard_key('city'));

        $form = $this->make_form();
        $names = $this->element_names($form);
        $this->assertContains('groupkey', $names);
        $this->assertContains('keybuttons', $names);
        $this->assertNotContains($city, $names);
        /* Marked required, which draws the required icon and lets the browser check it before
           posting; the server refuses an empty key on its own (key_error()). */
        $mform = (new \ReflectionProperty(\moodleform::class, '_form'))->getValue($form);
        $this->assertTrue($mform->isElementRequired('groupkey'));

        $saved = [$_GET, $_POST];
        try {
            $_GET = ['instance' => $this->instance->id, 'groupkey' => 'Turma-B-2027'];
            $_POST = [];
            $names = $this->element_names(new application_form(null, ['showbuttons' => true]));
            $this->assertNotContains($city, $names, 'a key in the query string builds nothing');

            $_POST = [
                'instance' => $this->instance->id,
                'groupkey' => 'Turma-B-2027',
                'sesskey' => sesskey(),
                '_qf__enrol_apply_form_application_form' => 1,
            ];
            $names = $this->element_names(new application_form(null, ['showbuttons' => true]));
            $this->assertContains($city, $names, 'the control: the same key submitted builds step 2');
        } finally {
            [$_GET, $_POST] = $saved;
        }
    }

    /**
     * Continue with a valid key builds step 2 with no field in error, names the group and carries
     * the key trimmed; nothing is written and no try is spent.
     *
     * Changes that must make it fail: validating on Continue, or carrying the key untrimmed.
     *
     * @return void
     */
    public function test_continue_with_a_valid_key_shows_the_rest_with_no_error(): void {
        global $DB;

        $this->accept_only_group_keys();
        $this->settle_the_no_submit_cache();

        $result = $this->submit_through_the_modal(['groupkey' => ' Turma-B-2027 ', 'keycontinue' => 'Continue']);

        $this->assertFalse($result['submitted']);
        $this->assertStringContainsString('data-enrol-apply-step="2"', $result['html']);
        $this->assertStringContainsString(s(get_string('keyjoins', 'enrol_apply', 'Turma B')), $result['html']);
        $city = fields::form_element_name(fields::standard_key('city'));
        $this->assertStringContainsString('name="' . $city . '"', $result['html']);
        $this->assertStringNotContainsString(s(get_string('requiredtoapply', 'enrol_apply')), $result['html']);
        $this->assertStringNotContainsString(get_string('err_required', 'form'), $result['html']);
        $this->assertMatchesRegularExpression('/<input[^>]*name="groupkey"[^>]*value="Turma-B-2027"/', $result['html']);
        $this->assertFalse($DB->record_exists('user_enrolments', ['userid' => $this->applicant->id]));
    }

    /**
     * Continue with a wrong key stays on step 1 with the message and costs one try per press.
     *
     * Changes that must make it fail: not counting on Continue, or counting twice.
     *
     * @return void
     */
    public function test_continue_with_a_wrong_key_is_refused_and_counted_once(): void {
        $this->accept_only_group_keys();
        $this->settle_the_no_submit_cache();

        for ($i = 1; $i < keyattempts::LIMIT; $i++) {
            $result = $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027', 'keycontinue' => 'Continue']);
            $this->assertFalse(keyattempts::locked((int) $this->course->id, (int) $this->applicant->id), "after {$i}");
        }
        $this->assertStringContainsString('data-enrol-apply-step="1"', $result['html']);
        $this->assertStringContainsString(s(get_string('groupkeyinvalid_required', 'enrol_apply')), $result['html']);

        $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027', 'keycontinue' => 'Continue']);
        $this->assertTrue(keyattempts::locked((int) $this->course->id, (int) $this->applicant->id));
    }

    /**
     * Continue with a valid key and no place left stays on step 1 saying why, and costs no try.
     *
     * Changes that must make it fail: building step 2 whatever the places.
     *
     * @return void
     */
    public function test_continue_with_no_place_left_says_why_on_step_one(): void {
        global $DB;

        $this->accept_only_group_keys();
        $this->settle_the_no_submit_cache();
        $DB->set_field('enrol', 'customint4', 1, ['id' => $this->instance->id]);
        $this->instance->customint4 = 1;
        enrol_get_plugin('apply')->enrol_user($this->instance, $this->getDataGenerator()->create_user()->id);

        $result = $this->submit_through_the_modal(['groupkey' => 'Turma-B-2027', 'keycontinue' => 'Continue']);

        $this->assertStringContainsString('data-enrol-apply-step="1"', $result['html']);
        $this->assertStringContainsString(s(get_string('keynoplace', 'enrol_apply')), $result['html']);
        $this->assertFalse(keyattempts::locked((int) $this->course->id, (int) $this->applicant->id));
    }

    /**
     * Step 2, submitted, enrols; the key it carries is judged again.
     *
     * @return void
     */
    public function test_step_two_enrols(): void {
        $this->accept_group_keys(groupkey::MODE_REQUIRED);

        $sink = $this->redirectMessages();
        $result = $this->submit_through_the_modal(['groupkey' => 'Turma-B-2027']);
        $sink->close();

        $this->assertTrue($result['submitted']);
        $this->assertStringContainsString('/course/view.php', json_decode($result['data']));
        $this->assertTrue(is_enrolled(\context_course::instance($this->course->id), $this->applicant, '', true));
    }

    /**
     * On the key-only mode that sends applications for review the form asks in the same two steps,
     * offers no way out after a wrong key, says on step 2 that the application will be reviewed,
     * and submitting writes an application waiting for a decision.
     *
     * Changes that must make it fail: the steps or the required key read off required() rather than
     * mandatory(), the "without the key" box offered on this mode, or step 2 promising the group.
     *
     * @return void
     */
    public function test_a_reviewed_key_only_form_asks_in_two_steps_and_sends_for_review(): void {
        global $DB;

        $this->accept_group_keys(groupkey::MODE_REVIEW);
        $city = fields::standard_key('city');
        $this->ask_for([$city], [$city]);
        $cityname = fields::form_element_name($city);
        $this->settle_the_no_submit_cache();

        $form = $this->make_form();
        $names = $this->element_names($form);
        $this->assertContains('groupkey', $names);
        $this->assertContains('keybuttons', $names);
        $this->assertNotContains($cityname, $names);
        $mform = (new \ReflectionProperty(\moodleform::class, '_form'))->getValue($form);
        $this->assertTrue($mform->isElementRequired('groupkey'));

        $wrong = $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027']);
        $this->assertFalse($wrong['submitted']);
        $this->assertStringContainsString(get_string('groupkeyinvalid_required', 'enrol_apply'), $wrong['html']);
        $this->assertStringNotContainsString('name="withoutkey"', $wrong['html']);
        $ticked = $this->submit_through_the_modal(['groupkey' => 'Turma-Z-2027', 'withoutkey' => 1]);
        $this->assertFalse($ticked['submitted'], 'a posted "without the key" does not let a wrong key through');
        $this->assertFalse($DB->record_exists('user_enrolments', ['userid' => $this->applicant->id]));

        $next = $this->submit_through_the_modal(['groupkey' => 'Turma-B-2027', 'keycontinue' => 'Continue']);
        $this->assertStringContainsString('data-enrol-apply-step="2"', $next['html']);
        $this->assertStringContainsString(s(get_string('keyjoinsforreview', 'enrol_apply', 'Turma B')), $next['html']);
        $this->assertStringNotContainsString(s(get_string('keyjoins', 'enrol_apply', 'Turma B')), $next['html']);

        $sink = $this->redirectMessages();
        $result = $this->submit_through_the_modal([
            'groupkey' => 'Turma-B-2027',
            $cityname => 'Campinas',
            'confirm_' . $city => 1,
        ]);
        $sink->close();
        $this->assertTrue($result['submitted']);
        $this->assertStringContainsString('/enrol/apply/applied.php', json_decode($result['data']));
        $this->assertFalse(is_enrolled(\context_course::instance($this->course->id), $this->applicant, '', true));
        $record = $DB->get_record('enrol_apply_submission', ['userid' => $this->applicant->id], '*', MUST_EXIST);
        $this->assertSame(submission::KEY_FOR_REVIEW, (int) $record->keyoutcome);
    }

    /**
     * On the page transport, step 2 of the reviewed mode submits an application, not an
     * enrolment; key-only mode's step 2 keeps "Enrol me" (the control).
     *
     * Changes that must make it fail: step 2's button read off the step alone.
     *
     * @return void
     */
    public function test_step_two_of_the_reviewed_mode_submits_an_application(): void {
        global $DB;

        $this->accept_group_keys(groupkey::MODE_REVIEW);
        $saved = [$_GET, $_POST];
        try {
            $_GET = [];
            $_POST = [
                'instance' => $this->instance->id,
                'groupkey' => 'Turma-B-2027',
                'keycontinue' => 'Continue',
                'sesskey' => sesskey(),
                '_qf__enrol_apply_form_application_form' => 1,
            ];
            $html = (new application_form(null, ['showbuttons' => true]))->render();
            $this->assertStringContainsString('data-enrol-apply-step="2"', $html);
            $this->assertStringContainsString(s(get_string('submitapplication', 'enrol_apply')), $html);
            $this->assertStringNotContainsString(s(get_string('enrolme', 'core_enrol')), $html);

            $DB->set_field('enrol', 'customchar1', groupkey::MODE_REQUIRED, ['id' => $this->instance->id]);
            $html = (new application_form(null, ['showbuttons' => true]))->render();
            $this->assertStringContainsString(s(get_string('enrolme', 'core_enrol')), $html, 'the control');
        } finally {
            [$_GET, $_POST] = $saved;
        }
    }

    /**
     * The form tells the modal what step 2's submit says, from the mode: "Enrol me" where a valid
     * key enrols, "Submit application" where it sends the application for review.
     *
     * Changes that must make it fail: the attribute read off the step alone, or off the wrong
     * predicate (required() instead of admits()).
     *
     * @return void
     */
    public function test_the_form_carries_the_label_of_step_two_by_mode(): void {
        global $DB;

        $this->accept_group_keys(groupkey::MODE_REVIEW);
        $saved = [$_GET, $_POST];
        try {
            $_GET = [];
            $_POST = [
                'instance' => $this->instance->id,
                'groupkey' => 'Turma-B-2027',
                'keycontinue' => 'Continue',
                'sesskey' => sesskey(),
                '_qf__enrol_apply_form_application_form' => 1,
            ];
            $expected = [
                groupkey::MODE_REVIEW => get_string('submitapplication', 'enrol_apply'),
                groupkey::MODE_REQUIRED => get_string('enrolme', 'core_enrol'),
            ];
            foreach ($expected as $mode => $label) {
                $DB->set_field('enrol', 'customchar1', $mode, ['id' => $this->instance->id]);
                $html = (new application_form(null, []))->render();
                $this->assertStringContainsString('data-enrol-apply-step="2"', $html, $mode);
                $this->assertStringContainsString('data-enrol-apply-submit="' . s($label) . '"', $html, $mode);
            }
        } finally {
            [$_GET, $_POST] = $saved;
        }
    }

    /**
     * Without a key, the reviewed mode says to enter the key "to apply", and key-only mode keeps
     * "to enrol".
     *
     * Changes that must make it fail: the one sentence used for both modes.
     *
     * @return void
     */
    public function test_a_missing_key_is_worded_by_what_the_key_does(): void {
        global $DB;

        $this->accept_group_keys(groupkey::MODE_REVIEW);
        $empty = $this->submit_through_the_modal([]);
        $this->assertFalse($empty['submitted']);
        $this->assertStringContainsString(get_string('groupkeyrequired_review', 'enrol_apply'), $empty['html']);
        $this->assertStringNotContainsString(get_string('groupkeyrequired', 'enrol_apply'), $empty['html']);

        $DB->set_field('enrol', 'customchar1', groupkey::MODE_REQUIRED, ['id' => $this->instance->id]);
        $empty = $this->submit_through_the_modal([]);
        $this->assertStringContainsString(get_string('groupkeyrequired', 'enrol_apply'), $empty['html'], 'the control');
        $this->assertStringNotContainsString(get_string('groupkeyrequired_review', 'enrol_apply'), $empty['html']);
    }

    /**
     * Ask for a municipality field, required or not, and return its key.
     *
     * @param bool $required Whether the instance requires it.
     * @param array $extra Further {user_info_field} columns.
     * @return string The field key.
     */
    protected function ask_for_a_municipality(bool $required = false, array $extra = []): string {
        $field = $this->create_municipality_field('cidade', $extra);
        $key = fields::custom_key((int) $field->id);
        $this->ask_for([$key], $required ? [$key] : []);

        return $key;
    }

    /**
     * A custom field is drawn by its own type, not as a text box over its stored column.
     *
     * @return void
     */
    public function test_a_custom_field_is_drawn_by_its_own_type(): void {
        $key = $this->ask_for_a_municipality();
        $mform = (new \ReflectionProperty(\moodleform::class, '_form'))->getValue($this->make_form());

        $this->assertSame('hidden', $mform->getElementType('profile_field_cidade'));
        $this->assertSame('select', $mform->getElementType('profile_field_cidade_uf'));
        $this->assertSame('select', $mform->getElementType('profile_field_cidade_municipio'));
        $this->assertTrue($mform->elementExists('confirm_' . $key));
    }

    /**
     * The form opens on the applicant's stored municipality, in the type's own elements.
     *
     * @return void
     */
    public function test_a_custom_field_is_filled_by_its_own_type(): void {
        $this->ask_for_a_municipality();
        $field = profile_get_custom_field_data_by_shortname('cidade');
        $json = $this->municipality_json('SP', self::$saopaulo, 'São Paulo');
        $this->store_profile_value($field, (int) $this->applicant->id, $json);
        $form = $this->make_form();

        $form->set_data_for_dynamic_submission();

        $mform = (new \ReflectionProperty(\moodleform::class, '_form'))->getValue($form);
        $this->assertSame(['SP'], $mform->getElementValue('profile_field_cidade_uf'));
    }

    /**
     * A locked custom field shows what its type says, never the JSON behind it.
     *
     * @return void
     */
    public function test_a_locked_custom_field_shows_what_its_type_says(): void {
        $key = $this->ask_for_a_municipality(false, ['locked' => 1]);
        $field = profile_get_custom_field_data_by_shortname('cidade');
        $json = $this->municipality_json('MG', self::$belohorizonte, 'Belo Horizonte');
        $this->store_profile_value($field, (int) $this->applicant->id, $json);

        $mform = (new \ReflectionProperty(\moodleform::class, '_form'))->getValue($this->make_form());
        $html = $mform->getElement('locked_' . $key)->toHtml();

        $this->assertStringContainsString('MG / Belo Horizonte', $html);
        $this->assertStringNotContainsString('codmunicipio', $html);
    }

    /**
     * Submitted through the modal, a municipality reaches the snapshot as its name.
     *
     * The modal's request carries the form inside one formdata string, so the type's own read of
     * its selects with optional_param() finds nothing unless customfield puts them there.
     *
     * @return void
     */
    public function test_the_modal_snapshots_a_municipality_as_its_name(): void {
        global $DB;

        $key = $this->ask_for_a_municipality(true);

        $sink = $this->redirectMessages();
        $result = $this->submit_through_the_modal([
            'profile_field_cidade' => 1,
            'profile_field_cidade_uf' => 'MG',
            'profile_field_cidade_municipio' => self::$belohorizonte,
            'confirm_' . $key => 1,
        ]);
        $sink->close();

        $this->assertTrue($result['submitted']);
        $submissionid = (int) $DB->get_field('enrol_apply_submission', 'id', [
            'userid' => $this->applicant->id,
            'enrolid' => $this->instance->id,
        ]);
        $this->assertSame([[
            'key' => $key,
            'label' => 'Cidade',
            'value' => 'MG / Belo Horizonte',
        ]], submission::read_snapshot($submissionid));
    }

    /**
     * A required municipality left unchosen is refused, by the type's own rules on its selects.
     *
     * @return void
     */
    public function test_a_required_municipality_left_unchosen_is_refused(): void {
        global $DB;

        $key = $this->ask_for_a_municipality(true);

        $result = $this->submit_through_the_modal([
            'profile_field_cidade' => 1,
            'profile_field_cidade_uf' => '',
            'profile_field_cidade_municipio' => '',
            'confirm_' . $key => 1,
        ]);

        $this->assertFalse($result['submitted']);
        $this->assertFalse($DB->record_exists('user_enrolments', ['userid' => $this->applicant->id]));
    }

    /**
     * The required error is never put on a type's hidden element, where nobody would see it.
     *
     * The type marks its visible selects required itself; an error on its hidden input would
     * keep the form from submitting with nothing on screen to say why.
     *
     * @return void
     */
    public function test_a_required_error_never_lands_on_a_hidden_element(): void {
        $key = $this->ask_for_a_municipality(true);

        $errors = $this->make_form()->validation([
            'profile_field_cidade' => 1,
            'profile_field_cidade_uf' => '',
            'profile_field_cidade_municipio' => '',
            'confirm_' . $key => 1,
        ], []);

        $this->assertArrayNotHasKey('profile_field_cidade', $errors);
    }

    /**
     * A municipality outside the states the field allows is refused by the type's own validation.
     *
     * @return void
     */
    public function test_the_types_own_validation_runs(): void {
        $key = $this->ask_for_a_municipality(false, ['param1' => 'SP']);

        $errors = $this->make_form()->validation([
            'profile_field_cidade' => 1,
            'profile_field_cidade_uf' => 'MG',
            'profile_field_cidade_municipio' => self::$belohorizonte,
            'confirm_' . $key => 1,
        ], []);

        $this->assertArrayHasKey('profile_field_cidade_uf', $errors);
    }
}
