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

/**
 * Sends the notices waiting in the ad-hoc queue, as cron would.
 *
 * In rounds, because the notice of an application is fanned out first and sent by the tasks that
 * queues, and runAdhocTasks() runs only what was queued when it was called. Cron gives each task a
 * page of its own, so the test's is put back.
 *
 * @package    enrol_apply
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
trait sends_notices {
    /**
     * Run the queued tasks until none of the plugin's is left.
     *
     * @param string $task The task class to run alone, '' for every queued task.
     * @return void
     */
    protected function send_notices(string $task = ''): void {
        global $DB, $PAGE;

        $page = $PAGE;
        $waiting = $task === '' ? ['component' => 'enrol_apply'] : ['classname' => '\\' . $task];
        do {
            $this->runAdhocTasks($task);
        } while ($DB->record_exists('task_adhoc', $waiting));
        $PAGE = $page;
    }
}
