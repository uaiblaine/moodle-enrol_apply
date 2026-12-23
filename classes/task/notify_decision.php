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
 * Tells an applicant that their application was deferred or cancelled.
 *
 * Queued by enrol_apply_plugin::wait_enrolment() and cancel_enrolment(), whose bulk form would
 * otherwise send one message per application while the decider waits. The message the decider wrote
 * is read back from the record; only its digest is carried here, to tell it from a corrected one.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class notify_decision extends \core\task\adhoc_task {
    /**
     * Name shown for this task in the admin screens.
     *
     * @return string Task name.
     */
    public function get_name() {
        return get_string('notifydecisiontask', 'enrol_apply');
    }

    /**
     * Send the message for the decision named in the custom data.
     *
     * @return void
     */
    public function execute() {
        $data = $this->get_custom_data();
        if (empty($data->userenrolmentid) || empty($data->type)) {
            return;
        }

        enrol_get_plugin('apply')->notify_decided_application(
            (int) $data->userenrolmentid,
            (string) $data->type,
            (int) ($data->timeend ?? 0),
            (string) ($data->message ?? '')
        );
    }
}
