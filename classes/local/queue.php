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

namespace enrol_apply\local;

use context;
use context_course;
use context_system;
use context_user;
use moodle_url;
use stdClass;

/**
 * What counts as an application awaiting a decision, and who may decide it.
 *
 * awaiting_decision_where() is the only SQL definition of "awaiting a decision" in the plugin:
 * the approval queue, the review lookup, the previous/next walk, the other-applications warning,
 * the retention sweep and the decision methods' own lookup
 * ({@see \enrol_apply_plugin::get_pending_user_enrolment()}) all read it, so a filter that is also
 * a correctness boundary cannot drift between copies.
 *
 * is_awaiting_decision() is the one deliberate second expression of the rule, for
 * {user_enrolments} rows that are already loaded where no query of this plugin's can apply the
 * SQL form: the selection core's participants page hands to a bulk decision, the row behind each
 * of that page's action icons, and the live enrolment the report's outcome column describes from
 * a display callback. Keep the two in step by hand; there is no third.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class queue {
    /** @var int How many of an applicant's earlier applications the review page lists. */
    public const PRIOR_APPLICATIONS_SHOWN = 5;

    /**
     * The SQL predicate for an application still awaiting a decision.
     *
     * An undecided application is "not active AND has not expired", and the second clause is the
     * easy one to leave out: process_expirations() re-suspends an ACTIVE enrolment whose period
     * ran out when expiredaction is "suspend", and that row would otherwise surface as a fresh
     * application from somebody approved long ago.
     *
     * Nothing this plugin writes puts a period on a pending or waiting-list row - apply() stamps
     * none, and wait_enrolment() clears any the row was carrying - but that is a property of the
     * writers, not of the table: enrol_apply_plugin::restore_user_enrolment() passes an archived
     * timeend through verbatim, so a foreign archive can produce any value.
     *
     * The caller must alias the user enrolment "ue".
     *
     * @return array Two-element array of the where clauses and their named parameters.
     */
    public static function awaiting_decision_where(): array {
        return [
            ['ue.status != :active', '(ue.timeend = 0 OR ue.timeend > :now)'],
            ['active' => ENROL_USER_ACTIVE, 'now' => time()],
        ];
    }

    /**
     * The same predicate as a condition on an id: whether that user enrolment still awaits a decision.
     *
     * For a query over the durable records, whose application may have left the queue with nobody
     * deciding it: unenrolled (no row), past its end date, or never matched to one (id 0). The two
     * values are integers this class sets, written into the SQL, because the callers put it where a
     * parameter has no place (a report's base field) or in the same statement more than once.
     *
     * @param string $ueid SQL naming the user enrolment id, such as "s.userenrolmentid".
     * @return string The condition, with no parameters.
     */
    public static function awaiting_decision_exists(string $ueid): string {
        return "EXISTS (SELECT 1 FROM {user_enrolments} ue WHERE ue.id = {$ueid} AND "
            . self::awaiting_decision_condition('ue') . ')';
    }

    /**
     * The same predicate over a {user_enrolments} table a query already joins, under its own alias.
     *
     * Not true, and not false either, of a row the join left empty. Its values are written into the SQL
     * for the reason {@see awaiting_decision_exists()} gives.
     *
     * @param string $alias The alias of the joined table.
     * @return string The condition, with no parameters.
     */
    public static function awaiting_decision_condition(string $alias): string {
        [$wheres, $params] = self::awaiting_decision_where();
        $replace = ['ue.' => "{$alias}."];
        foreach ($params as $name => $value) {
            $replace[":{$name}"] = (string) (int) $value;
        }

        return strtr(implode(' AND ', $wheres), $replace);
    }

    /**
     * The same predicate, applied to a user enrolment row that is already loaded.
     *
     * The twin of {@see awaiting_decision_where()}; keep the two in step. Two callers are on
     * core's participants page, which hands over {user_enrolments} rows rather than running a
     * query of this plugin's: the bulk decisions, which get the selection, and
     * get_user_enrolment_actions(), which gets one row per action icon it is asked to build. The
     * third is the report's outcome formatter
     * ({@see \enrol_apply\reportbuilder\local\formatters\submission::outcome()}), a display
     * callback that is handed a row and can run no SQL; it uses this so that "back in the queue"
     * and "expired" split exactly where the queue does.
     *
     * The timeend clause matters most on the participants page, because core paints its own
     * status badge from the same status value: under an expiredaction of suspend, somebody
     * approved long ago comes back reading exactly like a fresh application. Under the shipped
     * default of ENROL_EXT_REMOVED_KEEP the row stays active and the first clause excludes it.
     *
     * Written as the SQL is - timeend 0 or in the future - so a negative timeend counts as
     * expired here too.
     *
     * @param stdClass $userenrolment A {user_enrolments} row, carrying at least status and timeend.
     * @return bool True when this enrolment is an application still awaiting a decision.
     */
    public static function is_awaiting_decision(stdClass $userenrolment): bool {
        if ((int) $userenrolment->status === ENROL_USER_ACTIVE) {
            return false;
        }

        $timeend = (int) $userenrolment->timeend;

        return $timeend === 0 || $timeend > time();
    }

    /**
     * Whether an application is the current user's own, which they may not decide.
     *
     * The one definition of self-decision: can_manage_application() refuses it, and with it every
     * decision method, the participants page's bulk decisions and core's "Edit enrolment"; the
     * queue offers no selection on such a row and the review page no decision form, and both say
     * why. A site administrator is exempt, as from every capability check, so a site run by one
     * person can still decide.
     *
     * @param int $userid The applicant.
     * @return bool True when the current user is the applicant and not a site administrator.
     */
    public static function is_own_application(int $userid): bool {
        global $USER;

        return $userid === (int) $USER->id && !is_siteadmin();
    }

    /**
     * The applications of one course the current user may open the review page of, by user enrolment.
     *
     * The SQL form of {@see \enrol_apply_plugin::can_view_application()} over the course's
     * applications still awaiting a decision ({@see awaiting_decision_where()}), built from the
     * queue's own scope clauses rather than a second rule, so the course report can offer its
     * Review action ({@see \enrol_apply\reportbuilder\local\systemreports\course_applications::can_review()})
     * with a few queries per page instead of a check per row. Level for level:
     *
     * - deciding (can_manage_application()): everything at the system level, unless the reader
     *   switched role in the course ({@see groupscope::system_exempt()}); the deciding capability in
     *   the course, narrowed by separate groups as the instance queue is ({@see groupscope::where()});
     *   and the mentees, as the mentee queue lists them ({@see applications::get_mentees()}), except
     *   for a site administrator previewing a switched role. None of these reaches the reader's own
     *   application ({@see is_own_application()});
     * - viewing (S5): the viewing capability in the course, narrowed the same way by its own system
     *   exemption, the reader's own application included, as can_view_application() does.
     *
     * Both course levels read the capability through {@see groupscope::holds_in_course()}, as the two
     * branches do: a reader whose own enrolment in the course lapsed gets nothing from them, and keeps
     * their mentees.
     *
     * One query per level that applies, three at most beside the mentee lookup.
     * test_the_reviewable_set_agrees_with_can_view_application holds the agreement row by row.
     *
     * @param int $courseid The course.
     * @return array User enrolment id => true.
     */
    public static function reviewable_in_course(int $courseid): array {
        global $DB, $USER;

        $context = context_course::instance($courseid, IGNORE_MISSING);
        if (!$context) {
            return [];
        }

        [$awaiting, $baseparams] = self::awaiting_decision_where();
        $baseparams += ['reviewcourse' => $courseid, 'reviewenrol' => 'apply'];
        $base = 'SELECT ue.id
                   FROM {user_enrolments} ue
                   JOIN {enrol} e ON e.id = ue.enrolid
                  WHERE e.courseid = :reviewcourse AND e.enrol = :reviewenrol
                    AND ' . implode(' AND ', $awaiting);

        $ids = [];
        $read = static function (array $wheres, array $params) use ($DB, $base, $baseparams, &$ids): void {
            $sql = $base . ($wheres ? ' AND ' . implode(' AND ', $wheres) : '');
            foreach ($DB->get_fieldset_sql($sql, $baseparams + $params) as $id) {
                $ids[(int) $id] = true;
            }
        };

        // Nobody decides their own application but a site administrator.
        $notown = is_siteadmin() ? [[], []] : [['ue.userid <> :reviewself'], ['reviewself' => (int) $USER->id]];

        $userid = (int) $USER->id;
        if (groupscope::system_exempt($courseid, $userid, groupscope::DECIDE)) {
            $read($notown[0], $notown[1]);
        } else {
            if (groupscope::holds_in_course(groupscope::DECIDE, $context)) {
                $groups = groupscope::narrowed_to($courseid, $userid, groupscope::DECIDE);
                [$wheres, $params] = $notown;
                if ($groups !== null) {
                    [$groupwhere, $groupparams] = groupscope::where($groups);
                    $wheres[] = $groupwhere;
                    $params += $groupparams;
                }
                $read($wheres, $params);
            }

            // The mentor level, which can_manage_application() withholds from a switched administrator.
            if (!(is_siteadmin() && groupscope::switched($courseid))) {
                $mentees = applications::get_mentees();
                if ($mentees) {
                    [$insql, $inparams] = $DB->get_in_or_equal($mentees, SQL_PARAMS_NAMED, 'reviewmentee');
                    $read(array_merge($notown[0], ["ue.userid {$insql}"]), $notown[1] + $inparams);
                }
            }
        }

        if (groupscope::holds_in_course(groupscope::VIEW, $context)) {
            $groups = groupscope::narrowed_to($courseid, $userid, groupscope::VIEW);
            if ($groups === null) {
                $read([], []);
            } else {
                [$groupwhere, $groupparams] = groupscope::where($groups);
                $read([$groupwhere], $groupparams);
            }
        }

        return $ids;
    }

    /**
     * One application, if it is still awaiting a decision.
     *
     * One lookup for three outcomes - never applied, already decided, enrolment gone - because
     * they are the same thing to somebody following a stale link, which is who reaches this.
     *
     * That stops anybody telling a decided application from a deleted one. It does not hide
     * whether an id names a pending application: the page refuses a pending one through
     * require_review_access() and renders "no application" for the rest, as any Moodle page
     * that refuses by capability answers about its own object, and the refusal names neither
     * the applicant nor the course. The caller cannot be authorised before this runs: the
     * context to authorise against is derived from this row.
     *
     * The profile snapshot belongs to the durable record only, with no fallback: the
     * applicationinfo row has never held one, so an application that predates that record shows
     * its comment and no snapshot rather than an empty one that looks like "they filled nothing
     * in". The caller reads it by submissionid, which is null for such an application.
     *
     * @param int $userenrolmentid User enrolment id.
     * @return stdClass|null The application, or null when there is none to decide.
     */
    public static function application(int $userenrolmentid): ?stdClass {
        global $DB;

        [$wheres, $params] = self::awaiting_decision_where();
        $params['ueid'] = $userenrolmentid;
        $params['enrol'] = 'apply';

        /* The decision columns come from a table this query already left joins, so they cost
           nothing. They let the review page say who deferred an application, when, and what
           they wrote to the applicant; s.id is what links the page to the durable record.
           The record is the NEWEST of the user enrolment, by the NOT EXISTS shape of
           the queue table's own join (applications) and groupscope::where(), so an enrolment carrying
           two records (a restore, a hand edit) is one row and the page reads the decision of the
           record the queue judges it by. */
        $sql = "SELECT ue.id, ue.userid, ue.enrolid, ue.status, ue.timecreated AS applydate,
                       COALESCE(s.comment, ai.comment) AS applycomment,
                       s.id AS submissionid, s.status AS recordstatus, s.timedecided,
                       s.decidedby, s.outcomemessage, s.decisionnote,
                       e.courseid, c.fullname AS coursename
                  FROM {user_enrolments} ue
             LEFT JOIN {enrol_apply_applicationinfo} ai ON ai.userenrolmentid = ue.id
             LEFT JOIN {enrol_apply_submission} s ON s.userenrolmentid = ue.id
                       AND NOT EXISTS (
                           SELECT 1
                             FROM {enrol_apply_submission} snewer
                            WHERE snewer.userenrolmentid = s.userenrolmentid
                              AND (snewer.timecreated > s.timecreated
                                   OR (snewer.timecreated = s.timecreated AND snewer.id > s.id))
                       )
                  JOIN {enrol} e ON e.id = ue.enrolid
                  JOIN {course} c ON c.id = e.courseid
                 WHERE ue.id = :ueid AND e.enrol = :enrol AND " . implode(' AND ', $wheres);

        return $DB->get_record_sql($sql, $params) ?: null;
    }

    /**
     * Which queue this operator is working in, and where that queue lives.
     *
     * The review page serves three audiences with a different queue behind each, so "the next
     * application" means nothing until this is settled. It is derived from what the operator may
     * OPEN, never from the request: manage.php tests userenrol before id, so on the review path
     * the id parameter is never authorised, and a walk built on it would let a request parameter
     * choose which applications are enumerated.
     *
     * The three scopes are the three levels can_manage_application() accepts, so every
     * application the walk can reach is one this operator may decide, by construction rather
     * than by a per-candidate check:
     *  - the instance queue, when the operator may open it, where every row is in that one
     *    course and the course-context check passes for all of them;
     *  - the site-wide queue, where the system-context check passes for all of them;
     *  - the operator's own mentees, which get_mentees() enumerates by confirming the
     *    capability in each candidate's user context - the same check, one candidate at a time.
     * mod_book's skip-the-candidates-that-fail loop is therefore not needed; a test per scope
     * holds the property instead.
     *
     * Every scope must also CONTAIN the application it was derived for. neighbours() compares the
     * anchor's (timecreated, ue.id) against the scoped set; anchored outside it, it returns
     * insertion-point neighbours, so "next" leads somewhere with no link back to the application
     * on screen. The first two branches contain the anchor by construction; the mentee branch
     * tests membership.
     *
     * The same answer decides where a decision sends the operator back to, so that redirect never
     * lands on a queue that would refuse them.
     *
     * In a course in separate groups mode the instance queue of a decider without
     * moodle/site:accessallgroups holds only the applications of their own groups
     * ({@see groupscope}), as the listing does, and the walk is narrowed with it. That branch is
     * taken only when the application under review is one of those, which keeps the anchor
     * inside the set; otherwise the operator reached it through another level (a mentor who also
     * teaches the course) and walks that level's queue.
     *
     * A holder of enrol/apply:viewapplications without the deciding capability (S5) walks the same
     * two queues, the instance one under the viewing capability's narrowing and the site-wide one
     * for a system grant, and every application they can reach is one they may view: the walk
     * leads to review pages, which are read-only for them. There is no mentee branch for viewing.
     * Deciding wins when both are held, in the order {@see listing_scope()} lists: a site-wide
     * decider, then a mentor for the applications of their mentees, then a site-wide viewer.
     *
     * @param stdClass $application Application as application() returns it.
     * @param stdClass $instance Enrol instance the application under review belongs to.
     * @return stdClass Scope carrying: enrolid, the instance to restrict to or 0 for none;
     *                  mentees, applicant ids to restrict to or null for none; groups, the group
     *                  ids the instance queue is narrowed to or null for none; hasqueue, whether
     *                  url names a queue this operator may actually open; and url, that queue's
     *                  own page, or the home page for an operator who may open none.
     */
    public static function scope(stdClass $application, stdClass $instance): stdClass {
        global $USER;

        $course = get_course($instance->courseid);

        /* All four arguments matter. The capability keeps out a mentor who is merely enrolled
           in the course, whom manage.php?id= would refuse after their decision was applied.
           $onlyactive set to true makes this agree with require_login($course), which manage.php?id=
           calls before require_capability(): with the default false, is_enrolled() counts a
           suspended or expired enrolment as access, and such a teacher would be sent to a queue
           that bounces them to the course enrolment page. */
        /* The capability the listing narrows by (groupscope::reader_capability()): deciding
           where the operator may decide in the course, viewing otherwise (S5), so the walk is the
           listing's own set. */
        $capability = groupscope::reader_capability(context_course::instance((int) $instance->courseid));
        if (
            groupscope::enters_with($course, $capability)
            && groupscope::allows((int) $instance->courseid, (int) $application->id, (int) $USER->id, $capability)
        ) {
            return (object) [
                'enrolid' => (int) $instance->id,
                'mentees' => null,
                // The listing's own narrowing; null for a reader who sees every group.
                'groups' => groupscope::narrowed_to((int) $instance->courseid, (int) $USER->id, $capability),
                'hasqueue' => true,
                'url' => new moodle_url('/enrol/apply/manage.php', ['id' => (int) $instance->id]),
            ];
        }

        // Deciding wins, as in listing_scope(): site-wide deciders, then mentors, then site-wide viewers.
        $sitewide = (object) [
            'enrolid' => 0,
            'mentees' => null,
            'groups' => null,
            'hasqueue' => true,
            'url' => new moodle_url('/enrol/apply/manage.php'),
        ];
        if (has_capability(groupscope::DECIDE, context_system::instance())) {
            return $sitewide;
        }

        /* Only when this application is one of theirs. Mentoring somebody does not make an
           arbitrary application walkable, and the membership test is what keeps the anchor
           inside the set - see the note above for what an anchor outside it produces. */
        $mentees = applications::get_mentees();
        if (in_array((int) $application->userid, $mentees, true)) {
            return (object) [
                'enrolid' => 0,
                'mentees' => $mentees,
                'groups' => null,
                'hasqueue' => true,
                'url' => new moodle_url('/enrol/apply/manage.php'),
            ];
        }

        // A site-wide viewer walks the site-wide queue too, read-only, as listing_scope() lists it.
        if (has_capability(groupscope::VIEW, context_system::instance())) {
            return $sitewide;
        }

        /* No queue at all, which is reachable rather than defensive: the capability held at a
           course context through a category role by somebody not enrolled (on a visible course
           as much as a hidden one) passes can_manage_application() and fails every test above.
           A teacher whose own enrolment is suspended lands here too, and so does a mentor
           looking at an application none of their mentees made.

           The parameterless queue would refuse the first of those, so sending them there after
           a decision would report a success as an exception. An empty mentee list means nothing
           can be walked, and hasqueue false keeps the review page from offering a way back to a
           queue that would refuse this operator. */
        return (object) [
            'enrolid' => 0,
            'mentees' => [],
            'groups' => null,
            'hasqueue' => false,
            'url' => destination::home_page_url(),
        ];
    }

    /**
     * Whether the current user may open one instance's queue, manage.php?id=, in this course.
     *
     * The test listing_scope() applies to a course queue, held apart so that a link to that queue
     * ({@see enrol_apply_extend_navigation_course()}) is offered to exactly the readers the page
     * admits: the deciding capability or the viewing one, in the course. Neither the mentor's
     * user-context delegation nor the site-wide queue counts here; both list other pages.
     *
     * @param context_course $context Course the instance belongs to.
     * @return bool True when the instance's queue would open for the current user.
     */
    public static function may_list_instance(context_course $context): bool {
        return groupscope::holds_in_course(groupscope::DECIDE, $context) || groupscope::holds_in_course(groupscope::VIEW, $context);
    }

    /**
     * Everything the applications LISTING is scoped by, derived from one enrol instance id.
     *
     * The counterpart of scope() above: scope() asks which queue an operator reviewing an
     * application works in; this asks what the queue at this url shows, from the id in that url.
     *
     * The listing is a dynamic table. core_table\external\dynamic\get builds it, calls
     * set_filterset() with whatever the client sent, then validate_context() and
     * has_capability() once against one context, and never calls filterset::check_validity()
     * (lib/table/classes/external/dynamic/get.php). So the client names the scope on every
     * refresh, while this queue has three scopes across two context levels and the mentee
     * restriction is not something a client may be trusted to state.
     *
     * ONE integer therefore travels - the enrol instance id - and everything the listing is
     * narrowed by is recomputed here from it: the course, the context, the mentee id list and
     * whether this operator may see any of it. A forged id is answered by the capability check
     * against its own course, the same refusal manage.php?id= gives. The mentee list never
     * travels, so no request can widen it.
     *
     * Never returns false, and neither an unknown id nor an orphaned one throws: get_context()
     * must return a context and is called before has_capability(), and a forged request must get
     * "no permission" rather than a database exception. An id that names no apply instance, or
     * names one whose course context no longer exists, comes back with the system context and
     * allowed false.
     *
     * `allowed` is the capability half only. Course access is applied by each caller on its own
     * path: manage.php calls require_login($course) itself, and on the web service path
     * external_api::validate_context() calls require_login() from the context this returns.
     * Folding it in here would duplicate a check one caller has already made and the other
     * cannot skip.
     *
     * The group narrowing of separate groups ({@see groupscope}) is derived here too, from the
     * course and $USER, and never from the request: `groups` is the operator's own group ids on
     * an instance queue that narrows them, null wherever nothing is narrowed (the site-wide and
     * mentee queues, whose delegation does not come from a course).
     *
     * A holder of enrol/apply:viewapplications without the deciding capability (S5) is allowed
     * the listing with candecide false: the page then offers no selection, no bulk bar and no
     * decision controls, and the decision methods refuse their rows anyway. Their narrowing reads
     * the viewing capability's system exemption ({@see groupscope::reader_capability()}).
     *
     * @param int $enrolid Enrol instance to list, 0 for every instance this operator may decide in.
     * @return stdClass Object carrying enrolid, instance, context, mentees, groups,
     *                  identitycontext, allowed (may open the listing), candecide (may decide
     *                  from it: false for a viewer holding enrol/apply:viewapplications alone) and
     *                  url. See the property comments in the body for each.
     */
    public static function listing_scope(int $enrolid): stdClass {
        global $DB, $USER;

        if ($enrolid) {
            $instance = $DB->get_record('enrol', ['id' => $enrolid, 'enrol' => 'apply']);
            if (!$instance) {
                /* An id naming no apply instance. Refused rather than raised: on the web service
                   path this is simply what a forged filter value looks like. */
                return self::refused();
            }

            $context = context_course::instance((int) $instance->courseid, IGNORE_MISSING);
            if (!$context) {
                /* An {enrol} row whose course context is gone. Core deletes the enrol rows with
                   their course, so only a direct or interrupted deletion leaves one; it is refused
                   like an unknown id rather than raised. */
                return self::refused();
            }

            /* A viewer (S5) lists the same queue read-only, narrowed by the viewing capability's
               own system exemption; a decider by the deciding one. */
            $candecide = groupscope::holds_in_course(groupscope::DECIDE, $context);
            $capability = groupscope::reader_capability($context);

            return (object) [
                'enrolid' => (int) $instance->id,
                'instance' => $instance,
                'context' => $context,
                // One instance, so no mentee restriction and one course to judge identity in.
                'mentees' => null,
                /* Narrowed to the operator's own groups in a separate-groups course they may not
                   see all of; an empty array lists nothing and the page says why (S4). */
                'groups' => groupscope::narrowed_to((int) $instance->courseid, (int) $USER->id, $capability),
                'identitycontext' => $context,
                'allowed' => self::may_list_instance($context),
                'candecide' => $candecide,
                'url' => new moodle_url('/enrol/apply/manage.php', ['id' => (int) $instance->id]),
            ];
        }

        $system = context_system::instance();
        $url = new moodle_url('/enrol/apply/manage.php');

        /* Deciding wins over looking, so that holding both never costs the queue where the
           holder decides: a site-wide decider lists the site-wide queue; failing that, a mentor
           (the deciding capability in user contexts) lists their mentees, deciding; and only
           then does a site-wide viewer open the site-wide queue read-only, which would
           otherwise hide the mentee queue of somebody who views site-wide and mentors. */
        if (has_capability(groupscope::DECIDE, $system)) {
            return (object) [
                'enrolid' => 0,
                'instance' => null,
                'context' => $system,
                'mentees' => null,
                'groups' => null,
                // The system context is the right question for a site-wide capability holder.
                'identitycontext' => $system,
                'allowed' => true,
                'candecide' => true,
                'url' => $url,
            ];
        }

        /* The mentees. A null restriction means "every application", which is why the system
           capability test above has to come first; an empty list is refused rather than listed
           unless the viewer branch below admits them.

           The identity context is null: this scope spans courses in a single statement, so no
           one context is the right question for it, and a per-row mask would be unsound for a
           sortable column. */
        $mentees = applications::get_mentees();
        if ($mentees) {
            return (object) [
                'enrolid' => 0,
                'instance' => null,
                'context' => $system,
                'mentees' => $mentees,
                'identitycontext' => null,
                'groups' => null,
                'allowed' => true,
                // Every mentee listed is one the mentor decides for: get_mentees() asked the capability.
                'candecide' => true,
                'url' => $url,
            ];
        }

        /* A site-wide viewer opens the site-wide queue read-only: what they may look at is every
           application, and nothing on the page decides any of it. */
        if (has_capability(groupscope::VIEW, $system)) {
            return (object) [
                'enrolid' => 0,
                'instance' => null,
                'context' => $system,
                'mentees' => null,
                'groups' => null,
                'identitycontext' => $system,
                'allowed' => true,
                'candecide' => false,
                'url' => $url,
            ];
        }

        return (object) [
            'enrolid' => 0,
            'instance' => null,
            'context' => $system,
            'mentees' => [],
            'identitycontext' => null,
            'groups' => null,
            'allowed' => false,
            'candecide' => false,
            'url' => $url,
        ];
    }

    /**
     * The scope that shows nothing, for an operator or an id that has no listing.
     *
     * The system context and not null, because get_context() must return a context whatever the
     * answer is; the refusal is carried by `allowed`, which is the only field a caller may act on.
     *
     * @return stdClass The refused scope.
     */
    private static function refused(): stdClass {
        return (object) [
            'enrolid' => 0,
            'instance' => null,
            'context' => context_system::instance(),
            'mentees' => [],
            'groups' => null,
            'identitycontext' => null,
            'allowed' => false,
            'candecide' => false,
            'url' => new moodle_url('/enrol/apply/manage.php'),
        ];
    }

    /**
     * This applicant's OTHER applications to the same course, newest first.
     *
     * The durable record holds them: its natural key (courseid, userid) is deliberately not
     * unique, because cancelling and re-applying is the ordinary route. This reads the
     * `courseuser` index.
     *
     * The live enrolment is joined because the stored status is only the last decision this
     * plugin's state machine took: the participants page, course reset, user deletion and the
     * expiry sweep all change an enrolment without touching the record. The three outcome
     * aliases below are what the report's outcome formatter reads, so both surfaces describe a
     * record the same way. LEFT JOIN, because a record outlives its enrolment on purpose.
     *
     * The rest is what the course report's other columns read for the same record, under the
     * aliases its formatters take: the key group (joined LEFT, a group deleted since included),
     * the groups the approval joined ({@see submission::joined_groups_sql()}), the decider and the
     * decision note. The message to the applicant is deliberately not selected: the report does
     * not show it, so the review page's history must not either.
     *
     * @param int $courseid Course the application under review was made to.
     * @param int $userid The applicant.
     * @param int $excludesubmissionid Record id to leave out, normally the one being reviewed.
     * @param array|null $reportgroups The groups the reader is narrowed to for the course report
     *     ({@see groupscope::narrowed_to()} with {@see groupscope::REPORT}), or null for none. Only
     *     the records {@see groupscope::record_where()} lets through are listed, so this panel
     *     and the report cannot disagree.
     * @return array Records, newest first, carrying what the report's formatters need.
     */
    public static function prior_applications(
        int $courseid,
        int $userid,
        int $excludesubmissionid,
        ?array $reportgroups = null
    ): array {
        global $DB;

        if ($userid <= 0) {
            /* A pseudonymised record carries userid 0, so this would gather every pseudonymised
               applicant to this course rather than one person's history. The review page never
               passes 0 (its argument comes from ue.userid); this guards a later caller reading
               the userid straight from enrol_apply_submission. */
            return [];
        }

        $params = [
            'courseid' => $courseid,
            'userid' => $userid,
            'excludeid' => $excludesubmissionid,
        ];
        $scopesql = '1 = 1';
        if ($reportgroups !== null) {
            [$scopesql, $scopeparams] = groupscope::record_where('s', $reportgroups, 'priorscope');
            $params += $scopeparams;
        }

        $joined = submission::joined_groups_sql('s');
        /* The chosen group as the report's "Group chosen" column reads it (C-D4), once the upgrade
           that adds the column has run. */
        $chosenfields = '';
        $chosenjoin = '';
        if (instanceoptions::schema_ready()) {
            $chosenfields = ', s.chosengroupid, cg.name AS chosengroupname, cg.courseid AS chosengroupcourseid,
                       cg.visibility AS chosengroupvisibility';
            $chosenjoin = 'LEFT JOIN {groups} cg ON cg.id = s.chosengroupid';
        }
        $sql = "SELECT s.id, s.status, s.timecreated, s.timedecided, s.decidedby, s.decisionnote,
                       s.userenrolmentid AS outcomeueid,
                       ue.status AS outcomeenrolstatus, ue.timeend AS outcomeenroltimeend,
                       s.keygroupid, s.keyoutcome AS keygroupoutcome, g.name AS keygroupname,
                       g.courseid AS keygroupcourseid, g.visibility AS keygroupvisibility,
                       {$joined} AS joinedgroups{$chosenfields}
                  FROM {enrol_apply_submission} s
             LEFT JOIN {user_enrolments} ue ON ue.id = s.userenrolmentid
             LEFT JOIN {groups} g ON g.id = s.keygroupid
                       {$chosenjoin}
                 WHERE s.courseid = :courseid AND s.userid = :userid AND s.id <> :excludeid
                       AND {$scopesql}
              ORDER BY s.timecreated DESC, s.id DESC";

        /* Bounded, because nothing else bounds it: a determined re-applicant can accumulate
           records without limit, and this renders on a page whose purpose is one decision. The
           newest few are what a decision turns on; the rest is the report's job. */
        return $DB->get_records_sql($sql, $params, 0, self::PRIOR_APPLICATIONS_SHOWN);
    }

    /**
     * The applications either side of this one, in the queue this operator is working in.
     *
     * Resolved in SQL, one statement per direction with a single row taken, rather than by
     * materialising the queue and looking for the current row in it, which would run this same
     * predicate with no LIMIT and hydrate a user record per row across every course on the
     * site-wide scope. {user_enrolments} is indexed on enrolid and userid but not on status or
     * timecreated, so the instance scope (e.id) and the mentee scope (ue.userid) each reach their
     * rows through an index, while the site-wide scope relies on e.enrol = 'apply'. Whatever the
     * planner decides, the sort and the LIMIT stay in the database.
     *
     * The walk is pinned to (timecreated ASC, ue.id ASC): the table's default sort plus the
     * unique final key {@see \enrol_apply\table\applications::get_sort_columns()} appends, which
     * keeps a tied group from trading places. It ignores the operator's own sort, which
     * flexible_table keeps in the session under \enrol_apply\table\applications::UNIQUEID (this
     * table is not persistent), because a server-resolved neighbour cannot depend on state this
     * page does not render. The walk can therefore disagree with a re-sorted queue; each link
     * names the applicant it leads to, so the operator reads where they are going first.
     *
     * The queue has no initials filter ({@see \enrol_apply\table\applications::get_sql_where()}),
     * so there is none for the walk to honour.
     *
     * @param stdClass $application Application as application() returns it.
     * @param stdClass $scope Scope as scope() returns it.
     * @return array Two keys, previous and next, each an application record or null.
     */
    public static function neighbours(stdClass $application, stdClass $scope): array {
        return [
            'previous' => self::neighbour($application, $scope, false),
            'next' => self::neighbour($application, $scope, true),
        ];
    }

    /**
     * The applications these people have in this course that a bulk decision does NOT reach.
     *
     * A participants-page bulk decision reaches exactly ONE enrolment method, and nothing in
     * this plugin can widen it: user/action_redir.php resolves the plugin to the FIRST {enrol}
     * row of that type in the course - enrol_get_instances($courseid, false), break on the
     * first match, so a disabled method sorting first captures the whole dispatch - and filters
     * the manager to it, while the menu's url carries only the plugin name and the operation.
     *
     * Core warns only when a selected person has no enrolment on that instance. One person
     * holding two applications in one course is the silent case: they come back carrying the
     * filtered instance's row, core reports nothing removed, and the decision reports a clean
     * success. Two applications in one course are supported on purpose, because two apply
     * instances are two intakes.
     *
     * This method lets the operator be told; it deliberately does not let the other applications
     * be decided. The decision carries per-instance data - the role fallback is that instance's
     * roleid, the groups come from its own enrol_apply_groups, the two caps are its own - so
     * approving one intake says nothing about the other, a deferral note written about one is
     * false of the other, and a warning is reversible by the operator where a decision is not.
     *
     * Built from awaiting_decision_where(), so a change to the queue's definition of "awaiting a
     * decision" moves this with it. It does not join {course}: unlike neighbour(), which must
     * reproduce the listing's FROM exactly, nothing here reads a course and the scope is
     * expressed by e.courseid directly.
     *
     * @param int $courseid Course the bulk decision was dispatched in.
     * @param array $userids Users the operator selected.
     * @param array $excludeueids User enrolment ids the decision reached, excluded because a
     *        DEFERRAL leaves its row awaiting a decision - approval and cancellation remove
     *        themselves from this query's own predicate, and deferral does not.
     * @return array The other applications, keyed by user enrolment id; empty when there are none.
     */
    public static function other_applications(int $courseid, array $userids, array $excludeueids): array {
        global $DB, $USER;

        /* get_in_or_equal() throws on an empty array and this query takes two id lists. The
           first is the whole question - no users, no applications - so it returns early; the
           second is optional and its clause is simply left out. */
        if (!$userids) {
            return [];
        }

        [$wheres, $params] = self::awaiting_decision_where();
        $wheres[] = 'e.enrol = :enrol';
        $wheres[] = 'e.courseid = :courseid';
        $params['enrol'] = 'apply';
        $params['courseid'] = $courseid;

        /* The listing's own narrowing for this operator, so the count never names an application
           of a group they cannot see. Null for a reader who sees every group. */
        $groups = groupscope::narrowed_to($courseid, (int) $USER->id, groupscope::reader_capability(
            context_course::instance($courseid)
        ));
        if ($groups !== null) {
            [$groupwhere, $groupparams] = groupscope::where($groups);
            $wheres[] = $groupwhere;
            $params += $groupparams;
        }

        [$insql, $inparams] = $DB->get_in_or_equal($userids, SQL_PARAMS_NAMED, 'otheruser');
        $wheres[] = "ue.userid {$insql}";
        $params += $inparams;

        if ($excludeueids) {
            [$notinsql, $notinparams] = $DB->get_in_or_equal(
                $excludeueids,
                SQL_PARAMS_NAMED,
                'decided',
                false
            );
            $wheres[] = "ue.id {$notinsql}";
            $params += $notinparams;
        }

        $sql = "SELECT ue.id, ue.userid, ue.enrolid
                  FROM {user_enrolments} ue
                  JOIN {enrol} e ON e.id = ue.enrolid
                 WHERE " . implode(' AND ', $wheres);

        return $DB->get_records_sql($sql, $params);
    }

    /**
     * The one application before or after this one in the pinned order.
     *
     * @param stdClass $application Application as application() returns it.
     * @param stdClass $scope Scope as scope() returns it.
     * @param bool $forward True for the next application, false for the previous one.
     * @return stdClass|null Record carrying the user enrolment id, the applicant id and their
     *                       name fields, or null when there is nothing that way.
     */
    private static function neighbour(stdClass $application, stdClass $scope, bool $forward): ?stdClass {
        global $DB;

        [$wheres, $params] = self::awaiting_decision_where();
        $wheres[] = 'e.enrol = :enrol';
        $params['enrol'] = 'apply';

        if ($scope->enrolid) {
            // The listing's own clause, character for character: e.id, not the equivalent ue.enrolid.
            $wheres[] = 'e.id = :enrolid';
            $params['enrolid'] = $scope->enrolid;
        }

        if ($scope->mentees !== null) {
            if (!$scope->mentees) {
                /* Nothing to walk, and this is the scope() branch for an operator who can open
                   no queue - not a defensive check. get_in_or_equal() throws on an empty array,
                   so the listing spells the same case as "1 = 0" to keep its SQL valid; here
                   there is no query to keep valid, so there is nothing to build. */
                return null;
            }
            [$insql, $inparams] = $DB->get_in_or_equal($scope->mentees, SQL_PARAMS_NAMED, 'mentee');
            $wheres[] = "ue.userid {$insql}";
            $params += $inparams;
        }

        /* The listing's group narrowing, from the same helper, so the walk never reaches an
           application the operator may not decide. An empty list is the never-true predicate. */
        if ($scope->groups !== null) {
            [$groupwhere, $groupparams] = groupscope::where($scope->groups);
            $wheres[] = $groupwhere;
            $params += $groupparams;
        }

        /* Strictly past the current row in the pinned order, which needs the timestamp twice -
           once against the timestamp and once inside the tie-break. Two NAMES bound to the one
           value, never one name used twice: fix_sql_params() counts occurrences with
           preg_match_all() and throws duplicateparaminsql when that total differs from the
           parameter array. */
        $comparison = $forward ? '>' : '<';
        $wheres[] = "(ue.timecreated {$comparison} :walkafter
                      OR (ue.timecreated = :walkat AND ue.id {$comparison} :walkid))";
        $params['walkafter'] = (int) $application->applydate;
        $params['walkat'] = (int) $application->applydate;
        $params['walkid'] = (int) $application->id;

        $direction = $forward ? 'ASC' : 'DESC';
        $namefields = \core_user\fields::for_name()->get_sql('u')->selects;

        /* The listing's own INNER joins, including the one to {course}, which this query reads
           nothing from, so that the walk's FROM is the listing's FROM. Neither drops a row on
           data this plugin produces ({enrol}.courseid is declared foreign to course.id, though
           XMLDB creates an index rather than a constraint), but if one ever did, a walk without
           it would offer a neighbour the queue does not list. The listing's two comment LEFT
           joins are omitted because nothing here reads a comment: a LEFT join cannot remove a
           row, and although submission.userenrolmentid is not unique and could multiply one,
           taking one row per statement is unaffected. */
        $sql = "SELECT ue.id, ue.userid {$namefields}
                  FROM {user_enrolments} ue
                  JOIN {user} u ON u.id = ue.userid
                  JOIN {enrol} e ON e.id = ue.enrolid
                  JOIN {course} c ON c.id = e.courseid
                 WHERE " . implode(' AND ', $wheres) . "
              ORDER BY ue.timecreated {$direction}, ue.id {$direction}";

        $records = $DB->get_records_sql($sql, $params, 0, 1);

        return $records ? reset($records) : null;
    }

    /**
     * The review page's heading: the name of the course the application was made to.
     *
     * Escaped once, because $PAGE->set_heading() feeds a triple stash in the theme; the page's
     * body carries no course name of its own. Judged in the course context, as core's own course
     * pages do, so a multilingual name is filtered for the reader.
     *
     * @param stdClass $application Application as application() returns it.
     * @return string The course name, HTML escaped once.
     */
    public static function review_heading(stdClass $application): string {
        return format_string($application->coursename, true, [
            'context' => context_course::instance((int) $application->courseid),
        ]);
    }

    /**
     * Name a page of the plugin in its breadcrumb, unless core's navbar already does.
     *
     * The navbar draws the active node of the settings navigation, and the plugin registers a node for
     * its queue, its report and the site-wide queue, so a crumb of the page's own would say the same
     * place twice. A reader whose navigation holds no node for the page (one without
     * moodle/site:viewreports on the queue, a mentor on theirs) gets the crumb. The node is compared
     * with the page's address, because core marks a node of another page active when only the script
     * matches.
     *
     * @param \moodle_page $page The page, its url, context and course set, before the header is printed.
     * @param moodle_url $url The page's address as the navigation links it, without filters or view.
     * @param string $text The crumb.
     * @return void
     */
    public static function add_page_crumb(\moodle_page $page, moodle_url $url, string $text): void {
        $active = $page->settingsnav->find_active_node();
        if ($active && $active->action instanceof moodle_url && $active->action->compare($url, URL_MATCH_EXACT)) {
            return;
        }
        $page->navbar->add($text);
    }

    /**
     * Add the review page's crumbs to its navbar, linking the course only for a reader who may open it.
     *
     * $PAGE->set_course() makes core's navbar draw the course's category and the course as links. A
     * reader the four-argument can_access_course() refuses (a mentor, who holds no course access by
     * design, or anybody require_login($course) would refuse) gets no link that refuses them: core's
     * automatic crumbs are dropped (navbar::ignore_active(), which keeps the home crumb) and the course
     * is named as text, as the mentee queue names it without a link (applications::links_course()).
     * A reader who may open the course keeps core's crumbs. Either way the plugin's own follow: the
     * queue the walk belongs to, when there is one, and the applicant.
     *
     * @param \core\navigation\navbar $navbar The page's navbar, before the header is printed.
     * @param stdClass $application Application as application() returns it.
     * @param moodle_url|null $queueurl The queue the review belongs to, null when the reader may open none.
     * @param string $applicantname The applicant's full name.
     * @return void
     */
    public static function add_review_crumbs(
        \core\navigation\navbar $navbar,
        stdClass $application,
        ?moodle_url $queueurl,
        string $applicantname
    ): void {
        $course = get_course((int) $application->courseid);
        if (!can_access_course($course, null, '', true)) {
            $navbar->ignore_active();
            $navbar->add(format_string($course->shortname, true, ['context' => context_course::instance((int) $course->id)]));
        }
        if ($queueurl !== null) {
            $navbar->add(get_string('confirmusers', 'enrol_apply'), $queueurl);
        }
        $navbar->add($applicantname);
    }

    /**
     * Refuse anybody who may not decide this application, and say which context let them in.
     *
     * The gate is the plugin's own can_view_application(): can_manage_application(), the
     * predicate every decision applies to every row, plus the holders of
     * enrol/apply:viewapplications in scope (S5). So the people who may look at an application are
     * the people who may act on it and the viewers the same group narrowing admits; only the
     * first may decide, which the review page asks can_manage_application() again to know. Nothing
     * new is disclosed: the same reader already sees every one of these applications, with the
     * same fields, on the queue.
     *
     * require_login($course) is deliberately not called: a mentor holds no course access at
     * all, which is the point of that delegation level.
     *
     * @param stdClass $application Application as application() returns it.
     * @return context The context that granted access, for the page to sit in.
     * @throws \required_capability_exception When the current user may neither decide nor view it.
     */
    public static function require_review_access(stdClass $application): context {
        global $USER;

        $usercontext = context_user::instance($application->userid, MUST_EXIST);

        /* can_view_application() itself, which is can_manage_application() plus the viewers in
           scope (S5), not a second copy of their levels, which would agree only until somebody
           added an override, a prohibit or a fourth level to one. */
        $allowed = enrol_get_plugin('apply')->can_view_application(
            (int) $application->courseid,
            (int) $application->userid,
            (int) $application->id
        );
        if (!$allowed) {
            // Reported exactly as every other refusal in this plugin is.
            require_capability('enrol/apply:manageapplications', $usercontext);
        }

        /* Which context the PAGE then sits in is a rendering question, not an authorisation
           one - the decision has already been taken. The course context where the course
           grant is what admits the operator, because that is where the group and role
           choosers, the filters and the file serving belong; the applicant's own context
           otherwise, which is the only one a mentor has. A decider narrowed by separate groups
           who reached an application outside their groups through the mentor level is a mentor
           here. */
        $coursecontext = context_course::instance($application->courseid, IGNORE_MISSING);
        if (!$coursecontext) {
            return $usercontext;
        }

        /* Judged for each capability that can admit a course-level reader, deciding first: a
           decider narrowed away from this application who also views it site-wide (or in a
           course they view all groups of) still reads it in the course. A course role their lapsed
           enrolment left behind admits nobody here (groupscope::holds_in_course()): a teacher whose
           enrolment lapsed and who mentors the applicant reads the page as a mentor. */
        foreach ([groupscope::DECIDE, groupscope::VIEW] as $capability) {
            if (
                groupscope::holds_in_course($capability, $coursecontext)
                && groupscope::allows((int) $application->courseid, (int) $application->id, (int) $USER->id, $capability)
            ) {
                return $coursecontext;
            }
        }

        return $usercontext;
    }
}
