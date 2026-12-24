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
 * Enrolment upon approval plugin.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @copyright  emeneo.com (http://emeneo.com/)
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @author     emeneo.com (http://emeneo.com/)
 * @author     Johannes Burk <johannes.burk@sudile.com>
 */

/**
 * Applicant is on the waiting list, so the enrolment is not active.
 *
 * Stored in user_enrolments.status. Core only defines ENROL_USER_ACTIVE (0) and
 * ENROL_USER_SUSPENDED (1); every core check treats "status != ENROL_USER_ACTIVE"
 * as "no access", so this extra value is inert to core and only this plugin
 * distinguishes it from a plain pending application.
 */
define('ENROL_APPLY_USER_WAIT', 2);

/**
 * The plugin version whose upgrade step created enrol_apply_options, enrol_apply_offer and
 * enrol_apply_submission.chosengroupid.
 *
 * Code already serving a site does not wait for its upgrade: between a deploy and the upgrade a
 * node runs this code against the old schema, and core blocks no page for a pending plugin
 * upgrade. What touches that schema from a path that existed before it asks
 * {@see enrol_apply_plugin::options_schema_ready()} first.
 */
define('ENROL_APPLY_OPTIONS_SCHEMA', 2026111900);

/**
 * The plugin version whose upgrade step created enrol_apply_submission.timefirstdecided.
 *
 * The same window as {@see ENROL_APPLY_OPTIONS_SCHEMA}: what reads or writes the column from a
 * path that existed before it asks {@see enrol_apply_plugin::first_response_schema_ready()}.
 */
define('ENROL_APPLY_FIRST_RESPONSE_SCHEMA', 2026112101);

/**
 * Enrolment upon approval plugin implementation.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @copyright  emeneo.com (http://emeneo.com/)
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class enrol_apply_plugin extends enrol_plugin {
    /** @var int Seconds a decision waits for another request deciding the same application, before it is skipped. */
    protected const DECISION_LOCK_TIMEOUT = 5;

    /**
     * Whether an unfiltered manager has already been offered the participants-page bulk menu.
     *
     * @var bool
     */
    protected $bulkmenuoffered = false;

    /** @var stdClass|null Cached enroller user record, see get_enroller(). */
    protected $lasternoller = null;

    /** @var int Instance id the cached enroller in $lasternoller belongs to. */
    protected $lasternollerinstanceid = 0;

    /** @var int[] User enrolment ids the last decision left alone because their lock did not come, see get_busy_enrolment_ids(). */
    protected $busyids = [];

    /** @var bool Whether a decision lock did not come in time, after which this object waits for none. */
    protected $lockmissed = false;

    /** @var int[] User enrolment ids the last confirm_enrolment() call decided, see get_confirmed_enrolment_ids(). */
    protected $confirmedids = [];

    /** @var \core\lock\lock|null The method's admission lock while submit_application() holds it for a capped method. */
    protected $instancelock = null;

    /**
     * Add new instance of enrol plugin with default settings.
     *
     * @param stdClass $course Course to add the instance to.
     * @return int Id of the new instance.
     */
    public function add_default_instance($course) {
        $fields = $this->get_instance_defaults();
        return $this->add_instance($course, $fields);
    }

    /**
     * Add a new instance, completing every field the caller left out from get_instance_defaults().
     *
     * Core's generic enrol/editinstance.php?type=apply builds no form of this plugin's and hands over
     * id, courseid, type and returnurl alone, which left every setting of the new method NULL. A field
     * the caller gives is kept as given, null included: edit.php, restore_instance() and
     * add_default_instance() pass every field and are unchanged by this. The status is not completed:
     * core's add_instance() makes a new method enabled, which is what that page means by adding one,
     * where the status default is for methods added to new courses ({@see add_default_instance()}).
     *
     * @param stdClass $course Course to add the instance to.
     * @param array|null $fields Instance fields.
     * @return int Id of the new instance.
     */
    public function add_instance($course, ?array $fields = null) {
        $defaults = $this->get_instance_defaults();
        unset($defaults['status']);

        return parent::add_instance($course, (array) $fields + $defaults);
    }

    /**
     * Users holding the unenrol capability may unenrol other users manually.
     *
     * @param stdClass $instance Course enrol instance.
     * @return bool Always true.
     */
    public function allow_unenrol(stdClass $instance) {
        return true;
    }

    /**
     * Whether this user enrolment may be unenrolled, refusing a pending application outside the
     * acting user's groups.
     *
     * Core asks here before it offers or runs the unenrol screen (enrol/unenroluser.php), the
     * participants page's icon and its AJAX route. Unenrolling a pending application is a
     * refusal by another name, so a decider narrowed by separate groups
     * ({@see \enrol_apply\local\groupscope}) gets false for an application that is not theirs
     * to decide, keyless ones included. Only holders of enrol/apply:unenrol in the course are
     * judged, as the edit-enrolment hook judges only holders of enrol/apply:manage
     * ({@see \enrol_apply\hook_callbacks}): core requires that capability on every one of
     * these routes, and the others (a cron run, a script, the applicant) are not deciders. An
     * active enrolment is core's business: the participants page already limits a
     * separate-groups teacher to the members of their groups. Every other answer is the
     * parent's.
     *
     * @param stdClass $instance Course enrol instance.
     * @param stdClass $ue The user enrolment row.
     * @return bool False for a narrowed actor and a pending application outside their groups.
     */
    public function allow_unenrol_user(stdClass $instance, stdClass $ue) {
        global $USER;

        $allowed = parent::allow_unenrol_user($instance, $ue);
        if (!$allowed || !\enrol_apply\local\queue::is_awaiting_decision($ue)) {
            return $allowed;
        }

        $context = context_course::instance((int) $instance->courseid, IGNORE_MISSING);
        if (!$context || !has_capability('enrol/apply:unenrol', $context)) {
            return $allowed;
        }

        return \enrol_apply\local\groupscope::allows((int) $instance->courseid, (int) $ue->id, (int) $USER->id);
    }

    /**
     * Roles assigned by this plugin may be tweaked afterwards.
     *
     * @return bool Always false.
     */
    public function roles_protected() {
        return false;
    }

    /**
     * The instance's name, or the name of what it does when the teacher gave it none.
     *
     * An unnamed key-only instance is not called after the plugin ("Course enrol confirmation"),
     * which promises a confirmation nobody gives there. The key-only mode that sends applications
     * for review has a name of its own, which says both that a key is needed and that somebody
     * decides. A name the teacher typed always wins.
     *
     * @param stdClass $instance Course enrol instance.
     * @return string The name: a typed one escaped by format_string(), as core's own method returns
     *     it, or a language string.
     */
    public function get_instance_name($instance) {
        if (empty($instance->name) && \enrol_apply\local\groupkey::required($instance)) {
            return get_string('pluginname_keyonly', 'enrol_apply');
        }
        if (empty($instance->name) && \enrol_apply\local\groupkey::mandatory($instance)) {
            return get_string('pluginname_keyreview', 'enrol_apply');
        }

        return parent::get_instance_name($instance);
    }

    /**
     * Check whether the given instance currently accepts applications from a user.
     *
     * The whole eligibility predicate lives here, not in enrol_page_hook(), because the hook
     * is only one of its callers. enrol_page_hook() renders the refusal raw in a core
     * notification, so every refusal is a language string with no user-controlled detail.
     *
     * The applicant defaults to the current user, the contract plugins outside this
     * repository rely on when they reach this method through is_callable() with one argument.
     * submit_application() passes its own $userid, because the cohort clause and the lock below
     * are the restrictions that ask about a person rather than about the instance.
     *
     * The lock (docs/design/applicant-group-choice.md, C-D29): a learner method refuses somebody
     * who applied to take part in the same course in a deciding role, see
     * {@see holds_deciding_application()}. The other order stays open on purpose (C-D5): a deciding
     * method admits an applicant already enrolled as a learner, and the decider sees that enrolment.
     *
     * @param stdClass $instance Course enrol instance.
     * @param int|null $userid Applicant to judge, or null for the current user.
     * @return bool|string True when applications are accepted, otherwise the reason to show the user.
     */
    public function allow_apply(stdClass $instance, ?int $userid = null) {
        global $CFG, $DB, $USER;

        $userid = $userid ?? (int) $USER->id;

        if ($instance->status != ENROL_INSTANCE_ENABLED) {
            return get_string('cantenrol', 'enrol_apply');
        }
        if (!$instance->customint6) {
            // New enrolments are not allowed on this instance.
            return get_string('cantenrol', 'enrol_apply');
        }

        $now = time();
        $startdate = (int) ($instance->enrolstartdate ?? 0);
        if ($startdate > 0 && $startdate > $now) {
            return get_string('canntenrolearly', 'enrol_apply', userdate($startdate));
        }
        $enddate = (int) ($instance->enrolenddate ?? 0);
        if ($enddate > 0 && $enddate < $now) {
            return get_string('canntenrollate', 'enrol_apply', userdate($enddate));
        }

        $cohortid = (int) ($instance->customint5 ?? 0);
        if ($cohortid < 0) {
            /* The sentinel restore_instance() writes when a restricted instance lands on
               another site: there WAS a restriction and this site cannot honour it. Reading
               it as "no restriction" would fail open and defeat the sentinel entirely. */
            return get_string('cohortunresolved', 'enrol_apply');
        }
        if ($cohortid > 0) {
            require_once($CFG->dirroot . '/cohort/lib.php');

            /* Read the cohort with a plain get_record() rather than cohort_get_cohort(): that
               helper refuses a hidden cohort to anybody without moodle/cohort:view, which an
               applicant does not hold, and would turn the restriction into "unresolved". Only
               the existence of the row is used - see the refusal below. */
            $cohort = $DB->get_record('cohort', ['id' => $cohortid], 'id');
            if (!$cohort) {
                // The cohort was deleted. Fail closed, and with a string the caller can render.
                return get_string('cohortunresolved', 'enrol_apply');
            }
            if (!cohort_is_member($cohortid, $userid)) {
                /* Unlike enrol_self's 'cohortnonmemberinfo', the refusal does not name the
                   cohort: it is shown to any authenticated non-member, and a cohort's name can
                   itself be sensitive. The applicant still learns that the course is
                   restricted, which is what they can act on. */
                return get_string('cohortnonmemberinfo', 'enrol_apply');
            }
        }

        /* Last, because it reads every apply method of the course. The refusal names neither the
           other method nor its role: like the cohort refusal, it is a fixed sentence. */
        if (
            !\enrol_apply\local\decidingrole::method_decides($instance)
            && $this->holds_deciding_application($instance, $userid)
        ) {
            return get_string('applydecidingelsewhere', 'enrol_apply');
        }

        return true;
    }

    /**
     * Whether a user holds, in this method's course, an application or an enrolment through a deciding method.
     *
     * Another apply method of the same course whose role on approval decides
     * ({@see \enrol_apply\local\decidingrole::method_decides()}), where the user has an application
     * awaiting a decision (pending or deferred, {@see \enrol_apply\local\queue::is_awaiting_decision()},
     * the queue's own predicate) or an active enrolment that has not ended. Read from the rows the
     * applications and approvals wrote, whatever the methods' status: a deciding method switched off
     * after approving its moderators still recorded that they applied as moderators, so the lock
     * holds (fail closed). An application cancelled or an enrolment ended lifts it, as either leaves
     * nothing awaiting and nothing active.
     *
     * @param stdClass $instance The method being applied to.
     * @param int $userid The applicant.
     * @return bool True when the user applied to take part in the course in a deciding role.
     */
    protected function holds_deciding_application(stdClass $instance, int $userid): bool {
        global $DB;

        $rows = $DB->get_records_sql(
            "SELECT ue.id, ue.status, ue.timeend, e.id AS enrolid, e.courseid, e.roleid
               FROM {user_enrolments} ue
               JOIN {enrol} e ON e.id = ue.enrolid
              WHERE e.courseid = :courseid
                AND e.enrol = :apply
                AND e.id <> :self
                AND ue.userid = :userid",
            [
                'courseid' => (int) $instance->courseid,
                'apply' => 'apply',
                'self' => (int) ($instance->id ?? 0),
                'userid' => $userid,
            ]
        );

        $now = time();
        $context = context_course::instance((int) $instance->courseid);
        foreach ($rows as $row) {
            $timeend = (int) $row->timeend;
            $active = (int) $row->status === ENROL_USER_ACTIVE && ($timeend === 0 || $timeend > $now);
            if ($active) {
                /* An approval records the role it gave, which a decider may have chosen against the
                   method's own (and the method's role may have been edited since): the recorded
                   assignment is the fact, not the method's setting. */
                $roles = \enrol_apply\local\decidingrole::roles((int) $instance->courseid);
                if ($roles) {
                    [$insql, $params] = $DB->get_in_or_equal($roles, SQL_PARAMS_NAMED, 'deciding');
                    $stamped = $DB->record_exists_select(
                        'role_assignments',
                        "userid = :userid AND contextid = :contextid AND component = :component
                         AND itemid = :itemid AND roleid {$insql}",
                        $params + [
                            'userid' => $userid,
                            'contextid' => $context->id,
                            'component' => 'enrol_apply',
                            'itemid' => (int) $row->enrolid,
                        ]
                    );
                    if ($stamped) {
                        return true;
                    }
                }
            } else if (
                \enrol_apply\local\queue::is_awaiting_decision($row)
                && \enrol_apply\local\decidingrole::method_decides($row)
            ) {
                // A pending application has no role yet: the method's role is what it applies for.
                return true;
            }
        }

        return false;
    }

    /**
     * Whether this method's card is hidden from a user on the course enrolment page (C-D25, G-b).
     *
     * True when the method's "Hide this card from people outside the cohort" option is on
     * ({@see \enrol_apply\local\instanceoptions}, hidecard), the method restricts applications to a
     * cohort (customint5 non-zero, the -1 sentinel a cross-site restore writes included) and the
     * user is not a member of it. A visitor (null) is a member of no cohort. The sentinel and a
     * cohort deleted since have no members, so the card stays hidden there, as allow_apply()
     * refuses everybody.
     *
     * Public and kept stable for theme_dimensions (stage T1), which calls it through is_callable()
     * to leave such a method out of a visitor's offers; an older build without it keeps the card
     * advertised there. The option reads its default (off) before the upgrade that creates it has
     * run, so the answer is false there.
     *
     * @param stdClass $instance The {enrol} record of an apply method.
     * @param int|null $userid The viewer, or null for a visitor who is not logged in.
     * @return bool True when the card is hidden from this user.
     */
    public function hides_card_from(stdClass $instance, ?int $userid): bool {
        global $CFG, $DB;

        $cohortid = (int) ($instance->customint5 ?? 0);
        if ($cohortid === 0 || empty($instance->id)) {
            return false;
        }
        if ((int) \enrol_apply\local\instanceoptions::get((int) $instance->id)->hidecard !== 1) {
            return false;
        }

        require_once($CFG->dirroot . '/cohort/lib.php');

        /* A visitor is a member of nothing. The -1 sentinel names no cohort and a deleted cohort has
           no row, so neither has a member. */
        return $userid === null
            || !$DB->record_exists('cohort', ['id' => $cohortid])
            || !cohort_is_member($cohortid, $userid);
    }

    /**
     * Users holding the manage capability may tweak period and status.
     *
     * @param stdClass $instance Course enrol instance.
     * @return bool Always true.
     */
    public function allow_manage(stdClass $instance) {
        return true;
    }

    /**
     * Returns link to the page used to add a new instance of this plugin to a course.
     *
     * Multiple instances are supported.
     *
     * @param int $courseid Course id.
     * @return moodle_url|null Page url, or null when the user may not add an instance.
     */
    public function get_newinstance_link($courseid) {
        $context = context_course::instance($courseid, MUST_EXIST);

        if (
            !\enrol_apply\local\groupscope::holds_in_course('moodle/course:enrolconfig', $context)
            || !\enrol_apply\local\groupscope::holds_in_course('enrol/apply:config', $context)
        ) {
            return null;
        }
        return new moodle_url('/enrol/apply/edit.php', ['courseid' => $courseid]);
    }

    /**
     * Render this method's card on the course enrolment page.
     *
     * One short card per enrolment method, and a button that opens the application form -
     * in a modal where JavaScript is available, and on a page of its own where it is not.
     * The form is not rendered inline because two apply instances on one page would emit
     * every profile element twice, duplicating their ids.
     *
     * @param stdClass $instance Course enrol instance.
     * @return string|null Rendered markup, or null for a guest and for a user the card is hidden
     *     from ({@see hides_card_from()}).
     */
    public function enrol_page_hook(stdClass $instance) {
        global $DB, $OUTPUT, $PAGE, $USER;

        if (isguestuser()) {
            // Guests can not apply.
            return null;
        }

        $title = $this->get_instance_name($instance);
        $buttonurl = null;
        $buttonattrs = [];

        /* The applicant's own row is tested before allow_apply(): once a method stops accepting
           applications (window closed, instance disabled, cohort changed), somebody who already
           applied must be told about their application, not "Enrolment is disabled or
           inactive". IGNORE_MULTIPLE is defensive; {user_enrolments} is unique on
           (enrolid, userid). */
        $ownrow = $DB->get_record(
            'user_enrolments',
            ['userid' => $USER->id, 'enrolid' => $instance->id],
            'id, status, timeend',
            IGNORE_MULTIPLE
        );

        /* A card hidden from people outside the method's cohort (C-D25) is not shown to them at
           all. Somebody with a row of their own always sees it: it tells them about their
           application, whoever they are now. */
        if (!$ownrow && $this->hides_card_from($instance, (int) $USER->id)) {
            return null;
        }

        $notifytype = \core\output\notification::NOTIFY_INFO;
        $allowapply = $ownrow ? true : $this->allow_apply($instance);

        if ($ownrow) {
            /* \enrol_apply\local\applicantstate describes the row, shared with applied.php and
               the application form so the three surfaces agree. Access is asked of core rather
               than assumed false, although enrol/index.php redirects an actively enrolled user
               before this panel is shown. */
            $state = \enrol_apply\local\applicantstate::describe(
                $ownrow,
                is_enrolled(context_course::instance($instance->courseid), $USER, '', true)
            );
            $body = $state['message'];
            $notifytype = $state['type'];
        } else if ($allowapply !== true) {
            $body = $allowapply;
        } else if (\enrol_apply\local\capacity::applications_closed($instance)) {
            $body = get_string('maxenrolledreached', 'enrol_apply');
        } else {
            $keyonly = \enrol_apply\local\groupkey::mandatory($instance);
            if ($keyonly) {
                // Said before any form, so nobody without a key fills one in to find out.
                $body = get_string('keyonlycard', 'enrol_apply');
            } else {
                $body = get_string('youwillchecknddetails', 'enrol_apply');
                /* Appended rather than merged into that string, so a site that customised it
                   keeps its wording; and only where a key can count, so nobody is told about a
                   key that the method would ignore. */
                if (\enrol_apply\local\groupkey::enabled($instance)) {
                    $body .= ' ' . get_string('groupkeyoffered', 'enrol_apply');
                }
            }
            /* The href is the no-JavaScript transport and is a real destination, not a
               placeholder: the AMD module below intercepts the click only when it loads. */
            $buttonurl = new moodle_url('/enrol/apply/apply.php', ['instance' => $instance->id]);
            $buttonattrs = [
                'data-id' => $instance->courseid,
                'data-instance' => $instance->id,
                'data-form' => \enrol_apply\form\application_form::class,
                'data-title' => $title,
            ];
            $buttonlabel = match (true) {
                \enrol_apply\local\groupkey::required($instance) => get_string('enrolwithkey', 'enrol_apply'),
                // A valid key sends this application for review: the button promises no enrolment.
                $keyonly => get_string('applywithkey', 'enrol_apply'),
                default => get_string('startapplication', 'enrol_apply'),
            };
            $PAGE->requires->js_call_amd('enrol_apply/enrol_page', 'init', [$instance->id]);
        }

        $notification = new \core\output\notification($body, $notifytype, false);
        $notification->set_extra_classes(['mb-0']);

        $page = new \core_enrol\output\enrol_page(
            instance: $instance,
            header: $title,
            body: $OUTPUT->render($notification),
            buttons: $buttonurl ? [new single_button(
                $buttonurl,
                $buttonlabel,
                'get',
                single_button::BUTTON_PRIMARY,
                $buttonattrs
            )] : []
        );

        return $OUTPUT->render($page);
    }

    /**
     * Record a new enrolment application for the given user.
     *
     * The enrolment is created suspended: the applicant gains no course access until
     * a manager confirms it through confirm_enrolment().
     *
     * The enrolment period does not start here; confirm_enrolment() stamps it on approval.
     * The clock should not run while the applicant has no access, and a timeend on a pending
     * row is dangerous: with expiredaction set to "unenrol", process_expirations() unenrols
     * every row with timeend > 0 AND timeend < now whatever its status, so an application
     * nobody reviewed in time would be deleted instead of decided.
     *
     * The group key route (submit_application()) passes what the key did, which the record keeps.
     * An admission by key is not an application waiting for anybody, so the managers get the
     * informational notice instead (G8), with its own subject and no link to the queue.
     *
     * Either notice is queued, never sent from here: it goes to everybody who decides, one message
     * each, and the applicant would wait for all of them under the submission locks. The task reads
     * everything back from the record ({@see self::notify_new_application()}), and being a row it
     * rolls back with admit()'s transaction.
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $userid Applicant user id.
     * @param stdClass $data Submitted application form data.
     * @param int $keygroupid Group whose key was presented and resolved, 0 for none.
     * @param int $keyoutcome One of the submission::KEY_ constants.
     * @param int $chosengroupid Group the applicant chose, as groupchoice::resolve() judged it; 0 for none.
     * @return array The user enrolment id and the record id, under 'userenrolmentid' and 'submissionid'.
     */
    protected function apply(
        $instance,
        $userid,
        $data,
        int $keygroupid = 0,
        int $keyoutcome = \enrol_apply\local\submission::KEY_NONE,
        int $chosengroupid = 0
    ): array {
        global $DB;

        /* No role: complete_approval() assigns it on approval. A role held while pending would
           let the applicant pass has_capability() in the course and appear in
           get_users_by_capability(), neither of which checks the enrolment status.

           null rather than 0: enrol_user() treats both as "no role", but the
           after_user_enrolled hook publishes the value as a nullable int. */
        $this->enrol_user($instance, $userid, null, 0, 0, ENROL_USER_SUSPENDED);

        $userenrolment = $DB->get_record(
            'user_enrolments',
            ['userid' => $userid, 'enrolid' => $instance->id],
            'id',
            MUST_EXIST
        );

        $applicationinfo = new stdClass();
        $applicationinfo->userenrolmentid = $userenrolment->id;
        $applicationinfo->comment = isset($data->applydescription) ? $data->applydescription : '';
        $DB->insert_record('enrol_apply_applicationinfo', $applicationinfo);

        /* The durable record of the same application. It is a second row rather than a
           column on the one above because that one is deleted the moment a decision is
           taken - on approval, on cancellation and in unenrol_user() - and a snapshot there
           would self-destruct exactly when it acquires audit value. */
        $submissionid = \enrol_apply\local\submission::create(
            $instance,
            $userid,
            (int) $userenrolment->id,
            $data,
            $keygroupid,
            $keyoutcome,
            $chosengroupid
        );

        $admitted = $keyoutcome === \enrol_apply\local\submission::KEY_ADMITTED;
        if (!$admitted || \enrol_apply\local\groupkey::announces_admissions($instance)) {
            $task = new \enrol_apply\task\notify_application();
            $task->set_component('enrol_apply');
            $task->set_custom_data(['submissionid' => $submissionid]);
            \core\task\manager::queue_adhoc_task($task);
        }

        return ['userenrolmentid' => (int) $userenrolment->id, 'submissionid' => $submissionid];
    }

    /**
     * Whether this instance has reached its applicant limit (customint3).
     *
     * Delegates to \enrol_apply\local\capacity::applications_closed() and exists for callers
     * outside this plugin, such as local_dimensions, local_unlistedcourses and
     * a site theme. For them enrol_apply is an optional dependency, so they
     * guard a method on the plugin object with is_callable() rather than naming a class in
     * this plugin's namespace. Renaming it silently sends them back to their own counts.
     *
     * @param stdClass $instance Course enrol instance.
     * @return bool True when no further application may be made.
     */
    public function is_full(stdClass $instance) {
        return \enrol_apply\local\capacity::applications_closed($instance);
    }

    /**
     * Submit an application, serialised so that two tabs cannot both get through.
     *
     * Without the lock, two simultaneous submissions would both pass the form's already-applied
     * check and reach apply(): the second insert would fail on the foreign-unique key of
     * enrol_apply_applicationinfo with a database error.
     *
     * The lock is per instance and per user, so two people applying at once never wait on
     * each other, and it does NOT cover the customint3 applicant limit: two different people
     * would both read the last place free. A second lock, per course and user, keeps one person's
     * applications to two methods of a course apart, because the lock of C-D29 in allow_apply()
     * reads the other methods: the first lock is always taken first. A third, the instance's
     * admission lock, is taken only when the method has an applicant limit, after the other two,
     * and held through the cap check and the write, so applicants of a capped method are
     * serialised on it and the limit holds.
     *
     * The three outcomes are distinguished because two of them need opposite treatment: an
     * application that was already there is benign, while a refusal has to be explained. See
     * \enrol_apply\local\application_result.
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $userid Applicant user id.
     * @param stdClass $data Submitted application form data.
     * @return \enrol_apply\local\application_result What this call did, and why if it refused.
     */
    public function submit_application($instance, $userid, $data) {
        global $DB;

        $factory = \core\lock\lock_config::get_lock_factory('enrol_apply_submit');
        $lock = $factory->get_lock($instance->id . '_' . $userid, 10);
        if (!$lock) {
            /* Another request for the same applicant and instance holds the lock. Reported as
               "already applied" rather than refused: that request almost certainly writes the
               application, and applied.php's own gate covers the case where it did not. */
            return \enrol_apply\local\application_result::already_applied();
        }

        /* The second lock, on the course and the applicant (C-D29). The first is per method, so an
           application to a deciding method and one to a learner method of the same course, sent
           together, would each pass allow_apply()'s lock before either is written. Held around
           the check and the write, and always taken after the first, so two requests never wait
           on each other in opposite orders. Not obtained, nothing is written: another application
           of the same person to this course is being written, and this one is refused until it
           has been. */
        $courselock = \core\lock\lock_config::get_lock_factory('enrol_apply_course')
            ->get_lock((int) $instance->courseid . '_' . (int) $userid, 10);
        if (!$courselock) {
            $lock->release();
            return \enrol_apply\local\application_result::refused(get_string('applycourselocked', 'enrol_apply'));
        }

        try {
            /* The method as it is now: the caller's object may be older than the time the locks took
               to obtain, and the limit, the window and the status are decided on this copy. */
            $instance = $DB->get_record('enrol', ['id' => (int) $instance->id, 'enrol' => 'apply'], '*', MUST_EXIST);

            if (\enrol_apply\local\capacity::applicant_limit($instance) > 0) {
                /* The applicant limit counts rows across every applicant, which no per-user lock
                   orders: the same lock a key admission takes, so the two never count apart.
                   Not obtained, nothing is written. */
                $this->instancelock = \core\lock\lock_config::get_lock_factory('enrol_apply_keyadmission')
                    ->get_lock('instance_' . (int) $instance->id, 10);
                if (!$this->instancelock) {
                    return \enrol_apply\local\application_result::refused(
                        get_string('applylimitlocked', 'enrol_apply')
                    );
                }
            }

            /* The eligibility predicate on the write path, inside the lock beside the duplicate
               and cap checks, so callers other than the form (a task, a web service, an
               import) cannot bypass the instance status, the new-applications flag, the
               enrolment window or the cohort restriction. The form already re-runs
               application_form::require_may_apply() on the submit request in both transports,
               so for the form this only closes the gap between that check and the write.

               The applicant is passed explicitly: given no user, allow_apply() judges $USER,
               and the cohort clause would then test the operator's membership
               (test_the_write_door_refuses_an_applicant_outside_the_cohort).

               `!== true` because the return is bool|string: anything but exactly true fails
               closed. */
            $allowapply = $this->allow_apply($instance, (int) $userid);
            if ($allowapply !== true) {
                /* The applicant is told the reason allow_apply() gave; enrol_page_hook() already
                   shows those strings to any authenticated non-member. A non-string refusal
                   falls back to a generic string, because refused() rejects an empty reason. */
                return \enrol_apply\local\application_result::refused(
                    is_string($allowapply) ? $allowapply : get_string('cantenrol', 'enrol_apply')
                );
            }

            if ($DB->record_exists('user_enrolments', ['userid' => $userid, 'enrolid' => $instance->id])) {
                return \enrol_apply\local\application_result::already_applied();
            }
            if (\enrol_apply\local\capacity::applications_closed($instance)) {
                /* No placeholder: the limit is competitive information an applicant cannot act
                   on. */
                return \enrol_apply\local\application_result::refused(
                    get_string('maxenrolledreached', 'enrol_apply')
                );
            }

            return $this->apply_or_admit($instance, (int) $userid, $data);
        } finally {
            if ($this->instancelock) {
                $this->instancelock->release();
                $this->instancelock = null;
            }
            $courselock->release();
            $lock->release();
        }
    }

    /**
     * Write the application, admitting it at once when it carries a valid group enrolment key.
     *
     * Runs inside submit_application()'s lock, after every eligibility check, so a key replaces
     * the DECISION and nothing else: the window, the cohort, "new enrolments" and the applicant
     * limit have already refused a key holder like anybody else.
     *
     * The key is resolved here, from the database, and never taken from what the form decided
     * about it: a key rotated, a group deleted or the option switched off after the form was
     * validated sends the applicant to the queue instead of admitting them on a stale fact. A
     * ticked "without the key" ignores whatever key was posted with it, because the page
     * transport, which has no JavaScript to disable the field, posts both.
     *
     * A valid key admits only while the method has a place (customint4) and, with
     * local_groupdist installed, every group the admission would join has a seat. Both are
     * checked and taken under lock_admission(), because the lock this runs under is per
     * applicant: two key holders racing for the last seat would otherwise both see it free (the
     * race was reproduced, docs/design/group-enrolment-key.md K0.5), and the same for the last
     * place. Whatever stops an admission leaves an ordinary application waiting for a decision,
     * recorded with why.
     *
     * Where a key is mandatory (groupkey::mandatory()) an application without a valid one is
     * refused, before anything is written: no enrolment, no record, no answers, no message.
     * "Without the key" means nothing there, so a key posted with it still counts, and its absence
     * refuses. On the key-only mode that admits (groupkey::required()) there is nobody to decide,
     * so every route a valid key cannot finish is refused the same way; on the one that does not
     * admit (groupkey::admits()), a valid key writes an application for review instead
     * (apply_for_review()).
     *
     * A valid key wins over a chosen group (C-D5): every route the key decides records the key's
     * group and ignores the chosen one, which only an application no key decides judges and
     * records (apply_without_key()).
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $userid Applicant user id.
     * @param stdClass $data Submitted application form data.
     * @return \enrol_apply\local\application_result What was written, or why nothing was.
     */
    protected function apply_or_admit(stdClass $instance, int $userid, stdClass $data) {
        global $DB;

        $mandatory = \enrol_apply\local\groupkey::mandatory($instance);

        // Only a string is a key; anything else a caller posts counts as none.
        $posted = (isset($data->groupkey) && is_string($data->groupkey)) ? $data->groupkey : '';
        $keygroupid = ($mandatory || empty($data->withoutkey))
            ? \enrol_apply\local\groupkey::resolve($instance, $posted)
            : null;
        if ($keygroupid === null) {
            if ($mandatory) {
                if ($posted !== '') {
                    $refusal = get_string('groupkeyinvalid_required', 'enrol_apply');
                } else if (\enrol_apply\local\groupkey::admits($instance)) {
                    $refusal = get_string('groupkeyrequired', 'enrol_apply');
                } else {
                    $refusal = get_string('groupkeyrequired_review', 'enrol_apply');
                }
                return \enrol_apply\local\application_result::refused($refusal);
            }
            return $this->apply_without_key($instance, $userid, $data);
        }

        $targets = $this->key_route_groups($instance, $keygroupid);
        if (!\enrol_apply\local\groupkey::admits($instance)) {
            return $this->apply_for_review($instance, $userid, $data, $keygroupid, $targets);
        }

        $locks = $this->lock_admission($instance, $targets);
        if ($locks === null) {
            if ($mandatory) {
                return \enrol_apply\local\application_result::refused(get_string('keyseatunconfirmed', 'enrol_apply'));
            }
            /* Somebody else held the method or a group for the whole timeout. The place or seat
               could not be confirmed, which is not the same fact as none being left, and is
               recorded as such. */
            $this->apply($instance, $userid, $data, $keygroupid, \enrol_apply\local\submission::KEY_SEAT_UNCONFIRMED);
            return \enrol_apply\local\application_result::created(
                \enrol_apply\local\submission::KEY_SEAT_UNCONFIRMED,
                $keygroupid
            );
        }

        try {
            /* The key again, now that the locks are held: taking them can wait seconds, and a key
               rotated on the group's page meanwhile must not admit anybody. The group page takes
               none of these locks, so this narrows the gap to the write rather than closing it.
               A key that now names no group, or another one, reads as a wrong key. The method is
               read again too, so the option switched off meanwhile is seen. */
            $current = $DB->get_record('enrol', ['id' => (int) $instance->id]);
            if ($current) {
                /* Everything below judges the method as it is now, not as it was when the form
                   resolved the key. */
                $instance = $current;
            }
            if (!$current || \enrol_apply\local\groupkey::resolve($current, $posted) !== $keygroupid) {
                if ($mandatory) {
                    return \enrol_apply\local\application_result::refused(
                        get_string('groupkeyinvalid_required', 'enrol_apply')
                    );
                }
                // The method as just read: a key-only mode switched on meanwhile offers no choice.
                return $this->apply_without_key($current ?: $instance, $userid, $data);
            }

            /* The mode and the eligibility, again: either may have changed while the locks were
               awaited. A mode switched to review sends the key to the queue instead of admitting;
               an instance disabled, closed or out of its window refuses. */
            if (!\enrol_apply\local\groupkey::admits($current)) {
                return $this->apply_for_review($current, $userid, $data, $keygroupid, $targets);
            }
            $allowapply = $this->allow_apply($current, $userid);
            if ($allowapply !== true) {
                return \enrol_apply\local\application_result::refused(
                    is_string($allowapply) ? $allowapply : get_string('cantenrol', 'enrol_apply')
                );
            }

            /* Both capacities are read under the locks, so two key holders cannot both take the
               last place or the last seat: the method's lock serialises every admission on it,
               and the group locks those of any method into the same group. */
            if (\enrol_apply\local\capacity::places_full($instance)) {
                if ($mandatory) {
                    return \enrol_apply\local\application_result::refused(get_string('keynoplace', 'enrol_apply'));
                }
                $this->apply($instance, $userid, $data, $keygroupid, \enrol_apply\local\submission::KEY_NO_PLACE);
                return \enrol_apply\local\application_result::created(
                    \enrol_apply\local\submission::KEY_NO_PLACE,
                    $keygroupid
                );
            }
            $full = \enrol_apply\local\groupseats::full($targets);
            if ($full) {
                if ($mandatory) {
                    return \enrol_apply\local\application_result::refused($this->group_full_refusal($instance, $keygroupid, $full));
                }
                $this->apply($instance, $userid, $data, $keygroupid, \enrol_apply\local\submission::KEY_GROUP_FULL);
                return \enrol_apply\local\application_result::created(
                    \enrol_apply\local\submission::KEY_GROUP_FULL,
                    $keygroupid
                );
            }

            $this->admit($instance, $userid, $data, $keygroupid, $targets);
        } finally {
            foreach ($locks as $lock) {
                $lock->release();
            }
        }

        /* The wrong-key count is left as it is: an accepted key gives no tries back, or a holder of
           one valid key could apply, leave and apply again with a fresh budget of guesses at
           another group's key ({@see \enrol_apply\local\keyattempts}). */
        return \enrol_apply\local\application_result::created(\enrol_apply\local\submission::KEY_ADMITTED, $keygroupid);
    }

    /**
     * Write an application no key decides, with the group the applicant chose.
     *
     * The chosen group is judged here, from the database, inside submit_application()'s lock,
     * and never taken from what the form concluded (docs/design/applicant-group-choice.md, "What
     * G2 leaves to the later stages"): it must be in the method's offer, which joins the method's
     * course, visible to the applicant and, where seats count, have a place. Anything else
     * refuses the application before anything is written, never a silent drop to "no group",
     * because a caller other than the form gets no other message. No admission lock is taken: a
     * pending application takes no seat (C-D8), so two applicants who both read the last place
     * free both wait for a decision.
     *
     * A route a valid key decides never reaches this method, so a chosen group and a key group are
     * never recorded together (C-D5).
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $userid Applicant user id.
     * @param stdClass $data Submitted application form data.
     * @return \enrol_apply\local\application_result What was written, or why nothing was.
     */
    protected function apply_without_key(stdClass $instance, int $userid, stdClass $data) {
        $choice = \enrol_apply\local\groupchoice::resolve(
            $instance,
            $userid,
            \enrol_apply\local\groupchoice::posted($data)
        );
        if ($choice->refusal !== null) {
            return \enrol_apply\local\application_result::refused($choice->refusal);
        }

        $this->apply($instance, $userid, $data, 0, \enrol_apply\local\submission::KEY_NONE, $choice->groupid);

        return \enrol_apply\local\application_result::created();
    }

    /**
     * Why a key-only instance refused a valid key whose admission would join a full group.
     *
     * The key's own group is named, since its holder is about to learn of it anyway (G9). A group
     * of the instance's own list is not: the applicant has not been told of it, so the sentence
     * stays general.
     *
     * The escaped spelling: the reason is rendered by \core\notification, an HTML sink.
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $keygroupid The group the key resolved to.
     * @param array $full Ids of the full groups, from groupseats::full().
     * @return string The reason.
     */
    public function group_full_refusal(stdClass $instance, int $keygroupid, array $full): string {
        global $DB;

        $name = in_array($keygroupid, $full, true) ? $DB->get_field('groups', 'name', ['id' => $keygroupid]) : false;
        if ($name === false) {
            return get_string('keyseatsfull', 'enrol_apply');
        }

        return get_string(
            'keygroupfull',
            'enrol_apply',
            format_string($name, true, ['context' => context_course::instance($instance->courseid)])
        );
    }

    /**
     * Write the application a valid key sends for review, on the key-only mode that admits nobody.
     *
     * Refused, with key-only mode's sentences and writing nothing, when the method has no place
     * or a group the key route would join has no seat: the key promises a seat in that group, and
     * an application that cannot be honoured would only move the refusal to whoever decides.
     *
     * No admission lock is taken. Those locks serialise what an admission takes, a place and
     * seats, and a pending application takes neither: two key holders who both read the last seat
     * free both wait for a decision, and the decider sees the count. For the same reason the key is
     * not resolved again: with no lock to wait for, nothing separates apply_or_admit()'s
     * resolution from this write.
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $userid Applicant user id.
     * @param stdClass $data Submitted application form data.
     * @param int $keygroupid The group the key resolved to.
     * @param array $targets Groups an approval would join, from key_route_groups().
     * @return \enrol_apply\local\application_result What was written, or why nothing was.
     */
    protected function apply_for_review(
        stdClass $instance,
        int $userid,
        stdClass $data,
        int $keygroupid,
        array $targets
    ): \enrol_apply\local\application_result {
        if (\enrol_apply\local\capacity::places_full($instance)) {
            return \enrol_apply\local\application_result::refused(get_string('keynoplace', 'enrol_apply'));
        }
        $full = \enrol_apply\local\groupseats::full($targets);
        if ($full) {
            return \enrol_apply\local\application_result::refused($this->group_full_refusal($instance, $keygroupid, $full));
        }

        // The wrong-key count is left as it is, as after an admission: an accepted key gives no tries back.
        $this->apply($instance, $userid, $data, $keygroupid, \enrol_apply\local\submission::KEY_FOR_REVIEW);

        return \enrol_apply\local\application_result::created(\enrol_apply\local\submission::KEY_FOR_REVIEW, $keygroupid);
    }

    /**
     * Write an application a group key admits, and activate it, as one transaction.
     *
     * One transaction because the record says "admitted without review" and no manager is told:
     * an activation that failed half way must not leave that claim behind on an enrolment still
     * waiting for nobody. The memberships, the role and the queued notification roll back with it.
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $userid Applicant user id.
     * @param stdClass $data Submitted application form data.
     * @param int $keygroupid The group the key resolved to.
     * @param array $targets Groups the admission joins, from key_route_groups().
     * @return void
     */
    protected function admit(stdClass $instance, int $userid, stdClass $data, int $keygroupid, array $targets): void {
        global $DB;

        $transaction = $DB->start_delegated_transaction();
        try {
            $written = $this->apply($instance, $userid, $data, $keygroupid, \enrol_apply\local\submission::KEY_ADMITTED);
            $userenrolmentid = $written['userenrolmentid'];

            /* Recorded before the enrolment moves, like every decision: the observer's pass of
               complete_approval() joins the groups the record names while activate() runs. */
            \enrol_apply\local\submission::record_decided_groups($userenrolmentid, $targets);
            /* Deferred so that neither pass of complete_approval() logs an approval: nobody
               decided, and application_admitted_by_key below says so. */
            $active = false;
            \enrol_apply\local\decisionlog::defer(
                $userenrolmentid,
                function () use (&$active, $instance, $userenrolmentid, $userid): void {
                    $active = $this->activate($instance, (object) ['id' => $userenrolmentid, 'userid' => $userid]);
                }
            );
            if (!$active) {
                // A listener removed the enrolment while it was written: nobody was admitted.
                throw new moodle_exception('cantenrol', 'enrol_apply');
            }

            /* complete_approval() stamps whoever is logged in as the decider. On this route the
               decision was the key's, made by the applicant presenting it (G11), whoever the
               caller is. */
            \enrol_apply\local\submission::decide(
                $userenrolmentid,
                \enrol_apply\local\submission::STATUS_APPROVED,
                $userid,
                true
            );

            \enrol_apply\event\application_admitted_by_key::create([
                'objectid' => $written['submissionid'],
                'context' => context_course::instance($instance->courseid),
                'relateduserid' => $userid,
                'other' => ['enrolid' => (int) $instance->id, 'groupid' => $keygroupid],
            ])->trigger();

            $transaction->allow_commit();
        } catch (\Throwable $e) {
            $transaction->rollback($e);
        }
    }

    /**
     * The groups a key admission joins: the key's group and the instance's own list.
     *
     * The instance's list means "every admitted applicant joins these", and a key adds one group
     * to it rather than replacing it (G10). Only groups that still belong to the course count, as
     * in add_instance_groups().
     *
     * Public because the review page offers these ticked for an application a valid key could not
     * admit: the decider then approves into exactly what the key would have joined.
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $keygroupid The group the key resolved to.
     * @return array Group ids, ascending, without duplicates.
     */
    public function key_route_groups(stdClass $instance, int $keygroupid): array {
        global $DB;

        $listed = $DB->get_fieldset_sql(
            "SELECT g.id
               FROM {enrol_apply_groups} eag
               JOIN {groups} g ON g.id = eag.groupid AND g.courseid = :courseid
              WHERE eag.enrolid = :enrolid",
            ['courseid' => $instance->courseid, 'enrolid' => $instance->id]
        );

        $ids = array_values(array_unique(array_merge([$keygroupid], array_map('intval', $listed))));
        sort($ids);

        return $ids;
    }

    /**
     * Take the method's lock, then one lock per group in ascending id order.
     *
     * The method's lock serialises the places check of every key admission on it; the group
     * locks serialise the seats of each group across methods. One order for all of them, the
     * method first and the groups ascending, is what keeps two admissions with overlapping
     * groups from waiting on each other for ever. Every lock taken is released if a later one
     * cannot be.
     *
     * @param stdClass $instance Course enrol instance.
     * @param array $groupids Group ids, ascending.
     * @return array|null The locks, or null when one was not obtained within the timeout.
     */
    protected function lock_admission(stdClass $instance, array $groupids): ?array {
        $factory = \core\lock\lock_config::get_lock_factory('enrol_apply_keyadmission');
        $resources = array_map(static fn(int $groupid): string => 'group_' . $groupid, $groupids);
        if (!$this->instancelock) {
            // A capped method's submission already holds the method's lock, which is not reentrant.
            array_unshift($resources, 'instance_' . (int) $instance->id);
        }

        $locks = [];
        foreach ($resources as $resource) {
            $lock = $factory->get_lock($resource, 5);
            if (!$lock) {
                foreach ($locks as $taken) {
                    $taken->release();
                }
                return null;
            }
            $locks[] = $lock;
        }

        return $locks;
    }

    /**
     * Apply everything that must follow an application becoming active.
     *
     * Called both by activate() and by \enrol_apply\observers::user_enrolment_updated(), so an
     * approval made from core's "Edit enrolment" screen leaves the same state behind as one made
     * from the plugin's own queue. Both run after core has written the active row: the
     * before_user_enrolment_updated hook only authorises and expects the approval
     * ({@see \enrol_apply\local\approvalwrite}), so a write that fails gives nothing. A queue
     * approval runs it twice: update_user_enrol() triggers the event whose observer runs it first,
     * with no operator input, and activate() runs it again. What the decider chose is therefore
     * read from the durable record, never passed in, and every step is idempotent:
     * role_assign() and groups_add_member() do not duplicate an existing row, the delete matches
     * nothing the second time, and the notification task is deduplicated.
     *
     * It logs application_approved once per approval ({@see \enrol_apply\local\decisionlog}):
     * activate()'s own pass on the queue, the review page and the bulk operations, the observer's
     * on core's "Edit enrolment", none for a key admission.
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $userid Applicant user id.
     * @param int $userenrolmentid User enrolment the application belongs to.
     * @return void
     */
    public function complete_approval($instance, $userid, $userenrolmentid) {
        global $DB, $USER;

        // The role follows approval, never the bare application. See assign_decided_role().
        $roleid = $this->assign_decided_role($instance, (int) $userid, (int) $userenrolmentid);

        // Group membership follows approval, never the bare application.
        $groupids = $this->add_instance_groups($instance, $userid, (int) $userenrolmentid);

        /* What the applicant is a member of through this method now, not what this pass's
           groups_add_member() calls accepted: the two passes then write one answer, a group core
           refused (a user who is not enrolled) is never recorded, and a membership the applicant
           held before by another route, which this approval did not join, is not claimed. The
           report's narrowing, group filter and column read it (V-D10). */
        \enrol_apply\local\submission::record_joined_groups(
            (int) $userenrolmentid,
            \enrol_apply\local\submission::stamped_groups((int) $instance->courseid, (int) $instance->id, (int) $userid)
        );

        /* Stamped here rather than in confirm_enrolment() so that an approval made from
           core's "Edit enrolment" screen records its decider too: that route reaches this
           method through the user_enrolment_updated observer and never touches
           confirm_enrolment() at all. */
        \enrol_apply\local\submission::decide(
            (int) $userenrolmentid,
            \enrol_apply\local\submission::STATUS_APPROVED,
            (int) $USER->id,
            true
        );

        $DB->delete_records('enrol_apply_applicationinfo', ['userenrolmentid' => $userenrolmentid]);

        /* The applicant is told by an adhoc task rather than from here. Inside a key admission's
           transaction, notifying inline could announce an approval a rollback then undoes; the
           task re-reads the enrolment and stays silent unless it is active. Queueing is
           deduplicated on classname, component and custom data, so the two passes send one message;
           the digest tells it from an earlier approval's, see queue_decision_notice(). */
        $task = new \enrol_apply\task\notify_approval();
        $task->set_component('enrol_apply');
        $task->set_custom_data([
            'userenrolmentid' => (int) $userenrolmentid,
            'message' => $this->message_digest((int) $userenrolmentid),
        ]);
        \core\task\manager::queue_adhoc_task($task, true);

        if (!\enrol_apply\local\decisionlog::is_owed((int) $userenrolmentid)) {
            $event = \enrol_apply\event\application_approved::for_application((int) $userenrolmentid, $instance, (int) $userid, [
                'groups' => $groupids,
                'roleid' => $roleid,
                'chosen' => \enrol_apply\local\submission::chosen_groups((int) $userenrolmentid) !== null
                    || \enrol_apply\local\submission::chosen_role((int) $userenrolmentid) !== null,
            ]);
            $event->trigger();
        }
    }

    /**
     * Tell an applicant that their application was approved.
     *
     * Called from the ad-hoc task, so it re-establishes everything from the database and
     * does nothing unless the enrolment is really active on an apply instance. That guard
     * is what makes it safe to queue the task inside a transaction that may still roll back.
     *
     * @param int $userenrolmentid User enrolment that was approved.
     * @param string|null $digest The {@see message_digest()} the task was queued with; null for a task
     *     queued before there was one, which tells whatever the record says.
     * @return void
     */
    public function notify_confirmed_application($userenrolmentid, ?string $digest = null) {
        global $DB;

        if ($digest !== null && $digest !== $this->message_digest((int) $userenrolmentid)) {
            return;
        }

        $sql = "SELECT ue.*
                  FROM {user_enrolments} ue
                  JOIN {enrol} e ON e.id = ue.enrolid AND e.enrol = :enrol
                 WHERE ue.id = :id AND ue.status = :active";
        $userenrolment = $DB->get_record_sql($sql, [
            'enrol' => 'apply',
            'id' => $userenrolmentid,
            'active' => ENROL_USER_ACTIVE,
        ]);
        if (!$userenrolment) {
            // Approved and then undone, or never written. Nothing to announce.
            return;
        }

        $instance = $DB->get_record('enrol', ['id' => $userenrolment->enrolid], '*', MUST_EXIST);

        /* An admission by group key announces no approval: nobody approved anything, and the
           applicant was on the page that told them they are enrolled (G8). Read from the newest
           record, and only while the key's own decision stands - decided by the applicant. A
           person approving the same enrolment again later (after a suspension) is a decision,
           and the message goes out. */
        $records = $DB->get_records(
            'enrol_apply_submission',
            ['userenrolmentid' => $userenrolment->id],
            'timecreated DESC, id DESC',
            'id, keyoutcome, decidedby',
            0,
            1
        );
        $record = reset($records);
        if (
            $record
            && (int) $record->keyoutcome === \enrol_apply\local\submission::KEY_ADMITTED
            && (int) $record->decidedby === (int) $userenrolment->userid
        ) {
            return;
        }

        $this->notify_applicant(
            $instance,
            $userenrolment,
            'confirmation',
            get_config('enrol_apply', 'confirmmailsubject'),
            get_config('enrol_apply', 'confirmmailcontent')
        );
    }

    /**
     * Assign the applicant the role their approval carries.
     *
     * The decider's choice is read from the stored record because complete_approval() runs
     * twice for a queue approval (see there): two passes computing different roles would
     * assign both, and nothing could later tell which one this plugin meant. role_assign() is
     * idempotent on the whole tuple, so two passes reading the same answer write one row.
     * Where nothing was recorded the instance's own role applies, which is all core's "Edit
     * enrolment" route can produce.
     *
     * The assignment is stamped with component enrol_apply and the instance id, so
     * unenrol_user() and process_expirations() remove exactly this assignment. Unstamped,
     * process_expirations() would unassign $instance->roleid instead, which is wrong once a
     * decider can choose another role, and unenrol_user() would remove it only with the
     * user's last enrolment in the course. roles_protected() stays false so the participants
     * page can still remove the assignment by hand (user/classes/output/user_roles_editable.php).
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $userid Applicant user id.
     * @param int $userenrolmentid User enrolment whose recorded choice wins, 0 for none.
     * @return int The role assigned, 0 for none.
     */
    protected function assign_decided_role($instance, int $userid, int $userenrolmentid): int {
        $roleid = \enrol_apply\local\submission::chosen_role($userenrolmentid) ?? (int) $instance->roleid;

        /* An instance can carry roleid 0 (the column defaults to 0, and a restore writes 0 when
           the archived role is not mapped to a role here), and role_assign(0, ...) throws, so
           this skip is required. */
        if ($roleid <= 0) {
            return 0;
        }

        role_assign($roleid, $userid, context_course::instance($instance->courseid)->id, 'enrol_apply', $instance->id);

        return $roleid;
    }

    /**
     * Add the applicant to the groups the decider chose, or to the instance's own list.
     *
     * Memberships are tagged with this plugin's component and the instance id, so core's
     * unenrol_user() removes them with the enrolment; an untagged membership survives whenever
     * the user has another enrolment in the course.
     *
     * The decider's choice is read from the stored record because complete_approval() runs
     * twice for a queue approval (see there): memberships from two different lists would
     * accumulate, joining a group the approver had deselected. Where nothing was recorded, the
     * instance's own list applies, and for an application a valid key sent for review the key's
     * group too: that applicant was promised it, and an approval with no chooser (the bulk
     * decision, core's "Edit enrolment") must not drop it. The group an applicant chose is joined
     * the same way (C-D10), so an approval that records no choice - a bulk approval with an empty
     * choice, a decider without enrol/apply:choosedecision, "Edit enrolment" - honours it, while a
     * decider who unticks it on the review page records a choice without it. Every other key
     * outcome keeps the instance's list alone: its key failed to admit, and what it would have
     * joined is offered to the decider on the review page instead. All of it is
     * {@see default_approval_groups()}.
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $userid User to add to the groups.
     * @param int $userenrolmentid User enrolment whose recorded choice wins.
     * @return array Ids of the groups the user is a member of through this call, ascending.
     */
    protected function add_instance_groups($instance, $userid, int $userenrolmentid): array {
        global $CFG, $DB;

        require_once($CFG->dirroot . '/group/lib.php');

        // The decider's choice, read from the record; see the docblock.
        $chosen = \enrol_apply\local\submission::chosen_groups($userenrolmentid);

        if ($chosen === null) {
            $groupids = $this->default_approval_groups($instance, $userenrolmentid);
        } else {
            // Re-checked against the course even though the caller validated: the record can be
            // older than the group it names, and groups_add_member() throws on an unknown id.
            // Empty for a choice nothing is left of, which joins none.
            [$insql, $params] = $DB->get_in_or_equal($chosen, SQL_PARAMS_NAMED, 'gid', true, 0);
            $params['courseid'] = $instance->courseid;
            $groupids = array_keys($DB->get_records_select('groups', "courseid = :courseid AND id {$insql}", $params));
        }

        $joined = [];
        foreach ($groupids as $groupid) {
            // True for an existing membership too, which the second pass of an approval meets.
            if (groups_add_member($groupid, $userid, 'enrol_apply', $instance->id)) {
                $joined[] = (int) $groupid;
            }
        }
        sort($joined);

        return $joined;
    }

    /**
     * The groups an approval joins when the decider chose none.
     *
     * The key route for an application a valid key sent for review; the group the applicant
     * chose plus the instance's own list for an application made with a choice (C-D10), the same
     * shape, read off the same newest record; the instance's own list otherwise. See
     * add_instance_groups() for why. Also what the review page ticks as it loads and what it and
     * the queue show, read-only, to a decider who may not choose (S5), so the page, the summary
     * and the approval cannot disagree.
     *
     * Only groups that still belong to the course: a group deleted after the instance was
     * configured, or while the application waited (the key's or the chosen one), leaves its id
     * behind, and groups_add_member() throws on an unknown group id. A chosen group is joined
     * because the record says it was chosen, whatever the method offers now: the offer was judged
     * when the application was written (groupchoice::resolve()), and the decider who wants
     * another group ticks it.
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $userenrolmentid User enrolment the approval is for, 0 for none (the instance's list).
     * @return array Group ids.
     */
    public function default_approval_groups(stdClass $instance, int $userenrolmentid): array {
        global $DB;

        $key = $userenrolmentid ? \enrol_apply\local\submission::key_of($userenrolmentid) : null;
        /* The application's own group, which the approval joins on top of the method's list: the
           key's for an application a valid key sent for review, the chosen one for an application
           made without a key (C-D10). Never both: a record with a key route carries no choice
           (submission::create()), and any other key outcome keeps the instance's list alone. */
        $routegroup = 0;
        if ($key !== null) {
            $routegroup = $key->outcome === \enrol_apply\local\submission::KEY_FOR_REVIEW ? $key->groupid : 0;
        } else if ($userenrolmentid) {
            $chosen = \enrol_apply\local\submission::chosen_group_of($userenrolmentid);
            $routegroup = $chosen ? $chosen->groupid : 0;
        }
        if ($routegroup > 0) {
            /* key_route_groups() checks the instance's list against the course but not the route's
               own group, which can have been deleted while the application waited. */
            return array_values(array_filter(
                $this->key_route_groups($instance, $routegroup),
                fn(int $groupid): bool => $groupid !== $routegroup
                    || $DB->record_exists('groups', ['id' => $groupid, 'courseid' => $instance->courseid])
            ));
        }

        $groups = $DB->get_records_sql(
            "SELECT g.id
               FROM {enrol_apply_groups} eag
               JOIN {groups} g ON g.id = eag.groupid AND g.courseid = :courseid
              WHERE eag.enrolid = :enrolid",
            ['courseid' => $instance->courseid, 'enrolid' => $instance->id]
        );

        return array_map('intval', array_keys($groups));
    }

    /**
     * Re-create a group membership this plugin owns, when a course is restored.
     *
     * Core hands every groups_members row whose component starts with "enrol_" to this method
     * ({@see restore_groups_members_structure_step::process_member()}), with no
     * groups_add_member() fallback and no log line, and the base implementation is empty
     * because the plugins core had in mind re-derive their memberships. This plugin cannot: the
     * membership follows a one-off approval. Without this override it is lost silently.
     *
     * The stamp is re-applied so core's unenrol_user() can still remove the membership.
     *
     * @param stdClass $instance Enrol instance the membership belongs to.
     * @param int $groupid Group to join.
     * @param int $userid User to add.
     * @return void
     */
    public function restore_group_member($instance, $groupid, $userid) {
        global $CFG, $DB;

        require_once($CFG->dirroot . '/group/lib.php');

        /* The group must still exist in this course: groups_add_member() throws on an unknown
           group id, which would abort the whole restore over one membership. */
        if (!$DB->record_exists('groups', ['id' => $groupid, 'courseid' => $instance->courseid])) {
            return;
        }

        groups_add_member($groupid, $userid, 'enrol_apply', $instance->id);
    }

    /**
     * Re-create a role assignment this plugin owns, when a course is restored.
     *
     * The counterpart of restore_group_member(). Core hands every {role_assignments} row whose
     * component starts with "enrol_" to this method
     * ({@see restore_ras_and_caps_structure_step::process_assignment()}), with no role_assign()
     * fallback and no log line, and the base implementation is empty. Without this override a
     * restored applicant keeps an active enrolment and silently loses the role.
     *
     * The stamp is re-applied for the reason it is written at all; see assign_decided_role().
     * enrol_flatfile has the same pairing: it stamps, returns false from roles_protected() and
     * overrides this method.
     *
     * No guard is needed on the arguments: core has already mapped the role, confirmed the user
     * exists and derived the context, and it dispatches on $instance->enrol, so this is only
     * ever handed an apply instance.
     *
     * @param stdClass $instance Enrol instance the assignment belongs to.
     * @param int $roleid Role to assign.
     * @param int $userid User to assign it to.
     * @param int $contextid Context to assign it in.
     * @return void
     */
    public function restore_role_assignment($instance, $roleid, $userid, $contextid) {
        role_assign($roleid, $userid, $contextid, 'enrol_apply', $instance->id);
    }

    /**
     * The decisions this plugin offers from core's participants page bulk menu.
     *
     * This is the gate as well as the menu. user/action_redir.php looks the chosen operation
     * up in this array and throws when it is absent, and performs no require_login() or
     * require_capability() of its own in that branch, so returning an empty array is what
     * refuses an operator who may not decide here.
     *
     * The capability is checked at the course context, which is stricter than
     * can_manage_application(): a mentor holding it only in an applicant's user context is
     * offered nothing here, and manage.php serves that scope.
     *
     * A decider narrowed by separate groups ({@see \enrol_apply\local\groupscope}) is offered
     * the menu like any course decider. The menu is one for the whole selection, so the group
     * check is the per-row one the decision methods inherit from can_manage_application(): a
     * selected application outside the decider's groups is skipped and reported as left alone.
     *
     * @param course_enrolment_manager $manager Manager core built for the course.
     * @return array Operation identifier => enrol_bulk_enrolment_operation.
     */
    public function get_bulk_operations(course_enrolment_manager $manager) {
        global $CFG;

        /* enrol_bulk_enrolment_operation lives in a legacy file and is not autoloadable, so
           it must be loaded before the autoloader is asked for a subclass of it. */
        require_once($CFG->dirroot . '/enrol/locallib.php');

        /* user/index.php builds the menu from get_enrolment_plugins(false), disabled plugins
           included, while action_redir.php dispatches through the enabled-only list and throws
           errorwithbulkoperation, so a disabled plugin's entries could only lead to an error
           page. The per-row icon deliberately skips this check; see
           get_user_enrolment_actions(). */
        if (!enrol_is_enabled($this->get_name())) {
            return [];
        }

        /* core's dispatch in action_redir.php calls no require_login($course), so a teacher whose own
           enrolment lapsed is refused here rather than by the page (groupscope::holds_in_course()). */
        if (!\enrol_apply\local\groupscope::holds_in_course('enrol/apply:manageapplications', $manager->get_context())) {
            return [];
        }

        /* One optgroup per course, not per instance. user/index.php calls this once per
           enrolment instance of the course, on the same plugin object, with an unfiltered
           manager and a url naming only the plugin and the operation, so N instances would give
           N identical optgroups. Core's own enrol_self duplicates the same way; the real fix
           belongs in user/index.php.

           An empty filter identifies that menu: action_redir.php's dispatch and
           enrol/renderer.php always pass a filtered manager and must never be suppressed.
           empty() rather than === null, because get_enrolment_filter() may return null, 0 or
           the id as a string. An instance property rather than a static, because
           enrol_get_plugins() builds a fresh plugin object per call and a static would leak
           across managers and PHPUnit tests. The memo is set only after the gates above, so a
           call refused for the capability cannot silence the next one
           (test_a_menu_refused_for_the_capability_does_not_silence_the_next_one). */
        if (empty($manager->get_enrolment_filter())) {
            if ($this->bulkmenuoffered) {
                return [];
            }
            $this->bulkmenuoffered = true;
        }

        $offered = [
            new \enrol_apply\bulk\confirm_operation($manager, $this),
            new \enrol_apply\bulk\wait_operation($manager, $this),
            new \enrol_apply\bulk\cancel_operation($manager, $this),
        ];

        /* Keyed by each operation's own identifier so the two cannot drift: core dispatches on
           the array key and never calls get_identifier(). */
        $operations = [];
        foreach ($offered as $operation) {
            $operations[$operation->get_identifier()] = $operation;
        }

        return $operations;
    }

    /**
     * The per-row action icons this plugin adds to core's participants page.
     *
     * One icon, on an application still awaiting a decision, linking to the review page
     * (manage.php?userenrol=), which decides that one application; ?id= would open the whole
     * queue. After deciding there, queue::scope() returns the operator to the queue rather than
     * to the participants page.
     *
     * The link carries no data-action. Inside [data-region="core_table/dynamic"],
     * core_user/status_field claims editenrolment, unenrol and showdetails, and
     * core_table/dynamic claims hide, show and showcount
     * (lib/table/amd/src/local/dynamic/selectors.js), each with preventDefault(), so the
     * attribute could only get the link hijacked.
     *
     * The status gate is queue::is_awaiting_decision(), so decided rows get no icon; its
     * timeend clause matters only under a suspend expiredaction, since the shipped
     * ENROL_EXT_REMOVED_KEEP leaves a lapsed enrolment active. Core's status column shows a
     * waiting-list row (ENROL_APPLY_USER_WAIT, a value core does not know) as Active, so this
     * icon is the only sign on that row that a decision is owed.
     *
     * The capability is read in the course, as get_bulk_operations() reads it, so a mentor
     * holding it only in an applicant's user context is offered neither; manage.php with no
     * parameter serves them. test_a_mentor_is_offered_no_icon_in_the_course holds this. In a
     * course in separate groups mode it is narrowed as can_manage_application() narrows the
     * course grant: a decider without moodle/site:accessallgroups gets the icon only on an
     * application of one of their groups.
     *
     * The plugin's site-wide enabled state is deliberately not checked: core renders its own
     * Edit and Unenrol icons on a disabled plugin's rows and manage.php still works, unlike
     * the bulk menu, whose dispatch core refuses for a disabled plugin.
     *
     * @param course_enrolment_manager $manager Manager core built for the course.
     * @param stdClass $ue The user enrolment row, carrying its instance and plugin.
     * @return array Core's own actions, plus this plugin's where it applies.
     */
    public function get_user_enrolment_actions(course_enrolment_manager $manager, $ue) {
        global $USER;

        /* The standard Edit and Unenrol icons come first and stay as core builds them. The
           parent method gates each on its capability, the first also on allow_manage() and the
           second on allow_unenrol_user(), which this plugin answers true except for a pending
           application outside a narrowed decider's groups. */
        $actions = parent::get_user_enrolment_actions($manager, $ue);

        if (!\enrol_apply\local\queue::is_awaiting_decision($ue)) {
            return $actions;
        }

        if (!\enrol_apply\local\groupscope::holds_in_course('enrol/apply:manageapplications', $manager->get_context())) {
            return $actions;
        }

        /* The course grant narrowed by separate groups, as can_manage_application() narrows it,
           so the icon is offered only on an application its page would let this operator
           decide. The bulk menu carries no such check: it is one menu for the whole selection,
           and the decision methods it delegates to skip a row outside the operator's groups
           through can_manage_application(). */
        if (!\enrol_apply\local\groupscope::allows((int) $manager->get_course()->id, (int) $ue->id, (int) $USER->id)) {
            return $actions;
        }

        $title = get_string('decideapplication', 'enrol_apply');
        $actions[] = new user_enrolment_action(
            new pix_icon('i/userevent', $title),
            $title,
            new moodle_url('/enrol/apply/manage.php', ['userenrol' => $ue->id])
        );

        return $actions;
    }

    /**
     * Returns the action icons shown for this instance on the course enrolment methods page.
     *
     * @param stdClass $instance Course enrol instance.
     * @return array Array of rendered action icons.
     */
    public function get_action_icons(stdClass $instance) {
        global $OUTPUT;

        if ($instance->enrol !== 'apply') {
            throw new coding_exception('invalid enrol instance!');
        }
        $context = context_course::instance($instance->courseid);

        $icons = [];

        if (\enrol_apply\local\groupscope::holds_in_course('enrol/apply:config', $context)) {
            $editlink = new moodle_url('/enrol/apply/edit.php', [
                'courseid' => $instance->courseid,
                'id' => $instance->id,
            ]);
            $icons[] = $OUTPUT->action_icon(
                $editlink,
                new pix_icon('t/edit', get_string('edit'), 'core', ['class' => 'iconsmall'])
            );
            $fieldslink = new moodle_url('/enrol/apply/fields.php', ['id' => $instance->id]);
            $icons[] = $OUTPUT->action_icon(
                $fieldslink,
                new pix_icon('i/customfield', get_string('applicationfields', 'enrol_apply'), 'core', ['class' => 'iconsmall'])
            );
        }

        // A viewer (S5) reaches the same queue, read-only.
        if (
            \enrol_apply\local\groupscope::holds_in_course('enrol/apply:manageapplications', $context)
            || \enrol_apply\local\groupscope::holds_in_course('enrol/apply:viewapplications', $context)
        ) {
            $managelink = new moodle_url('/enrol/apply/manage.php', ['id' => $instance->id]);
            $icons[] = $OUTPUT->action_icon(
                $managelink,
                new pix_icon('i/users', get_string('confirmenrol', 'enrol_apply'), 'core', ['class' => 'iconsmall'])
            );
        }

        /* Its own capability, checked separately: the report shows the frozen profile snapshot
           of every applicant the course has ever had, which is a wider disclosure than deciding
           on the applications currently in the queue. */
        if (\enrol_apply\local\groupscope::holds_in_course('enrol/apply:viewreports', $context)) {
            $reportlink = new moodle_url('/enrol/apply/report.php', ['id' => $instance->id]);
            $icons[] = $OUTPUT->action_icon(
                $reportlink,
                new pix_icon(
                    'i/report',
                    get_string('report:course_applications', 'enrol_apply'),
                    'core',
                    ['class' => 'iconsmall']
                )
            );
        }

        return $icons;
    }

    /**
     * Is it possible to hide/show the enrol instance via the standard UI?
     *
     * @param stdClass $instance Course enrol instance.
     * @return bool True when the current user may toggle the instance.
     */
    public function can_hide_show_instance($instance) {
        $context = context_course::instance($instance->courseid);
        return \enrol_apply\local\groupscope::holds_in_course('enrol/apply:config', $context);
    }

    /**
     * Is it possible to delete the enrol instance via the standard UI?
     *
     * @param stdClass $instance Course enrol instance.
     * @return bool True when the current user may delete the instance.
     */
    public function can_delete_instance($instance) {
        $context = context_course::instance($instance->courseid);
        return \enrol_apply\local\groupscope::holds_in_course('enrol/apply:config', $context);
    }

    /**
     * Delete an instance together with the plugin data hanging off it.
     *
     * Core removes the user_enrolments rows, which cascades nothing on its own, so the
     * application info and group mapping rows have to be dropped here, and so do the instance's
     * application field categories and shared-category switches.
     *
     * The enrol_apply_submission rows are deliberately kept: the record of who applied and
     * what was decided is not part of the course's configuration and outlives the method. It
     * ends only when the course is deleted, which pseudonymises it through
     * \enrol_apply\hook_callbacks::before_course_deleted(), or on an erasure request, through
     * the privacy provider.
     *
     * This method also runs where no course-deletion path does: a restore into an existing
     * course that deletes its contents first reaches enrol_course_delete() through
     * restore_dbops::delete_course_content(), and neither the hook nor the course_deleted
     * event fires.
     *
     * @param stdClass $instance Course enrol instance.
     * @return void
     */
    public function delete_instance($instance) {
        global $DB;

        $schemaready = $this->options_schema_ready();

        $userenrolments = $DB->get_fieldset_select('user_enrolments', 'id', 'enrolid = :enrolid', [
            'enrolid' => $instance->id,
        ]);
        if ($userenrolments) {
            [$insql, $params] = $DB->get_in_or_equal($userenrolments, SQL_PARAMS_NAMED);
            $DB->delete_records_select('enrol_apply_applicationinfo', "userenrolmentid {$insql}", $params);
        }
        $DB->delete_records('enrol_apply_groups', ['enrolid' => $instance->id]);
        /* Before the upgrade the tables do not exist and the classes may not be in core's class
           map yet; there is nothing of the method's in them to forget either. */
        if ($schemaready) {
            \enrol_apply\local\groupoffer::delete_for_instance((int) $instance->id);
            \enrol_apply\local\instanceoptions::delete((int) $instance->id);
        }
        \enrol_apply\customfield\application_handler::delete_for_instance((int) $instance->id);
        // The method's course report, with every reader's stored filter values: core deletes no report persistent.
        \enrol_apply\local\reportpersistents::delete_for_instance((int) $instance->id);

        parent::delete_instance($instance);
    }

    /**
     * Whether the upgrade that created the options, the offer and the chosen group has run.
     *
     * Read from the plugin version stored in the site configuration, which every node reads
     * through the same cache and the upgrade itself changes, never from anything a node keeps.
     *
     * @return bool True once the stored version reaches ENROL_APPLY_OPTIONS_SCHEMA.
     */
    public function options_schema_ready(): bool {
        return (int) get_config('enrol_apply', 'version') >= ENROL_APPLY_OPTIONS_SCHEMA;
    }

    /**
     * Whether the upgrade that created the first decision's date has run.
     *
     * Read as {@see options_schema_ready()} is, from the stored plugin version every node shares.
     *
     * @return bool True once the stored version reaches ENROL_APPLY_FIRST_RESPONSE_SCHEMA.
     */
    public function first_response_schema_ready(): bool {
        return (int) get_config('enrol_apply', 'version') >= ENROL_APPLY_FIRST_RESPONSE_SCHEMA;
    }

    /**
     * Sets up navigation entries.
     *
     * @param navigation_node $instancesnode Node to add the instance link to.
     * @param stdClass $instance Course enrol instance.
     * @return void
     */
    public function add_course_navigation($instancesnode, stdClass $instance) {
        if ($instance->enrol !== 'apply') {
            throw new coding_exception('Invalid enrol instance type!');
        }

        $context = context_course::instance($instance->courseid);
        if (\enrol_apply\local\groupscope::holds_in_course('enrol/apply:config', $context)) {
            $managelink = new moodle_url('/enrol/apply/edit.php', [
                'courseid' => $instance->courseid,
                'id' => $instance->id,
            ]);
            $instancesnode->add($this->get_instance_name($instance), $managelink, navigation_node::TYPE_SETTING);
            $instancesnode->add(
                get_string('applicationfields', 'enrol_apply'),
                new moodle_url('/enrol/apply/fields.php', ['id' => $instance->id]),
                navigation_node::TYPE_SETTING
            );
        }

        /* Added here, the per-instance hook enrol_add_course_navigation() calls, rather than
           from enrol_apply_extend_navigation_course() (the queue's Reports link), which fires for every
           course whether or not it has an apply instance. *_extend_settings_navigation() is
           not dispatched for enrol plugins at all. */
        if (\enrol_apply\local\groupscope::holds_in_course('enrol/apply:viewreports', $context)) {
            $reportlink = new moodle_url('/enrol/apply/report.php', ['id' => $instance->id]);
            $instancesnode->add(
                get_string('report:course_applications', 'enrol_apply'),
                $reportlink,
                navigation_node::TYPE_SETTING
            );
        }
    }

    /**
     * Returns the defaults used for new instances.
     *
     * @return array Instance field defaults.
     */
    public function get_instance_defaults() {
        $fields = [];
        $fields['status'] = $this->get_config('status');
        $fields['roleid'] = $this->get_config('roleid', 0);
        $fields['customint3'] = (int) $this->get_config('maxenrolled', 0);
        $fields['customint4'] = (int) $this->get_config('places', 0);
        $fields['customint5'] = 0;
        $fields['customint6'] = $this->get_config('newenrols');
        $fields['customint7'] = (int) $this->get_config('opt_commentaryzone', 0);
        $fields['customint8'] = 0;
        $fields['customchar1'] = in_array($this->get_config('groupkeys'), \enrol_apply\local\groupkey::MODES, true)
            ? $this->get_config('groupkeys')
            : \enrol_apply\local\groupkey::MODE_OFF;
        $fields['customtext2'] = '';
        $fields['customtext3'] = $this->get_config('notifycoursebased') ? '$@ALL@$' : '';
        $fields['customtext4'] = \enrol_apply\local\fieldset::from_keys(
            \enrol_apply\local\fields::pool()
        )->to_json();
        $fields['enrolperiod'] = $this->get_config('enrolperiod', 0);

        return $fields;
    }

    /**
     * Whether the current user may decide on an application.
     *
     * Three delegation levels are accepted, in order of decreasing scope:
     *  - the capability held at system level, which covers every course;
     *  - the capability held in the course the application belongs to, narrowed in a course
     *    in separate groups mode to the applications of the decider's own groups
     *    ({@see \enrol_apply\local\groupscope}): only this level comes from the course, so
     *    only this level is narrowed, and only this level is refused to a reader whose own
     *    enrolment in the course grants no access ({@see \enrol_apply\local\groupscope::lapsed()});
     *  - the capability held in the applicant's own user context, which lets a
     *    mentor decide for the users assigned to them regardless of the course.
     *
     * The user enrolment is what names the application: one applicant can hold an application
     * on each of two apply instances of a course, and each carries its own key group.
     *
     * Nobody decides their own application but a site administrator
     * ({@see \enrol_apply\local\queue::is_own_application()}).
     *
     * @param int $courseid Course the application belongs to.
     * @param int $userid Applicant user id.
     * @param int $userenrolmentid User enrolment the application belongs to.
     * @return bool True when the current user may confirm, defer or cancel the application.
     */
    public function can_manage_application($courseid, $userid, int $userenrolmentid) {
        global $USER;

        /* At every level, before any of them: a decider applying to another method of the course,
           one whose role decides for instance, would otherwise grant themselves that role. */
        if (\enrol_apply\local\queue::is_own_application((int) $userid)) {
            return false;
        }

        // The system level, unless the decider switched role in this course: see system_exempt().
        if (
            \enrol_apply\local\groupscope::system_exempt(
                (int) $courseid,
                (int) $USER->id,
                \enrol_apply\local\groupscope::DECIDE
            )
        ) {
            return true;
        }

        /* Not for a reader whose own enrolment in the course grants no access (suspended or ended, the
           role kept): manage.php?userenrol= and core's bulk route call no require_login($course), so
           this is where they are refused, as the course's own pages refuse them. */
        $coursecontext = context_course::instance($courseid, IGNORE_MISSING);
        if (
            $coursecontext
            && \enrol_apply\local\groupscope::holds_in_course('enrol/apply:manageapplications', $coursecontext)
            && \enrol_apply\local\groupscope::allows((int) $courseid, $userenrolmentid, (int) $USER->id)
        ) {
            return true;
        }

        /* A switch made in the course does not reach the applicant's user context, which is outside
           it, so a site administrator previewing as a moderator would pass the mentor level as an
           administrator. This plugin's preview rule, not core's: core lets the administrator through
           there. A mentor who is not an administrator keeps the grant of their own role there,
           as in core. */
        if (is_siteadmin() && \enrol_apply\local\groupscope::switched((int) $courseid)) {
            return false;
        }

        $usercontext = context_user::instance($userid, IGNORE_MISSING);
        if ($usercontext && has_capability('enrol/apply:manageapplications', $usercontext)) {
            return true;
        }

        return false;
    }

    /**
     * Whether the current user may look at an application: decide it, or view it read-only.
     *
     * Everybody can_manage_application() admits, plus a holder of enrol/apply:viewapplications
     * (S5) in the course the application belongs to, under the same group narrowing a decider
     * gets there ({@see \enrol_apply\local\groupscope}) and refused, as a decider is, to a holder
     * whose own enrolment there grants no access. A system-level grant reaches the course
     * by inheritance and is never narrowed, because the narrowing reads the viewing capability's
     * own system exemption. There is no user-context level: viewing is a coordinator's
     * delegation, and a mentor decides through manageapplications.
     *
     * Nothing decides on this answer. Every decision method keeps asking
     * can_manage_application(), so a viewer posting a decision is skipped row by row.
     *
     * @param int $courseid Course the application belongs to.
     * @param int $userid Applicant user id.
     * @param int $userenrolmentid User enrolment the application belongs to.
     * @return bool True when the current user may open the application's review page.
     */
    public function can_view_application($courseid, $userid, int $userenrolmentid): bool {
        global $USER;

        if ($this->can_manage_application($courseid, $userid, $userenrolmentid)) {
            return true;
        }

        $view = \enrol_apply\local\groupscope::VIEW;
        $coursecontext = context_course::instance($courseid, IGNORE_MISSING);

        // A viewer whose own enrolment grants no access is refused as a decider is (groupscope::lapsed()).
        return $coursecontext
            && \enrol_apply\local\groupscope::holds_in_course($view, $coursecontext)
            && \enrol_apply\local\groupscope::allows((int) $courseid, $userenrolmentid, (int) $USER->id, $view);
    }

    /**
     * Confirm the given applications, activating the enrolments.
     *
     * Every id is looked up and authorised individually, under the application's own lock
     * ({@see self::pending_one_at_a_time()}): one that is not an application of this plugin's
     * awaiting a decision, that another request is deciding, or that the current user may not act
     * on, is skipped rather than failing the whole batch, and the count says so.
     *
     * @param array $enrols User enrolment ids to confirm.
     * @param string $message Message the decider wrote to the applicant, empty for none.
     * @param array|null $decision Chosen groups, role and decision note under the keys 'groups',
     *        'roleid' and 'note'; null for the instance defaults and no note. The enrolment period
     *        is not among them: it comes from the method's own enrolperiod.
     * @return int How many of the given applications this call actually decided.
     */
    public function confirm_enrolment($enrols, string $message = '', ?array $decision = null) {
        global $DB;

        $decided = 0;
        $this->confirmedids = [];

        foreach ($this->pending_one_at_a_time($enrols) as $userenrolment) {
            $instance = $DB->get_record('enrol', ['id' => $userenrolment->enrolid, 'enrol' => 'apply'], '*', MUST_EXIST);

            if (!$this->can_manage_application($instance->courseid, $userenrolment->userid, (int) $userenrolment->id)) {
                continue;
            }

            /* A record to write to. Without it record_outcome_message() below writes nothing,
               silently, for an application older than that table, and the message is stored
               and mailed nowhere. See ensure(). */
            \enrol_apply\local\submission::ensure((int) $userenrolment->id);

            /* Stored on the record rather than passed along, like the rest of the decision
               below: update_user_enrol() triggers the event whose observer reaches
               complete_approval() with no operator input, and the notify_approval task it queues reads the message
               back through submission::outcome_message(). */
            \enrol_apply\local\submission::record_outcome_message((int) $userenrolment->id, $message);

            $this->record_decision_note($userenrolment, $decision);

            /* Choosing the groups and the role is a capability of its own (S5), judged in this
               application's course because a site-wide batch can span courses. Without it the
               approval gives what the method gives - the key route for an application a key sent
               for review, the chosen group and the instance's list for one made with a choice, the
               instance's list otherwise, and the instance's role - whatever the post carries. The
               choosers on screen are cosmetic; this is the guard.

               Recorded as an empty choice rather than skipped: a re-queued application keeps the
               record of its earlier approval, and skipping would let that earlier choice be
               applied again by a decider who may not choose at all. The override is per row
               ($rowdecision): a batch spanning courses must not carry one course's refusal into
               the next. */
            if (
                !\enrol_apply\local\groupscope::holds_in_course(
                    'enrol/apply:choosedecision',
                    context_course::instance($instance->courseid)
                )
            ) {
                $rowdecision = array_merge((array) $decision, ['groups' => [], 'roleid' => 0]);
            } else {
                $rowdecision = $decision;
            }

            /* The chosen role is allowlisted per instance, as enrol/manual/externallib.php does:
               role_assign() performs no assignability check, so this is the only thing between
               a posted role id and a role assignment. get_assignable_roles() is keyed by role id
               with localised names as values, hence array_key_exists and never in_array.

               A refused role records 0 rather than throwing, so one bad id does not block a
               queue, and the approval proceeds with the instance's own role. That fallback is
               deliberately not allowlisted: filtering it would stop an instance configured with a
               role its teacher may not assign from granting any role at all. */
            if ($rowdecision !== null && array_key_exists('roleid', $rowdecision)) {
                // Judged as the chooser is: a lapsed course role assigns nothing (groupscope::judging_context()).
                $assignable = get_assignable_roles(
                    \enrol_apply\local\groupscope::judging_context(context_course::instance($instance->courseid))
                );
                $chosenrole = (int) $rowdecision['roleid'];
                \enrol_apply\local\submission::record_decided_role(
                    (int) $userenrolment->id,
                    array_key_exists($chosenrole, $assignable) ? $chosenrole : 0
                );
            }

            /* Allowlisted per instance rather than once for the batch, because the posted batch
               can span courses. The list is the one the choosers offer: every group of the
               course, or a decider narrowed by separate groups their own alone (S6), so a forged
               post naming another group joins nothing. It is keyed by group id, hence
               array_key_exists.

               The gate is array_key_exists and not !empty, so an empty posted list reaches the
               writer and clears an earlier choice; a caller with nothing to say about the groups
               omits the key.

               A choice covers only the groups this decider may choose, so the method's own groups
               outside them (default_approval_groups(): the key route, the chosen group and the
               instance's list, or the instance's list) are
               kept on top of it: a moderator narrowed by separate groups, or a reader who cannot see
               a hidden group, neither adds nor removes a group they cannot choose. For a decider who
               may choose every group the set is empty. An empty choice is left empty, so it still
               reads as "the method's defaults", whole. */
            if ($rowdecision !== null && array_key_exists('groups', $rowdecision)) {
                $allowed = \enrol_apply\local\groupscope::choosable_groups((int) $instance->courseid, (int) $instance->id);
                $chosen = array_values(array_filter(
                    array_map('intval', (array) $rowdecision['groups']),
                    static function (int $groupid) use ($allowed): bool {
                        return array_key_exists($groupid, $allowed);
                    }
                ));
                if ($chosen) {
                    $kept = array_diff($this->default_approval_groups($instance, (int) $userenrolment->id), array_keys($allowed));
                    $chosen = array_values(array_unique(array_merge($chosen, array_map('intval', $kept))));
                }
                \enrol_apply\local\submission::record_decided_groups((int) $userenrolment->id, $chosen);
            }

            // Counted once it is so: an enrolment removed meanwhile was approved by nobody.
            if ($this->activate($instance, $userenrolment)) {
                $decided++;
                $this->confirmedids[] = (int) $userenrolment->id;
            }
        }

        return $decided;
    }

    /**
     * The user enrolments the last confirm_enrolment() call decided, not the ones it was asked for.
     *
     * @return int[] User enrolment ids, empty before any call.
     */
    public function get_confirmed_enrolment_ids(): array {
        return $this->confirmedids;
    }

    /**
     * Make an application's enrolment active and apply everything that follows.
     *
     * The half of an approval that does not decide anything: the two routes into ACTIVE, a
     * decider's confirm_enrolment() and a group key's admission in submit_application(), share it
     * so they cannot drift apart. Each caller makes its own authorisation decision first, and
     * records what was decided (groups, role, message) before calling, because the observer's pass
     * of complete_approval() acts on the record while this method runs.
     *
     * @param stdClass $instance Course enrol instance.
     * @param stdClass $userenrolment The {user_enrolments} row, with at least id and userid.
     * @return bool False when the enrolment is not active afterwards, and then nothing was given.
     */
    protected function activate(stdClass $instance, stdClass $userenrolment): bool {
        global $DB;

        /* The period starts on approval and lasts the method's enrolperiod; it is not the
           decider's to choose. It is stamped on the enrolment rather than on the record, so
           the report has one source for the dates, and never before approval (see apply()). */
        $userenrolment->timestart = time();
        $userenrolment->timeend = $instance->enrolperiod
            ? $userenrolment->timestart + $instance->enrolperiod
            : 0;

        /* update_user_enrol() dispatches before_user_enrolment_updated, which judges nobody while
           approvalwrite::own() runs: the caller has decided. That is what lets a key admission
           through for an applicant holding enrol/apply:manage in the course, whom
           can_manage_application() refuses as their own application. The hook still expects the
           approval, so the user_enrolment_updated observer has usually run complete_approval()
           once the row is written. It is called again below on purpose: it is idempotent, and this
           method must leave the right state even when the hook or the observer is not registered,
           for instance before the caches are rebuilt after an upgrade, or under an event sink.

           Deferred so that the observer's pass does not log the approval: the pass below does. */
        \enrol_apply\local\approvalwrite::own((int) $userenrolment->id, function () use ($instance, $userenrolment): void {
            \enrol_apply\local\decisionlog::defer(
                (int) $userenrolment->id,
                fn() => $this->update_user_enrol(
                    $instance,
                    $userenrolment->userid,
                    ENROL_USER_ACTIVE,
                    $userenrolment->timestart,
                    $userenrolment->timeend
                )
            );
        });

        /* Read again rather than assumed. update_user_enrol() returns in silence when the enrolment is
           gone, and core's own pages remove one without asking for the plugin's lock: completing the
           approval then would give a role, and a message, to somebody who is not enrolled. */
        $active = ['id' => (int) $userenrolment->id, 'status' => ENROL_USER_ACTIVE];
        if (!$DB->record_exists('user_enrolments', $active)) {
            return false;
        }

        // The applicant's notification is queued by complete_approval(); see it for why.
        $this->complete_approval($instance, (int) $userenrolment->userid, (int) $userenrolment->id);

        return true;
    }

    /**
     * Defer the given applications: they keep waiting, and nobody is enrolled or unenrolled.
     *
     * The lookup is get_pending_user_enrolment(), as for confirm and cancel, so an application
     * already deferred is found again and its reason can be corrected. Such a correction is not
     * a second decision: the enrolment does not move, so decide() keeps the original decider
     * and date, and the applicant is notified again only if the decider typed a message for
     * them.
     *
     * @param array $enrols User enrolment ids to defer.
     * @param string $message Message the decider wrote to the applicant, empty for none.
     * @param array|null $decision The decision note, under the 'note' key; null for none. The
     *        three decision methods share one signature because PHP silently drops surplus
     *        arguments, so a mismatch would lose the note without an error.
     * @return int How many of the given applications this call actually decided.
     */
    public function wait_enrolment($enrols, string $message = '', ?array $decision = null) {
        global $DB, $USER;

        $decided = 0;

        foreach ($this->pending_one_at_a_time($enrols) as $userenrolment) {
            $instance = $DB->get_record('enrol', ['id' => $userenrolment->enrolid, 'enrol' => 'apply'], '*', MUST_EXIST);

            if (!$this->can_manage_application($instance->courseid, $userenrolment->userid, (int) $userenrolment->id)) {
                continue;
            }

            /* Whether this call moves the enrolment at all. Read before the update below, after
               which every row is on the waiting list whenever it arrived there. */
            $moved = (int) $userenrolment->status !== ENROL_APPLY_USER_WAIT;

            // A record to write to; see confirm_enrolment() and submission::ensure().
            \enrol_apply\local\submission::ensure((int) $userenrolment->id);

            /* An empty box over an application already deferred is a corrected note, not a decision
               without words: the message of that deferral stays, as it may not have been sent yet. */
            $withmessage = trim($message) !== '';
            if ($moved || $withmessage) {
                \enrol_apply\local\submission::record_outcome_message((int) $userenrolment->id, $message);
            }

            $this->record_decision_note($userenrolment, $decision);

            /* Deferring clears the expiry. update_user_enrol() writes only the dates that are
               set, so passing null would keep any future timeend the row carries: core's "Edit
               enrolment" screen can suspend an enrolment part way through its period, and a
               restore copies an archived timeend. Once that date passed, the deferred row would
               drop out of the queue, which lists only unexpired rows, with nothing left to
               decide it: the suspend arms of process_expirations() filter status = active, and
               the unenrol arm deletes it. It must be the integer 0: core's communication hook
               listener compares timeend !== 0, and '0' would drop the applicant from the course
               communication room. */
            $this->update_user_enrol($instance, $userenrolment->userid, ENROL_APPLY_USER_WAIT, null, 0);

            // Removed meanwhile from core's own pages, as in activate(): nobody is left to defer.
            if (!$DB->record_exists('user_enrolments', ['id' => $userenrolment->id, 'status' => ENROL_APPLY_USER_WAIT])) {
                continue;
            }

            $decided++;

            /* The row was read before the update, and the notice prints {timeend} whatever it is.
               Without this the message would print the expiry that was just cleared. */
            $userenrolment->timeend = 0;

            /* $moved rather than true: on a re-deferral the enrolment did not move, so decide()'s
               same-status guard must keep the original decider and date instead of crediting
               whoever corrected the note. */
            \enrol_apply\local\submission::decide(
                (int) $userenrolment->id,
                \enrol_apply\local\submission::STATUS_WAITING,
                (int) $USER->id,
                $moved
            );

            /* Notified when the enrolment moved, or when the decider typed a message for the
               applicant, which must never be dropped silently; not when only the internal note
               was corrected. The log follows the same rule: a note corrected in silence is no
               decision. */
            if ($moved || $withmessage) {
                $this->queue_decision_notice($userenrolment, 'waitinglist');

                \enrol_apply\event\application_deferred::for_application(
                    (int) $userenrolment->id,
                    $instance,
                    (int) $userenrolment->userid,
                    ['moved' => $moved, 'withmessage' => $withmessage]
                )->trigger();
            }
        }

        return $decided;
    }

    /**
     * Cancel the given applications, unenrolling the applicants.
     *
     * @param array $enrols User enrolment ids to cancel.
     * @param string $message Message the decider wrote to the applicant, empty for none.
     * @param array|null $decision The decision note, under the 'note' key; null for none. See
     *        wait_enrolment() for why all three take the same triple.
     * @return int How many of the given applications this call actually decided.
     */
    public function cancel_enrolment($enrols, string $message = '', ?array $decision = null) {
        global $DB, $USER;

        $decided = 0;

        foreach ($this->pending_one_at_a_time($enrols) as $userenrolment) {
            $instance = $DB->get_record('enrol', ['id' => $userenrolment->enrolid, 'enrol' => 'apply'], '*', MUST_EXIST);

            if (!$this->can_manage_application($instance->courseid, $userenrolment->userid, (int) $userenrolment->id)) {
                continue;
            }

            $decided++;

            /* A record to write to, and here it must also be written before the unenrolment:
               unenrol_user() deletes the {user_enrolments} row this reconstruction reads. */
            \enrol_apply\local\submission::ensure((int) $userenrolment->id);

            \enrol_apply\local\submission::record_outcome_message((int) $userenrolment->id, $message);

            $this->record_decision_note($userenrolment, $decision);

            /* Stamped before the unenrolment, not after: unenrol_user() deletes the
               user_enrolments row, and the id it carried is how the durable record is
               matched. The record itself is untouched by the unenrolment on purpose - a
               cancelled application is exactly the outcome the trail exists to hold. */
            \enrol_apply\local\submission::decide(
                (int) $userenrolment->id,
                \enrol_apply\local\submission::STATUS_CANCELLED,
                (int) $USER->id,
                true
            );

            $this->unenrol_user($instance, $userenrolment->userid);
            $DB->delete_records('enrol_apply_applicationinfo', ['userenrolmentid' => $userenrolment->id]);

            // After the unenrolment; its object, the record stamped above, survives it.
            \enrol_apply\event\application_cancelled::for_application(
                (int) $userenrolment->id,
                $instance,
                (int) $userenrolment->userid,
                []
            )->trigger();

            $this->queue_decision_notice($userenrolment, 'cancelation');
        }

        return $decided;
    }

    /**
     * Write the decision note, when the caller had one to write.
     *
     * array_key_exists and never !empty, as for the groups: an empty posted note must reach the
     * writer, because clearing is what stops a re-queued application inheriting the last
     * decision's reason. A caller with nothing to say about the note omits the key and the
     * stored note is left alone.
     *
     * @param stdClass $userenrolment User enrolment the decision applies to.
     * @param array|null $decision The decision the operator submitted, null for none.
     * @return void
     */
    protected function record_decision_note($userenrolment, ?array $decision) {
        if ($decision === null || !array_key_exists('note', $decision)) {
            return;
        }

        \enrol_apply\local\submission::record_decision_note(
            (int) $userenrolment->id,
            (string) $decision['note']
        );
    }

    /**
     * The applications awaiting a decision among some ids, each one locked while the caller decides it.
     *
     * Two deciders, or one who pressed twice, act on the same application in two requests, and the
     * checks and writes of a decision span several statements: without the lock both read it as
     * pending, and an approval could complete on an enrolment the other request had just cancelled.
     * The row is therefore read once its lock is held, and the lock is released when the caller asks
     * for the next row or leaves the loop, an exception included. An application somebody else is
     * deciding is skipped, and kept in {@see get_busy_enrolment_ids()}: unlike one that no longer
     * awaits a decision, it may have to be decided again.
     *
     * Core's own pages take no such lock; activate() and wait_enrolment() read the enrolment again
     * for that reason.
     *
     * @param array $enrols User enrolment ids.
     * @return \Generator The {user_enrolments} rows, as get_pending_user_enrolment() reads them.
     */
    protected function pending_one_at_a_time(array $enrols): \Generator {
        $this->busyids = [];
        foreach ($enrols as $enrol) {
            $lock = $this->lock_decision((int) $enrol);
            if (!$lock) {
                $this->busyids[] = (int) $enrol;
                continue;
            }
            try {
                $userenrolment = $this->get_pending_user_enrolment($enrol);
                if ($userenrolment) {
                    yield $userenrolment;
                }
            } finally {
                $lock->release();
            }
        }
    }

    /**
     * The applications the last decision left alone because another request held their lock.
     *
     * @return int[] User enrolment ids.
     */
    public function get_busy_enrolment_ids(): array {
        return $this->busyids;
    }

    /**
     * Take the lock under which one application is decided.
     *
     * Waited for until one does not come: with the lock store down every application of the batch
     * would wait in turn, and the decider with them.
     *
     * @param int $userenrolmentid User enrolment the application belongs to.
     * @return \core\lock\lock|null The lock, or null when another request still holds it.
     */
    protected function lock_decision(int $userenrolmentid): ?\core\lock\lock {
        $lock = \core\lock\lock_config::get_lock_factory('enrol_apply_decision')
            ->get_lock((string) $userenrolmentid, $this->lockmissed ? 0 : self::DECISION_LOCK_TIMEOUT);
        if (!$lock) {
            $this->lockmissed = true;

            return null;
        }

        return $lock;
    }

    /**
     * Fetch an application of this plugin's that is still awaiting a decision.
     *
     * "Awaiting a decision" is {@see \enrol_apply\local\queue::awaiting_decision_where()}, the
     * rule the approval queue and the review page list by, so a posted id can only reach a row
     * those pages would offer. Everything else returns false, and the decision methods skip it
     * as they skip a row the operator may not act on:
     *  - a user enrolment of another enrolment method, which would otherwise reach the caller's
     *    instance lookup and throw half way through a batch;
     *  - an application already decided;
     *  - an approval whose period has ended. Under an expiredaction of suspend,
     *    process_expirations() puts it back to suspended with its past timeend, and deciding it
     *    would unenrol the learner, put them back in the queue or approve them a second time.
     *
     * An application already deferred is still awaiting a decision, which is what lets
     * wait_enrolment() correct its reason.
     *
     * @param int $userenrolmentid User enrolment id.
     * @return stdClass|false The {user_enrolments} row, or false when there is nothing to decide.
     */
    protected function get_pending_user_enrolment($userenrolmentid) {
        global $DB;

        [$wheres, $params] = \enrol_apply\local\queue::awaiting_decision_where();
        $params['ueid'] = (int) $userenrolmentid;
        $params['enrol'] = 'apply';

        return $DB->get_record_sql(
            "SELECT ue.*
               FROM {user_enrolments} ue
               JOIN {enrol} e ON e.id = ue.enrolid
              WHERE ue.id = :ueid AND e.enrol = :enrol AND " . implode(' AND ', $wheres),
            $params,
            IGNORE_MISSING
        );
    }

    /**
     * Queue the message that tells an applicant of a deferral or a cancellation.
     *
     * Not sent from the decision: a bulk one would send up to a page of messages while the decider
     * waits, and each under that application's lock. An approval queues its own from
     * complete_approval().
     *
     * Deduplicated on the custom data, which carries a digest of the message: core takes a task that
     * is running for an equal one just queued, so without it a message corrected while the first is
     * being sent would never leave. Queued apart, the two tell who is the newest: a task whose digest is
     * no longer the record's stays silent, and the applicant reads the corrected message alone.
     *
     * @param stdClass $userenrolment The {user_enrolments} row decided, as the message is to describe it.
     * @param string $type Notification type: waitinglist or cancelation.
     * @return void
     */
    protected function queue_decision_notice(stdClass $userenrolment, string $type): void {
        $task = new \enrol_apply\task\notify_decision();
        $task->set_component('enrol_apply');
        $task->set_custom_data([
            'userenrolmentid' => (int) $userenrolment->id,
            'type' => $type,
            // A cancellation deletes the enrolment, so its template's {timeend} travels with the task.
            'timeend' => (int) $userenrolment->timeend,
            'message' => $this->message_digest((int) $userenrolment->id),
        ]);
        \core\task\manager::queue_adhoc_task($task, true);
    }

    /**
     * What tells the message now on an application's record from an earlier or a later one.
     *
     * A digest and not the text: the custom data of a task is read by no privacy request.
     *
     * @param int $userenrolmentid User enrolment the application belongs to.
     * @return string The digest.
     */
    protected function message_digest(int $userenrolmentid): string {
        return sha1(\enrol_apply\local\submission::outcome_message($userenrolmentid));
    }

    /**
     * Tell an applicant that their application was deferred or cancelled.
     *
     * Called from the ad-hoc task, so it re-establishes everything from the record, which outlives the
     * enrolment a cancellation deletes. A deferral is told only while the enrolment is still on the
     * waiting list; a cancellation deleted it, so nothing can have overtaken it. A record erased, or
     * pseudonymised with its applicant or its course, names nobody to tell. One whose message has
     * changed since is told by the task queued with the change.
     *
     * @param int $userenrolmentid User enrolment the decision was taken on.
     * @param string $type Notification type: waitinglist or cancelation.
     * @param int $timeend End date the enrolment carried, 0 for none.
     * @param string $digest The {@see message_digest()} the task was queued with.
     * @return void
     */
    public function notify_decided_application(int $userenrolmentid, string $type, int $timeend, string $digest): void {
        global $DB;

        $records = $DB->get_records(
            'enrol_apply_submission',
            ['userenrolmentid' => $userenrolmentid],
            'timecreated DESC, id DESC',
            'id, courseid, userid, enrolid',
            0,
            1
        );
        $record = reset($records);
        if (!$record || (int) $record->userid <= 0 || !$DB->record_exists('course', ['id' => $record->courseid])) {
            return;
        }
        if ($digest !== $this->message_digest($userenrolmentid)) {
            return;
        }

        $deferral = $type === 'waitinglist';
        if ($deferral && !$DB->record_exists('user_enrolments', ['id' => $userenrolmentid, 'status' => ENROL_APPLY_USER_WAIT])) {
            return;
        }

        $setting = $deferral ? 'waitmail' : 'cancelmail';
        $this->notify_applicant(
            (object) ['id' => (int) $record->enrolid, 'courseid' => (int) $record->courseid],
            (object) ['id' => $userenrolmentid, 'userid' => (int) $record->userid, 'timeend' => $timeend],
            $type,
            get_config('enrol_apply', $setting . 'subject'),
            get_config('enrol_apply', $setting . 'content')
        );
    }

    /**
     * Run code with the texts it composes in one person's language, as core does for a message it words.
     *
     * Every notice is composed by a task, whose own language is the site's.
     *
     * @param stdClass $reader The {user} record of who will read the text.
     * @param callable $compose The code; its return value is discarded.
     * @return void
     */
    protected function in_language_of(stdClass $reader, callable $compose): void {
        $previous = force_current_language((string) ($reader->lang ?? ''));
        try {
            $compose();
        } finally {
            force_current_language($previous);
        }
    }

    /**
     * Notify the applicant about the decision taken on their application, in their own language.
     *
     * @param stdClass $instance Course enrol instance.
     * @param stdClass $userenrolment User enrolment the decision applies to.
     * @param string $type Notification type: confirmation, cancelation or waitinglist.
     * @param string $subject Message subject taken from the plugin settings.
     * @param string $content Message body taken from the plugin settings.
     * @return void
     */
    protected function notify_applicant($instance, $userenrolment, $type, $subject, $content) {
        $user = core_user::get_user($userenrolment->userid);
        if (!$user) {
            return;
        }

        $this->in_language_of($user, function () use ($instance, $userenrolment, $user, $type, $subject, $content): void {
            $this->send_applicant_notification($instance, $userenrolment, $user, $type, $subject, $content);
        });
    }

    /**
     * Compose and send the message about a decision, in the current language.
     *
     * @param stdClass $instance Course enrol instance.
     * @param stdClass $userenrolment User enrolment the decision applies to.
     * @param stdClass $user The applicant.
     * @param string $type Notification type: confirmation, cancelation or waitinglist.
     * @param string $subject Message subject taken from the plugin settings.
     * @param string $content Message body taken from the plugin settings.
     * @return void
     */
    protected function send_applicant_notification($instance, $userenrolment, $user, $type, $subject, $content): void {
        global $CFG;

        require_once($CFG->dirroot . '/enrol/apply/notification.php');
        // Required for the course_get_url() function.
        require_once($CFG->dirroot . '/course/lib.php');

        $course = get_course($instance->courseid);

        /* All six subject and body settings ship empty and e-mail is on by default, so without
           this fallback a stock site mails the applicant a notification with no subject and no
           body. It is applied at read time because a settings.php default cannot reach an
           existing site: only a fresh install applies defaults unconditionally, and afterwards
           admin_apply_default_settings() skips every setting already stored.

           Resolved before update_mail_content(), so the default body gets the same placeholder
           substitution and escaping as an administrator's own. Subject and body fall back
           independently. */
        [$defaultsubject, $defaultcontent] = $this->default_notification($type, $course);
        if (trim((string) $subject) === '') {
            $subject = $defaultsubject;
        }
        if (trim((string) $content) === '') {
            $content = $defaultcontent;
        }

        $content = $this->update_mail_content($content, $course, $user, $userenrolment);

        /* Read from the durable record rather than passed in, so the approval notification,
           sent later from an adhoc task, gets it too. s() and not format_text(): the body
           around it is the administrator's trusted template, while this is free text a decider
           typed, landing in fullmessagehtml. nl2br keeps the decider's paragraphs; the
           plain-text half is derived from this by html_to_text() in the notification. */
        $outcome = \enrol_apply\local\submission::outcome_message((int) $userenrolment->id);
        if (trim($outcome) !== '') {
            $content .= '<br><br>' . nl2br(s($outcome));
        }

        $message = new enrol_apply_notification(
            $user,
            core_user::get_support_user(),
            $type,
            $subject,
            $content,
            course_get_url($course),
            $instance->courseid
        );
        message_send($message);
    }

    /**
     * The wording to send when the administrator has configured none.
     *
     * The subject and the body want different spellings of the course name. The body is HTML
     * and goes through update_mail_content(), which escapes what it substitutes; the subject is
     * plain text, so it takes the plain spelling, or a course called "R&D induction" would reach
     * the inbox as "R&amp;D induction".
     *
     * The default arm returns the empty pair, so a type without default wording keeps whatever
     * the administrator's settings hold; enrol_apply_notification's constructor is the one place
     * that refuses an unknown type.
     *
     * Read in the applicant's language, which {@see self::notify_applicant()} forces.
     *
     * @param string $type Notification type: confirmation, cancelation or waitinglist.
     * @param stdClass $course Course the application belongs to.
     * @return array Two-element list: the subject, then the body.
     */
    protected function default_notification($type, $course) {
        // Plain, because the subject is not HTML; see the docblock.
        $coursename = format_string($course->fullname, true, [
            'context' => context_course::instance($course->id),
            'escape' => false,
        ]);

        return match ($type) {
            'confirmation' => [
                get_string('confirmmailsubject_default', 'enrol_apply', $coursename),
                get_string('confirmmailcontent_default', 'enrol_apply'),
            ],
            'cancelation' => [
                get_string('cancelmailsubject_default', 'enrol_apply', $coursename),
                get_string('cancelmailcontent_default', 'enrol_apply'),
            ],
            'waitinglist' => [
                get_string('waitmailsubject_default', 'enrol_apply', $coursename),
                get_string('waitmailcontent_default', 'enrol_apply'),
            ],
            default => ['', ''],
        };
    }

    /**
     * Tell whoever decides that an application came in, or that a key admitted somebody.
     *
     * In two steps, both from the ad-hoc task: without a recipient, one task is queued for each, and
     * each of those tells its own. A notice that fails is then retried alone, instead of stopping the
     * ones after it and repeating the ones before. The recipients are worked out again on their turn,
     * so somebody who may no longer decide is not told.
     *
     * Everything is read back from the record: the comment, the frozen answers and what the key or
     * the choice was. Silent when there is nothing to tell any more: the record is gone or no longer
     * names its applicant or a course, an application was already decided or withdrawn, or the admitted
     * person is no longer enrolled.
     *
     * @param int $submissionid Row id in enrol_apply_submission.
     * @param int $recipientid Who to tell; 0 to queue one task for each recipient.
     * @return void
     */
    public function notify_new_application(int $submissionid, int $recipientid = 0): void {
        global $DB;

        $record = $DB->get_record('enrol_apply_submission', ['id' => $submissionid]);
        if (!$record || (int) $record->userid <= 0) {
            return;
        }
        $instance = $DB->get_record('enrol', ['id' => $record->enrolid, 'enrol' => 'apply']);
        $userenrolment = $DB->get_record('user_enrolments', ['id' => $record->userenrolmentid]);
        if (!$instance || !$userenrolment) {
            return;
        }

        $outcome = (int) $record->keyoutcome;
        $admitted = $outcome === \enrol_apply\local\submission::KEY_ADMITTED;
        $stands = $admitted
            ? (int) $userenrolment->status === ENROL_USER_ACTIVE
            : \enrol_apply\local\queue::is_awaiting_decision($userenrolment);
        if (!$stands) {
            return;
        }

        /* The application's group, as groupscope::application_group() reads it: the key's on a key
           route, the chosen one otherwise (C-D4). A narrowed recipient is told of the application by
           it, exactly as the queue will list it to them. */
        $recipients = $this->application_recipients(
            $instance,
            $userenrolment,
            \enrol_apply\local\groupscope::application_group((int) $userenrolment->id)
        );
        if ($recipientid === 0) {
            // All of them or none: a fan-out cut short is retried whole.
            $transaction = $DB->start_delegated_transaction();
            foreach (array_keys($recipients) as $id) {
                $task = new \enrol_apply\task\notify_application();
                $task->set_component('enrol_apply');
                $task->set_custom_data(['submissionid' => $submissionid, 'recipientid' => (int) $id]);
                \core\task\manager::queue_adhoc_task($task, true);
            }
            $transaction->allow_commit();
            return;
        }
        if (!isset($recipients[$recipientid])) {
            return;
        }

        $keygroupid = (int) $record->keygroupid;
        [$recipient, $manageurl] = $recipients[$recipientid];
        $this->send_application_notification(
            $recipient,
            $manageurl,
            $instance,
            (int) $record->userid,
            (string) $record->comment,
            \enrol_apply\local\submission::read_snapshot($submissionid),
            $admitted ? $keygroupid : 0,
            $outcome === \enrol_apply\local\submission::KEY_FOR_REVIEW ? $keygroupid : 0,
            $outcome === \enrol_apply\local\submission::KEY_NONE ? max(0, (int) ($record->chosengroupid ?? 0)) : 0
        );
    }

    /**
     * Everybody configured to hear about a new application, or about an admission by key.
     *
     * The same recipients either way (G8): whoever would have decided the application keeps
     * sight of who came in without them.
     *
     * A course recipient narrowed by separate groups ({@see \enrol_apply\local\groupscope}) is
     * told only of an application whose group (its key's, or the chosen one) is one of theirs, on a
     * method its groups' deciders decide (C-D20), judged for the recipient and never for the
     * current user: the queue would show them nothing else. The mentors
     * and the site-wide recipients are not narrowed, as their delegation does not come from the
     * course.
     *
     * @param stdClass $instance Course enrol instance.
     * @param stdClass $userenrolment The applicant's {user_enrolments} row.
     * @param int $groupid The application's group, as groupscope::application_group() reads it:
     *     the key's whatever the key did, or the chosen one; 0 for none. Narrows the recipients.
     * @return array User id => [their {user} record, the moodle_url of the queue that lists the
     *     application to them], each once, at the first level that reaches them.
     */
    protected function application_recipients(stdClass $instance, stdClass $userenrolment, int $groupid): array {
        $recipients = [];

        /* Users holding the capability in the course context: under "the deciders of the
           application's group" the setting needs the group to choose them. */
        foreach ($this->get_notifycoursebased_users($instance, $groupid) as $user) {
            /* Not kept: a recipient narrowed out here who also mentors the applicant is still told
               below, by the level that is theirs. */
            if (
                !\enrol_apply\local\groupscope::allows_group(
                    (int) $instance->courseid,
                    $groupid,
                    (int) $user->id,
                    \enrol_apply\local\groupscope::DECIDE,
                    (int) $instance->id
                )
            ) {
                continue;
            }
            $recipients[(int) $user->id] = [$user, new moodle_url('/enrol/apply/manage.php', ['id' => $instance->id])];
        }

        // Users holding the capability in the applicant's own user context.
        foreach ($this->get_notifyuserbased_users($userenrolment->userid) as $user) {
            $recipients[(int) $user->id] ??= [
                $user,
                new moodle_url('/enrol/apply/manage.php', ['userenrol' => $userenrolment->id]),
            ];
        }

        // Users configured globally in the plugin settings.
        foreach ($this->get_notifyglobal_users() as $user) {
            $recipients[(int) $user->id] ??= [$user, new moodle_url('/enrol/apply/manage.php')];
        }

        return $recipients;
    }

    /**
     * Tell one person about a new application, or about an admission by key, in their language.
     *
     * An admission names its key group and links to the applicant's profile instead of a queue that
     * holds nothing for it. An application a valid key sent for review is an ordinary new
     * application that also names its key group, by the same rule as an admission. An application
     * made with a chosen group names that group too (C-D4), by the same per-recipient rule
     * ({@see application_notification_body()}).
     *
     * @param stdClass $recipient Who to tell.
     * @param moodle_url $manageurl The queue that lists the application to them.
     * @param stdClass $instance Course enrol instance.
     * @param int $userid Applicant user id.
     * @param string $applydescription Comment submitted with the application.
     * @param array $submitted Key, label and value of every submitted field and answer, as
     *     submission::read_snapshot() gives them: the answers given in this application, never the account's.
     * @param int $admittedgroupid The key group of an admission by key; 0 for an application waiting for review.
     * @param int $reviewgroupid The key group of an application a valid key sent for review; 0 otherwise.
     * @param int $chosengroupid The group the applicant chose, 0 for none; named in the notice.
     * @return void
     */
    protected function send_application_notification(
        stdClass $recipient,
        moodle_url $manageurl,
        $instance,
        $userid,
        string $applydescription,
        array $submitted,
        int $admittedgroupid = 0,
        int $reviewgroupid = 0,
        int $chosengroupid = 0
    ) {
        global $CFG, $DB;

        require_once($CFG->dirroot . '/enrol/apply/notification.php');
        // Required for the course_get_url() function.
        require_once($CFG->dirroot . '/course/lib.php');

        $course = get_course($instance->courseid);
        $applicant = core_user::get_user($userid);

        /* Not MUST_EXIST: a group deleted since the key resolved must not cost the deciders the
           notice. It then names no group.
           An application for review carries the same object and is still mailed as an application:
           only 'admitted' turns it into news. */
        $admission = null;
        $namedgroupid = $admittedgroupid > 0 ? $admittedgroupid : $reviewgroupid;
        if ($namedgroupid > 0) {
            $admission = (object) [
                'admitted' => $admittedgroupid > 0,
                'grouprecord' => $DB->get_record('groups', ['id' => $namedgroupid], 'id, courseid, name, visibility') ?: null,
            ];
        }
        $admitted = $admission !== null && $admission->admitted;
        if ($admitted) {
            $manageurl = new moodle_url('/user/profile.php', ['id' => $userid]);
        }

        /* The group the applicant chose, carried like the key group above. Not MUST_EXIST either: a
           group deleted since the choice was resolved names nothing. */
        $choice = $chosengroupid > 0
            ? (object) [
                'grouprecord' => $DB->get_record('groups', ['id' => $chosengroupid], 'id, courseid, name, visibility') ?: null,
            ]
            : null;

        $this->in_language_of($recipient, fn() => $this->send_application_notification_to(
            $recipient,
            $applicant,
            $this->application_notification_body(
                $recipient,
                $manageurl,
                $course,
                $applicant,
                $applydescription,
                $submitted,
                $admission,
                $choice
            ),
            $manageurl,
            $instance->courseid,
            $admitted
        ));
    }

    /**
     * The new-application e-mail for one recipient, carrying only the submitted fields they may see.
     *
     * Each recipient reads what the review page would show them, judged in the course context by
     * the snapshot's own masking rule ({@see \enrol_apply\reportbuilder\local\formatters\submission::visible_keys()}),
     * so a mentor holding nothing in the course gets the name fields only and nobody reads a field
     * core would hide from them on the applicant's profile.
     *
     * The key group of an admission, or of an application a key sent for review, is named the same
     * way: only to a recipient holding the capability in the course, the gate the review page's
     * group chooser applies, and who may see the group by core's visibility rule
     * ({@see \enrol_apply\local\groupvisibility::visible_to()}), judged for the recipient rather
     * than for the current user, which a task's is not. A mentor, who holds the capability in
     * the applicant's user context alone, a site-wide recipient without it, and a recipient a
     * hidden group is hidden from are told of the key without the group, as the page would tell
     * them. The group an applicant chose is named by the same rule, and to the rest the notice
     * says only that a group was chosen.
     *
     * @param stdClass $recipient User the message goes to.
     * @param moodle_url $manageurl Link to the screen where the application can be decided.
     * @param stdClass $course Course applied for.
     * @param stdClass $applicant Applicant.
     * @param string $applydescription Comment submitted with the application.
     * @param array $submitted Key, label and value of every submitted field, in form order.
     * @param stdClass|null $admission For an admission by key, or an application a valid key sent
     *     for review: 'admitted' (which of the two), and 'grouprecord', the key group's {groups}
     *     record, null when the group is gone.
     * @param stdClass|null $choice For an application made with a chosen group: 'grouprecord', its
     *     {groups} record, null when the group is gone.
     * @return string Rendered HTML body.
     */
    protected function application_notification_body(
        $recipient,
        $manageurl,
        $course,
        $applicant,
        $applydescription,
        array $submitted,
        ?stdClass $admission = null,
        ?stdClass $choice = null
    ): string {
        global $PAGE;

        $formatter = \enrol_apply\reportbuilder\local\formatters\submission::class;
        $coursecontext = context_course::instance($course->id);
        $visible = $formatter::visible_keys($coursecontext, (int) $recipient->id);
        $shown = array_values(array_filter(
            $submitted,
            static fn(array $pair): bool => $formatter::shows((string) $pair['key'], $visible)
        ));

        return $PAGE->get_renderer('enrol_apply')->application_notification_mail_body(
            $course,
            $applicant,
            $manageurl,
            $applydescription,
            $shown,
            $admission === null
                ? null
                : $this->group_name_for($admission->grouprecord, $coursecontext, (int) $recipient->id),
            $admission !== null && !$admission->admitted,
            $choice === null
                ? null
                : $this->group_name_for($choice->grouprecord, $coursecontext, (int) $recipient->id)
        );
    }

    /**
     * The name of a group for a recipient's notice, or nothing where it may not be told to them.
     *
     * Only to a recipient holding enrol/apply:manageapplications in the course, the gate the review
     * page's group chooser applies, and not through a course role their lapsed enrolment left behind
     * ({@see \enrol_apply\local\groupscope::holds_in_course()}: a mentor is a recipient too), who
     * may see the group by core's visibility rule ({@see \enrol_apply\local\groupvisibility::visible_to()}),
     * judged for the recipient rather than for the current user, which a task's is not; and never
     * for a group that is gone.
     *
     * Formatted here, in the recipient's language, because a site may name its groups in several.
     *
     * @param stdClass|null $group The {groups} record, null when the group is gone.
     * @param context_course $coursecontext The course applied for.
     * @param int $recipientid The recipient.
     * @return string The plain name, which the template escapes like the course's; empty when it may not be told.
     */
    protected function group_name_for(?stdClass $group, context_course $coursecontext, int $recipientid): string {
        if (
            $group === null
            || !\enrol_apply\local\groupscope::holds_in_course('enrol/apply:manageapplications', $coursecontext, $recipientid)
            || !\enrol_apply\local\groupvisibility::visible_to($group, $recipientid)
        ) {
            return '';
        }

        return format_string($group->name, true, ['context' => $coursecontext, 'escape' => false]);
    }

    /**
     * Send one new-application notification.
     *
     * @param stdClass $recipient User to notify.
     * @param stdClass $applicant User who applied.
     * @param string $content Rendered message body.
     * @param moodle_url $manageurl Link to the screen where the application can be decided, or
     *     to the applicant's profile for an admission.
     * @param int $courseid Course the application belongs to.
     * @param bool $admitted Whether a group key admitted the applicant without review.
     * @return void
     */
    protected function send_application_notification_to(
        $recipient,
        $applicant,
        $content,
        $manageurl,
        $courseid,
        bool $admitted = false
    ) {
        $message = new enrol_apply_notification(
            $recipient,
            $applicant,
            $admitted ? 'admission' : 'application',
            $admitted
                ? get_string('mailtoteacher_admitted_subject', 'enrol_apply')
                : get_string('mailtoteacher_subject', 'enrol_apply'),
            $content,
            $manageurl,
            $courseid
        );
        message_send($message);
    }

    /**
     * Returns the actively enrolled users of a course who should be notified about new applications.
     *
     * Only active enrolments count: the message links to the course's approval queue, whose
     * require_login() refuses a user whose own enrolment is suspended or outside its dates, even
     * though their role, and with it the capability, survives.
     *
     * The setting is read by {@see \enrol_apply\local\notifyrecipients::parse()}: nobody, every one
     * of them, the people picked by name, or the deciders of the application's group
     * ({@see \enrol_apply\local\notifyrecipients::for_group()}) together with the people picked by
     * name. Only that last reading uses $groupid, so a caller that does not know the group gets
     * what it always got for every other value. The caller still narrows each recipient by
     * groupscope::allows_group(), the people picked by name included.
     *
     * Note: mostly copied from the get_users_from_config() function in moodlelib.php.
     *
     * @param stdClass $instance Enrol apply instance record.
     * @param int $groupid The application's group ({@see \enrol_apply\local\groupscope::application_group()}),
     *     0 for none.
     * @return array Array of user records keyed by user id.
     */
    public function get_notifycoursebased_users($instance, int $groupid = 0) {
        $setting = \enrol_apply\local\notifyrecipients::parse((string) ($instance->customtext3 ?? ''));
        if (!$setting->everyone && !$setting->group && !$setting->ids) {
            return [];
        }

        $context = context_course::instance($instance->courseid);

        /* We have to make sure that users still hold the necessary capability. It is
           faster to fetch them all first and then test whether they are present than
           to validate them one by one. */
        $users = get_enrolled_users($context, 'enrol/apply:manageapplications', 0, 'u.*', null, 0, 0, true);

        if ($setting->everyone) {
            return $users;
        }

        $result = [];
        if ($setting->group) {
            $result = \enrol_apply\local\notifyrecipients::for_group(
                $users,
                (int) $instance->courseid,
                (int) $instance->id,
                $groupid
            );
        }
        foreach ($setting->ids as $uid) {
            if (isset($users[$uid])) {
                $result[$uid] = $users[$uid];
            }
        }

        return $result;
    }

    /**
     * Returns users holding the manage capability in the applicant's own user context.
     *
     * This is what lets a mentor decide on the applications of the users assigned to them.
     *
     * @param int $userid Applicant user id.
     * @return array Array of user records keyed by user id.
     */
    public function get_notifyuserbased_users($userid) {
        $usercontext = context_user::instance($userid, IGNORE_MISSING);
        if (!$usercontext) {
            return [];
        }

        return get_users_by_capability($usercontext, 'enrol/apply:manageapplications');
    }

    /**
     * Returns users who should be notified about new applications for any course.
     *
     * @return array Array of user records keyed by user id.
     */
    public function get_notifyglobal_users() {
        return get_users_from_config($this->get_config('notifyglobal'), 'enrol/apply:manageapplications', false);
    }

    /**
     * Replace the supported placeholders in a configured notification body.
     *
     * The result is sent as HTML, so every substituted value is escaped.
     *
     * @param string $content Configured message body.
     * @param stdClass $course Course the application belongs to.
     * @param stdClass $user Applicant user record.
     * @param stdClass $userenrolment User enrolment the message is about.
     * @return string The message body with placeholders replaced.
     */
    protected function update_mail_content($content, $course, $user, $userenrolment) {
        // One pass: a value that itself holds a placeholder is never expanded again.
        return strtr($content, [
            '{firstname}' => s($user->firstname),
            '{content}' => format_string($course->fullname, true, ['context' => context_course::instance($course->id)]),
            '{lastname}' => s($user->lastname),
            '{username}' => s($user->username),
            '{timeend}' => !empty($userenrolment->timeend) ? userdate($userenrolment->timeend, '', $user->timezone) : '',
        ]);
    }

    /**
     * Unenrol a user, taking this plugin's own rows with them.
     *
     * Core deletes the user_enrolments row but knows nothing about the application info
     * hanging off it, and unenrolment happens from plenty of places this plugin does not
     * control (the participants page, user deletion, course deletion). Without this the
     * comment outlives the enrolment it belongs to, which also makes it invisible to the
     * privacy provider, whose queries join through user_enrolments.
     *
     * @param stdClass $instance Course enrol instance.
     * @param int $userid User being unenrolled.
     * @return void
     */
    public function unenrol_user(stdClass $instance, $userid) {
        global $DB;

        $userenrolmentid = $DB->get_field('user_enrolments', 'id', [
            'enrolid' => $instance->id,
            'userid' => $userid,
        ]);
        if ($userenrolmentid) {
            $DB->delete_records('enrol_apply_applicationinfo', ['userenrolmentid' => $userenrolmentid]);
        }

        parent::unenrol_user($instance, $userid);
    }

    /**
     * Restore an enrol instance from a backup file.
     *
     * @param restore_enrolments_structure_step $step Restore step running the restore.
     * @param stdClass $data Instance data from the backup file.
     * @param stdClass $course Course being restored into.
     * @param int $oldid Instance id recorded in the backup file.
     * @return void
     */
    public function restore_instance(restore_enrolments_structure_step $step, stdClass $data, $course, $oldid) {
        /* customtext3 holds markers and a list of user ids to notify. Ids from another site point
           at different people here, so a cross-site restore keeps the markers and drops the ids. */
        $data->customtext3 = \enrol_apply\local\notifyrecipients::for_restore(
            (string) ($data->customtext3 ?? ''),
            $step->get_task()->is_samesite()
        );

        /* A cohort id from another site names a different group of people here, so the
           restriction degrades to the -1 sentinel rather than to 0: allow_apply() reads it
           as a live refusal, where a 0 would quietly drop the restriction the course was
           backed up with. */
        if (!empty($data->customint5) && !$step->get_task()->is_samesite()) {
            $data->customint5 = -1;
        }

        /* customtext4 names fields by site-local id for custom fields, so an envelope from
           another site can name fields that do not exist here or that this site does not
           allow. resolve() intersects against this site on every read anyway, but rewriting
           it now means the stored value matches what the instance will actually collect
           rather than carrying a set nobody can see. */
        if (!empty($data->customtext4)) {
            $data->customtext4 = \enrol_apply\local\fields::resolve($data)->to_json();
        }

        /* Unconditionally, and not only when the restore is cross-site. is_samesite() falls
           back to comparing a wwwroot string taken from the archive itself when the site
           identifier hash is absent, so it is forgeable - and the thing being switched off
           here writes to {user}. Somebody restoring a course they built elsewhere re-ticks
           the box if they meant it. backup_test::test_a_restore_switches_the_profile_write_off
           holds this. */
        $data->customint8 = 0;

        $instanceid = $this->add_instance($course, (array) $data);
        $step->set_mapping('enrol', $oldid, $instanceid);
    }

    /**
     * Restore a single user enrolment from a backup file.
     *
     * @param restore_enrolments_structure_step $step Restore step running the restore.
     * @param stdClass $data User enrolment data from the backup file.
     * @param stdClass $instance Enrol instance the enrolment belongs to.
     * @param int $userid User the enrolment belongs to.
     * @param int $oldinstancestatus Status the instance had when the backup was taken.
     * @return void
     */
    public function restore_user_enrolment(
        restore_enrolments_structure_step $step,
        $data,
        $instance,
        $userid,
        $oldinstancestatus
    ) {
        global $DB;

        $this->enrol_user($instance, $userid, null, $data->timestart, $data->timeend, $data->status);

        /* Core registers no mapping for user_enrolments, so the plugin builds its own:
           the application comments are keyed by user enrolment id and have no other way
           back. This works because core writes <user_enrolments> into the enrol element
           before add_plugin_structure() appends the plugin's own data
           (backup/moodle2/backup_stepslib.php), so this method has already run by the
           time restore_enrol_apply_plugin processes an application. Should that order
           ever change, get_mappingid() returns false there and the comment is dropped
           rather than mis-attached. */
        $newid = $DB->get_field('user_enrolments', 'id', ['enrolid' => $instance->id, 'userid' => $userid]);
        if ($newid) {
            $step->set_mapping('enrol_apply_userenrolment', $data->id, $newid);
        }
    }

    /**
     * Returns the user who is responsible for enrolments in the given instance.
     *
     * Usually the editing teacher with the "highest authority" as defined by
     * sort_by_roleassignment_authority() who holds 'enrol/apply:manage'.
     *
     * @param int $instanceid Enrolment instance id.
     * @return stdClass User record.
     */
    protected function get_enroller($instanceid) {
        global $DB;

        if ($this->lasternollerinstanceid == $instanceid && $this->lasternoller) {
            return $this->lasternoller;
        }

        $instance = $DB->get_record('enrol', ['id' => $instanceid, 'enrol' => $this->get_name()], '*', MUST_EXIST);
        $context = context_course::instance($instance->courseid);

        if ($users = get_enrolled_users($context, 'enrol/apply:manage')) {
            $users = sort_by_roleassignment_authority($users, $context);
            $this->lasternoller = reset($users);
            unset($users);
        } else {
            $this->lasternoller = parent::get_enroller($instanceid);
        }

        $this->lasternollerinstanceid = $instanceid;

        return $this->lasternoller;
    }
}

/**
 * The plugin's own icons, mapped to Font Awesome.
 *
 * The review page's key chip needs a key, and core's i/key is listed in
 * icon_system_fontawesome::get_deprecated_icons() on 5.3, so the chip names an icon of its own.
 * There is no pix/ file behind it: every theme this plugin supports renders icons through Font
 * Awesome.
 *
 * @return array Icon name => Font Awesome classes.
 */
function enrol_apply_get_fontawesome_icon_map() {
    return [
        'enrol_apply:key' => 'fa-key',
    ] + \enrol_apply\local\dimensionskit\assets::icon_map();
}

/**
 * Lists each apply instance's queue among the course's reports, for whoever may open it.
 *
 * The queue is otherwise reached through the enrolment methods node, which core shows only to
 * holders of moodle/course:enrolreview: a moderator who decides or views applications without
 * editing enrolment methods would have no way to it but its url. The Reports node is built
 * after enrol_add_course_navigation() runs, which is why this is a file-scope callback rather
 * than part of enrol_apply_plugin::add_course_navigation().
 *
 * The link is offered on {@see \enrol_apply\local\queue::may_list_instance()}, the test
 * manage.php?id= applies, so it never leads to a refusal. Core removes an empty Reports node
 * before this runs; it is put back on core's own condition, moodle/site:viewreports.
 *
 * @param navigation_node $parentnode The course administration node.
 * @param stdClass $course The course.
 * @param context_course $context The course context.
 * @return void
 */
function enrol_apply_extend_navigation_course(navigation_node $parentnode, stdClass $course, context_course $context): void {
    if (!\enrol_apply\local\queue::may_list_instance($context)) {
        return;
    }

    $instances = array_values(array_filter(
        enrol_get_instances((int) $course->id, false),
        static fn(stdClass $instance): bool => $instance->enrol === 'apply'
    ));
    if (!$instances) {
        return;
    }

    $reports = $parentnode->get('coursereports', navigation_node::TYPE_CONTAINER);
    if (!$reports) {
        if (!\enrol_apply\local\groupscope::holds_in_course('moodle/site:viewreports', $context)) {
            return;
        }
        $reports = $parentnode->add(
            get_string('reports'),
            new moodle_url('/report/view.php', ['courseid' => (int) $course->id]),
            navigation_node::TYPE_CONTAINER,
            null,
            'coursereports',
            new pix_icon('i/stats', '')
        );
    }

    $plugin = enrol_get_plugin('apply');
    foreach ($instances as $instance) {
        // One instance needs no name; several are told apart by theirs.
        $label = count($instances) === 1
            ? get_string('confirmusers', 'enrol_apply')
            : get_string('confirmusersinstance', 'enrol_apply', $plugin->get_instance_name($instance));
        $reports->add(
            $label,
            new moodle_url('/enrol/apply/manage.php', ['id' => (int) $instance->id]),
            navigation_node::TYPE_SETTING,
            null,
            'enrol_apply_queue_' . (int) $instance->id,
            new pix_icon('i/enrolusers', '')
        );
    }
}
