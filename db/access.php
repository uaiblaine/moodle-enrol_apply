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
 * Capabilities of the enrolment upon approval plugin.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @copyright  emeneo.com (http://emeneo.com/)
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @author     emeneo.com (http://emeneo.com/)
 * @author     Johannes Burk <johannes.burk@sudile.com>
 */

defined('MOODLE_INTERNAL') || die();

$capabilities = [

    /* Add, edit or remove an apply enrol instance. */
    'enrol/apply:config' => [
        'captype' => 'write',
        'contextlevel' => CONTEXT_COURSE,
        'archetypes' => [
            'editingteacher' => CAP_ALLOW,
            'manager' => CAP_ALLOW,
        ],
    ],

    /* Decide on enrolment applications.
     * Granted at system level it covers every course: that is what opens the site-wide queue
     * (manage.php with no parameter), which site administrators also reach from
     * Site administration -> Courses -> Manage enrolment applications.
     *
     * It is also evaluated against the applicant's own user context, which lets a mentor
     * decide for the users assigned to them. A capability declares one context level, so
     * CONTEXT_COURSE is recorded here, as core does for moodle/grade:viewall.
     *
     * Consequence: context_user::get_capabilities() lists only CONTEXT_USER capabilities
     * (plus a hardcoded moodle/grade:viewall), so this one does not appear when overriding
     * permissions on a user. Defining the mentor role still works, because
     * admin/roles/define.php lists every capability. See the README for the setup.
     *
     * RISK_PERSONAL: whoever decides reads everything the viewing capability shows, below. */
    'enrol/apply:manageapplications' => [
        'riskbitmask' => RISK_PERSONAL,
        'captype' => 'write',
        'contextlevel' => CONTEXT_COURSE,
        'archetypes' => [
            'editingteacher' => CAP_ALLOW,
            'manager' => CAP_ALLOW,
        ],
    ],

    /* Choose the groups and the role an approval gives.
     * Without it a holder of enrol/apply:manageapplications approves or refuses only: the approval
     * gives the key route for an application a group key sent for review, the instance's groups
     * otherwise, and the instance's role, and the review page, the queue and the participants
     * page's bulk form show them read-only. confirm_enrolment() ignores a posted choice from a
     * user lacking it, judged in each application's course, which is the guard; the screens are
     * cosmetic. In a course with separate groups a holder narrowed to their own groups chooses
     * among those alone (docs/design/group-review-scope.md, S5 and S6).
     *
     * Nothing changes on an existing site: on upgrade core copies every permission, override and
     * prohibit of manageapplications onto it (update_capabilities() reads clonepermissionsfrom
     * only when the source already exists, and then ignores the archetypes), so a custom role
     * that decides today keeps its choosers. A fresh install takes the archetypes. A moderator
     * role built for groups is where a site leaves it out. */
    'enrol/apply:choosedecision' => [
        'captype' => 'write',
        'contextlevel' => CONTEXT_COURSE,
        'clonepermissionsfrom' => 'enrol/apply:manageapplications',
        'archetypes' => [
            'editingteacher' => CAP_ALLOW,
            'manager' => CAP_ALLOW,
        ],
    ],

    /* View enrolment applications without deciding them.
     * Opens the queue (manage.php?id=) and the review page (?userenrol=) read-only: no selection,
     * no bulk bar, no decision form. Deciding still needs enrol/apply:manageapplications on every
     * path. In a course with separate groups a holder without moodle/site:accessallgroups sees
     * the applications of their own groups only, as a decider does; granted at system level it
     * opens the site-wide queue, read-only, and is never narrowed. There is no mentor level: it
     * is not evaluated in the applicant's user context (S5).
     *
     * RISK_PERSONAL: the queue and the review page show what every applicant submitted, and the
     * review page shows a viewer the staff-internal note of the last deferral too. That is kept
     * on purpose: viewers are staff who already read the applicant's data. */
    'enrol/apply:viewapplications' => [
        'riskbitmask' => RISK_PERSONAL,
        'captype' => 'read',
        'contextlevel' => CONTEXT_COURSE,
        'archetypes' => [
            'editingteacher' => CAP_ALLOW,
            'manager' => CAP_ALLOW,
        ],
    ],

    /* Manage the enrolments of users. */
    'enrol/apply:manage' => [
        'captype' => 'write',
        'contextlevel' => CONTEXT_COURSE,
        'archetypes' => [
            'editingteacher' => CAP_ALLOW,
            'manager' => CAP_ALLOW,
        ],
    ],

    /* Unenrol anybody from the course - watch out for data loss. */
    'enrol/apply:unenrol' => [
        'captype' => 'write',
        'contextlevel' => CONTEXT_COURSE,
        'archetypes' => [
            'editingteacher' => CAP_ALLOW,
            'manager' => CAP_ALLOW,
        ],
    ],

    /* Read the report of applications made to a course.
     *
     * RISK_PERSONAL and granted to managers only, unlike the capabilities above: the report
     * shows the profile snapshot every applicant submitted, for every application the course
     * has ever had, including decided ones and ones whose enrolment is gone. A site that
     * wants teachers to have it grants it to them deliberately. */
    'enrol/apply:viewreports' => [
        'riskbitmask' => RISK_PERSONAL,
        'captype' => 'read',
        'contextlevel' => CONTEXT_COURSE,
        'archetypes' => [
            'manager' => CAP_ALLOW,
        ],
    ],

    /* Voluntarily unenrol self from the course - watch out for data loss. */
    'enrol/apply:unenrolself' => [
        'captype' => 'write',
        'contextlevel' => CONTEXT_COURSE,
        'archetypes' => [
            'student' => CAP_ALLOW,
        ],
    ],
];
