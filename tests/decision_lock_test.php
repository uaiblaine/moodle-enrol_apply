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

namespace enrol_apply;

use enrol_apply\local\approvalwrite;
use enrol_apply\local\decision;
use enrol_apply\local\submission;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\TestWith;

defined('MOODLE_INTERNAL') || die();

global $CFG;
require_once($CFG->dirroot . '/enrol/apply/tests/fixtures/fake_lock_factory.php');

/**
 * One application is decided by one request at a time, and an approval gives nothing without the enrolment.
 *
 * @package    enrol_apply
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(\enrol_apply_plugin::class)]
final class decision_lock_test extends \advanced_testcase {
    /** @var \enrol_apply_plugin The plugin. */
    private $plugin;

    /** @var \stdClass The course. */
    private $course;

    /** @var \stdClass The method, granting Student. */
    private $instance;

    /**
     * A course with one method.
     *
     * @return void
     */
    protected function setUp(): void {
        global $DB;

        parent::setUp();
        $this->resetAfterTest();
        approvalwrite::reset();
        $this->setAdminUser();

        $enabled = enrol_get_plugins(true);
        $enabled['apply'] = true;
        set_config('enrol_plugins_enabled', implode(',', array_keys($enabled)));
        $this->plugin = enrol_get_plugin('apply');
        $this->course = $this->getDataGenerator()->create_course();
        $student = (int) $DB->get_field('role', 'id', ['shortname' => 'student'], MUST_EXIST);
        $id = $this->plugin->add_instance($this->course, ['roleid' => $student] + $this->plugin->get_instance_defaults());
        $this->instance = $DB->get_record('enrol', ['id' => $id], '*', MUST_EXIST);
    }

    /**
     * Forget the fake lock factory and any expected approval between tests.
     *
     * @return void
     */
    protected function tearDown(): void {
        global $CFG;

        unset($CFG->lock_factory);
        approvalwrite::reset();
        parent::tearDown();
    }

    /**
     * A pending application.
     *
     * @return array The applicant and the user enrolment id.
     */
    private function application(): array {
        global $DB;

        $applicant = $this->getDataGenerator()->create_user();
        $written = (new \ReflectionMethod(\enrol_apply_plugin::class, 'apply'))
            ->invoke($this->plugin, $this->instance, (int) $applicant->id, (object) ['applydescription' => '']);

        return [$applicant, $written['userenrolmentid']];
    }

    /**
     * What a decision leaves: the enrolment's status (null once it is gone), the record's, and the roles given.
     *
     * @param \stdClass $applicant The applicant.
     * @param int $ueid The user enrolment.
     * @return array The three facts.
     */
    private function state(\stdClass $applicant, int $ueid): array {
        global $DB;

        $status = $DB->get_field('user_enrolments', 'status', ['id' => $ueid]);

        return [
            $status === false ? null : (int) $status,
            (int) $DB->get_field('enrol_apply_submission', 'status', ['userenrolmentid' => $ueid], MUST_EXIST),
            $DB->count_records('role_assignments', ['userid' => $applicant->id, 'component' => 'enrol_apply']),
        ];
    }

    /**
     * The three decisions, and what each leaves once it may be taken.
     *
     * @return array The method and the state after it, as {@see state()} gives it.
     */
    public static function decision_provider(): array {
        return [
            'approval' => ['confirm_enrolment', [ENROL_USER_ACTIVE, submission::STATUS_APPROVED, 1]],
            'deferral' => ['wait_enrolment', [2, submission::STATUS_WAITING, 0]],
            'cancellation' => ['cancel_enrolment', [null, submission::STATUS_CANCELLED, 0]],
        ];
    }

    /**
     * An application another request is deciding is skipped: not counted and not touched, while the
     * other one of the same batch is decided; released, it is decided.
     *
     * Changes that must make it fail: the lock not taken; one lock for the whole batch; the lock not
     * released.
     *
     * @param string $method The decision method.
     * @param array $after The state it leaves.
     * @return void
     */
    #[DataProvider('decision_provider')]
    public function test_an_application_being_decided_elsewhere_is_skipped(string $method, array $after): void {
        [$busy, $busyueid] = $this->application();
        [$free, $freeueid] = $this->application();
        $before = $this->state($busy, $busyueid);
        fake_lock_factory::install();
        fake_lock_factory::$taken['enrol_apply_decision/' . $busyueid] = true;

        $this->assertSame(1, $this->plugin->{$method}([$busyueid, $freeueid], 'Hello'));
        $this->assertSame($before, $this->state($busy, $busyueid));
        $this->assertSame($after, $this->state($free, $freeueid));
        $held = ['enrol_apply_decision/' . $busyueid => true];
        $this->assertSame($held, fake_lock_factory::$taken, 'only the other request holds one');

        fake_lock_factory::$taken = [];
        $this->assertSame(1, $this->plugin->{$method}([$busyueid], 'Hello'));
        $this->assertSame($after, $this->state($busy, $busyueid));
        $this->assertSame([], fake_lock_factory::$taken);
    }

    /**
     * An application somebody else is deciding is told apart from one that is not the operator's, and the
     * wait is paid once: after a lock did not come, the others are asked for without waiting.
     *
     * The control is a batch whose locks all come, each ready to wait, with nothing reported as busy.
     *
     * Changes that must make it fail: the busy rows not reported, or counted among the skipped; every row
     * of a batch waiting while the lock store is down.
     *
     * @return void
     */
    public function test_a_busy_application_is_reported_and_waited_for_once(): void {
        fake_lock_factory::install();
        $this->setAdminUser();
        $ids = array_map(fn(): int => $this->application()[1], range(1, 3));
        fake_lock_factory::$timeouts = [];
        $posted = array_merge($ids, [999999999]);
        $decided = decision::apply('wait', $posted, '', [], ['note' => '']);
        $this->assertSame(3, $decided);
        $this->assertSame([5, 5, 5, 5], fake_lock_factory::$timeouts);
        $outcome = decision::outcome(count($posted), $decided);
        $this->assertSame([get_string('applicationsskipped', 'enrol_apply', 1)], $outcome['warnings']);
        $this->assertSame(get_string('applicationsupdated', 'enrol_apply'), $outcome['message']);
        $this->assertTrue($outcome['success']);

        // The lock store down: nobody is decided, and nobody else is blamed for it.
        fake_lock_factory::install(['enrol_apply_decision']);
        $messages = [(int) $this->instance->id => 'Hello'];
        $decided = decision::apply('wait', $ids, '', $messages, ['note' => '']);
        $this->assertSame(0, $decided);
        $this->assertSame([5, 0, 0], fake_lock_factory::$timeouts);
        $outcome = decision::outcome(count($ids), $decided);
        $this->assertSame([], $outcome['warnings']);
        $this->assertSame(get_string('applicationsbusy', 'enrol_apply', 3), $outcome['message']);
        $this->assertFalse($outcome['success']);

        // One of them held by a colleague, one no longer there.
        fake_lock_factory::install();
        fake_lock_factory::$taken['enrol_apply_decision/' . $ids[0]] = true;
        $decided = decision::apply('confirm', [$ids[0], $ids[1], 999999999], '', [], ['note' => '']);
        $this->assertSame(1, $decided);
        $outcome = decision::outcome(3, $decided);
        $this->assertEqualsCanonicalizing([
            get_string('applicationsskipped', 'enrol_apply', 1),
            get_string('applicationsbusy', 'enrol_apply', 1),
        ], $outcome['warnings']);
    }

    /**
     * An application approved while a cancellation or a deferral waited for the lock keeps its approval:
     * the row is read under the lock. Read before it, the application would still look pending, and the
     * second decision would unenrol somebody just approved, or put them back in the queue.
     *
     * Changes that must make it fail: the application read before the lock is held.
     *
     * @param string $method The decision that waited.
     * @return void
     */
    #[TestWith(['cancel_enrolment'])]
    #[TestWith(['wait_enrolment'])]
    public function test_an_application_is_read_once_its_lock_is_held(string $method): void {
        [$applicant, $ueid] = $this->application();
        $plugin = new class ($this->plugin) extends \enrol_apply_plugin {
            /** @var \enrol_apply_plugin The other request. */
            private $other;

            /**
             * Keep the other request.
             *
             * @param \enrol_apply_plugin $other The plugin the other request decides through.
             */
            public function __construct(\enrol_apply_plugin $other) {
                $this->other = $other;
            }

            /**
             * Let the other request approve the application first, as one that held the lock would.
             *
             * @param int $userenrolmentid The user enrolment.
             * @return \core\lock\lock|null The lock.
             */
            protected function lock_decision(int $userenrolmentid): ?\core\lock\lock {
                $this->other->confirm_enrolment([$userenrolmentid]);

                return parent::lock_decision($userenrolmentid);
            }
        };

        $this->assertSame(0, $plugin->{$method}([$ueid], 'Too late'));
        $this->assertSame([ENROL_USER_ACTIVE, submission::STATUS_APPROVED, 1], $this->state($applicant, $ueid));
        $this->assertSame('', submission::outcome_message($ueid));
    }

    /**
     * An enrolment removed from the participants page while an approval was being written gives no
     * role, no decision and no message, and is not counted; the same approval without that gives all.
     *
     * The participants page asks for no lock of this plugin's, so this is the case the lock cannot cover.
     *
     * Changes that must make it fail: complete_approval() run without reading the enrolment again.
     *
     * @return void
     */
    public function test_an_enrolment_removed_mid_approval_gives_nothing(): void {
        global $DB;

        [$applicant, $ueid] = $this->application();
        $DB->delete_records('task_adhoc');
        $remove = true;
        $this->redirectHook(
            \core_enrol\hook\before_user_enrolment_updated::class,
            function () use (&$remove, $applicant): void {
                if ($remove) {
                    $this->plugin->unenrol_user($this->instance, (int) $applicant->id);
                }
            }
        );

        $this->assertSame(0, $this->plugin->confirm_enrolment([$ueid]));
        $this->assertSame([null, submission::STATUS_PENDING, 0], $this->state($applicant, $ueid));
        $this->assertSame([], $this->plugin->get_confirmed_enrolment_ids());
        $this->assertSame(0, $DB->count_records('task_adhoc', ['component' => 'enrol_apply']));

        // The control: the same approval, with nobody removing the enrolment.
        $remove = false;
        [$other, $otherueid] = $this->application();
        $this->assertSame(1, $this->plugin->confirm_enrolment([$otherueid]));
        $this->assertSame([ENROL_USER_ACTIVE, submission::STATUS_APPROVED, 1], $this->state($other, $otherueid));
        $this->assertSame([$otherueid], $this->plugin->get_confirmed_enrolment_ids());
    }

    /**
     * A deferral of an enrolment removed meanwhile is not recorded as one, nor counted.
     *
     * @return void
     */
    public function test_an_enrolment_removed_mid_deferral_is_not_deferred(): void {
        [$applicant, $ueid] = $this->application();
        $this->redirectHook(
            \core_enrol\hook\before_user_enrolment_updated::class,
            fn() => $this->plugin->unenrol_user($this->instance, (int) $applicant->id)
        );

        $this->assertSame(0, $this->plugin->wait_enrolment([$ueid]));
        $this->assertSame([null, submission::STATUS_PENDING, 0], $this->state($applicant, $ueid));
    }
}
