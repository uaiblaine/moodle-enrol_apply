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

namespace enrol_apply\task;

/**
 * Tells whoever decides that an application came in, or that a group key admitted somebody.
 *
 * Queued by enrol_apply_plugin::apply(). A task rather than inline because a method may have many
 * deciders, each getting a message of their own: the applicant would wait for all of them, holding
 * the locks that serialise submissions. It carries the record's id, and reads the rest back.
 *
 * The first run names no recipient and queues one of these for each, so that a notice that fails is
 * retried alone.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class notify_application extends \core\task\adhoc_task {
    /**
     * Name shown for this task in the admin screens.
     *
     * @return string Task name.
     */
    public function get_name() {
        return get_string('notifyapplicationtask', 'enrol_apply');
    }

    /**
     * Tell the recipient named in the custom data, or queue a task for each when none is.
     *
     * @return void
     */
    public function execute() {
        $data = $this->get_custom_data();
        if (empty($data->submissionid)) {
            return;
        }

        enrol_get_plugin('apply')->notify_new_application(
            (int) $data->submissionid,
            (int) ($data->recipientid ?? 0)
        );
    }
}
