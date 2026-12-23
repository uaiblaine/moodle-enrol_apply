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

use PHPUnit\Framework\Attributes\CoversClass;

defined('MOODLE_INTERNAL') || die();

global $CFG;
require_once($CFG->dirroot . '/enrol/apply/lib.php');

/**
 * What counts as an application awaiting a decision, and who may review one.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(queue::class)]
final class queue_test extends \advanced_testcase {
    /** @var \stdClass Course the apply instance belongs to. */
    private $course;

    /** @var \stdClass The enrol_apply instance record. */
    private $instance;

    /** @var \enrol_apply_plugin The plugin under test. */
    private $plugin;

    /**
     * A course carrying a single enabled apply enrolment instance.
     *
     * @return void
     */
    protected function setUp(): void {
        global $DB, $PAGE;

        parent::setUp();
        $this->resetAfterTest();

        $enabled = enrol_get_plugins(true);
        $enabled['apply'] = true;
        set_config('enrol_plugins_enabled', implode(',', array_keys($enabled)));

        $this->plugin = enrol_get_plugin('apply');
        $this->course = $this->getDataGenerator()->create_course();
        $instanceid = $this->plugin->add_instance($this->course, $this->plugin->get_instance_defaults());
        $this->instance = $DB->get_record('enrol', ['id' => $instanceid], '*', MUST_EXIST);
        /* The queue's table is dynamic, and get_dynamic_table_html_end() builds its
           "show all" link from $PAGE->url - so rendering one without a page url makes core
           emit a debugging() call, which advanced_testcase turns into a notice. manage.php
           always sets it; a test that renders the table is standing in for that page. */
        $PAGE->set_url(new \moodle_url('/enrol/apply/manage.php'));
    }

    /**
     * A fresh applicant on this course's apply instance, and their user enrolment id.
     *
     * @param int $status One of ENROL_USER_SUSPENDED, ENROL_APPLY_USER_WAIT, ENROL_USER_ACTIVE.
     * @param string $comment Comment submitted with the application.
     * @return array Two-element array of the user record and the user enrolment id.
     */
    private function applicant(int $status = ENROL_USER_SUSPENDED, string $comment = 'Please let me in'): array {
        global $DB;

        $user = $this->getDataGenerator()->create_user();
        $this->plugin->enrol_user($this->instance, $user->id, null, 0, 0, $status);
        $ueid = (int) $DB->get_field(
            'user_enrolments',
            'id',
            ['userid' => $user->id, 'enrolid' => $this->instance->id],
            MUST_EXIST
        );
        $DB->insert_record('enrol_apply_applicationinfo', (object) [
            'userenrolmentid' => $ueid,
            'comment' => $comment,
        ]);

        return [$user, $ueid];
    }

    /**
     * A teacher of this course, who holds the capability there and nowhere else.
     *
     * @return \stdClass The teacher user record.
     */
    private function teacher(): \stdClass {
        $teacher = $this->getDataGenerator()->create_user();
        $this->getDataGenerator()->enrol_user($teacher->id, $this->course->id, 'editingteacher');

        return $teacher;
    }

    /**
     * A mentor of the given user, holding the capability in that user's own context only.
     *
     * The standard Moodle mentor pattern: a role assignable at CONTEXT_USER, assigned there.
     *
     * @param \stdClass $mentee User to mentor.
     * @return \stdClass The mentor user record.
     */
    private function mentor(\stdClass $mentee): \stdClass {
        $mentor = $this->getDataGenerator()->create_user();
        $roleid = $this->getDataGenerator()->create_role(['shortname' => 'applymentor']);
        set_role_contextlevels($roleid, [CONTEXT_USER]);
        assign_capability('enrol/apply:manageapplications', CAP_ALLOW, $roleid, \context_system::instance());
        role_assign($roleid, $mentor->id, \context_user::instance($mentee->id)->id);

        return $mentor;
    }

    /**
     * A course carrying its own apply instance.
     *
     * @param array $options Course generator options, e.g. visible => 0.
     * @return array Two-element array of the course record and its enrol instance record.
     */
    private function course_with_instance(array $options = []): array {
        global $DB;

        $course = $this->getDataGenerator()->create_course($options);
        $instanceid = $this->plugin->add_instance($course, $this->plugin->get_instance_defaults());

        return [$course, $DB->get_record('enrol', ['id' => $instanceid], '*', MUST_EXIST)];
    }

    /**
     * An applicant on a nominated instance rather than on this course's own.
     *
     * @param \stdClass $instance Enrol instance to apply to.
     * @param int $status One of ENROL_USER_SUSPENDED, ENROL_APPLY_USER_WAIT, ENROL_USER_ACTIVE.
     * @return array Two-element array of the user record and the user enrolment id.
     */
    private function applicant_on(\stdClass $instance, int $status = ENROL_USER_SUSPENDED): array {
        global $DB;

        $user = $this->getDataGenerator()->create_user();
        $this->plugin->enrol_user($instance, $user->id, null, 0, 0, $status);
        $ueid = (int) $DB->get_field(
            'user_enrolments',
            'id',
            ['userid' => $user->id, 'enrolid' => $instance->id],
            MUST_EXIST
        );

        return [$user, $ueid];
    }

    /**
     * Somebody holding the capability at the system context and nowhere in particular.
     *
     * @return \stdClass The user record.
     */
    private function site_manager(): \stdClass {
        $user = $this->getDataGenerator()->create_user();
        $roleid = $this->getDataGenerator()->create_role(['shortname' => 'applysitemanager']);
        assign_capability('enrol/apply:manageapplications', CAP_ALLOW, $roleid, \context_system::instance());
        role_assign($roleid, $user->id, \context_system::instance()->id);

        return $user;
    }

    /**
     * Somebody holding the capability in one course context, with no way into that course.
     *
     * A role assignment is not an enrolment and the role grants nothing else, so this user
     * passes can_manage_application() through its course-context arm - which is what puts them
     * on the review page - while can_access_course() refuses them on a hidden course.
     *
     * @param \stdClass $course Course to grant the capability in.
     * @return \stdClass The user record.
     */
    private function course_manager_locked_out(\stdClass $course): \stdClass {
        $user = $this->getDataGenerator()->create_user();
        $roleid = $this->getDataGenerator()->create_role(['shortname' => 'applycoursemanager']);
        assign_capability('enrol/apply:manageapplications', CAP_ALLOW, $roleid, \context_system::instance());
        role_assign($roleid, $user->id, \context_course::instance($course->id)->id);

        return $user;
    }

    /**
     * The scope an operator gets for one application.
     *
     * @param int $ueid User enrolment id of the application under review.
     * @param \stdClass $instance Enrol instance it belongs to.
     * @return \stdClass Scope as queue::scope() returns it.
     */
    private function scope_for(int $ueid, \stdClass $instance): \stdClass {
        return queue::scope(queue::application($ueid), $instance);
    }

    /**
     * Walk the whole scope an operator gets for one application, from that application.
     *
     * @param int $ueid User enrolment id to anchor on.
     * @param \stdClass $instance Enrol instance it belongs to.
     * @return array User enrolment ids in the order the walk visits them.
     */
    private function walk_from(int $ueid, \stdClass $instance): array {
        return $this->walk(queue::application($ueid), $this->scope_for($ueid, $instance));
    }

    /**
     * Stamp an application with a chosen submission time.
     *
     * The walk is ordered by ue.timecreated, which enrol_user() writes as time() - so every
     * application a test creates shares one value and every ordering assertion would be about
     * the tiebreaker alone. Setting it explicitly is what lets a test be about the order.
     *
     * @param int $ueid User enrolment id.
     * @param int $timecreated Submission time to stamp.
     * @return int The same user enrolment id, so callers can chain.
     */
    private function submitted_at(int $ueid, int $timecreated): int {
        global $DB;

        $DB->set_field('user_enrolments', 'timecreated', $timecreated, ['id' => $ueid]);

        return $ueid;
    }

    /**
     * Walk back from one application until there is no previous, and return where that lands.
     *
     * Written as a walk rather than as a query so that the two directions hold each other: a
     * previous link that pointed at the wrong row would move the start, and every forward
     * assertion built on it would fail.
     *
     * @param \stdClass $from Any application in the scope.
     * @param \stdClass $scope Scope to walk in.
     * @return \stdClass The first application of the walk.
     */
    private function first_in_walk(\stdClass $from, \stdClass $scope): \stdClass {
        $current = $from;
        $seen = [(int) $current->id];

        while ($previous = queue::neighbours($current, $scope)['previous']) {
            $this->assertNotContains((int) $previous->id, $seen, 'the walk went back to a row it had left');
            $seen[] = (int) $previous->id;
            $current = queue::application((int) $previous->id);
        }

        return $current;
    }

    /**
     * Every application the walk reaches, from the start of the scope to the end of it.
     *
     * @param \stdClass $from Any application in the scope.
     * @param \stdClass $scope Scope to walk in.
     * @return array User enrolment ids in the order the walk visits them.
     */
    private function walk(\stdClass $from, \stdClass $scope): array {
        $current = $this->first_in_walk($from, $scope);
        $visited = [(int) $current->id];

        while ($next = queue::neighbours($current, $scope)['next']) {
            $this->assertNotContains((int) $next->id, $visited, 'the walk visited an application twice');
            $visited[] = (int) $next->id;
            $current = queue::application((int) $next->id);
        }

        return $visited;
    }

    /**
     * The order the queue's own table lists a scope in.
     *
     * The table resolves the mentee restriction from the current user through
     * queue::listing_scope(), so a test that wants the mentee scope sets up a mentor and asks for
     * scope 0; no caller can state a restriction the server did not derive.
     *
     * @param int $enrolid Enrol instance to list, 0 for every one this operator may decide in.
     * @return array User enrolment ids in the listing's order.
     */
    private function listed(int $enrolid = 0): array {
        $table = \enrol_apply\table\applications::for_scope($enrolid);
        ob_start();
        $table->out(50, false);
        ob_end_clean();

        return array_map(static fn($row) => (int) $row->userenrolmentid, array_values($table->rawdata));
    }

    /**
     * A pending application is found, with the fields a review page needs.
     *
     * @return void
     */
    public function test_a_pending_application_is_found(): void {
        [$user, $ueid] = $this->applicant();

        $application = queue::application($ueid);

        $this->assertNotNull($application);
        $this->assertEquals($ueid, (int) $application->id);
        $this->assertEquals($user->id, (int) $application->userid);
        $this->assertEquals($this->instance->id, (int) $application->enrolid);
        $this->assertEquals($this->course->id, (int) $application->courseid);
        $this->assertEquals($this->course->fullname, $application->coursename);
        $this->assertSame('Please let me in', $application->applycomment);
    }

    /**
     * So is one on the waiting list, which is invisible to core and easy to filter away.
     *
     * @return void
     */
    public function test_a_waiting_list_application_is_found(): void {
        [, $ueid] = $this->applicant(ENROL_APPLY_USER_WAIT);

        $this->assertNotNull(queue::application($ueid));
    }

    /**
     * An application that has been decided is not, and neither is one that never existed.
     *
     * Both give the same answer on purpose: a reader cannot act on the difference, and
     * separating them would answer "does user enrolment N exist?" for anybody who asks - which
     * matters here because the lookup runs before anybody has been authorised.
     *
     * @return void
     */
    public function test_a_decided_or_missing_application_is_not_found(): void {
        global $DB;

        [, $decided] = $this->applicant(ENROL_USER_ACTIVE);
        [, $gone] = $this->applicant();
        $DB->delete_records('user_enrolments', ['id' => $gone]);

        $this->assertNull(queue::application($decided));
        $this->assertNull(queue::application($gone));
        $this->assertNull(queue::application(99999999));
    }

    /**
     * Neither is an approved enrolment that has since expired.
     *
     * Same row shape as a fresh application to anything reading status alone, which is why the
     * predicate carries a second clause; the pending control proves the lookup runs at all.
     *
     * @return void
     */
    public function test_an_expired_enrolment_is_not_an_application(): void {
        global $DB;

        [, $expired] = $this->applicant();
        $DB->update_record('user_enrolments', (object) [
            'id' => $expired,
            'status' => ENROL_USER_SUSPENDED,
            'timestart' => time() - DAYSECS * 30,
            'timeend' => time() - DAYSECS,
        ]);
        [, $pending] = $this->applicant();

        $this->assertNull(queue::application($expired));
        $this->assertNotNull(queue::application($pending));
    }

    /**
     * The queue's listing and this lookup agree, because they are the same predicate.
     *
     * @return void
     */
    public function test_the_listing_and_the_lookup_agree(): void {
        global $DB;

        [, $pendingueid] = $this->applicant();
        [, $waitingueid] = $this->applicant(ENROL_APPLY_USER_WAIT);
        [, $expired] = $this->applicant();
        $DB->set_field('user_enrolments', 'timeend', time() - DAYSECS, ['id' => $expired]);
        [, $active] = $this->applicant(ENROL_USER_ACTIVE);

        $listed = $this->listed((int) $this->instance->id);

        $found = [];
        foreach ($DB->get_fieldset_select('user_enrolments', 'id', 'enrolid = ?', [$this->instance->id]) as $ueid) {
            if (queue::application((int) $ueid)) {
                $found[] = (int) $ueid;
            }
        }

        $this->assertEqualsCanonicalizing($listed, $found);
        /* The controls: something really was excluded, so agreeing is not agreeing on
           everything, and the two that survived are the two that should have. */
        $this->assertNotContains($expired, $found);
        $this->assertNotContains($active, $found);
        $this->assertEqualsCanonicalizing([$pendingueid, $waitingueid], $found);
    }

    /**
     * The SQL predicate and its row twin select the same enrolments, for every status and timeend.
     *
     * Both twins read time() directly, so the instant "now" itself is not tested (a second
     * boundary between the two reads would flake it): the past is now - 1 and the future is
     * now + 3600. The query is run the way the queue's own callers run it, aliasing the
     * user enrolment "ue" and merging the returned parameters.
     *
     * @return void
     */
    public function test_the_sql_predicate_and_the_row_predicate_agree(): void {
        global $DB;

        $now = time();
        $statuses = [
            'active' => ENROL_USER_ACTIVE,
            'suspended' => ENROL_USER_SUSPENDED,
            'waiting' => ENROL_APPLY_USER_WAIT,
        ];
        $timeends = ['zero' => 0, 'future' => $now + 3600, 'past' => $now - 1, 'negative' => -1];

        $labels = [];
        foreach ($statuses as $statuslabel => $status) {
            foreach ($timeends as $endlabel => $timeend) {
                [, $ueid] = $this->applicant($status);
                $DB->update_record('user_enrolments', (object) ['id' => $ueid, 'timeend' => $timeend]);
                $labels[$ueid] = "status {$statuslabel} ({$status}), timeend {$endlabel} ({$timeend})";
            }
        }

        [$wheres, $params] = queue::awaiting_decision_where();
        $selected = array_map('intval', $DB->get_fieldset_sql(
            'SELECT ue.id
               FROM {user_enrolments} ue
              WHERE ue.enrolid = :enrolid AND ' . implode(' AND ', $wheres),
            $params + ['enrolid' => $this->instance->id]
        ));

        $selectedmap = array_flip($selected);
        $awaitingcount = 0;
        foreach ($labels as $ueid => $label) {
            $row = $DB->get_record('user_enrolments', ['id' => $ueid], '*', MUST_EXIST);
            $viarow = queue::is_awaiting_decision($row);
            $awaitingcount += $viarow ? 1 : 0;
            $this->assertSame(
                $viarow,
                isset($selectedmap[$ueid]),
                "The SQL and the row predicate disagree for a row with {$label}"
            );
        }

        // The controls: the grid really splits, so agreeing is not agreeing on all or on none.
        $this->assertSame(count($selected), $awaitingcount);
        $this->assertGreaterThan(0, $awaitingcount);
        $this->assertLessThan(count($labels), $awaitingcount);
    }

    /**
     * A teacher of the course may review an application made to it.
     *
     * A course teacher holds the capability in the course and not in the applicant's user
     * context, so a gate on the user context alone would refuse them.
     *
     * @return void
     */
    public function test_a_course_teacher_may_review_an_application(): void {
        [, $ueid] = $this->applicant();
        $this->setUser($this->teacher());

        $context = queue::require_review_access(queue::application($ueid));

        $this->assertInstanceOf(\context_course::class, $context);
        $this->assertEquals($this->course->id, $context->instanceid);
    }

    /**
     * A mentor of the applicant still may, and in the applicant's own context.
     *
     * @return void
     */
    public function test_a_mentor_may_still_review_an_application(): void {
        [$applicant, $ueid] = $this->applicant();
        $this->setUser($this->mentor($applicant));

        $context = queue::require_review_access(queue::application($ueid));

        $this->assertInstanceOf(\context_user::class, $context);
        $this->assertEquals($applicant->id, $context->instanceid);
    }

    /**
     * So does an administrator, through the course context they inherit it in.
     *
     * @return void
     */
    public function test_an_administrator_may_review_an_application(): void {
        [, $ueid] = $this->applicant();
        $this->setAdminUser();

        $this->assertInstanceOf(
            \context_course::class,
            queue::require_review_access(queue::application($ueid))
        );
    }

    /**
     * Anybody else is refused.
     *
     * @return void
     */
    public function test_somebody_with_no_claim_is_refused(): void {
        [, $ueid] = $this->applicant();
        $outsider = $this->getDataGenerator()->create_user();
        $this->getDataGenerator()->enrol_user($outsider->id, $this->course->id, 'student');
        $this->setUser($outsider);

        $this->expectException(\required_capability_exception::class);
        queue::require_review_access(queue::application($ueid));
    }

    /**
     * A teacher of one course cannot review an application made to another.
     *
     * @return void
     */
    public function test_a_teacher_of_another_course_is_refused(): void {
        [, $ueid] = $this->applicant();
        $elsewhere = $this->getDataGenerator()->create_course();
        $stranger = $this->getDataGenerator()->create_user();
        $this->getDataGenerator()->enrol_user($stranger->id, $elsewhere->id, 'editingteacher');
        $this->setUser($stranger);

        $this->expectException(\required_capability_exception::class);
        queue::require_review_access(queue::application($ueid));
    }

    /**
     * A course teacher walks that course's own queue.
     *
     * @return void
     */
    public function test_a_course_teacher_walks_that_courses_own_queue(): void {
        [, $ueid] = $this->applicant();
        $this->setUser($this->teacher());

        $scope = $this->scope_for($ueid, $this->instance);

        $this->assertEquals($this->instance->id, $scope->enrolid);
        $this->assertNull($scope->mentees);
        $this->assertEquals(
            (new \moodle_url('/enrol/apply/manage.php', ['id' => (int) $this->instance->id]))->out(false),
            $scope->url->out(false)
        );
    }

    /**
     * So does an administrator, who could open the site-wide one but is looking at this course.
     *
     * @return void
     */
    public function test_an_administrator_walks_that_courses_own_queue_too(): void {
        [, $ueid] = $this->applicant();
        $this->setAdminUser();

        $scope = $this->scope_for($ueid, $this->instance);

        $this->assertEquals($this->instance->id, $scope->enrolid);
        $this->assertNull($scope->mentees);
    }

    /**
     * A mentor walks the users they mentor, and no instance restriction is applied.
     *
     * A mentor cannot open manage.php?id= at all - it calls require_capability() on the course
     * context - so scoping their walk to the instance would build a walk over a queue they are
     * refused, and land them on it after every decision.
     *
     * @return void
     */
    public function test_a_mentor_walks_only_the_users_they_mentor(): void {
        [$applicant, $ueid] = $this->applicant();
        $this->setUser($this->mentor($applicant));

        $scope = $this->scope_for($ueid, $this->instance);

        $this->assertSame(0, $scope->enrolid);
        $this->assertEquals([(int) $applicant->id], $scope->mentees);
        $this->assertEquals(
            (new \moodle_url('/enrol/apply/manage.php'))->out(false),
            $scope->url->out(false)
        );
    }

    /**
     * A mentor who happens to be enrolled in the course still walks their mentees.
     *
     * can_access_course() without the capability argument is true for a mentor enrolled in the
     * course as anything at all, which would send them to manage.php?id= after a decision, where
     * require_capability() refuses them and a decision already taken reads as an exception. Both
     * preconditions are asserted because the defect lies in the gap between them.
     *
     * @return void
     */
    public function test_a_mentor_enrolled_in_the_course_still_walks_their_mentees(): void {
        [$applicant, $ueid] = $this->applicant();
        $mentor = $this->mentor($applicant);
        $this->getDataGenerator()->enrol_user($mentor->id, $this->course->id, 'student');
        $this->setUser($mentor);

        /* The course is open to them, and they do not hold the capability there, which
           manage.php?id= requires before it will render. */
        $this->assertTrue(can_access_course($this->course));
        $this->assertFalse(has_capability(
            'enrol/apply:manageapplications',
            \context_course::instance($this->course->id)
        ));

        $scope = $this->scope_for($ueid, $this->instance);

        $this->assertSame(0, $scope->enrolid);
        $this->assertEquals([(int) $applicant->id], $scope->mentees);
        $this->assertEquals(
            (new \moodle_url('/enrol/apply/manage.php'))->out(false),
            $scope->url->out(false)
        );
    }

    /**
     * A system-level grant with no way into the course walks the site-wide queue.
     *
     * The course is hidden and they are not enrolled, so can_access_course() refuses them and
     * queue::scope() falls through to its system-context branch.
     *
     * @return void
     */
    public function test_a_system_grant_with_no_course_access_walks_the_site_wide_queue(): void {
        [, $hiddeninstance] = $this->course_with_instance(['visible' => 0]);
        [, $ueid] = $this->applicant_on($hiddeninstance);
        $this->setUser($this->site_manager());

        $scope = $this->scope_for($ueid, $hiddeninstance);

        $this->assertSame(0, $scope->enrolid);
        $this->assertNull($scope->mentees);
        $this->assertEquals(
            (new \moodle_url('/enrol/apply/manage.php'))->out(false),
            $scope->url->out(false)
        );
    }

    /**
     * Somebody who may decide but may open no queue is not sent to one that refuses them.
     *
     * Reachable rather than defensive: the capability held in a course context puts them on the
     * review page through can_manage_application(), while not being enrolled and holding no
     * moodle/course:view refuses can_access_course(), and mentoring nobody empties the third
     * scope. Sending them to either queue would report a successful decision as an exception:
     * manage.php?id= refuses them at require_login($course), and the parameterless one at
     * require_capability() in the system context once the mentee list is empty.
     *
     * The course is hidden here only because that is one more reason can_access_course() says
     * no; it is not what makes this branch reachable, and the sibling test below builds the
     * same outcome on a visible course.
     *
     * @return void
     */
    public function test_an_operator_who_can_open_no_queue_is_not_sent_to_one_that_refuses_them(): void {
        [$hidden, $hiddeninstance] = $this->course_with_instance(['visible' => 0]);
        [, $ueid] = $this->applicant_on($hiddeninstance);
        $this->setUser($this->course_manager_locked_out($hidden));

        // The precondition: they really can review it, so this is not a test about a refusal.
        $this->assertInstanceOf(\context::class, queue::require_review_access(queue::application($ueid)));

        $scope = $this->scope_for($ueid, $hiddeninstance);

        $this->assertSame([], $scope->mentees);
        $this->assertStringNotContainsString('/enrol/apply/manage.php', $scope->url->out(false));
        $this->assertEquals(destination::home_page_url()->out(false), $scope->url->out(false));
    }

    /**
     * The walk visits exactly the applications the queue lists, in exactly the queue's order.
     *
     * The one test that holds the walk and the listing together. Sharing code between them
     * would only make them agree on whatever that code says; this asserts the behaviour, so a
     * scope clause, a join or an order that drifts on either side reddens it.
     *
     * @return void
     */
    public function test_the_walk_visits_exactly_what_the_queue_lists_and_in_its_order(): void {
        $this->setAdminUser();
        $base = time() - DAYSECS;

        $ueids = [];
        // Stamped out of creation order, so passing cannot be an accident of insertion order.
        foreach ([4, 1, 5, 2, 3] as $offset) {
            [, $ueid] = $this->applicant();
            $ueids[$offset] = $this->submitted_at($ueid, $base + $offset);
        }
        [, $waiting] = $this->applicant(ENROL_APPLY_USER_WAIT);
        $this->submitted_at($waiting, $base + 6);

        $listed = $this->listed((int) $this->instance->id);
        $walked = $this->walk_from($ueids[3], $this->instance);

        $this->assertSame($listed, $walked);
        // The control: the queue really did list something, so agreeing is not agreeing on nothing.
        $this->assertCount(6, $listed);
    }

    /**
     * The walk has an end in each direction.
     *
     * @return void
     */
    public function test_the_walk_stops_at_both_ends(): void {
        $this->setAdminUser();
        $base = time() - DAYSECS;
        [, $first] = $this->applicant();
        $this->submitted_at($first, $base + 1);
        [, $middle] = $this->applicant();
        $this->submitted_at($middle, $base + 2);
        [, $last] = $this->applicant();
        $this->submitted_at($last, $base + 3);

        $scope = $this->scope_for($middle, $this->instance);

        $this->assertNull(queue::neighbours(queue::application($first), $scope)['previous']);
        $this->assertNull(queue::neighbours(queue::application($last), $scope)['next']);
        // The control: the ends are ends, not a walk that resolves nothing in either direction.
        $this->assertEquals($first, (int) queue::neighbours(queue::application($middle), $scope)['previous']->id);
        $this->assertEquals($last, (int) queue::neighbours(queue::application($middle), $scope)['next']->id);
    }

    /**
     * Applications sharing a submission time are each visited exactly once.
     *
     * enrol_user() stamps timecreated with whole seconds, so a cohort admitted by one script
     * shares a value and this is the ordinary case rather than the edge one. Without the unique
     * final key the walk cannot move within a tied group at all: "later than this timestamp"
     * skips the whole group, and the operator reaches neither the rows before nor the rows
     * after by walking.
     *
     * @return void
     */
    public function test_the_walk_visits_every_application_of_a_tied_group(): void {
        $this->setAdminUser();
        $shared = time() - DAYSECS;

        $ueids = [];
        for ($i = 0; $i < 4; $i++) {
            [, $ueid] = $this->applicant();
            $ueids[] = $this->submitted_at($ueid, $shared);
        }

        $walked = $this->walk_from($ueids[2], $this->instance);

        /* The assertSame() is deliberate: inside a tie the order is fully determined by
           ascending ue.id, the creation order here, and assertEqualsCanonicalizing() would
           discard exactly that property. */
        $this->assertSame($ueids, $walked);
    }

    /**
     * Inside a tied group, the neighbour is the adjacent row in both directions.
     *
     * The tie-break has to carry the direction, and the walk alone cannot see whether it does:
     * a walk restarts from the true first row and steps forward, so it still enumerates every
     * tied row even when "previous" is wrong. Changes that must make it fail: a tie-break that
     * ignores the direction, such as "ORDER BY ue.timecreated DESC, ue.id ASC", under which
     * previous from the last tied row jumps past the middle rows to the first.
     *
     * @return void
     */
    public function test_inside_a_tied_group_the_neighbour_is_the_adjacent_row(): void {
        $this->setAdminUser();
        $shared = time() - DAYSECS;

        $ueids = [];
        for ($i = 0; $i < 4; $i++) {
            [, $ueid] = $this->applicant();
            $ueids[] = $this->submitted_at($ueid, $shared);
        }
        $scope = $this->scope_for($ueids[0], $this->instance);

        $last = queue::neighbours(queue::application($ueids[3]), $scope);
        $this->assertEquals($ueids[2], (int) $last['previous']->id);
        $this->assertNull($last['next']);

        $first = queue::neighbours(queue::application($ueids[0]), $scope);
        $this->assertEquals($ueids[1], (int) $first['next']->id);
        $this->assertNull($first['previous']);

        // And from the middle, so neither assertion above is about an end of the queue.
        $middle = queue::neighbours(queue::application($ueids[2]), $scope);
        $this->assertEquals($ueids[1], (int) $middle['previous']->id);
        $this->assertEquals($ueids[3], (int) $middle['next']->id);
    }

    /**
     * A neighbour record carries enough of the applicant to be named.
     *
     * The other tests here read only a neighbour's id, and the renderable's tests build their
     * records by hand, so this is the one test holding the SELECT list that feeds fullname().
     * Without the name fields every link renders as "Previous: " with no applicant, and a link
     * that names its applicant is what makes the walk's divergence from a re-sorted queue visible.
     *
     * @return void
     */
    public function test_a_neighbour_record_names_its_applicant(): void {
        $this->setAdminUser();
        $base = time() - DAYSECS;
        [, $first] = $this->applicant();
        $this->submitted_at($first, $base + 1);
        [$nextapplicant, $second] = $this->applicant();
        $this->submitted_at($second, $base + 2);

        $neighbour = queue::neighbours(
            queue::application($first),
            $this->scope_for($first, $this->instance)
        )['next'];

        $this->assertEquals($second, (int) $neighbour->id);
        $this->assertEquals($nextapplicant->id, (int) $neighbour->userid);
        // Through fullname(), which is what the renderable calls and what needs the name fields.
        $this->assertSame(fullname($nextapplicant), fullname($neighbour));
        $this->assertNotSame('', trim(fullname($neighbour)));
    }

    /**
     * An application that is not awaiting a decision is not walked to.
     *
     * Both exclusions the queue makes, placed between two rows that are walked, so a walk that
     * lost the predicate would visit them rather than merely order them differently.
     *
     * @return void
     */
    public function test_the_walk_skips_an_application_that_is_not_awaiting_a_decision(): void {
        global $DB;

        $this->setAdminUser();
        $base = time() - DAYSECS;
        [, $first] = $this->applicant();
        $this->submitted_at($first, $base + 1);

        [, $active] = $this->applicant(ENROL_USER_ACTIVE);
        $this->submitted_at($active, $base + 2);

        [, $expired] = $this->applicant();
        $DB->update_record('user_enrolments', (object) [
            'id' => $expired,
            'timestart' => $base - DAYSECS,
            'timeend' => time() - HOURSECS,
        ]);
        $this->submitted_at($expired, $base + 3);

        [, $last] = $this->applicant();
        $this->submitted_at($last, $base + 4);

        $walked = $this->walk_from($first, $this->instance);

        $this->assertSame([$first, $last], $walked);
    }

    /**
     * A mentor's walk never reaches somebody they do not mentor.
     *
     * @return void
     */
    public function test_a_mentors_walk_never_reaches_somebody_they_do_not_mentor(): void {
        $base = time() - DAYSECS;
        [, $before] = $this->applicant();
        $this->submitted_at($before, $base + 1);
        [$mentee, $mine] = $this->applicant();
        $this->submitted_at($mine, $base + 2);
        [, $after] = $this->applicant();
        $this->submitted_at($after, $base + 3);

        $this->setUser($this->mentor($mentee));
        $walked = $this->walk_from($mine, $this->instance);

        $this->assertSame([$mine], $walked);

        /* The control: those two applications are reachable, and sit either side of this one -
           so the mentor's walk stopping is the scope working and not an empty fixture. */
        $this->setAdminUser();
        $this->assertSame(
            [$before, $mine, $after],
            $this->walk_from($mine, $this->instance)
        );
    }

    /**
     * The site-wide walk crosses courses; a course's own walk does not.
     *
     * @return void
     */
    public function test_the_site_wide_walk_crosses_courses_and_the_instance_walk_does_not(): void {
        $base = time() - DAYSECS;
        [, $hereinstance] = $this->course_with_instance(['visible' => 0]);
        [, $here] = $this->applicant_on($hereinstance);
        $this->submitted_at($here, $base + 1);
        [, $elsewhereinstance] = $this->course_with_instance(['visible' => 0]);
        [, $elsewhere] = $this->applicant_on($elsewhereinstance);
        $this->submitted_at($elsewhere, $base + 2);

        $this->setUser($this->site_manager());
        $this->assertSame(
            [$here, $elsewhere],
            $this->walk_from($here, $hereinstance)
        );

        // The same data, walked by somebody whose scope is one instance.
        $this->setAdminUser();
        $this->assertSame(
            [$here],
            $this->walk_from($here, $hereinstance)
        );
    }

    /**
     * A course carrying two apply instances gives each of them its own walk.
     *
     * The plugin supports a second instance on purpose, and each has a queue of its own.
     *
     * @return void
     */
    public function test_a_second_apply_instance_in_the_course_has_its_own_walk(): void {
        global $DB;

        $base = time() - DAYSECS;
        [$course, $firstinstance] = $this->course_with_instance(['visible' => 0]);
        [, $first] = $this->applicant_on($firstinstance);
        $this->submitted_at($first, $base + 1);

        $secondid = $this->plugin->add_instance($course, $this->plugin->get_instance_defaults());
        $second = $DB->get_record('enrol', ['id' => $secondid], '*', MUST_EXIST);
        [, $other] = $this->applicant_on($second);
        $this->submitted_at($other, $base + 2);

        $this->setAdminUser();
        $this->assertSame([$first], $this->walk_from($first, $firstinstance));
        $this->assertSame([$other], $this->walk_from($other, $second));

        /* The control: one scope does reach both of them, so each instance walk stopping after
           one row is the scope working rather than a fixture with nothing else in it. */
        $this->setUser($this->site_manager());
        $this->assertSame(
            [$first, $other],
            $this->walk_from($first, $firstinstance)
        );
    }

    /**
     * The same operator, on a visible course, still opens no queue.
     *
     * The control for the sibling above, and the reason its hidden course is incidental. What
     * refuses can_access_course() here is that a role granting only this plugin's capability
     * carries no moodle/course:view and is not an enrolment, so is_viewing() and is_enrolled()
     * are both false whatever the course's visibility says.
     *
     * @return void
     */
    public function test_the_no_queue_case_does_not_need_a_hidden_course(): void {
        [$visible, $visibleinstance] = $this->course_with_instance(['visible' => 1]);
        [, $ueid] = $this->applicant_on($visibleinstance);
        $this->setUser($this->course_manager_locked_out($visible));

        // The precondition: the course really is open to anybody who can get into it.
        $this->assertEquals(1, $visible->visible);

        $scope = $this->scope_for($ueid, $visibleinstance);

        $this->assertSame([], $scope->mentees);
        $this->assertEquals(destination::home_page_url()->out(false), $scope->url->out(false));
    }

    /**
     * A teacher whose own enrolment is suspended is not sent to a queue that refuses them.
     *
     * can_access_course() counts a suspended or expired enrolment as access unless its
     * $onlyactive argument is true, while require_login($course), which manage.php?id= calls
     * before require_capability(), refuses both. Core keeps the role assignment through the
     * suspension, so this operator still holds the capability, but may not decide either
     * (groupscope::lapsed(), tests/lapsed_decider_test.php), as the report, the notifications and
     * the other doors refuse them. The scope must still not send them to a queue that refuses them.
     *
     * @return void
     */
    public function test_a_teacher_whose_own_enrolment_is_suspended_opens_no_queue(): void {
        global $DB;

        [, $ueid] = $this->applicant();
        $teacher = $this->teacher();
        $DB->set_field(
            'user_enrolments',
            'status',
            ENROL_USER_SUSPENDED,
            ['userid' => $teacher->id, 'enrolid' => $DB->get_field(
                'enrol',
                'id',
                ['courseid' => $this->course->id, 'enrol' => 'manual'],
                MUST_EXIST
            )]
        );
        $this->setUser($teacher);

        /* The two preconditions, because the defect is the gap between them: they still hold
           the capability, and the enrolment that would let them into the course is not active. */
        $coursecontext = \context_course::instance($this->course->id);
        $this->assertTrue(has_capability('enrol/apply:manageapplications', $coursecontext));
        $this->assertFalse(is_enrolled($coursecontext, null, '', true));

        $scope = $this->scope_for($ueid, $this->instance);

        $this->assertSame(0, $scope->enrolid);
        $this->assertStringNotContainsString('/enrol/apply/manage.php', $scope->url->out(false));
    }

    /**
     * A mentor is not given a walk over an application none of their mentees made.
     *
     * The scope has to CONTAIN the application it was derived for. Anchored outside its own
     * set, neighbours() compares the anchor against rows it is not among and returns the
     * insertion point instead - so the page offers a "next" belonging to a different course,
     * the application on screen is reachable from neither of its links, and the walk cannot
     * lead back to it. That is the dead end this navigation exists to remove.
     *
     * @return void
     */
    public function test_an_application_outside_the_mentees_gives_no_walk_at_all(): void {
        $base = time() - DAYSECS;
        [, $elsewhereinstance] = $this->course_with_instance(['visible' => 1]);
        [$mentee, $menteeueid] = $this->applicant_on($elsewhereinstance);
        $this->submitted_at($menteeueid, $base + 1);

        // An application in THIS course, made by somebody the operator does not mentor.
        [, $strangerueid] = $this->applicant();
        $this->submitted_at($strangerueid, $base + 2);

        /* The operator mentors one person and holds the capability in this course through a
           role assignment that is not an enrolment, so they may decide the stranger's
           application without being able to open any queue that lists it. */
        $operator = $this->course_manager_locked_out($this->course);
        $roleid = $this->getDataGenerator()->create_role(['shortname' => 'applymentor2']);
        set_role_contextlevels($roleid, [CONTEXT_USER]);
        assign_capability('enrol/apply:manageapplications', CAP_ALLOW, $roleid, \context_system::instance());
        role_assign($roleid, $operator->id, \context_user::instance($mentee->id)->id);
        $this->setUser($operator);

        // The precondition: they really may decide it, so this is not a test about a refusal.
        $this->assertInstanceOf(
            \context::class,
            queue::require_review_access(queue::application($strangerueid))
        );
        // And they do mentor somebody, which without the membership test takes the mentee branch.
        $this->assertEquals([(int) $mentee->id], applications::get_mentees());

        $scope = $this->scope_for($strangerueid, $this->instance);
        $neighbours = queue::neighbours(queue::application($strangerueid), $scope);

        $this->assertSame([], $scope->mentees);
        $this->assertNull($neighbours['previous']);
        $this->assertNull($neighbours['next']);

        /* The control: their mentee's own application still walks, so the empty walk above is
           the membership test working rather than the mentee scope being broken outright. */
        $this->assertSame([$menteeueid], $this->walk_from($menteeueid, $elsewhereinstance));
    }

    /**
     * The walk never steps onto an enrolment belonging to another enrolment method.
     *
     * The site-wide scope has no instance clause, so e.enrol = 'apply' is the only thing
     * keeping it inside this plugin - and every other test builds its fixture entirely out of
     * apply enrolments, so none of them could tell. A suspended manual participant is enough:
     * queue::application() filters the method, so following such a link lands on the "no
     * application" page.
     *
     * @return void
     */
    public function test_the_site_wide_walk_does_not_step_onto_another_enrolment_method(): void {
        global $DB;

        $base = time() - DAYSECS;
        [$course, $instance] = $this->course_with_instance(['visible' => 0]);
        [, $application] = $this->applicant_on($instance);
        $this->submitted_at($application, $base + 1);

        // A suspended participant of the same course, enrolled by the manual method.
        $participant = $this->getDataGenerator()->create_user();
        $this->getDataGenerator()->enrol_user($participant->id, $course->id, 'student');
        $manualueid = (int) $DB->get_field_sql(
            "SELECT ue.id
               FROM {user_enrolments} ue
               JOIN {enrol} e ON e.id = ue.enrolid
              WHERE ue.userid = :userid AND e.courseid = :courseid AND e.enrol = :enrol",
            ['userid' => $participant->id, 'courseid' => $course->id, 'enrol' => 'manual'],
            MUST_EXIST
        );
        $DB->set_field('user_enrolments', 'status', ENROL_USER_SUSPENDED, ['id' => $manualueid]);
        $this->submitted_at($manualueid, $base + 2);

        $this->setUser($this->site_manager());

        /* The precondition: that row really does look like an application to everything except
           the method filter - it is later than the anchor, not active, and carries no expiry. */
        $manual = $DB->get_record('user_enrolments', ['id' => $manualueid], '*', MUST_EXIST);
        $this->assertNotEquals(ENROL_USER_ACTIVE, (int) $manual->status);
        $this->assertEquals(0, (int) $manual->timeend);

        /* Asserted on the neighbour directly and not only through the walk. Without the method
           filter the walk does fail - queue::application() filters it, so the next step hands
           null to neighbours() - but it fails as a TypeError inside a test helper, which names
           neither the method filter nor the row that got through. */
        $scope = $this->scope_for($application, $instance);
        $this->assertNull(queue::neighbours(queue::application($application), $scope)['next']);
        $this->assertSame([$application], $this->walk_from($application, $instance));
    }

    /**
     * An enrol row whose course is gone is refused like an unknown id, and without throwing.
     *
     * Core deletes the enrol rows with their course, so only a direct or interrupted deletion
     * leaves one behind. Its id still names an apply instance, so the unknown-id branch does not
     * answer it; the missing course context has to. The dynamic table's service calls
     * get_context() before any capability check, so a throw there would answer a forged or stale
     * filter value with a database exception rather than "no permission".
     *
     * The control is the first assertion: the same id is allowed to the same administrator while
     * the course exists, so the refusal comes from the orphaning and not from the id or the reader.
     *
     * @return void
     */
    public function test_an_orphaned_enrol_row_is_refused_without_throwing(): void {
        global $DB;

        $this->setAdminUser();
        $enrolid = (int) $this->instance->id;
        $this->assertTrue(queue::listing_scope($enrolid)->allowed);

        \context_helper::delete_instance(CONTEXT_COURSE, (int) $this->course->id);
        $DB->delete_records('course', ['id' => $this->course->id]);
        // The precondition: the enrol row is still there, so the unknown-id branch cannot answer.
        $this->assertTrue($DB->record_exists('enrol', ['id' => $enrolid, 'enrol' => 'apply']));

        $scope = queue::listing_scope($enrolid);
        $this->assertFalse($scope->allowed);
        $this->assertNull($scope->instance);
        $this->assertSame(0, $scope->enrolid);
        $this->assertEquals(\context_system::instance(), $scope->context);

        // And through the table core's service builds, which is where a throw would surface.
        $table = \enrol_apply\table\applications::for_scope($enrolid);
        $this->assertEquals(\context_system::instance(), $table->get_context());
        $this->assertFalse($table->has_capability());
    }

    /**
     * The earlier-applications lookup returns this applicant's records and nobody else's.
     *
     * Both scoping clauses are a disclosure boundary: the capability gate on the panel decides
     * whether it renders, and these decide whose rows it renders. Dropping a clause while keeping
     * its parameter would fail silently, because fix_sql_params() tolerates surplus named
     * parameters.
     *
     * @return void
     */
    public function test_prior_applications_are_scoped_to_one_applicant_and_one_course(): void {
        global $DB;

        $this->resetAfterTest();

        $courseone = $this->getDataGenerator()->create_course();
        $coursetwo = $this->getDataGenerator()->create_course();
        $mine = $this->getDataGenerator()->create_user();
        $theirs = $this->getDataGenerator()->create_user();

        $record = function (int $courseid, int $userid, int $when) use ($DB): int {
            return (int) $DB->insert_record('enrol_apply_submission', (object) [
                'courseid' => $courseid,
                'userid' => $userid,
                'enrolid' => 0,
                'userenrolmentid' => 0,
                'status' => \enrol_apply\local\submission::STATUS_CANCELLED,
                'comment' => '',
                'outcomemessage' => '',
                'decidedgroups' => '',
                'decidedrole' => 0,
                'decidedby' => 0,
                'timecreated' => $when,
                'timedecided' => $when,
            ]);
        };

        $wanted = $record($courseone->id, $mine->id, 1700000000);
        $current = $record($courseone->id, $mine->id, 1700000100);
        $othercourse = $record($coursetwo->id, $mine->id, 1700000000);
        $otherperson = $record($courseone->id, $theirs->id, 1700000000);

        $found = queue::prior_applications((int) $courseone->id, (int) $mine->id, $current);
        $ids = array_map('intval', array_keys($found));

        $this->assertContains($wanted, $ids);
        // The application being reviewed is not listed as one of its own predecessors.
        $this->assertNotContains($current, $ids, 'the current application must be excluded');
        $this->assertNotContains($othercourse, $ids, 'another course must not be listed');
        $this->assertNotContains($otherperson, $ids, "another applicant's record must not be listed");
    }

    /**
     * A pseudonymised applicant gathers nothing.
     *
     * @return void
     */
    public function test_prior_applications_of_a_pseudonymised_record_are_not_gathered(): void {
        $this->resetAfterTest();

        $course = $this->getDataGenerator()->create_course();

        $this->assertSame([], queue::prior_applications((int) $course->id, 0, 0));
    }

    /**
     * The list is bounded, because nothing else bounds it.
     *
     * The natural key is deliberately not unique, so a re-applicant can accumulate records in one
     * course without limit.
     *
     * @return void
     */
    public function test_prior_applications_are_bounded(): void {
        global $DB;

        $this->resetAfterTest();

        $course = $this->getDataGenerator()->create_course();
        $user = $this->getDataGenerator()->create_user();

        foreach (range(1, queue::PRIOR_APPLICATIONS_SHOWN + 3) as $n) {
            $DB->insert_record('enrol_apply_submission', (object) [
                'courseid' => $course->id,
                'userid' => $user->id,
                'enrolid' => 0,
                'userenrolmentid' => 0,
                'status' => \enrol_apply\local\submission::STATUS_CANCELLED,
                'comment' => '',
                'outcomemessage' => '',
                'decidedgroups' => '',
                'decidedrole' => 0,
                'decidedby' => 0,
                'timecreated' => 1700000000 + $n,
                'timedecided' => 1700000000 + $n,
            ]);
        }

        $found = queue::prior_applications((int) $course->id, (int) $user->id, 0);

        $this->assertCount(queue::PRIOR_APPLICATIONS_SHOWN, $found);
    }

    /**
     * A second apply method on the same course, which is what other_applications() is about.
     *
     * @return \stdClass The new enrol instance record.
     */
    private function second_instance(): \stdClass {
        global $DB;

        $id = $this->plugin->add_instance($this->course, $this->plugin->get_instance_defaults());

        return $DB->get_record('enrol', ['id' => $id], '*', MUST_EXIST);
    }

    /**
     * Enrol an EXISTING user on a given instance and return the user enrolment id.
     *
     * The file's other helpers create the user, which is exactly what cannot happen here: the
     * silent case a bulk decision produces is ONE person holding an application on each of two
     * methods, and two different people would be the case core already warns about.
     *
     * @param \stdClass $user The applicant.
     * @param \stdClass $instance Instance to apply to.
     * @param int $status Enrolment status to leave the row in.
     * @return int The user enrolment id.
     */
    private function also_applies_on(\stdClass $user, \stdClass $instance, int $status = ENROL_USER_SUSPENDED): int {
        global $DB;

        $this->plugin->enrol_user($instance, $user->id, null, 0, 0, $status);

        return (int) $DB->get_field(
            'user_enrolments',
            'id',
            ['userid' => $user->id, 'enrolid' => $instance->id],
            MUST_EXIST
        );
    }

    /**
     * One person's application on a second method is reported, and the decided one is not.
     *
     * A participants-page bulk decision is filtered to one enrolment method, and for one person
     * holding an application on each of two, core warns about nothing: they come back carrying
     * the filtered instance's row. This is the case the method exists to report.
     *
     * The exclusion list is asserted rather than assumed, and it carries its own weight only for
     * a deferral: approval and cancellation take their rows out of the awaiting-a-decision
     * predicate by themselves, so a test that only ever approved would pass with the exclusion
     * deleted.
     *
     * @return void
     */
    public function test_an_application_on_another_method_is_reported(): void {
        [$user, $decided] = $this->applicant();
        $other = $this->second_instance();
        $otherueid = $this->also_applies_on($user, $other);

        $found = queue::other_applications((int) $this->course->id, [(int) $user->id], [$decided]);

        $this->assertSame([$otherueid], array_map('intval', array_keys($found)));
        $this->assertEquals($other->id, (int) reset($found)->enrolid);
    }

    /**
     * Without the exclusion list, the decided application would be reported as untouched.
     *
     * The control for the assertion above, and the shape that makes it non-vacuous: a deferred
     * row is still awaiting a decision, so it satisfies the predicate and only the exclusion
     * keeps it out.
     *
     * @return void
     */
    public function test_the_decided_application_is_only_excluded_by_the_exclusion_list(): void {
        [$user, $decided] = $this->applicant(ENROL_APPLY_USER_WAIT);

        $this->assertSame(
            [],
            queue::other_applications((int) $this->course->id, [(int) $user->id], [$decided])
        );
        $this->assertSame(
            [$decided],
            array_map('intval', array_keys(
                queue::other_applications((int) $this->course->id, [(int) $user->id], [])
            ))
        );
    }

    /**
     * Only applications still awaiting a decision are reported, and only in this course.
     *
     * The predicate is awaiting_decision_where(), the one the queue lists by, so an approved
     * enrolment and one whose period has run out are both out - and warning about either would
     * be telling the operator to go and decide something already decided.
     *
     * @return void
     */
    public function test_only_undecided_applications_in_this_course_are_reported(): void {
        global $DB;

        [$user, $decided] = $this->applicant();
        $other = $this->second_instance();
        $approved = $this->also_applies_on($user, $other, ENROL_USER_ACTIVE);

        // The decided one is excluded throughout; what is under test is the OTHER method's row.
        $ask = fn(): array => array_map('intval', array_keys(
            queue::other_applications((int) $this->course->id, [(int) $user->id], [$decided])
        ));

        $this->assertSame([], $ask());

        // Suspended again, but expired: still not awaiting a decision.
        $DB->update_record('user_enrolments', (object) [
            'id' => $approved,
            'status' => ENROL_USER_SUSPENDED,
            'timeend' => time() - DAYSECS,
        ]);
        $this->assertSame([], $ask());

        // The control: unexpired, and it is reported.
        $DB->set_field('user_enrolments', 'timeend', 0, ['id' => $approved]);
        $this->assertSame([$approved], $ask());

        // And another course's application is never reported here.
        [, $elsewhereinstance] = $this->course_with_instance();
        $this->also_applies_on($user, $elsewhereinstance);
        $this->assertSame([$approved], $ask());
    }

    /**
     * A narrowed operator is not told of another method's application filed under a group outside theirs.
     *
     * The warning names a count of applications the decision left alone; counting one the
     * operator may not see would disclose that it exists. The application's second method row is
     * filed under a group by its record: the moderator's own, then another group. The editing
     * teacher, who sees every group, is the control that the row is one to be reported at all.
     *
     * Changes that must make it fail: other_applications() without the operator's group narrowing.
     *
     * @return void
     */
    public function test_other_applications_are_narrowed_to_the_operators_groups(): void {
        global $DB;

        $DB->set_field('course', 'groupmode', SEPARATEGROUPS, ['id' => $this->course->id]);
        $generator = $this->getDataGenerator();
        $mine = $generator->create_group(['courseid' => $this->course->id]);
        $theirs = $generator->create_group(['courseid' => $this->course->id]);

        $teacher = $DB->get_field('role', 'id', ['shortname' => 'teacher'], MUST_EXIST);
        assign_capability('enrol/apply:manageapplications', CAP_ALLOW, $teacher, \context_system::instance()->id, true);
        $moderator = $generator->create_and_enrol($this->course, 'teacher');
        $generator->create_group_member(['groupid' => $mine->id, 'userid' => $moderator->id]);

        [$user, $decided] = $this->applicant();
        $other = $this->second_instance();
        $otherueid = $this->also_applies_on($user, $other);
        $recordid = (int) $DB->insert_record('enrol_apply_submission', (object) [
            'courseid' => $this->course->id,
            'userid' => $user->id,
            'enrolid' => $other->id,
            'userenrolmentid' => $otherueid,
            'comment' => '',
            'status' => submission::STATUS_PENDING,
            'outcomemessage' => '',
            'timecreated' => time(),
            'timedecided' => 0,
            'decidedby' => 0,
            'keygroupid' => $theirs->id,
            'keyoutcome' => submission::KEY_FOR_REVIEW,
        ]);
        $ask = fn(): array => array_map('intval', array_keys(
            queue::other_applications((int) $this->course->id, [(int) $user->id], [$decided])
        ));

        $this->setUser($this->teacher());
        $this->assertSame([$otherueid], $ask(), 'the control: an operator who sees every group');

        $this->setUser($moderator);
        $this->assertSame([], $ask(), 'filed under a group outside theirs');

        $DB->set_field('enrol_apply_submission', 'keygroupid', $mine->id, ['id' => $recordid]);
        $this->assertSame([$otherueid], $ask(), 'the control: filed under their own group');
    }

    /**
     * An empty user list asks nothing rather than throwing.
     *
     * get_in_or_equal() throws on an empty array; the early return is what makes the method safe
     * to call with an empty selection.
     *
     * @return void
     */
    public function test_no_users_reports_nothing(): void {
        $this->assertSame([], queue::other_applications((int) $this->course->id, [], []));
    }

    /**
     * The review page's navbar for the current user: a fresh page in the context the page's gate
     * chose, the course set as manage.php sets it, and queue::add_review_crumbs() called as
     * manage.php calls it.
     *
     * @param int $ueid User enrolment id of the application.
     * @return \core\navigation\navbar The navbar.
     */
    private function review_navbar(int $ueid): \core\navigation\navbar {
        $application = queue::application($ueid);
        $scope = queue::scope($application, $this->instance);
        $page = new \moodle_page();
        $page->set_url(new \moodle_url('/enrol/apply/manage.php', ['userenrol' => $ueid]));
        $page->set_context(queue::require_review_access($application));
        $page->set_course(get_course((int) $application->courseid));
        queue::add_review_crumbs($page->navbar, $application, $scope->hasqueue ? $scope->url : null, 'The applicant');

        return $page->navbar;
    }

    /**
     * The review page's breadcrumb links the course, and its category, only for a reader who may open
     * the course. A mentor, who holds no course access, reads the course's short name as text and then
     * the plugin's own crumbs, read through core's get_items(); core's navbar would have drawn
     * "Courses / category / course" as links that refuse them. The control: for an administrator the
     * helper leaves core's automatic crumbs in place and adds only the plugin's own.
     *
     * Changes that must make it fail: the crumbs built the same for every reader, whether core's
     * automatic ones kept for a mentor (gate BC1) or dropped for a reader who may open the course
     * (gate BC2).
     *
     * @return void
     */
    public function test_the_review_crumbs_link_the_course_only_for_who_may_open_it(): void {
        [$applicant, $ueid] = $this->applicant();
        $ignoreactive = new \ReflectionProperty(\core\navigation\navbar::class, 'ignoreactive');
        $children = new \ReflectionProperty(\core\navigation\navbar::class, 'children');
        $texts = static fn(array $nodes): array => array_map(static fn($node): string => (string) $node->text, $nodes);

        $this->setUser($this->mentor($applicant));
        $this->assertFalse(can_access_course($this->course, null, '', true), 'the premise');
        $navbar = $this->review_navbar($ueid);
        $this->assertTrue($ignoreactive->getValue($navbar), 'core\'s automatic crumbs are dropped');
        $items = $navbar->get_items();
        $this->assertSame(
            [$this->course->shortname, get_string('confirmusers', 'enrol_apply'), 'The applicant'],
            array_slice($texts($items), 1),
            'home, then the course by name, then the plugin\'s own'
        );
        $this->assertNull($items[1]->action, 'the course is named, not linked');

        $this->setAdminUser();
        $navbar = $this->review_navbar($ueid);
        $this->assertFalse($ignoreactive->getValue($navbar), 'the control: core links the course and its category');
        $this->assertSame(
            [get_string('confirmusers', 'enrol_apply'), 'The applicant'],
            $texts($children->getValue($navbar))
        );
    }

    /**
     * The course's short name in a mentor's crumb is escaped once, as core's own course crumb is: the
     * navbar renders a node's text raw.
     *
     * Changes that must make it fail: the short name added without format_string() (gate BC3).
     *
     * @return void
     */
    public function test_the_course_crumb_is_escaped_once(): void {
        [$course, $instance] = $this->course_with_instance(['shortname' => 'A&B']);
        [$applicant, $ueid] = $this->applicant_on($instance);
        $this->instance = $instance;
        $this->setUser($this->mentor($applicant));

        $items = $this->review_navbar($ueid)->get_items();

        $this->assertSame('A&amp;B', (string) $items[1]->text);
        $this->assertNull($items[1]->action);
        $this->assertSame((int) $course->id, (int) queue::application($ueid)->courseid, 'the premise: the crumb names this course');
    }

    /**
     * The crumbs of a page of the plugin for the current user, built as manage.php and report.php do.
     *
     * @param \moodle_url $url The page's address, filters and view included.
     * @param \moodle_url $own The address the navigation links it by.
     * @param \stdClass|null $course The page's course, null for the site.
     * @param string $text The page's own crumb.
     * @return array The crumbs' texts, the home crumb left out.
     */
    private function page_crumbs(\moodle_url $url, \moodle_url $own, ?\stdClass $course, string $text): array {
        global $PAGE;

        // The navigation reads the global page; the address it marks is a static of core's.
        $PAGE = new \moodle_page();
        $PAGE->set_url($url);
        \navigation_node::override_active_url($url);
        if ($course) {
            $PAGE->set_course($course);
        }
        $PAGE->set_context($course ? \context_course::instance($course->id) : \context_system::instance());
        queue::add_page_crumb($PAGE, $own, $text);

        return array_slice(array_map(static fn($node): string => (string) $node->text, $PAGE->navbar->get_items()), 1);
    }

    /**
     * A page the navigation already names is named once in its breadcrumb: the method's queue, with and
     * without filters, and the applications report. The control: a decider whose navigation holds no
     * link to the queue (no moodle/site:viewreports) still reads the page's own crumb.
     *
     * Changes that must make it fail: the crumb always added (gate BC4), or never (gate BC5).
     *
     * @return void
     */
    public function test_a_page_the_navigation_names_is_named_once(): void {
        global $DB;

        $id = (int) $this->instance->id;
        $queue = new \moodle_url('/enrol/apply/manage.php', ['id' => $id]);
        $report = new \moodle_url('/enrol/apply/report.php', ['id' => $id]);
        $queuetext = get_string('confirmusers', 'enrol_apply');
        $reporttext = get_string('report:course_applications', 'enrol_apply');

        $this->setAdminUser();
        $addresses = [$queue, new \moodle_url($queue, ['view' => 'table']), new \moodle_url($queue, ['search' => 'ana'])];
        foreach ($addresses as $url) {
            $crumbs = $this->page_crumbs($url, $queue, $this->course, $queuetext);
            $this->assertCount(1, array_keys($crumbs, $queuetext), $url->out(false));
            $this->assertSame($queuetext, end($crumbs), 'the page is the last crumb');
        }
        $crumbs = $this->page_crumbs($report, $report, $this->course, $reporttext);
        $this->assertCount(1, array_keys($crumbs, $reporttext));

        $teacher = $this->teacher();
        $roleid = (int) $DB->get_field('role', 'id', ['shortname' => 'editingteacher'], MUST_EXIST);
        $context = \context_course::instance($this->course->id);
        assign_capability('moodle/site:viewreports', CAP_PROHIBIT, $roleid, $context->id, true);
        $this->setUser($teacher);
        $crumbs = $this->page_crumbs($queue, $queue, $this->course, $queuetext);
        $this->assertCount(1, array_keys($crumbs, $queuetext), 'the control: the page names itself');
        $this->assertSame($queuetext, end($crumbs));
    }

    /**
     * An active node of another page does not stand for this one: core marks a node active when only
     * the script matches, so the queue of a method the navigation does not link reads its own crumb.
     *
     * Changes that must make it fail: any active node taken for the page's (gate BC6).
     *
     * @return void
     */
    public function test_another_pages_node_does_not_name_the_page(): void {
        $this->setAdminUser();
        $queuetext = get_string('confirmusers', 'enrol_apply');
        $listed = new \moodle_url('/enrol/apply/manage.php', ['id' => $this->instance->id]);
        $other = new \moodle_url('/enrol/apply/manage.php', ['id' => (int) $this->instance->id + 1]);

        $this->assertNotContains('Mine', $this->page_crumbs($listed, $listed, $this->course, 'Mine'), 'the control');
        $crumbs = $this->page_crumbs($listed, $other, $this->course, 'Mine');
        $this->assertContains($queuetext, $crumbs, 'the premise: another page\'s node is active');
        $this->assertSame('Mine', end($crumbs));
    }
}
