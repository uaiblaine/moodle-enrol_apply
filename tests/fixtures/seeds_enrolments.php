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

use enrol_apply\local\submission;

/**
 * Gives a seeded application record the user enrolment an application still in the queue has.
 *
 * The report calls an application open only while somebody can decide it, which is a fact of its
 * {user_enrolments} row; a record seeded without one has ended. The row is written directly, since
 * enrolling through the plugin raises the events that write the record under test.
 *
 * @package    enrol_apply
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
trait seeds_enrolments {
    /**
     * The user enrolment a seeded record points at: the one asked for, a new pending one for an
     * undecided record, 0 for a decided one.
     *
     * @param array $fields The record's fields: status and, to name one, userenrolmentid.
     * @param int $enrolid The method.
     * @param int $userid The applicant.
     * @return int The user enrolment id.
     */
    protected function enrolment_of_record(array $fields, int $enrolid, int $userid): int {
        if (isset($fields['userenrolmentid'])) {
            return (int) $fields['userenrolmentid'];
        }
        $undecided = [submission::STATUS_PENDING, submission::STATUS_WAITING];

        return in_array($fields['status'] ?? submission::STATUS_PENDING, $undecided, true)
            ? $this->pending_enrolment($enrolid, $userid)
            : 0;
    }

    /**
     * Write a user enrolment that awaits a decision, or one whose period has run out.
     *
     * @param int $enrolid The method.
     * @param int $userid The applicant.
     * @param int $timeend When it ends, 0 for never.
     * @return int The user enrolment id.
     */
    protected function pending_enrolment(int $enrolid, int $userid, int $timeend = 0): int {
        global $DB;

        return (int) $DB->insert_record('user_enrolments', (object) [
            'enrolid' => $enrolid,
            'userid' => $userid,
            'status' => ENROL_USER_SUSPENDED,
            'timestart' => 0,
            'timeend' => $timeend,
            'modifierid' => 0,
            'timecreated' => time(),
            'timemodified' => time(),
        ]);
    }
}
