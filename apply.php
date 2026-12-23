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
 * The application form on a page of its own, for a browser with no JavaScript.
 *
 * The same form class the modal renders. Everything that decides whether this user may
 * apply lives in the form's own access check, which both transports call, so the two
 * routes cannot drift apart.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

// Once only: tests/apply_page_test.php runs this script inside a PHPUnit process that has loaded it.
require_once(__DIR__ . '/../../config.php');

$instanceid = required_param('instance', PARAM_INT);

$instance = $DB->get_record('enrol', ['id' => $instanceid, 'enrol' => 'apply'], '*', MUST_EXIST);
$course = $DB->get_record('course', ['id' => $instance->courseid], '*', MUST_EXIST);
$context = context_course::instance($course->id, MUST_EXIST);

require_login();

if (!$course->visible && !\enrol_apply\local\groupscope::holds_in_course('moodle/course:viewhiddencourses', $context)) {
    throw new moodle_exception('coursehidden');
}

/* Both ids ride in the url. They must NOT be passed as the form's $ajaxformdata argument:
   moodleform::_process_submission() treats a non-empty $ajaxformdata as the whole submission,
   so the _qf__ marker would never be seen and the form would silently never submit. */
$pageurl = new moodle_url('/enrol/apply/apply.php', [
    'instance' => $instance->id,
    'id' => $course->id,
]);
$PAGE->set_context(context_system::instance());
$PAGE->set_url($pageurl);

/* Before the page takes anything from the course: a refusal is printed on this page, and with the
   course set it would show its name, its menu and its blocks to somebody who may not enter it. It
   covers the log-in-as session, guests, course visibility, an application already submitted,
   allow_apply() and the applicant cap. */
\enrol_apply\form\application_form::require_may_apply($instance);

$PAGE->set_course($course);
$PAGE->set_context($context->get_parent_context());
$PAGE->set_pagelayout('incourse');
$PAGE->set_title(get_string('checkyourdetails', 'enrol_apply'));
$PAGE->set_heading(format_string($course->fullname));
$PAGE->add_body_class('limitedwidth');

/* The plain spelling, out(false): dynamic_form types $action as ?string, so a moodle_url
   object is cast with __toString(), which is out(true), and the form escapes that again on
   output. The browser then posts to "instance=N&amp;id=M" and the second id arrives as
   "amp;id". */
$form = new \enrol_apply\form\application_form($pageurl->out(false), ['showbuttons' => true]);

if ($form->is_cancelled()) {
    redirect(new moodle_url('/enrol/index.php', ['id' => $course->id]));
} else if ($form->get_data()) {
    redirect($form->process_dynamic_submission());
}

$form->set_data_for_dynamic_submission();

/* The plain select is this page's chooser without JavaScript; with it, the same searchable list
   the modal shows. */
if (\enrol_apply\local\groupchoice::mode($instance) !== \enrol_apply\local\instanceoptions::CHOICE_OFF) {
    $PAGE->requires->js_call_amd('enrol_apply/group_chooser', 'init');
}

echo $OUTPUT->header();
echo $OUTPUT->heading(get_string('checkyourdetails', 'enrol_apply'));
$form->display();
echo $OUTPUT->footer();
