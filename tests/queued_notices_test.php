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

use enrol_apply\local\groupkey;
use enrol_apply\local\keyattempts;
use enrol_apply\local\submission;
use enrol_apply\task\notify_application;
use enrol_apply\task\notify_decision;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;

defined('MOODLE_INTERNAL') || die();

global $CFG;
require_once($CFG->dirroot . '/enrol/apply/tests/fixtures/sends_notices.php');

/**
 * The notices of an application and of a deferral or a cancellation go out from cron, not from the request.
 *
 * Each task carries ids alone and rebuilds the notice from the record, so what these tests hold is what the
 * request leaves unsent, what the task sends, and when it must stay silent.
 *
 * @package    enrol_apply
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(notify_application::class)]
#[CoversClass(notify_decision::class)]
#[CoversClass(\enrol_apply_plugin::class)]
final class queued_notices_test extends \advanced_testcase {
    use \enrol_apply\sends_notices;

    /** @var string A key that admits, and passes the site's password policy. */
    private const KEY = 'Turma-B-2027';

    /** @var \enrol_apply_plugin The plugin. */
    private $plugin;

    /** @var \stdClass The course. */
    private $course;

    /** @var \stdClass The method; everybody who decides is told of an application. */
    private $instance;

    /** @var \stdClass A teacher of the course, who is told of every application. */
    private $teacher;

    /**
     * A course with a method that tells every decider, and one teacher.
     *
     * @return void
     */
    protected function setUp(): void {
        parent::setUp();
        $this->resetAfterTest();

        $enabled = enrol_get_plugins(true);
        $enabled['apply'] = true;
        set_config('enrol_plugins_enabled', implode(',', array_keys($enabled)));
        $this->plugin = enrol_get_plugin('apply');
        $this->course = $this->getDataGenerator()->create_course();
        $this->instance = $this->method([]);
        $this->teacher = $this->getDataGenerator()->create_and_enrol($this->course, 'editingteacher');
    }

    /**
     * Release the key throttle's locks and remove the language pack a test may have written.
     *
     * @return void
     */
    protected function tearDown(): void {
        global $CFG;

        keyattempts::release_all();
        fulldelete($CFG->langotherroot . '/pt_br');
        get_string_manager()->reset_caches(true);
        parent::tearDown();
    }

    /**
     * A method of the course that tells every decider.
     *
     * @param array $fields Fields over the defaults.
     * @return \stdClass The {enrol} record.
     */
    private function method(array $fields): \stdClass {
        global $DB;

        $student = (int) $DB->get_field('role', 'id', ['shortname' => 'student'], MUST_EXIST);
        $id = $this->plugin->add_instance(
            $this->course,
            $fields + ['customtext3' => '$@ALL@$', 'roleid' => $student] + $this->plugin->get_instance_defaults()
        );

        return $DB->get_record('enrol', ['id' => $id], '*', MUST_EXIST);
    }

    /**
     * Apply as a new user, through the write door, and leave the notice in the queue.
     *
     * @param \stdClass|null $applicant The applicant, null for a new one.
     * @return array The applicant and the user enrolment id.
     */
    private function apply(?\stdClass $applicant = null): array {
        global $DB;

        $applicant ??= $this->getDataGenerator()->create_user();
        $this->setUser($applicant);
        $result = $this->plugin->submit_application($this->instance, (int) $applicant->id, (object) [
            'applydescription' => 'Please & thank <you>',
            'city' => 'Recife',
        ]);
        $this->assertTrue($result->was_created());
        $this->setAdminUser();

        return [$applicant, (int) $DB->get_field(
            'user_enrolments',
            'id',
            ['enrolid' => $this->instance->id, 'userid' => $applicant->id],
            MUST_EXIST
        )];
    }

    /**
     * The messages some code sends, of the types this plugin names.
     *
     * @param callable $run The code.
     * @return array The messages, in order.
     */
    private function sent(callable $run): array {
        $sink = $this->redirectMessages();
        $run();
        $messages = array_values(array_filter(
            $sink->get_messages(),
            static fn(\stdClass $message): bool => $message->component === 'enrol_apply'
        ));
        $sink->close();

        return $messages;
    }

    /**
     * The messages the queued tasks send.
     *
     * @return array The messages, in order.
     */
    private function delivered(): array {
        return $this->sent(fn() => $this->send_notices());
    }

    /**
     * An application sends nothing while the applicant waits, and its notice goes out from the
     * task with what the applicant typed.
     *
     * What the request leaves is one task naming the record and nobody: who decides is worked out by
     * that task, not by the applicant's request under the locks that serialise submissions.
     *
     * Changes that must make it fail: the deciders worked out, or told, from apply(); the comment or the answers not
     * rebuilt from the record.
     *
     * @return void
     */
    public function test_applying_sends_nothing_and_the_task_tells_the_deciders(): void {
        global $DB;

        $applicant = null;
        $inrequest = $this->sent(function () use (&$applicant): void {
            [$applicant] = $this->apply();
        });
        $this->assertSame([], $inrequest, 'the applicant waited for no message');
        $record = $DB->get_field('enrol_apply_submission', 'id', ['userid' => $applicant->id], MUST_EXIST);
        $this->assertSame(
            [['submissionid' => (int) $record]],
            array_map(
                static fn(string $data): array => json_decode($data, true),
                array_values($DB->get_fieldset('task_adhoc', 'customdata', ['component' => 'enrol_apply']))
            )
        );

        $messages = $this->delivered();
        $this->assertSame([(int) $this->teacher->id], array_map(static fn($m): int => (int) $m->useridto, $messages));
        $this->assertSame('application', $messages[0]->eventtype);
        $this->assertSame((int) $applicant->id, (int) $messages[0]->useridfrom);
        $this->assertStringContainsString('Please &amp; thank &lt;you&gt;', $messages[0]->fullmessagehtml);
        $this->assertStringContainsString('Recife', $messages[0]->fullmessagehtml);
        $this->assertStringContainsString('/enrol/apply/manage.php?id=' . $this->instance->id, $messages[0]->contexturl);

        // Sent once: the task leaves nothing behind.
        $this->assertSame([], $this->delivered());
    }

    /**
     * What may happen to an application before its notice goes out, and whether the notice still does.
     *
     * @return array The case ({@see test_a_notice_overtaken_by_events_stays_silent()}) and whether a notice is sent.
     */
    public static function overtaken_provider(): array {
        return [
            'nothing' => ['nothing', true],
            'deferred, so still in the queue' => ['deferred', true],
            'approved' => ['approved', false],
            'cancelled' => ['cancelled', false],
            'unenrolled from the participants page' => ['unenrolled', false],
            'its record erased' => ['erased', false],
            'its applicant deleted' => ['deleted', false],
            'its course deleted' => ['course', false],
        ];
    }

    /**
     * The task tells the deciders only of an application that still awaits a decision.
     *
     * Changes that must make it fail: the enrolment not read again; a record without its applicant
     * read as one.
     *
     * @param string $case What happens before cron.
     * @param bool $told Whether the teacher is told of the application.
     * @return void
     */
    #[DataProvider('overtaken_provider')]
    public function test_a_notice_overtaken_by_events_stays_silent(string $case, bool $told): void {
        global $DB;

        $this->preventResetByRollback();
        [$applicant, $ueid] = $this->apply();
        $this->sent(function () use ($case, $applicant, $ueid): void {
            global $DB;
            match ($case) {
                'nothing' => null,
                'deferred' => $this->plugin->wait_enrolment([$ueid]),
                'approved' => $this->plugin->confirm_enrolment([$ueid]),
                'cancelled' => $this->plugin->cancel_enrolment([$ueid]),
                'unenrolled' => $this->plugin->unenrol_user($this->instance, (int) $applicant->id),
                'erased' => submission::delete((int) $DB->get_field('enrol_apply_submission', 'id', ['userenrolmentid' => $ueid])),
                'deleted' => delete_user($applicant),
                'course' => delete_course($this->course, false),
            };
        });

        $notices = array_filter($this->delivered(), static fn(\stdClass $m): bool => $m->eventtype === 'application');
        $this->assertCount($told ? 1 : 0, $notices);
        $this->assertSame(0, $DB->count_records('task_adhoc', ['component' => 'enrol_apply']));
    }

    /**
     * An admission by key is announced from the task too, naming the key's group, and not once the
     * admitted person has left, nor once somebody suspended them: they are back in the queue then, and
     * the notice says that nothing waits for a decision.
     *
     * Changes that must make it fail: the admission announced as an application; the key's group not
     * read from the record; the enrolment not read again.
     *
     * @return void
     */
    public function test_an_admission_is_announced_from_the_task_while_it_stands(): void {
        $this->instance = $this->method(['customchar1' => groupkey::MODE_ANY]);
        $this->getDataGenerator()->create_group([
            'courseid' => $this->course->id,
            'name' => 'Evening group',
            'enrolmentkey' => self::KEY,
        ]);
        $enter = function (): \stdClass {
            $user = $this->getDataGenerator()->create_user();
            $this->setUser($user);
            $result = $this->plugin->submit_application($this->instance, (int) $user->id, (object) [
                'applydescription' => '',
                'groupkey' => self::KEY,
            ]);
            $this->assertTrue($result->was_admitted());
            $this->setAdminUser();

            return $user;
        };

        $this->assertSame([], $this->sent($enter));
        $messages = $this->delivered();
        $this->assertCount(1, $messages);
        $this->assertSame(get_string('mailtoteacher_admitted_subject', 'enrol_apply'), $messages[0]->subject);
        $this->assertStringContainsString('Evening group', $messages[0]->fullmessagehtml);

        $user = $enter();
        $this->plugin->unenrol_user($this->instance, (int) $user->id);
        $this->assertSame([], $this->delivered());

        $user = $enter();
        $this->plugin->update_user_enrol($this->instance, (int) $user->id, ENROL_USER_SUSPENDED);
        $this->assertSame([], $this->delivered());
    }

    /**
     * The two decisions that used to write to the applicant inside the decider's request.
     *
     * @return array The plugin's method and the notification type it sends.
     */
    public static function decision_provider(): array {
        return [
            'deferral' => ['wait_enrolment', 'waitinglist'],
            'cancellation' => ['cancel_enrolment', 'cancelation'],
        ];
    }

    /**
     * A deferral and a cancellation send nothing while the decider waits; the task sends the
     * applicant one message, with what the decider wrote.
     *
     * Changes that must make it fail: the applicant told from the decision; the message not read from
     * the record, which for a cancellation has outlived the enrolment.
     *
     * @param string $method The decision method.
     * @param string $type The notification type.
     * @return void
     */
    #[DataProvider('decision_provider')]
    public function test_a_decision_sends_nothing_and_the_task_tells_the_applicant(string $method, string $type): void {
        [$applicant, $ueid] = $this->apply();
        $this->delivered();

        $this->assertSame([], $this->sent(function () use ($method, $ueid): void {
            $this->assertSame(1, $this->plugin->{$method}([$ueid], 'The room is full'));
        }));

        $messages = $this->delivered();
        $this->assertCount(1, $messages);
        $this->assertSame($type, $messages[0]->eventtype);
        $this->assertSame((int) $applicant->id, (int) $messages[0]->useridto);
        $this->assertStringContainsString('The room is full', $messages[0]->fullmessagehtml);
    }

    /**
     * A deferral approved before cron is not announced: the applicant reads the approval alone, also
     * when neither carries a message, which leaves the same words on the record. A cancelled applicant
     * who applied again is still told of the cancellation.
     *
     * Changes that must make it fail: the deferral's task not reading the enrolment again; the
     * cancellation's asking for one that is gone.
     *
     * @return void
     */
    public function test_a_deferral_overtaken_by_an_approval_is_not_announced(): void {
        foreach (['Wait for the list', ''] as $words) {
            [, $ueid] = $this->apply();
            $this->delivered();
            $this->plugin->wait_enrolment([$ueid], $words);
            $this->plugin->confirm_enrolment([$ueid]);
            $types = array_map(static fn(\stdClass $m): string => $m->eventtype, $this->delivered());
            $this->assertSame(['confirmation'], $types, $words);
        }

        [$other, $otherueid] = $this->apply();
        $this->delivered();
        $this->plugin->cancel_enrolment([$otherueid], 'Send the document first');
        $this->apply($other);
        $toapplicant = array_values(array_filter(
            $this->delivered(),
            static fn(\stdClass $m): bool => (int) $m->useridto === (int) $other->id
        ));
        $this->assertSame(['cancelation'], array_map(static fn(\stdClass $m): string => $m->eventtype, $toapplicant));
        $this->assertStringContainsString('Send the document first', $toapplicant[0]->fullmessagehtml);
    }

    /**
     * A note corrected before cron keeps the message still waiting to be sent, whoever corrects it.
     *
     * The control is the note, which the second deferral did write; a second message replaces the first,
     * and the applicant reads the newest alone.
     *
     * Changes that must make it fail: the empty box written over the message of a deferral already made;
     * the notice of the overtaken message sent beside the newest.
     *
     * @return void
     */
    public function test_a_corrected_note_keeps_the_message_still_to_be_sent(): void {
        global $DB;

        [, $ueid] = $this->apply();
        $this->delivered();
        $this->plugin->wait_enrolment([$ueid], 'Send your document', ['note' => 'No document']);
        $this->setUser($this->teacher);
        $this->assertSame(1, $this->plugin->wait_enrolment([$ueid], '', ['note' => 'Asked by phone too']));
        $note = $DB->get_field('enrol_apply_submission', 'decisionnote', ['userenrolmentid' => $ueid]);
        $this->assertSame('Asked by phone too', $note);
        $messages = $this->delivered();
        $this->assertCount(1, $messages);
        $this->assertStringContainsString('Send your document', $messages[0]->fullmessagehtml);

        $this->plugin->wait_enrolment([$ueid], 'Send it by Friday');
        $this->plugin->wait_enrolment([$ueid], 'Send it by Monday');
        $messages = $this->delivered();
        $this->assertCount(1, $messages, 'one message, the newest');
        $this->assertStringContainsString('Send it by Monday', $messages[0]->fullmessagehtml);
    }

    /**
     * The words of each decision, and what makes them.
     *
     * @return array The plugin's method, and whether the enrolment is suspended again before the second decision.
     */
    public static function overtaken_message_provider(): array {
        return ['deferral' => ['wait_enrolment', false], 'approval' => ['confirm_enrolment', true]];
    }

    /**
     * A message corrected while the first one is being sent is sent too, and the first is not repeated.
     *
     * Core keeps a running task's row, and takes a task queued with the same data for that one.
     *
     * Changes that must make it fail: nothing in the custom data telling the two messages apart.
     *
     * @param string $method The decision method.
     * @param bool $requeue Whether the enrolment has to come back to the queue first.
     * @return void
     */
    #[DataProvider('overtaken_message_provider')]
    public function test_a_message_corrected_while_the_first_is_being_sent_goes_out(string $method, bool $requeue): void {
        [$applicant, $ueid] = $this->apply();
        $this->delivered();
        $this->plugin->{$method}([$ueid], 'First words');

        $messages = $this->sent(function () use ($method, $requeue, $applicant, $ueid): void {
            $running = \core\task\manager::get_next_adhoc_task(time() + 1);
            $running->execute();
            if ($requeue) {
                $this->plugin->update_user_enrol($this->instance, (int) $applicant->id, ENROL_USER_SUSPENDED);
            }
            // The row is still there: the task has sent, and has not been marked as complete.
            $this->plugin->{$method}([$ueid], 'Second words');
            \core\task\manager::adhoc_task_complete($running);
        });
        $this->assertCount(1, $messages, 'the premise: the first message went out');
        $this->assertStringContainsString('First words', $messages[0]->fullmessagehtml);

        $messages = $this->delivered();
        $this->assertCount(1, $messages);
        $this->assertStringContainsString('Second words', $messages[0]->fullmessagehtml);
    }

    /**
     * An approval undone and given again before cron is told once, in the words of the second.
     *
     * Changes that must make it fail: the first approval's task telling what the record says now.
     *
     * @return void
     */
    public function test_an_approval_given_again_before_cron_is_told_once(): void {
        [$applicant, $ueid] = $this->apply();
        $this->delivered();
        $this->plugin->confirm_enrolment([$ueid], 'First words');
        $this->plugin->update_user_enrol($this->instance, (int) $applicant->id, ENROL_USER_SUSPENDED);
        $this->plugin->confirm_enrolment([$ueid], 'Second words');

        $messages = $this->delivered();
        $this->assertCount(1, $messages);
        $this->assertStringContainsString('Second words', $messages[0]->fullmessagehtml);
    }

    /**
     * A decider whose notice cannot be composed costs the others nothing, and a retry tells nobody twice.
     *
     * The failure is a language pack that throws, which only its reader's notice loads.
     *
     * Changes that must make it fail: one task telling every decider.
     *
     * @return void
     */
    public function test_a_notice_that_fails_is_retried_alone(): void {
        global $CFG, $DB;

        $before = $this->teacher;
        $broken = $this->getDataGenerator()->create_and_enrol($this->course, 'editingteacher');
        $after = $this->getDataGenerator()->create_and_enrol($this->course, 'editingteacher');
        $this->language_pack('pt_br', ['enrol_apply' => "<?php\nthrow new \\RuntimeException('A broken pack.');\n"]);
        $DB->set_field('user', 'lang', 'pt_br', ['id' => $broken->id]);
        $this->apply();

        $told = [];
        $failures = 0;
        $cron = function () use (&$failures): void {
            while ($task = \core\task\manager::get_next_adhoc_task(time() + 1)) {
                try {
                    $task->execute();
                    \core\task\manager::adhoc_task_complete($task);
                } catch (\RuntimeException $e) {
                    $failures++;
                    ob_start();
                    \core\task\manager::adhoc_task_failed($task);
                    ob_end_clean();
                }
            }
        };
        $told = array_map(static fn(\stdClass $m): int => (int) $m->useridto, $this->sent($cron));
        $this->assertSame(1, $failures);
        $this->assertEqualsCanonicalizing([(int) $before->id, (int) $after->id], $told);

        // Repaired, and due again.
        $this->language_pack('pt_br', []);
        $DB->set_field('task_adhoc', 'nextruntime', 0, []);
        $told = array_map(static fn(\stdClass $m): int => (int) $m->useridto, $this->sent($cron));
        $this->assertSame([(int) $broken->id], $told);
        $this->assertSame(0, $DB->count_records('task_adhoc', ['component' => 'enrol_apply']));
    }

    /**
     * Somebody who may no longer decide when their notice's turn comes is not told.
     *
     * @return void
     */
    public function test_a_decider_who_left_before_their_turn_is_not_told(): void {
        $other = $this->getDataGenerator()->create_and_enrol($this->course, 'editingteacher');
        $this->apply();
        // The fan-out alone.
        $this->assertSame([], $this->sent(fn() => $this->runAdhocTasks(notify_application::class)));
        $manual = enrol_get_plugin('manual');
        foreach (enrol_get_instances($this->course->id, true) as $instance) {
            if ($instance->enrol === 'manual') {
                $manual->unenrol_user($instance, $other->id);
            }
        }

        $told = array_map(static fn(\stdClass $m): int => (int) $m->useridto, $this->delivered());
        $this->assertSame([(int) $this->teacher->id], $told);
    }

    /**
     * A group's name is written in the reader's language too, for a site that names groups with the
     * multilang filter; both the group a key names and the one the applicant chose.
     *
     * Changes that must make it fail: the name formatted before the recipient's language is forced.
     *
     * @return void
     */
    public function test_a_groups_name_is_written_in_its_readers_language(): void {
        global $CFG, $DB;

        require_once($CFG->libdir . '/filterlib.php');
        filter_set_global_state('multilang', TEXTFILTER_ON);
        filter_set_applies_to_strings('multilang', true);
        \filter_manager::reset_caches();
        $this->language_pack('pt_br', []);
        $english = $this->getDataGenerator()->create_and_enrol($this->course, 'editingteacher');
        $DB->set_field('user', 'lang', 'pt_br', ['id' => $this->teacher->id]);
        $group = $this->getDataGenerator()->create_group([
            'courseid' => $this->course->id,
            'name' => '<span lang="en" class="multilang">Morning</span><span lang="pt_br" class="multilang">Matutino</span>',
        ]);
        $columns = [
            'key' => ['keygroupid' => $group->id, 'keyoutcome' => submission::KEY_FOR_REVIEW],
            'choice' => ['chosengroupid' => $group->id, 'keyoutcome' => submission::KEY_NONE],
        ];
        foreach ($columns as $case => $fields) {
            [, $ueid] = $this->apply();
            $id = $DB->get_field('enrol_apply_submission', 'id', ['userenrolmentid' => $ueid], MUST_EXIST);
            $DB->update_record('enrol_apply_submission', (object) (['id' => $id] + $fields));
            $bodies = array_column($this->delivered(), 'fullmessagehtml', 'useridto');
            $this->assertStringContainsString('Matutino', $bodies[$this->teacher->id], $case);
            $this->assertStringNotContainsString('Morning', $bodies[$this->teacher->id], $case);
            $this->assertStringContainsString('Morning', $bodies[$english->id], $case);
        }
    }

    /**
     * Install a language pack holding nothing but what the test gives it.
     *
     * @param string $lang The language.
     * @param array $files Component => the file's contents.
     * @return void
     */
    private function language_pack(string $lang, array $files): void {
        global $CFG;

        fulldelete($CFG->langotherroot . '/' . $lang);
        make_writable_directory($CFG->langotherroot . '/' . $lang);
        $files += ['langconfig' => "<?php\n\$string['parentlanguage'] = '';\n\$string['thislanguage'] = 'Test pack';\n"];
        foreach ($files as $component => $contents) {
            file_put_contents("{$CFG->langotherroot}/{$lang}/{$component}.php", $contents);
        }
        get_string_manager()->reset_caches(true);
    }

    /**
     * Every notice is written in its reader's language, whatever the site's, and the language of the
     * process is put back.
     *
     * The control is a second teacher who reads English.
     *
     * Changes that must make it fail: the language not forced for the recipient, or left forced.
     *
     * @return void
     */
    public function test_every_notice_is_written_in_its_readers_language(): void {
        global $DB;

        $this->language_pack('pt_br', []);
        $english = $this->getDataGenerator()->create_and_enrol($this->course, 'editingteacher');
        $applicant = $this->getDataGenerator()->create_user();
        $DB->set_field_select('user', 'lang', 'pt_br', 'id IN (?, ?)', [$this->teacher->id, $applicant->id]);
        $subject = static fn(string $id, string $lang, $a = null): string => get_string_manager()
            ->get_string($id, 'enrol_apply', $a, $lang);
        $this->assertNotSame($subject('mailtoteacher_subject', 'en'), $subject('mailtoteacher_subject', 'pt_br'));

        [, $ueid] = $this->apply($applicant);
        $messages = array_column($this->delivered(), 'subject', 'useridto');
        $this->assertSame($subject('mailtoteacher_subject', 'pt_br'), $messages[$this->teacher->id]);
        $this->assertSame($subject('mailtoteacher_subject', 'en'), $messages[$english->id]);

        $this->plugin->wait_enrolment([$ueid]);
        $messages = $this->delivered();
        $this->assertSame($subject('waitmailsubject_default', 'pt_br', $this->course->fullname), $messages[0]->subject);
        $this->assertSame('en', current_language());
    }

    /**
     * The end date a template prints is in the applicant's time zone, not the site's.
     *
     * Changes that must make it fail: the date written without the applicant's time zone.
     *
     * @return void
     */
    public function test_the_end_date_is_written_in_the_applicants_time_zone(): void {
        global $DB;

        $this->setTimezone('America/Recife');
        set_config('confirmmailcontent', 'Until {timeend}', 'enrol_apply');
        $DB->set_field('enrol', 'enrolperiod', WEEKSECS, ['id' => $this->instance->id]);
        $this->instance = $DB->get_record('enrol', ['id' => $this->instance->id], '*', MUST_EXIST);
        $applicant = $this->getDataGenerator()->create_user(['timezone' => 'Asia/Tokyo']);
        [, $ueid] = $this->apply($applicant);
        $this->delivered();

        $this->plugin->confirm_enrolment([$ueid]);
        $timeend = (int) $DB->get_field('user_enrolments', 'timeend', ['id' => $ueid]);
        $messages = $this->delivered();
        $this->assertCount(1, $messages);
        $this->assertStringContainsString('Until ' . userdate($timeend, '', 'Asia/Tokyo'), $messages[0]->fullmessagehtml);
        $this->assertNotSame(userdate($timeend, '', 'Asia/Tokyo'), userdate($timeend, '', 'America/Recife'));
    }
}
