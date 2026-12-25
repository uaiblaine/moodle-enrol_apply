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
 * Strings for the enrolment upon approval plugin.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @copyright  emeneo.com (http://emeneo.com/)
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @author     emeneo.com (http://emeneo.com/)
 * @author     Johannes Burk <johannes.burk@sudile.com>
 */

defined('MOODLE_INTERNAL') || die();

$string['admissionnotice'] = 'Tell managers about each enrolment with a key';
$string['admissionnotice_help'] = 'Only for a method that enrols with a group key alone.

* **No**: nobody is told of each enrolment. This is the default, because on such a method every enrolment is one.
* **Yes**: whoever is told of new applications to this method also gets a short notice each time somebody enrols with a key.

A method that also takes applications for review always sends the notice.';
$string['admissionroute'] = 'Admission route';
$string['admissionroutereview'] = 'Review, no group key';
$string['admittedbykey'] = 'You are enrolled. Your group key was accepted and you have joined {$a}. No review was needed.';
$string['admittedbykeynotification'] = 'A group enrolment key enrolled somebody in a course without review.';
$string['allowedfields'] = 'Profile fields courses may ask for';
$string['allowedfields_desc'] = 'The pool of profile fields a course may collect with an enrolment application. A teacher picks from this list for each enrolment method; unticking a field here removes it from every existing method as well, because the picked set is checked against this list on every use.';
$string['allowprofilewrite'] = 'Allow courses to offer to save profile details';
$string['allowprofilewrite_desc'] = 'When enabled, an enrolment method may offer an applicant the chance to save the details they entered to their own profile. The applicant is always asked first, and only the fields they may edit are ever written. When disabled, applicants are instead shown which details are missing and sent to their profile page.';
$string['answerfieldkey'] = 'Field key';
$string['answerquestion'] = 'Question';
$string['answervalue'] = 'Answer';
$string['applicationadmittedbykey'] = 'Enrolled with your group key';
$string['applicationadmittedbykey_body'] = 'Your group enrolment key was accepted: you are enrolled in this course and have joined {$a}.';
$string['applicationapproved'] = 'Application approved';
$string['applicationapproved_body'] = 'Your enrolment application was approved and your enrolment is active. You can enter the course.';
$string['applicationcancelednotification'] = 'Your course enrolment application was canceled.';
$string['applicationchosengroup_body'] = 'Your application for {$a} is waiting for a decision. You will be notified once it has been reviewed.';
$string['applicationconfirmednotification'] = 'Your course enrolment application was confirmed.';
$string['applicationdeferred'] = 'Application deferred';
$string['applicationdeferred_body'] = 'Your enrolment application has been deferred. No decision has been taken on it yet: it is waiting either for a place or for something to be checked. You will be notified by email when it is decided.';
$string['applicationdeferrednotification'] = 'Your course enrolment application was deferred.';
$string['applicationfields'] = 'Application fields';
$string['applicationfields_desc'] = 'Questions this enrolment method asks when somebody applies, beside the requested profile fields. The answers are kept with the application and shown to whoever reviews it; they are never written to the applicant\'s profile. Shared categories defined for the whole site can be switched on for this method.';
$string['applicationgone'] = 'This enrolment application is no longer awaiting a decision. It may have been decided already, or the enrolment may have been removed.';
$string['applicationinactive'] = 'Enrolment not active';
$string['applicationinactive_body'] = 'Your enrolment application was approved, but your enrolment in this course is not active, so you cannot enter it. Contact the teacher of the course or the site administrator.';
$string['applicationkeyforreview_body'] = 'Your key for {$a} was accepted. Your application is waiting for review, and you will be notified once it has been reviewed.';
$string['applicationkeygroupfull_body'] = 'Your key for {$a} is valid, but that group has no seats left. Your application is waiting for a decision, and you will be notified once it has been reviewed.';
$string['applicationkeynoplace_body'] = 'Your key for {$a} is valid, but this course has no places left. Your application is waiting for a decision, and you will be notified once it has been reviewed.';
$string['applicationkeyunconfirmed_body'] = 'Your key for {$a} is valid, but a place for you could not be confirmed just now. Your application is waiting for a decision, and you will be notified once it has been reviewed.';
$string['applicationsbusy'] = 'Applications left alone, because another decision on them was being recorded at that moment: {$a}. See how they stand now, and decide the ones still waiting.';
$string['applicationsclosednotice'] = 'This enrolment method holds {$a->held} of a maximum {$a->limit} applications and is accepting no more. {$a->deferred} of them are deferred, and a deferred application is freed by nothing: cancel the ones you no longer need to make room.';
$string['applicationsnonedecided'] = 'No application was decided. The ones you selected are no longer awaiting a decision, or are not yours to decide.';
$string['applicationsskipped'] = 'Applications left alone, because they were no longer awaiting a decision or were not yours to decide: {$a}';
$string['applicationsubmitted'] = 'Application submitted';
$string['applicationsubmitted_body'] = 'Your application has been submitted and is waiting for a decision. You will be notified once it has been reviewed.';
$string['applicationsupdated'] = 'The selected enrolment applications have been updated.';
$string['apply:choosedecision'] = 'Choose the groups and role an approval gives';
$string['apply:config'] = 'Configure apply enrol instances';
$string['apply:manage'] = 'Manage user enrolments';
$string['apply:manageapplications'] = 'Manage apply enrolment';
$string['apply:unenrol'] = 'Cancel users from the course';
$string['apply:unenrolself'] = 'Cancel self from the course';
$string['apply:viewapplications'] = 'View enrolment applications without deciding';
$string['apply:viewreports'] = 'View the report of enrolment applications';
$string['applycomment'] = 'Comment';
$string['applycomment_required'] = 'A comment for your teacher';
$string['applycourselocked'] = 'Another application of yours to this course is being sent. Try again in a moment.';
$string['applydate'] = 'Application date';
$string['applydecidingelsewhere'] = 'You have applied to take part in this course in another role, so you cannot apply here.';
$string['applylimitlocked'] = 'Applications to this course are being processed. Try again in a moment.';
$string['applymanage'] = 'Manage enrolment applications';
$string['applyuser'] = 'First name / Surname';
$string['applywithkey'] = 'Apply with a key';
$string['backtoapplications'] = 'Back to the enrolment applications';
$string['btncancel'] = 'Cancel applications';
$string['btncancelshort'] = 'Cancel';
$string['btnconfirm'] = 'Confirm';
$string['btnconfirmshort'] = 'Confirm';
$string['btnwait'] = 'Defer';
$string['btnwaitshort'] = 'Defer';
$string['bulkapplicants'] = 'Selected applicants';
$string['bulkcancel'] = 'Cancel enrolment applications';
$string['bulkcanceldesc'] = 'The applications listed below will be cancelled and the applicants unenrolled. Anybody in the selection who is not waiting for a decision is left alone.';
$string['bulkconfirm'] = 'Confirm enrolment applications';
$string['bulkconfirmdesc'] = 'The applications listed below will be confirmed and the applicants enrolled. Anybody in the selection who is not waiting for a decision is left alone.';
$string['bulkdecided'] = 'Enrolment applications decided: {$a}';
$string['bulknothingdecided'] = 'None of the selected users had an application to decide.';
$string['bulknotpermitted'] = 'You cannot decide enrolment applications in this course.';
$string['bulkothermethods'] = 'A bulk decision from this page reaches one enrolment method, and this one reached "{$a->method}". Applications by the same people on other methods of this course, left alone: {$a->count}';
$string['bulkothermethodsform'] = 'A bulk decision from this page reaches one enrolment method, and this one reaches "{$a->method}". The people you selected have {$a->count} more on other methods of this course, and those will be left alone. Decide them from the approval queue, which reaches every method.';
$string['bulkoutsidegroups'] = '{$a} of the selected applications are outside your groups, or your own, and will be left alone.';
$string['bulkoutsidegroupsone'] = '1 of the selected applications is outside your groups, or your own, and will be left alone.';
$string['bulkskipped'] = 'Selected users with no application awaiting a decision, left unchanged: {$a}';
$string['bulkunchanged'] = 'Applications whose enrolment did not change: {$a}';
$string['bulkwait'] = 'Defer enrolment applications';
$string['bulkwaitdesc'] = 'The applications listed below will be deferred: they keep waiting, and nobody is enrolled or unenrolled. Anybody in the selection who is not waiting for a decision is left alone.';
$string['cachedef_keyattempts'] = 'Wrong group enrolment keys per applicant';
$string['cancelmail_desc'] = '';
$string['cancelmail_heading'] = 'Cancelation email';
$string['cancelmailcontent'] = 'Cancelation email content';
$string['cancelmailcontent_default'] = '<p>Hello {firstname},</p><p>Your enrolment application for {content} has not been accepted.</p>';
$string['cancelmailcontent_desc'] = 'Leave empty to use the wording this plugin ships. Please use the following special marks to replace email content with data from Moodle.<br/>{firstname}:The first name of the user; {content}:The course name;{lastname}:The last name of the user;{username}:The users registration username';
$string['cancelmailsubject'] = 'Cancelation email subject';
$string['cancelmailsubject_default'] = 'Your enrolment application for {$a} was not accepted';
$string['cancelmailsubject_desc'] = 'Leave empty to use the wording this plugin ships.';
$string['canntenrolearly'] = 'You cannot apply yet; applications open on {$a}.';
$string['canntenrollate'] = 'You cannot apply any more, since applications closed on {$a}.';
$string['cantenrol'] = 'Enrolment is disabled or inactive';
$string['checkyourdetails'] = 'Check your details';
$string['choicekey'] = 'And with a group key?';
$string['choicekey_help'] = 'Whether a group enrolment key still counts beside the list.

* **No**: keys are ignored. Everybody chooses a group and waits for a decision.
* **A valid key enrols at once**: whoever has a valid key is enrolled at once in the key\'s group, and the group they chose is ignored. Everybody else chooses and waits for a decision.

The key-only modes are not offered here: there the key decides the group, and a list could only contradict it.';
$string['chosenchip'] = 'Chose: {$a}';
$string['chosenchipunnamed'] = 'Chose a group';
$string['chosengroup'] = 'Group';
$string['chosengroup_help'] = 'Choose the group you are applying for. The list shows the groups this enrolment method offers and, where places are counted, how many each has left. A full group cannot be chosen. Your application takes no place until it is approved.';
$string['chosengroupcolumn'] = 'Group chosen';
$string['chosengroupcount'] = '{$a} groups listed.';
$string['chosengroupcountone'] = '1 group listed.';
$string['chosengroupempty'] = 'Every group is full. Type a name to see them.';
$string['chosengroupfull'] = 'Full';
$string['chosengroupmore'] = 'Showing {$a->shown} of {$a->available} groups with places. Type to search all {$a->all}.';
$string['chosengroupnomatch'] = 'No group matches "{$a}".';
$string['chosengroupnone'] = 'No preference';
$string['chosengroupnoplace'] = 'This group has no places left. Choose another group.';
$string['chosengroupoption'] = '{$a->name} ({$a->status})';
$string['chosengroupplace'] = '1 place left';
$string['chosengroupplaceholder'] = 'Choose or type a group';
$string['chosengroupplaces'] = '{$a} places left';
$string['chosengrouprefine'] = 'More than {$a} groups match. Refine your search.';
$string['chosengrouprequired'] = 'Choose a group.';
$string['chosengroupshow'] = 'Show groups';
$string['chosengroupunavailable'] = 'This group cannot be chosen. Choose one from the list.';
$string['cohortnonmemberinfo'] = 'Enrolment in this course is restricted to the members of a specific cohort. If you believe you should have access, contact the course administration.';
$string['cohortonly'] = 'Only cohort members';
$string['cohortonly_help'] = 'Restricts applications to the members of one cohort.

* A person outside the cohort is told they cannot apply here, without the cohort being named.
* Changing this affects neither the applications already sent nor the existing enrolments.

**Example**: a method that recruits moderators takes applications only from the cohort of the people invited.';
$string['cohortunresolved'] = 'This enrolment method is restricted to a cohort that does not exist on this site, so no applications can be accepted. Please contact the course administrator.';
$string['comment'] = 'Comment';
$string['conditionalways'] = 'Always shown';
$string['conditionchecked'] = 'is checked';
$string['conditioncontroller'] = 'Show this question only when this earlier question';
$string['conditionedit'] = 'Display condition';
$string['conditioneditfor'] = 'Edit the display condition of {$a}';
$string['conditionerror_controller'] = 'The question chosen to control this one is not asked by this enrolment method.';
$string['conditionerror_field'] = 'This question is not asked by this enrolment method.';
$string['conditionerror_later'] = 'Only a question asked earlier on the form can control this one.';
$string['conditionerror_operator'] = 'Choose whether the box must be checked or not checked.';
$string['conditionerror_positions'] = 'Choose at least one of the options listed.';
$string['conditionerror_type'] = 'Only a drop-down menu or a checkbox can control another question.';
$string['conditionnotchecked'] = 'is not checked';
$string['conditionoperator'] = 'When "{$a}"';
$string['conditionpositions'] = 'When "{$a}" has one of these answers';
$string['conditionquestion'] = 'Question';
$string['conditionremove'] = 'Remove';
$string['conditionremoved'] = 'The display condition was removed: the question is always shown.';
$string['conditionremovefor'] = 'Remove the display condition of {$a}';
$string['conditions'] = 'Display conditions';
$string['conditions_desc'] = 'A question can be shown only when an earlier drop-down menu or checkbox on the form has a given answer. While hidden, it is not required, even if it is set as required. If it is still hidden when the application is submitted, whatever was typed into it is not saved: the question does not apply to that application. If the applicant makes it appear again before submitting, what they typed is still there.';
$string['conditionsaved'] = 'The display condition was saved.';
$string['conditionsempty'] = 'This enrolment method asks no questions yet.';
$string['conditionsnone'] = 'No drop-down menu or checkbox is asked before this question, so nothing can control it. A question can only depend on one asked earlier: drag the drop-down or checkbox above this question in the editor on the Application fields page, then come back.';
$string['conditionstale'] = 'Always shown: its condition no longer applies to the questions asked';
$string['conditionsummary'] = 'When it is shown';
$string['conditionsummarychecked'] = 'Shown when "{$a}" is checked';
$string['conditionsummaryin'] = 'Shown when the answer to "{$a->field}" is one of: {$a->options}';
$string['conditionsummarynotchecked'] = 'Shown when "{$a}" is not checked';
$string['confirmalldetails'] = 'These details are up to date';
$string['confirmalldetailsrequired'] = 'Check that these details are up to date, then tick this box.';
$string['confirmenrol'] = 'Manage application';
$string['confirmfield'] = '\'{$a}\' is up to date';
$string['confirmfieldrequired'] = 'Check that \'{$a}\' is up to date, then tick this box.';
$string['confirmmail_desc'] = '';
$string['confirmmail_heading'] = 'Confirmation email';
$string['confirmmailcontent'] = 'Confirmation email content';
$string['confirmmailcontent_default'] = '<p>Hello {firstname},</p><p>Your enrolment application for {content} has been approved. You can now enter the course.</p>';
$string['confirmmailcontent_desc'] = 'Leave empty to use the wording this plugin ships. Please use the following special marks to replace email content with data from Moodle.<br/>{firstname}:The first name of the user; {content}:The course name;{lastname}:The last name of the user;{username}:The users registration username;{timeend}: The enrolment expiration date';
$string['confirmmailsubject'] = 'Confirmation email subject';
$string['confirmmailsubject_default'] = 'Your enrolment application for {$a} was approved';
$string['confirmmailsubject_desc'] = 'Leave empty to use the wording this plugin ships.';
$string['confirmusers'] = 'Confirm enrolments';
$string['confirmusersinstance'] = 'Confirm enrolments: {$a}';
$string['coursegroupmode'] = 'Course group mode';
$string['coursegroupmodelink'] = 'Change it in the course settings';
$string['coursegroupmodeseparate'] = 'An application with a group reaches the deciders of that group, and those who see every group.';
$string['coursegroupmodeshared'] = 'Everybody who may decide sees every application.';
$string['coursename'] = 'Course';
$string['custom_label'] = 'Comment prompt';
$string['custom_label_help'] = 'The question that heads the comment box.

* The same wording heads the comment column of the queue and the comment on the review page, so the question asked and the answers read match.
* Leave it empty to use the standard wording.

**Example**: "Why do you want to take this course?".';
$string['datasource:applications'] = 'Enrolment applications';
$string['decideapplication'] = 'Decide this application';
$string['decided'] = 'Decided';
$string['decidedbykey'] = 'By key: {$a}';
$string['decidedbykeyonly'] = 'By key';
$string['decidedbyname'] = 'by {$a}';
$string['decidednotyet'] = 'Not yet';
$string['deciders'] = 'Who decides applications to this method?';
$string['deciders_allgroups'] = 'Only those who see every group';
$string['deciders_group'] = 'The deciders of the application\'s group';
$string['deciders_help'] = 'It has an effect only in a course in **separate groups** mode. In the other modes, everybody who may decide sees every application.

* **The deciders of the application\'s group**: an application with a group (chosen, or the key\'s) reaches the moderators of that group and those who see every group. An application without a group reaches only those who see every group.
* **Only those who see every group**: no group moderator sees or decides the applications to this method.

**When to use each one**

* Learners enrol by class, and each moderator approves their own: the first option.
* Recruiting moderators (the role on approval can decide applications): the second option, so that a moderator never approves another.
* Approval centralised in the coordination: the second option.

**Learners and moderators in the same course**: create two methods, one for each role. Whoever applied through a moderators\' method cannot apply through the learners\' one.';
$string['decidersallgroupsinfo'] = 'Only those who see every group decide the applications to this method. The deciders of a group never see them.';
$string['decidersinert'] = 'This course is not in separate groups mode: everybody who may decide sees every application, and this setting changes nothing.';
$string['decisiongroupfull'] = '{$a->name} ({$a->members} of {$a->seats} seats taken, full)';
$string['decisiongroups'] = 'Groups to join on approval';
$string['decisiongroups_help'] = 'The approved applicants join these groups. Leave it empty to use the groups configured on the enrolment method, plus the group each applicant chose, where they chose one.';
$string['decisiongroupseats'] = '{$a->name} ({$a->members} of {$a->seats} seats taken)';
$string['decisiongroupsnone'] = 'Use the groups of the enrolment method';
$string['decisionnote'] = 'Note for the record';
$string['decisionnote_help'] = 'Kept with the application for whoever looks at it next, and shown in the applications report. The applicant never receives it - use "Message to the applicant" for anything they should read. Leaving it empty clears any note an earlier decision left, because the note belongs to the decision being taken.';
$string['decisionrole'] = 'Role to assign on approval';
$string['decisionrole_help'] = 'The approved applicants are given this role in the course. Leave it alone to use the role configured on the enrolment method. Only roles you may assign in this course are offered, and only approval uses this - deferring or cancelling ignores it.';
$string['decisionroledefault'] = 'Use the role set on the enrolment method';
$string['decisionsummary'] = 'What an approval gives';
$string['decisionsummary_help'] = 'Set by the enrolment method: you can approve or refuse this application, but not change them.';
$string['decisionsummarybulk'] = 'Each approval gives what its enrolment method sets: its groups (and the key\'s group, for an application a group key sent for review, or the group the applicant chose) and its role. You can approve or refuse, but not change them.';
$string['decisionsummarychosen'] = 'An application made with a chosen group also joins that group.';
$string['decisionsummarygroups'] = 'Groups an approval joins';
$string['decisionsummaryhidden'] = '{$a} more you cannot see';
$string['decisionsummarykey'] = 'An application a group key sent for review also joins the key\'s group.';
$string['decisionsummaryrole'] = 'Role an approval assigns';
$string['defaultperiod'] = 'Default enrolment duration';
$string['defaultperiod_desc'] = 'Default length of time that the enrolment is valid. If set to zero, the enrolment duration will be unlimited by default.';
$string['defaultperiod_help'] = 'How long an approved enrolment lasts, counted from the moment of approval.

* **Disabled**: the enrolment has no end.
* **Enabled**: when the period ends, the enrolment expires and its place is freed.

The time an application waits for a decision does not count.

**Example**: 180 days gives each approved applicant six months of access, whenever they were approved.';
$string['defaultrole_desc'] = 'Role assigned to a user when their enrolment application is approved.';
$string['detailsthattravel'] = 'Details that travel with your application';
$string['detailsthattravel_desc'] = 'These details are sent to whoever reviews your application. Editing them here does not change your profile.';
$string['detailsthattravel_desc_required'] = 'These details are kept with your enrolment. Editing them here does not change your profile.';
$string['detailsthattravel_required'] = 'Your details';
$string['editdescription'] = 'Text shown to applicants';
$string['editdescription_help'] = 'Shown at the top of the application form, above the questions, to everybody who opens it.

* It is HTML: links and formatting are kept.
* Leave it empty to show nothing.

**Example**: who the course is for, what is assessed in the application and when the answer comes.';
$string['editenrolmentrefused'] = 'You cannot change this enrolment: it is an application awaiting a decision, and you may not decide it.';
$string['enrolenddate'] = 'Applications close';
$string['enrolenddate_help'] = 'If enabled, applications can be sent only until this date. Applications sent before it stay in the queue and can be decided afterwards.

This is not when the course access ends: how long an approved enrolment lasts is the "Default enrolment duration".';
$string['enrolenddaterror'] = 'The date applications close cannot be earlier than the date they open';
$string['enrolmentactive'] = 'Enrolled';
$string['enrolmentgone'] = 'No longer enrolled';
$string['enrolmentsuspended'] = 'Suspended';
$string['enrolmentunknown'] = 'Unknown';
$string['enrolmentwaiting'] = 'Deferred';
$string['enrolstartdate'] = 'Applications open';
$string['enrolstartdate_help'] = 'If enabled, applications can be sent only from this date on. Before it, the method\'s card says when applications open.

This is not when the course access starts: an approved enrolment begins on approval and lasts for the "Default enrolment duration".';
$string['enrolwithkey'] = 'Enrol with a key';
$string['entity:answer'] = 'Application answer';
$string['entity:submission'] = 'Enrolment application';
$string['eventapplicationadmittedbykey'] = 'Applicant enrolled with a group key';
$string['eventapplicationapproved'] = 'Enrolment application approved';
$string['eventapplicationcancelled'] = 'Enrolment application cancelled';
$string['eventapplicationdeferred'] = 'Enrolment application deferred';
$string['expiredaction'] = 'Enrolment expiry action';
$string['expiredaction_help'] = 'What happens to an enrolment given by this method once its period ends. The person can no longer enter the course through it, whatever you choose; the options decide what is kept.

* **Keep user enrolled**: the enrolment, its role, its groups and its grades stay as they are, marked as not current.
* **Disable course enrolment**: the enrolment is suspended. The role and the groups stay.
* **Disable course enrolment and remove roles**: the enrolment is suspended and the role this method gave is removed.
* **Unenrol user from course**: the enrolment is deleted, with the groups, and the grades leave the gradebook. It cannot be undone.

**When to use each one**

* People come back for another period and continue where they stopped: the first option.
* The participants list should show at a glance who has left: the second option.
* A role from this method also counts in reports or restrictions, and should end with the period: the third option.
* Nothing of the person should stay in the course: the fourth option.

**Example**: enrolments of 90 days in a course people renew every year. With the first option, extending the end date gives back the course with everything in it.';
$string['expiry_desc'] = '';
$string['expiry_heading'] = 'Expiry settings';
$string['expirymessageenrolledbody'] = 'Dear {$a->user},

This is a notification that your enrolment in the course \'{$a->course}\' is due to expire on {$a->timeend}.

If you need help, please contact {$a->enroller}.';
$string['expirymessageenrolledsubject'] = 'Apply enrolment expiry notification';
$string['expirymessageenrollerbody'] = 'Apply enrolment in the course \'{$a->course}\' will expire within the next {$a->threshold} for the following users:

    {$a->users}

To extend their enrolment, go to {$a->extendurl}';
$string['expirymessageenrollersubject'] = 'Apply enrolment expiry notification';
$string['expirynotify'] = 'Notify before enrolment expires';
$string['expirynotify_help'] = 'Whether a message is sent before an enrolment expires. It applies only when the enrolment has a duration.

* **No**: no message.
* **Teacher only**: the teacher responsible for the method gets a list of the enrolments about to expire.
* **Teacher and enrolled user**: each enrolled user is told of their own enrolment as well.

How long before the end the message goes out is the "Notification threshold".';
$string['expirynotifyall'] = 'Teacher and enrolled user';
$string['expirynotifyenroller'] = 'Teacher only';
$string['expirynotifyhour_desc'] = 'Hour of the day at which the enrolment expiry notifications are sent.';
$string['expirythreshold'] = 'Notification threshold';
$string['expirythreshold_help'] = 'How long before an enrolment expires the message is sent.

**Example**: with 7 days, a person whose enrolment ends on the 30th is told on the 23rd.';
$string['fieldrequired'] = 'Required';
$string['fieldtypenotallowed'] = 'This type of question cannot be asked on an application form.';
$string['gotocourse'] = 'Go to the course';
$string['gotoprofile'] = 'Go to my profile';
$string['group'] = 'Groups joined on approval';
$string['group_help'] = 'Every approved applicant joins these groups, whatever group they chose or typed a key for.

* **Besides the applicant\'s group**: the group chosen from the list, or the key\'s group, is joined as well.
* **On the review page**: a decider who may choose the decision can change the groups.
* **Removed with the enrolment**: the memberships belong to this method.

**Example**: a method that recruits moderators joins everybody to a "Moderators" control group, and each one also joins the class they chose to moderate.

**Keep a control group out of every list**: in a course in separate groups mode, a moderator decides the applications of all the groups this method put them in. Use a group that no method offers and that carries no enrolment key.';
$string['groupchoicerequired'] = 'The applicant must choose';
$string['groupchoicerequired_help'] = 'Whether an application can be sent without a group.

* **Yes**: no application without a group.
* **No**: the list starts with "No preference", and whoever approves places the applicant in a group.

In a course in separate groups mode, an application with "No preference" reaches only those who see every group.';
$string['groupchoicerequired_no'] = 'No: they may answer "No preference"';
$string['groupchoicerequired_yes'] = 'Yes: no application without a group';
$string['groupdecided'] = 'How is an applicant\'s group decided?';
$string['groupdecided_choice'] = 'The applicant chooses from a list';
$string['groupdecided_decider'] = 'A decider chooses on approval';
$string['groupdecided_help'] = 'Who names the group of an application.

* **A decider chooses on approval**: the applicant names no group, and whoever approves picks the groups to join.
* **The applicant chooses from a list**: the method offers groups and the applicant picks one when applying. Whoever approves sees the choice and may change it.
* **The applicant types a group enrolment key**: the key set on the group\'s own page decides the group. The key mode says whether it enrols at once or sends the application for review.

**When to use each one**

* No classes, or the coordination distributes people: a decider chooses.
* Classes the applicant knows, such as a city or a shift: the list.
* Classes closed in advance, with the key handed out by each teacher: the key.

In a course in separate groups mode, an application with a group reaches the deciders of that group.';
$string['groupdecided_key'] = 'The applicant types a group enrolment key';
$string['groupkey'] = 'Group enrolment key';
$string['groupkey_help'] = 'If your teacher gave you a key for your group, enter it to be enrolled straight away and join that group. Without one, your application is reviewed first. The key is optional.';
$string['groupkeyadmitsnobody'] = 'Full: its key admits nobody now';
$string['groupkeyblock_any'] = 'Have a key for your group? Enter it to be enrolled straight away. Without one, your application is reviewed.';
$string['groupkeyblock_required'] = 'Enter the key your teacher gave you, exactly as you received it. It decides your group.';
$string['groupkeyblock_review'] = 'Enter the key your teacher gave you, exactly as you received it. Your application is then reviewed.';
$string['groupkeyinvalid'] = 'This key is not valid for this course. Check it and try again, or send your application for review below.';
$string['groupkeyinvalid_required'] = 'This key is not valid for this course. Check it and try again.';
$string['groupkeylocked'] = 'Too many incorrect keys. You can try again in a few minutes, or send your application for review now.';
$string['groupkeylocked_required'] = 'Too many incorrect keys. Try again in a few minutes, or ask whoever gave you the key.';
$string['groupkeyoffered'] = 'Have a group enrolment key? Enter it in the application to join straight away, with no review.';
$string['groupkeyonly'] = 'Group enrolment key';
$string['groupkeyonly_help'] = 'Enter the key your teacher gave you for your group, exactly as you received it. It enrols you straight away and decides your group. Without a valid key you cannot enrol through this method.';
$string['groupkeyrequired'] = 'Enter your group enrolment key to enrol.';
$string['groupkeyrequired_review'] = 'Enter your group enrolment key to apply.';
$string['groupkeyreview'] = 'Group enrolment key';
$string['groupkeyreview_help'] = 'Enter the key your teacher gave you for your group, exactly as you received it. It sends your application for review and names your group. Without a valid key you cannot apply through this method.';
$string['groupkeys'] = 'What a group enrolment key does';
$string['groupkeys_any'] = 'A valid key enrols at once; without one, the application is reviewed';
$string['groupkeys_desc'] = 'What the enrolment key of a course group does on a new enrolment method: nothing, enrol at once while every other application is reviewed, enrol at once with nobody able to enrol without one, or send the application for review with nobody able to apply without one.';
$string['groupkeys_help'] = 'Keys are set on each group\'s settings page by whoever may manage groups, and the key of any group of the course counts.

* **A valid key enrols at once; without one, the application is reviewed**: the applicant who types a valid key is enrolled straight away and joins that group. Without a key, with a wrong one or with no place left, the application waits for a review.
* **Key only**: a valid key enrols at once, and nobody can enrol through this method without one. Nothing waits for a decision: without a valid key, or with no place or seat left, the enrolment is refused and nothing is kept.
* **Key only, reviewed**: a valid key sends the application for review, and nobody can apply without one. The key\'s group is recorded with the application, and the applicant joins it on approval.

**When to use each one**

* The teacher hands the key to the class, and latecomers ask for a place: the first mode.
* Only people holding a key may come in, with no review: key only.
* The key says which class, and the coordination still approves each person: key only, reviewed.

In every mode the required details and the questions are still asked, and the application period, the cohort restriction, the applicant limit and the places still apply.';
$string['groupkeys_off'] = 'Nothing: every application is reviewed';
$string['groupkeys_required'] = 'Key only: a valid key enrols at once, and nobody can enrol without one';
$string['groupkeys_review'] = 'Key only, reviewed: a valid key sends the application for review, and nobody can apply without one';
$string['groupkeysattention'] = '{$a} of them need your attention, listed here.';
$string['groupkeysattentionone'] = 'One of them needs your attention, listed here.';
$string['groupkeyscount'] = '{$a} groups carry an enrolment key.';
$string['groupkeyselfkeys'] = 'This course also has self enrolment with group keys: the same keys enrol there without these questions.';
$string['groupkeyshadowed'] = 'Same key as {$a}, which admits instead.';
$string['groupkeysingroups'] = 'Groups with an enrolment key';
$string['groupkeysmanage'] = 'Manage groups and their keys';
$string['groupkeysnone'] = 'No group in this course has an enrolment key yet, so every application is still reviewed.';
$string['groupkeysshowall'] = 'Show all {$a} groups';
$string['groupkeyuntypable'] = 'Its key starts or ends with a space, which nobody can type into the application form.';
$string['groupkeyunusualspace'] = 'Your key starts or ends with an unusual space, as a copied key often does. Type it again, or paste it without the space.';
$string['groupoffer'] = 'Groups offered';
$string['groupoffer_help'] = 'The groups the applicant can choose from.

* A group only its members can see is never offered, though it stays in this list.
* Where group seats apply, a full group is listed but cannot be chosen.
* An application takes no seat until it is approved.

**Do not offer a control group**: a group that a recruitment method of this course joins on approval would put every application made to it in front of all the people that method approved.';
$string['groupofferempty'] = 'Offer at least one group: the applicant must choose one.';
$string['groupoffergrouping'] = 'Add the groups of a grouping';
$string['groupoffergrouping_help'] = 'Adds every group of the grouping to the groups offered when you save.

* The groups are copied once, at that moment.
* A group added to the grouping later is offered only after you add it here.

**Example**: the course has a "2026 classes" grouping with twelve groups. Choose it here instead of picking the twelve one by one.';
$string['groupofferhidden'] = '{$a} (never offered: hidden from non-members)';
$string['groupscopekeyless'] = 'Applications without a key reach only those who can access all groups.';
$string['groupscopenopreference'] = 'Applications with "No preference" reach only those who can access all groups.';
$string['groupseatsexceeded'] = 'The group {$a->group} now has {$a->members} members for {$a->seats} seats.';
$string['groupseatsnolimit'] = '{$a} members, no limit';
$string['groupseatsof'] = '{$a->members} of {$a->seats} seats taken';
$string['groupseatsoption'] = 'Group seats apply to this method';
$string['groupseatsoption_help'] = 'With local_groupdist, a group can declare seats, and every member takes one, whatever their role.

* **Yes**: the list shows the seats left in each group and refuses a full group.
* **No**: this method neither shows nor checks seats.

In both cases an approval still adds the member, and the seats warning after it still reports a group past its seats.

**Example**: choose No on a method that recruits moderators, who should not take a learner\'s seat.';
$string['groupseatsoption_no'] = 'No: ignore seats';
$string['groupseatsoption_yes'] = 'Yes: show the places left and refuse a full group';
$string['groupselectchoice'] = 'The group the applicant chose is joined as well.';
$string['groupselectkey'] = 'The key\'s group is joined as well.';
$string['hidecard'] = 'Hide this card from people outside the cohort';
$string['hidecard_help'] = 'What people outside the cohort see on the course\'s enrolment page.

* **No**: everybody sees this method\'s card, and a person outside the cohort is told they cannot apply.
* **Yes**: those people do not see the card at all. Whoever has already applied always sees their own.

**Example**: on a method that recruits moderators, choose Yes. The people invited reach it through the cohort, or through the link to the method\'s own form that the coordination sends them, and learners never see it.';
$string['hidecard_no'] = 'No: show it, saying the method is restricted';
$string['hidecard_yes'] = 'Yes: only cohort members see this method';
$string['invalidformaction'] = 'Unknown action requested for the selected enrolment applications.';
$string['joinedgroups'] = 'Groups joined';
$string['keychipgroup'] = '{$a->outcome}: {$a->group}';
$string['keygroup'] = 'Group of the enrolment key';
$string['keygroupfull'] = 'Your key for {$a} is valid, but that group has no seats left.';
$string['keygroupgone'] = 'A group deleted since';
$string['keyjoins'] = 'You will join {$a}.';
$string['keyjoinsforreview'] = 'Your application for {$a} will be reviewed.';
$string['keynoplace'] = 'Your key is valid, but this course has no places left.';
$string['keyonlyallfull'] = 'Every group with a key is full, so nobody can enrol through this method now.';
$string['keyonlycard'] = 'This course needs the group enrolment key your teacher gave you.';
$string['keyonlynokeys'] = 'No group in this course has an enrolment key, so nobody can enrol through this method.';
$string['keyonlypending'] = '{$a} applications are still waiting for a decision. Switching to key only does not decide them; they stay in the queue.';
$string['keyonlyqueue'] = 'This method enrols by group key only; nothing waits for a decision.';
$string['keyoutcomeadmitted'] = 'Admitted with a group key, without review';
$string['keyoutcomeforreview'] = 'Key accepted, sent for review';
$string['keyoutcomeforreviewshort'] = 'Key accepted';
$string['keyoutcomegroupfull'] = 'Valid group key, but a group had no seat left';
$string['keyoutcomegroupfullshort'] = 'Key: no seat';
$string['keyoutcomenoplace'] = 'Valid group key, but no place was left';
$string['keyoutcomenoplaceshort'] = 'Key: no place';
$string['keyoutcomeseatunconfirmed'] = 'Valid group key, but a place or seat could not be confirmed in time';
$string['keyoutcomeseatunconfirmedshort'] = 'Key: not confirmed';
$string['keyreviewallfull'] = 'Every group with a key is full, so nobody can apply through this method now.';
$string['keyreviewnokeys'] = 'No group in this course has an enrolment key, so nobody can apply through this method.';
$string['keyreviewpending'] = '{$a} applications without a key are still waiting for a decision; they stay in the queue.';
$string['keyseatsfull'] = 'Your key is valid, but a group this enrolment joins has no seats left.';
$string['keyseatunconfirmed'] = 'Your key is valid, but a place could not be confirmed just now. Try again.';
$string['kit_allgroupings'] = 'Every grouping';
$string['kit_alwaysshown'] = 'Always shown';
$string['kit_any'] = 'Any';
$string['kit_cards'] = 'Cards';
$string['kit_clearall'] = 'Clear all';
$string['kit_clearfilters'] = 'Clear filters';
$string['kit_cleartext'] = 'Clear text';
$string['kit_columns'] = 'Columns';
$string['kit_columnsets'] = 'Sets';
$string['kit_count'] = '{$a->count} {$a->things}';
$string['kit_defaultcolumns'] = 'Default columns';
$string['kit_download'] = 'Download';
$string['kit_facetchip'] = '{$a->facet}: {$a->value}';
$string['kit_favourites'] = 'Favourites';
$string['kit_favouritescount'] = 'Favourites ({$a})';
$string['kit_filters'] = 'Filters';
$string['kit_filtersinforce'] = 'Filters: {$a} in force';
$string['kit_groupby'] = 'Group by';
$string['kit_grouping'] = 'Grouping';
$string['kit_list'] = 'List';
$string['kit_more'] = '{$a} more: refine the search.';
$string['kit_moregrouping'] = '{$a} more: refine the search or pick a grouping.';
$string['kit_new'] = 'New';
$string['kit_nomatch'] = 'No option matches.';
$string['kit_organise'] = 'Organise';
$string['kit_removefilter'] = 'Remove filter {$a}';
$string['kit_resetwidths'] = 'Reset column widths';
$string['kit_searchchip'] = 'Search: {$a}';
$string['kit_searchoptions'] = 'Search {$a} options';
$string['kit_show'] = 'Show results';
$string['kit_showcount'] = 'Show {$a}';
$string['kit_sortby'] = 'Sort by';
$string['kit_startfilter'] = 'Start with a filter';
$string['kit_table'] = 'Table';
$string['kit_view'] = 'View';
$string['kit_viewauto'] = 'Automatic';
$string['kit_viewautohint'] = 'Cards on a narrow screen';
$string['limitnegative'] = 'This limit cannot be negative. Enter 0 for no limit.';
$string['lockedby'] = 'Details set by your institution';
$string['mailtoteacher_admitted'] = 'Enrolled with the enrolment key of the group {$a}, without review. Nothing waits for a decision.';
$string['mailtoteacher_admitted_subject'] = 'Enrolled with a group key';
$string['mailtoteacher_admittednogroup'] = 'Enrolled with a group enrolment key, without review. Nothing waits for a decision.';
$string['mailtoteacher_chosengroup'] = 'The applicant chose the group {$a}.';
$string['mailtoteacher_chosengroupunnamed'] = 'The applicant chose a group.';
$string['mailtoteacher_keyreview'] = 'Applied with the enrolment key of the group {$a}. The application is waiting for review.';
$string['mailtoteacher_keyreviewnogroup'] = 'Applied with a group enrolment key. The application is waiting for review.';
$string['mailtoteacher_subject'] = 'New Enrolment request!';
$string['maxapplicants'] = 'Maximum applicants';
$string['maxapplicants_help'] = 'The largest number of applications this method takes. 0 means no limit.

* **What counts**: pending, deferred and approved applications. An enrolment whose period has ended does not count, so this number differs from the Users column of the enrolment methods page.
* **When it is reached**: applicants are told only that applications are closed. They never see the number.
* **A deferred application keeps counting** until it is approved or cancelled.

**Example**: 30 here and 10 in "Places" takes thirty applications to choose ten people from.

On a method that enrols with a group key alone, every enrolment is approved at once, so this number and the places count almost the same people, and the lower one applies.';
$string['maxenrolled'] = 'Max enrolled users';
$string['maxenrolled_help'] = 'Specifies the maximum number of users that can apply for this course. 0 means no limit.';
$string['maxenrolledreached'] = 'No more applications are being accepted.';
$string['messageprovider:application'] = 'Course enrolment application notifications';
$string['messageprovider:cancelation'] = 'Course enrolment application cancelation notifications';
$string['messageprovider:confirmation'] = 'Course enrolment application confirmation notifications';
$string['messageprovider:expiry_notification'] = 'Apply enrolment expiry notifications';
$string['messageprovider:waitinglist'] = 'Course enrolment application deferral notifications';
$string['newapplicationnotification'] = 'There is a new course enrolment application awaiting review.';
$string['newenrols'] = 'Accept new applications';
$string['newenrols_desc'] = 'Allow users to apply for an enrolment in new instances by default.';
$string['newenrols_help'] = 'Whether a new application can be sent through this method.

* **Yes**: the method\'s card on the enrolment page takes applications.
* **No**: nobody can apply. Applications already sent stay in the queue and can still be decided, and approved enrolments are not affected.

**Example**: the class is complete but some applications are still waiting. Set No and finish deciding them.';
$string['nocohortsavailable'] = 'No cohort is available to restrict this method to.';
$string['nofieldsoffered'] = 'The administrator does not currently allow any profile field to be collected with an application.';
$string['nothingtoprovide'] = 'There is nothing to fill in. Submit to apply for {$a}.';
$string['notification'] = 'Enrolment application successfully sent. You will be informed by email when your enrolment has been confirmed.';
$string['notify'] = 'Notify of new applications';
$string['notify_desc'] = 'Define who gets notified about new enrolment applications.';
$string['notify_heading'] = 'Notification settings';
$string['notify_help'] = 'Who gets a message when somebody applies through this method.

* **Nobody**: no message from this method.
* **Everyone who can "Manage apply enrolment"**: whoever holds the capability in the course with an active enrolment, at the moment the application arrives. A moderator who joins later is included without editing this method.
* **The deciders of the application\'s group**: only the moderators of that group. When the application has no group, or its group has no moderator, those who see every group are told instead, so an application never goes unannounced.
* **People picked by name**: a fixed list, which can be combined with the option above. Each one is told only while they still hold the capability.

**When to use each one**

* Each class has its moderators, and the coordination does not want a message for every class: the deciders of the application\'s group.
* A small course where everybody follows every application: everyone.
* The coordinator wants every application beside the moderators: the deciders of the group, plus the coordinator by name.

Nobody is told of an application they cannot decide: in a course in separate groups mode, a moderator hears only of their own groups. The applicant\'s mentors and the people the administration chose for the whole site are told as well.';
$string['notifyapplicationtask'] = 'Apply enrolment send new application notifications task';
$string['notifyapprovaltask'] = 'Apply enrolment send approval notification task';
$string['notifycoursebased'] = 'New enrolment application notification (instance based, eg. course teachers)';
$string['notifycoursebased_desc'] = 'Default for new instances: Notify everyone who has the \'Manage apply enrolment\' capability for the corresponding course (eg. teachers and managers)';
$string['notifydecisiontask'] = 'Apply enrolment send deferral and cancellation notification task';
$string['notifyglobal'] = 'New enrolment application notification (global, eg. global managers and admins)';
$string['notifyglobal_desc'] = 'Define who gets notified about new enrolment applications for any course.';
$string['notifygroupdeciders'] = 'The deciders of the application\'s group';
$string['opt_commentaryzone'] = 'Ask for a comment';
$string['opt_commentaryzone_help'] = 'Adds a free text box to the application form.

* The deciders read the comment in the applications queue and on the review page.
* The box is headed by the "Comment prompt" below.

**Example**: ask why the applicant wants to take the course. For answers with a fixed format, use the method\'s own questions instead.';
$string['outcomeapproved'] = 'Approved, enrolled';
$string['outcomeawaiting'] = 'Awaiting a decision';
$string['outcomecancelled'] = 'Cancelled';
$string['outcomeexpired'] = 'Approved, then expired';
$string['outcomelabelexpired'] = 'Expired';
$string['outcomelabelkey'] = 'Admitted with a key';
$string['outcomelabellapsed'] = 'Lapsed';
$string['outcomelabelunenrolled'] = 'Unenrolled';
$string['outcomelapsed'] = 'Lapsed without a decision';
$string['outcomemessage'] = 'Message to the applicant';
$string['outcomemessage_help'] = 'Included in the message the applicant receives with your decision. Leave it empty to send the standard wording alone.';
$string['outcomeneverdecided'] = 'Never decided, and no longer enrolled';
$string['outcomenowexpired'] = '{$a}, now expired';
$string['outcomenowlapsed'] = '{$a}, now lapsed';
$string['outcomenowsuspended'] = '{$a}, now suspended';
$string['outcomenowunenrolled'] = '{$a}, now unenrolled';
$string['outcomesuspended'] = 'Approved, then suspended';
$string['outcomeunenrolled'] = 'Approved, then unenrolled';
$string['outcomewaiting'] = 'Deferred';
$string['ownapplicationnotdecidable'] = 'Your own application: another decider must decide it.';
$string['places'] = 'Places';
$string['places_help'] = 'How many applicants this method can have approved at the same time. 0 means no limit.

* **What counts**: approved enrolments only. An enrolment whose period has ended frees its place.
* **When it is reached**: an approval is not blocked. The decider is warned and decides.
* **With a group key that enrols at once**: a valid key is refused when no place is left.

**Example**: a method can take more applications than it has places, which is the point, since not every applicant is approved. Limit the applications with "Maximum applicants".';
$string['placesfull'] = 'All {$a} places on this enrolment method are taken.';
$string['placestaken'] = '{$a->taken} of {$a->limit}';
$string['placestakenlabel'] = 'Places taken';
$string['placestakennolimit'] = '{$a}, no limit';
$string['pluginname'] = 'Course enrol confirmation';
$string['pluginname_desc'] = 'With this plug-in users can apply to be enrolled in a course. A teacher or site manager will then have to approve the enrolment before the user gets enrolled.';
$string['pluginname_keyonly'] = 'Enrolment with a group key';
$string['pluginname_keyreview'] = 'Application with a group key';
$string['presetchosen'] = 'Chosen';
$string['presetclasses'] = 'Classes with moderators';
$string['presetclasseswhen'] = 'When applicants pick their class and each class has moderators who decide its applications.';
$string['presetclear'] = 'Start from the site defaults';
$string['presetkey'] = 'Group enrolment key';
$string['presetkeywhen'] = 'When each group hands out its own enrolment key, and a valid key should enrol at once.';
$string['presetmoderators'] = 'Moderator recruitment';
$string['presetmoderatorsnote'] = 'Add a second method for learners: whoever applied through this one cannot apply as a learner in this course.';
$string['presetmoderatorswhen'] = 'When this method recruits the people who will moderate the groups and decide their applications.';
$string['presetneedsseparate'] = 'This scenario needs separate groups.';
$string['presetreview'] = 'Simple review';
$string['presetreviewwhen'] = 'When a decider reads every application and places each approved applicant in a group.';
$string['presetrolemissing'] = 'Choose a role that decides applications';
$string['presets'] = 'Start from a scenario';
$string['presetsintro'] = 'A scenario only fills in the form below: everything can still be changed before saving.';
$string['presetuse'] = 'Use this scenario';
$string['privacy:applicationpath'] = 'Enrolment application';
$string['privacy:metadata:core_group'] = 'An approval adds the applicant to the groups chosen for the enrolment method or by the decider; the plugin exports and deletes the memberships it added.';
$string['privacy:metadata:core_message'] = 'An approval adds the applicant to groups, and the plugin exports and deletes the conversations of the groups whose memberships it added.';
$string['privacy:metadata:enrol_apply_answer'] = 'What the user submitted with a course enrolment application, one value per profile field and per question asked, as it was at submission.';
$string['privacy:metadata:enrol_apply_answer:fieldkey'] = 'Which profile field or application question the value answers.';
$string['privacy:metadata:enrol_apply_answer:label'] = 'The question as it read when the application was submitted.';
$string['privacy:metadata:enrol_apply_answer:submissionid'] = 'The application the value was submitted with, which identifies the applying user.';
$string['privacy:metadata:enrol_apply_answer:value'] = 'The value the user submitted.';
$string['privacy:metadata:enrol_apply_applicationinfo'] = 'Information submitted with a course enrolment application.';
$string['privacy:metadata:enrol_apply_applicationinfo:comment'] = 'The comment the user wrote when applying for the course enrolment.';
$string['privacy:metadata:enrol_apply_applicationinfo:userenrolmentid'] = 'The enrolment the application belongs to, which identifies the applying user and the course.';
$string['privacy:metadata:enrol_apply_submission'] = 'The durable record of a course enrolment application: what was submitted, what was decided, by whom and when.';
$string['privacy:metadata:enrol_apply_submission:chosengroupid'] = 'The group the applicant chose from those the enrolment method offered.';
$string['privacy:metadata:enrol_apply_submission:comment'] = 'The comment the user wrote when applying for the course enrolment.';
$string['privacy:metadata:enrol_apply_submission:courseid'] = 'The course the application was submitted to.';
$string['privacy:metadata:enrol_apply_submission:decidedby'] = 'The user who approved, deferred or cancelled the application.';
$string['privacy:metadata:enrol_apply_submission:decidedgroups'] = 'The groups the decider chose for the applicant to join on approval.';
$string['privacy:metadata:enrol_apply_submission:decidedrole'] = 'The role the decider chose for the applicant to hold on approval.';
$string['privacy:metadata:enrol_apply_submission:decisionnote'] = 'The note the decider recorded about the decision, which is never sent to the applicant.';
$string['privacy:metadata:enrol_apply_submission:enrolid'] = 'The enrolment method the application was submitted to.';
$string['privacy:metadata:enrol_apply_submission:joinedgroups'] = 'The groups the applicant was a member of through this enrolment method after the last approval.';
$string['privacy:metadata:enrol_apply_submission:keygroupid'] = 'The group whose enrolment key the applicant entered.';
$string['privacy:metadata:enrol_apply_submission:keyoutcome'] = 'What that group enrolment key did: admitted the applicant without review, sent the application for review, or left it waiting because no place or seat was left.';
$string['privacy:metadata:enrol_apply_submission:outcomemessage'] = 'The message the decider wrote to the applicant.';
$string['privacy:metadata:enrol_apply_submission:status'] = 'Whether the application is pending, approved, deferred or cancelled.';
$string['privacy:metadata:enrol_apply_submission:timecreated'] = 'The time the application was submitted.';
$string['privacy:metadata:enrol_apply_submission:timedecided'] = 'The time the application was decided.';
$string['privacy:metadata:enrol_apply_submission:timefirstdecided'] = 'The time of the first decision on the application, kept when a later decision is taken.';
$string['privacy:metadata:enrol_apply_submission:userenrolmentid'] = 'The enrolment the application was submitted for, where it still exists.';
$string['privacy:metadata:enrol_apply_submission:userid'] = 'The user who submitted the application.';
$string['privacy:metadata:preference:queuegrid'] = 'The columns the user chose for the approval queue of applications, and the widths they gave them.';
$string['privacy:metadata:preference:queuegridwide'] = 'The columns the user chose for the approval queues that span courses (the site-wide queue and a mentor\'s), and the widths they gave them.';
$string['privacy:metadata:preference:reportcolumns'] = 'The columns the user chose for the course report of applications, and the widths they gave them.';
$string['privacy:metadata:reportbuilder_user_filter'] = 'The filter values a reader applied to the course report of applications, which Moodle\'s report builder keeps for that reader until they change or clear them.';
$string['privacy:metadata:reportbuilder_user_filter:filterdata'] = 'The filter values, which can name an outcome, a group, dates or text the reader typed.';
$string['privacy:metadata:reportbuilder_user_filter:reportid'] = 'The course report the values apply to, which names the course and the enrolment method.';
$string['privacy:metadata:reportbuilder_user_filter:timecreated'] = 'The time the reader first applied a filter.';
$string['privacy:metadata:reportbuilder_user_filter:timemodified'] = 'The time the reader last changed the filters.';
$string['privacy:metadata:reportbuilder_user_filter:usercreated'] = 'The reader whose filter values these are.';
$string['privacy:metadata:reportbuilder_user_filter:usermodified'] = 'The user who last changed the values: the reader.';
$string['privacy:methodpath'] = 'Enrolment method {$a}';
$string['privacy:recordpath'] = 'Application record {$a}';
$string['privacy:reportfilterspath'] = 'Filters of the course report of applications';
$string['privacy:request:preference:queuegrid'] = 'The columns chosen for the approval queue of applications, and their widths.';
$string['privacy:request:preference:queuegridwide'] = 'The columns chosen for the approval queues that span courses, and their widths.';
$string['privacy:request:preference:reportcolumns'] = 'The columns chosen for the course report of applications, and their widths.';
$string['privacy:roleapplicant'] = 'Applications you submitted';
$string['privacy:roledecider'] = 'Applications you decided';
$string['privacy:trailpath'] = 'Enrolment application records';
$string['profileincomplete'] = 'Some details are missing from your profile';
$string['profileincomplete_desc'] = 'Your application has been submitted. These details are not yet on your profile, and this site does not allow courses to fill them in for you.';
$string['profilenotupdated'] = 'Nothing needed saving to your profile.';
$string['profilenow'] = 'Your profile now';
$string['profileupdated'] = 'Your profile has been updated.';
$string['purgesubmissionstask'] = 'Delete enrolment application records past their retention period';
$string['questionrequired'] = 'Answer this question to go on.';
$string['questionrequiredtick'] = 'Tick this box to go on.';
$string['questions'] = 'Questions';
$string['questionsmany'] = 'This method asks {$a->count} questions of its own; "{$a->button}", at the foot of this form, leads to them.';
$string['questionsmanyconditional'] = 'This method asks {$a->count} questions of its own, {$a->conditional} of them shown only on a condition; "{$a->button}", at the foot of this form, leads to them.';
$string['questionsnew'] = 'The method\'s own questions are added once it is saved: use "{$a}" at the foot of this form.';
$string['questionsnone'] = 'This method asks no questions of its own; "{$a}", at the foot of this form, adds some.';
$string['questionsone'] = 'This method asks 1 question of its own; "{$a}", at the foot of this form, leads to it.';
$string['queueapplicationsclosed'] = 'Closed';
$string['queueapplicationsopen'] = 'Open';
$string['queueappliedbefore'] = 'Applied before';
$string['queueawaiting'] = 'Awaiting decision';
$string['queueclearfilters'] = 'Clear all';
$string['queuecloseson'] = 'closes {$a}';
$string['queuecoursemethod'] = 'Course · method';
$string['queuedecisionoptions'] = 'Decision options: applied to every application you decide';
$string['queuedecisionspans'] = 'One message reaches every application you decide. Decide each method\'s applications separately to word them differently.';
$string['queuedeferred'] = 'Deferred to the waiting list';
$string['queuefilteranycategory'] = 'Any category';
$string['queuefilteranycourse'] = 'Any course';
$string['queuefiltercategory'] = 'Course category';
$string['queuefiltercount'] = '{$a->matched} of {$a->total} applications';
$string['queuefiltercourse'] = 'Course';
$string['queuefilterempty'] = 'No application matches the filters applied. Clear them to see the whole queue.';
$string['queuefilterfields'] = 'Profile fields the applications queue may be filtered by';
$string['queuefilterfields_desc'] = 'Adds one filter control to the approval queue for each field ticked here. Three things are worth knowing. The filters read the applicant\'s <em>current profile</em>, not the details they submitted with the application - those are frozen per application and cannot be filtered. A field appears only for a reader who may already see it in that queue, so ticking a box grants nobody anything they did not already have. And the filter row wraps past about three controls, so a short selection reads better than a complete one. The list offers exactly the fields this site names in Site administration / Users / User policies / Show user identity.';
$string['queuefilterfrom'] = 'Applied from';
$string['queuefiltermethod'] = 'Enrolment method';
$string['queuefilternoidentity'] = 'No identity fields are configured for this site, so there is nothing the queue can offer as a filter. Set Show user identity in Site administration / Users / User policies first.';
$string['queuefilters'] = 'Filters';
$string['queuefiltersgroup'] = 'Narrow the queue';
$string['queuefilterstatus'] = 'Application status';
$string['queuefilterto'] = 'Applied to';
$string['queuegrantsdecidingrole'] = 'Grants a deciding role';
$string['queuegroup'] = 'Group';
$string['queuegroupany'] = 'Any group';
$string['queuegroupmine'] = 'My groups';
$string['queuegroupnone'] = 'Without a group';
$string['queuegroupwith'] = 'With a group';
$string['queuehistory'] = 'Earlier applications';
$string['queueinyourgroups'] = 'in your groups';
$string['queuenamed'] = 'How the group was named';
$string['queuenamedchosen'] = 'Chosen from the list';
$string['queuenamedkey'] = 'Group key';
$string['queuenamednone'] = 'Not named';
$string['queueonthismethod'] = 'on this method';
$string['queueownapplication'] = 'Yours';
$string['queueplacestaken'] = 'Places taken (approved)';
$string['queueremaining'] = '{$a} more applications will be accepted before the method closes itself.';
$string['queueremovefilter'] = 'Remove the filter {$a->name}: {$a->value}';
$string['queuereview'] = 'Review';
$string['queuereviewapplicant'] = 'Review the application from {$a}';
$string['queuescopegroups'] = 'You see the applications of: {$a}';
$string['queuesearch'] = 'Search';
$string['queuesearch_help'] = 'Narrows the queue to applications whose applicant name, identity fields or comment contain what you type. It does NOT reach the details submitted with an application: those are frozen per application and are shown only to a reader entitled to each one, which no single search could honour. Accents are ignored on MySQL and MariaDB, and on PostgreSQL sites whose database allows the unaccent extension to be installed; elsewhere an accented letter has to be typed as it was entered.';
$string['queueselectedonpage'] = '{$a} selected on this page';
$string['queuesheetandmore'] = 'and {$a} more';
$string['queuesheetcancel'] = 'Cancel {$a} applications';
$string['queuesheetcancelcommit'] = 'Cancel {$a}';
$string['queuesheetcanceldanger'] = 'Cancelling removes the enrolment and the applicant\'s comment.';
$string['queuesheetcancelone'] = 'Cancel {$a} application';
$string['queuesheetconfirm'] = 'Confirm {$a} applications';
$string['queuesheetconfirmcommit'] = 'Confirm {$a}';
$string['queuesheetconfirmone'] = 'Confirm {$a} application';
$string['queuesheetmessage'] = 'Message to these applicants';
$string['queuesheetspans'] = 'This selection spans {$a} enrolment methods. Each approval uses its own method\'s role and groups.';
$string['queuesheetwait'] = 'Defer {$a} applications';
$string['queuesheetwaitcommit'] = 'Defer {$a}';
$string['queuesheetwaitline'] = 'Deferred applications stay in this queue until someone decides them.';
$string['queuesheetwaitone'] = 'Defer {$a} application';
$string['queueshowing'] = 'Showing {$a->from}-{$a->to} of {$a->total}';
$string['queuestatus'] = 'Status';
$string['queuestatusall'] = 'All';
$string['queuesubmitted'] = 'Submitted with the application';
$string['queueviewbycourse'] = 'By course';
$string['queueviewcapacityhidden'] = 'Capacity not shown: you cannot open this course';
$string['queueviewcaption'] = 'Applications awaiting a decision';
$string['queueviewcloses'] = 'Applications close on {$a}';
$string['queueviewcourses'] = 'Courses with applications';
$string['queueviewdeferredshare'] = '{$a}% of what awaits';
$string['queueviewdock'] = 'Decide the selected applications';
$string['queueviewdockmethods'] = 'in {$a} enrolment methods';
$string['queueviewempty'] = 'No application is awaiting a decision.';
$string['queueviewgrid'] = 'Grid view';
$string['queueviewloadsummary'] = 'Loading the capacity';
$string['queueviewmethodfull'] = 'Full';
$string['queueviewmethodfullwarn'] = 'This method is at its limit: every place is taken, or it accepts no more applications.';
$string['queueviewmethods'] = '{$a} enrolment methods';
$string['queueviewmethods_one'] = '1 enrolment method';
$string['queueviewmethodscaption'] = 'Enrolment methods with applications awaiting a decision';
$string['queueviewmethodsfull'] = 'Methods at their limit';
$string['queueviewmethodsfullsub'] = 'Every place taken, or no more applications accepted';
$string['queueviewmethodsnomatch'] = 'No enrolment method matches';
$string['queueviewmethodsscrollhint'] = 'Scroll sideways for more columns; the course and its method stay in view.';
$string['queueviewmorefiltersnote'] = 'Filters by a text field or by the date applied are set in the table view.';
$string['queueviewmountfailed'] = 'The grid view could not be loaded. Use the table view instead.';
$string['queueviewnocategorymatch'] = 'No category matches.';
$string['queueviewnocoursematch'] = 'No course matches.';
$string['queueviewoldestwait'] = 'Oldest wait';
$string['queueviewomittedcategories'] = '{$a} more categories are not listed.';
$string['queueviewomittedcourses'] = '{$a} more courses are not listed: search the queue by the course\'s name.';
$string['queueviewonly'] = 'You can view these applications but not decide them.';
$string['queueviewopenmethod'] = 'Open this method\'s queue';
$string['queueviewopenmethodline'] = 'Groups and a role are chosen on the method\'s own queue.';
$string['queueviewopenqueue'] = 'Open the queue';
$string['queueviewopenreport'] = 'Open the report';
$string['queueviewpreseteverything'] = 'Everything asked';
$string['queueviewpresetglance'] = 'Decision at a glance';
$string['queueviewqueue'] = 'Queue';
$string['queueviewsearchcategories'] = 'Search {$a} categories';
$string['queueviewsearchcourses'] = 'Search {$a} courses';
$string['queueviewselectpage'] = 'Select all on this page';
$string['report:course_applications'] = 'Enrolment applications';
$string['reportapplicant'] = 'Applicant';
$string['reportgroup'] = 'Group (applied for or joined)';
$string['reportgroupchose'] = 'Chose: {$a}';
$string['reportgroupcolumn'] = 'Group';
$string['reportgroupjoined'] = 'Joined {$a}';
$string['reportgroupkey'] = 'Key: {$a}';
$string['reportgroupwithheld'] = 'Groups you cannot see';
$string['reportnogroup'] = 'No group';
$string['reportretention'] = 'Application records are kept for {$a} after they are submitted. Once an application has been decided, a daily task deletes its record when that time is up, and it no longer appears in this report. Applications still awaiting a decision are kept whatever their age.';
$string['reportretention_change'] = 'Change how long records are kept';
$string['reportviewall'] = 'All';
$string['reportviewallgroups'] = 'All {$a} groups, slowest first';
$string['reportviewawaiting'] = 'Awaiting';
$string['reportviewbar'] = 'Application filters';
$string['reportviewbreakdown'] = 'Break down by';
$string['reportviewbucket'] = '{$a->from} to {$a->to} d';
$string['reportviewbucketfirst'] = 'Under {$a} d';
$string['reportviewbucketlast'] = 'Over {$a} d';
$string['reportviewbygroup'] = 'Group';
$string['reportviewbymethod'] = 'Method';
$string['reportviewcoretable'] = 'Core\'s table view';
$string['reportviewcount'] = '{$a} applications';
$string['reportviewcount_one'] = '1 application';
$string['reportviewdecided'] = 'Decided';
$string['reportviewdecisions'] = '{$a} decisions';
$string['reportviewdistfirst'] = 'Distribution of the first response';
$string['reportviewdistresolution'] = 'Distribution of the resolution';
$string['reportviewempty'] = 'No application has been made yet.';
$string['reportviewended'] = 'Ended without a decision';
$string['reportviewendedsub'] = 'No longer enrolled, or past the end date: nobody can decide them';
$string['reportviewgrid'] = 'Applications, scroll for more columns';
$string['reportviewhide'] = 'Hide';
$string['reportviewlate'] = '{$a} over 7 d';
$string['reportviewless'] = 'Less';
$string['reportviewloadband'] = 'Loading the turnaround';
$string['reportviewloaderror'] = 'The applications could not be loaded.';
$string['reportviewloading'] = 'Loading applications';
$string['reportviewmeasure'] = 'Measure the wait to';
$string['reportviewmeasurefirst'] = 'First response';
$string['reportviewmeasureresolution'] = 'Resolution';
$string['reportviewmedianby'] = 'Median by';
$string['reportviewmedianfirst'] = 'Median first response';
$string['reportviewmedianresolution'] = 'Median resolution';
$string['reportviewmediansub'] = 'Over {$a} decided by a person';
$string['reportviewmore'] = 'More';
$string['reportviewmorefilters'] = 'More filters';
$string['reportviewmorefilters_help'] = 'The report\'s other filters (dates, text and each answer) are set in core\'s table view.';
$string['reportviewmountfailed'] = 'The applications view could not be loaded. Use the table view instead.';
$string['reportviewnarrowed'] = 'You see the applications of your groups.';
$string['reportviewnext'] = 'Next';
$string['reportviewnodecidermatch'] = 'No decider matches.';
$string['reportviewnogroupmatch'] = 'No group matches.';
$string['reportviewnomatch'] = 'No application matches';
$string['reportviewnomatch_help'] = 'Clear a filter or the search to see more.';
$string['reportviewnothingopen'] = 'Nothing waiting';
$string['reportviewoldest'] = 'Oldest {$a}';
$string['reportviewopen'] = 'Still open';
$string['reportviewopenqueue'] = 'Open the queue';
$string['reportviewp90'] = '90th percentile';
$string['reportviewp90sub'] = '9 in 10 answered within this';
$string['reportviewpageof'] = 'Page {$a->page} of {$a->pages}';
$string['reportviewpages'] = 'Pages';
$string['reportviewperpage'] = 'Per page';
$string['reportviewpresetanswers'] = 'Answers';
$string['reportviewpresetdecisions'] = 'Decisions';
$string['reportviewpresetgroups'] = 'Groups';
$string['reportviewprevious'] = 'Previous';
$string['reportviewrange'] = '{$a->from} to {$a->to} of {$a->total}';
$string['reportviewreactview'] = 'Applications view';
$string['reportviewresize'] = 'Resize {$a}';
$string['reportviewresizehint'] = 'Drag the edge of a heading to resize its column, or use the arrow keys on it.';
$string['reportviewretry'] = 'Try again';
$string['reportviewscope'] = 'Show';
$string['reportviewscrollhint'] = 'Scroll sideways for more columns; the applicant stays in view.';
$string['reportviewsearch'] = 'Search by name';
$string['reportviewsearchdeciders'] = 'Search {$a} deciders';
$string['reportviewsearchgroup'] = 'Search a group';
$string['reportviewsearchgroups'] = 'Search {$a} groups';
$string['reportviewtableview'] = 'Table view';
$string['reportviewthing'] = 'application';
$string['reportviewthings'] = 'applications';
$string['reportviewtopgroups'] = 'The {$a} groups with most decisions';
$string['reportviewturnaround'] = 'Turnaround';
$string['reportviewwaitedmore'] = 'Waited more than';
$string['reportviewwithoutperson'] = 'Not decided by a person';
$string['reportviewwithoutpersonsub'] = 'Key admissions and records without a decider, out of the turnaround';
$string['requestedfields'] = 'Profile fields requested';
$string['requestedfields_help'] = 'The profile fields the applicant fills in on the application form.

* Only the fields the site administration allows are offered here.
* A field marked as required must be filled in before the application can be sent.
* What the applicant types goes with the application to the deciders. It changes the profile only if the applicant accepts the offer in "After approval".

**Example**: ask for the institution and the department to check that the applicant belongs to the course\'s audience.';
$string['requestedfieldsintro'] = 'Tick a field to ask for it, and Required as well to refuse an application without it.';
$string['requiredtoapply'] = 'This is required to apply';
$string['resolutiontime'] = 'Wait for a resolution';
$string['retention_desc'] = 'How long the record of an enrolment application is kept after it was submitted. The record holds the comment and the profile details the applicant entered, together with the decision taken and who took it, and it outlives the enrolment itself.';
$string['retention_heading'] = 'Application records';
$string['retentiondays'] = 'Keep application records for';
$string['retentiondays_desc'] = 'Application records older than this, counted from submission, are deleted by a daily scheduled task once the application has left the queue: an application still awaiting a decision keeps its record whatever its age, and taking a decision does not restart the count. Set it to zero to keep them forever. Deleting a course removes the personal details from its records at once, whatever this is set to; an erasure request deletes them outright. Note that a record travels in a course backup only when the backup includes users, so with the site-wide "Include enrolled users" backup default switched off, a course that goes through the recycle bin comes back without its application records.';
$string['reviewaddgroup'] = 'Add another group';
$string['reviewaddgroupcount'] = '{$a} groups to choose from';
$string['reviewaddgrouphelp'] = 'Type part of the group\'s name or code. Groups with no seats left are listed and can be chosen: the plugin warns, and the decision is yours.';
$string['reviewaddgroupnone'] = 'No other group chosen';
$string['reviewaddgroupsearch'] = 'Search for a group';
$string['reviewadjust'] = 'Adjust groups and role';
$string['reviewafterplaces'] = 'places on this method, {$a->taken} of {$a->total}';
$string['reviewafterseats'] = '{$a->name} with {$a->members} of {$a->seats} seats taken';
$string['reviewapplicant'] = 'Applicant';
$string['reviewapplicants'] = 'Applications held';
$string['reviewappliedon'] = 'Applied on {$a}';
$string['reviewcancel'] = 'Cancel this application';
$string['reviewcancelaction'] = 'Cancel and unenrol';
$string['reviewcancelconfirm'] = 'Cancel this application?';
$string['reviewcancelconfirm_desc'] = 'Cancelling removes {$a}\'s enrolment from the course, along with the comment they submitted. This cannot be undone: to reconsider later, defer the application instead.';
$string['reviewcancelshort'] = 'Cancel';
$string['reviewconfirm'] = 'Confirm this application';
$string['reviewconfirmshort'] = 'Confirm';
$string['reviewdecision'] = 'The decision so far';
$string['reviewdeferredby'] = 'Deferred by {$a->who} on {$a->when}.';
$string['reviewdeferredon'] = 'Deferred on {$a}.';
$string['reviewdetailscount'] = '{$a->filled} of {$a->total} filled in';
$string['reviewdetailsempty'] = 'Not filled in';
$string['reviewdetailsrequired'] = '{$a} required';
$string['reviewdetailsrequiredmark'] = '(required)';
$string['reviewdetailsrequiredone'] = '1 required';
$string['reviewemptychoice'] = 'With no group ticked, the approval uses the default groups: {$a}.';
$string['reviewemptychoicenone'] = 'With no group ticked, the approval joins no group.';
$string['reviewenrolments'] = 'Already in this course';
$string['reviewenrolmentsadmission'] = 'Admitted';
$string['reviewenrolmentsapprovedby'] = 'Approved by {$a->who} on {$a->when}';
$string['reviewenrolmentsapprovedon'] = 'Approved on {$a}';
$string['reviewenrolmentsbykey'] = 'By the enrolment key of {$a}';
$string['reviewenrolmentsbykeyunnamed'] = 'By a group enrolment key';
$string['reviewenrolmentsotherroles'] = 'Also holds in this course';
$string['reviewenrolmentsrole'] = 'Role';
$string['reviewfullprofile'] = 'View full profile';
$string['reviewgroupcardfull'] = 'No seats left, {$a->members} of {$a->seats}';
$string['reviewgroupcardnolimit'] = 'No seat limit';
$string['reviewgroupcardseats'] = '{$a->members} of {$a->seats} seats taken, {$a->left} left';
$string['reviewgroupchosen'] = 'Applicant\'s choice';
$string['reviewgroupidnumber'] = '{$a->name} ({$a->idnumber})';
$string['reviewgrouping'] = 'Grouping';
$string['reviewgroupingall'] = 'All groupings';
$string['reviewgroupkey'] = 'Key group';
$string['reviewgroupmethod'] = 'From the method';
$string['reviewgroupoption'] = '{$a->name} · {$a->members} of {$a->seats} seats';
$string['reviewgroupoptionfull'] = '{$a->name} · no seats left, {$a->members} of {$a->seats}';
$string['reviewhistory'] = 'Earlier applications to this course';
$string['reviewhistorydecided'] = 'decided on {$a}';
$string['reviewhistorymany'] = '{$a->count} earlier applications to this course. The last: {$a->outcome}, {$a->applied}.';
$string['reviewhistoryone'] = '1 earlier application to this course: {$a->outcome}, {$a->applied}.';
$string['reviewhistoryopen'] = 'See the history';
$string['reviewhistoryreport'] = 'Open the applications report';
$string['reviewkeep'] = 'Keep the application';
$string['reviewkeptgroups'] = 'The method also gives groups you may not choose, and an approval keeps them: {$a}.';
$string['reviewmeterafter'] = 'On confirming: {$a->after} of {$a->total}, {$a->left} left';
$string['reviewmeterafterfull'] = 'On confirming: {$a->after} of {$a->total}, none left';
$string['reviewmeterafterone'] = 'On confirming: {$a->after} of {$a->total}, one left';
$string['reviewmeterafterover'] = 'On confirming: {$a->after} of {$a->total}, over the limit';
$string['reviewmeterapplicants'] = 'Applications limit';
$string['reviewmetergroupchosen'] = '{$a} (applicant\'s choice)';
$string['reviewmetergroupkey'] = '{$a} (key group)';
$string['reviewmeterplaces'] = 'Places on this method';
$string['reviewnavigation'] = 'Applications awaiting a decision';
$string['reviewnext'] = 'Next: {$a}';
$string['reviewnothingsent'] = 'No comment or submitted details to show.';
$string['reviewofmany'] = '{$a->taken} of {$a->total}';
$string['reviewoutcome'] = 'On confirming';
$string['reviewoutcomeafter'] = 'Afterwards: {$a}.';
$string['reviewoutcomemanywithnotice'] = '{$a->who} joins the course {$a->role} and the groups {$a->groups}, and {$a->notice}.';
$string['reviewoutcomenogroupinfowithnotice'] = '{$a->who} joins the course {$a->role} and {$a->notice}.';
$string['reviewoutcomenonewithnotice'] = '{$a->who} joins the course {$a->role}, without a group, and {$a->notice}.';
$string['reviewoutcomenorole'] = 'with no role';
$string['reviewoutcomenotchosen'] = 'Does not join {$a}, the group the applicant chose.';
$string['reviewoutcomenotice'] = 'is notified of the approval';
$string['reviewoutcomenotkey'] = 'Does not join {$a}, the key\'s group.';
$string['reviewoutcomeonewithnotice'] = '{$a->who} joins the course {$a->role} and the group {$a->groups}, and {$a->notice}.';
$string['reviewoutcomerole'] = 'as {$a}';
$string['reviewownapplication'] = 'This is your own application. You can view it, but another decider must decide it.';
$string['reviewpinnedhelp'] = 'Ticked: the groups this approval uses, set by the key or the applicant\'s choice and by the method. Add any other group below.';
$string['reviewprevious'] = 'Previous: {$a}';
$string['reviewqueue'] = 'All applications';
$string['reviewreadonly'] = 'Read only';
$string['reviewroledefaultnamed'] = 'Use the role set on the enrolment method ({$a})';
$string['reviewrules'] = 'Rules to observe';
$string['reviewrulesdeferred'] = '{$a->count} deferred applications count against the limit of {$a->limit} applications';
$string['reviewrulesdeferredone'] = '1 deferred application counts against the limit of {$a->limit} applications';
$string['reviewrulesdeferredyours'] = '{$a->count} deferred applications in your groups count against the limit of {$a->limit} applications';
$string['reviewrulesdeferredyoursone'] = '1 deferred application in your groups counts against the limit of {$a->limit} applications';
$string['reviewsignalseats'] = '{$a->name}: {$a->members} of {$a->seats} seats taken';
$string['reviewtitle'] = '{$a->applicant} - {$a->course}';
$string['reviewviewonly'] = 'You can view this application but not decide it.';
$string['reviewwait'] = 'Defer this application';
$string['reviewwaiting'] = 'Awaiting a decision for';
$string['reviewwaitingdeferred'] = 'On the waiting list for';
$string['reviewwaitshort'] = 'Defer';
$string['reviewwrite'] = 'Write to the applicant or add a note for the record';
$string['reviewwritehelp'] = 'Optional. The message goes to the applicant with the decision; the note stays on the record only.';
$string['roleonapproval'] = 'Role on approval';
$string['roleonapproval_help'] = 'The role an approved applicant receives in the course.

* Applying gives no role: it is assigned when the application is approved.
* A decider who may choose the decision can give another role on the review page, among the roles they may assign.
* The role belongs to this method, so it is removed together with the enrolment.

**One method per role**: to take learners and moderators in the same course, create two methods, one for each role. A role that can decide applications makes this a recruitment method: see "Who decides applications to this method?".';
$string['saveandeditfields'] = 'Save and edit application fields';
$string['saveforfuture'] = 'Save these details for next time?';
$string['saveforfuture_desc'] = 'Nothing has been saved to your profile yet. Saving these means you will not have to enter them again for your next application.';
$string['saveforfutureinstance'] = 'Offer to save details to the profile';
$string['saveforfutureinstance_help'] = 'After sending an application, the applicant is offered to save in their own profile the details they typed.

* Only the fields the applicant can edit are written, and only when they accept the offer.
* An empty answer never erases what the profile already holds.
* Available only while the site administration allows it.

**Example**: the form asks for the department. An applicant who accepts the offer does not have to type it again in the next course.';
$string['sectionafter'] = 'After approval';
$string['sectionafter_help'] = 'What follows an approval: how long the enrolment lasts, whether somebody is told before it ends, and whether the applicant is offered to save in their profile the details they typed.';
$string['sectiondeciders'] = 'Who decides and who is notified';
$string['sectiondeciders_help'] = 'Who decides the applications to this method, and who gets a message when one arrives.

The two follow the same rule: in a course in separate groups mode, a moderator of a group decides, and is told of, the applications of that group only.';
$string['sectionform'] = 'Application form';
$string['sectionform_help'] = 'What the applicant reads and fills in: the text above the form, a comment box, profile fields and the method\'s own questions.

Each method has its own form, so two methods of the same course can ask for different things.';
$string['sectiongeneral'] = 'General';
$string['sectiongeneral_help'] = 'The basics of this enrolment method: the name shown on the course\'s enrolment page, whether it is in use and takes new applications, and the role an approved applicant receives.';
$string['sectiongroups'] = 'Groups';
$string['sectiongroups_help'] = 'How an applicant\'s group is decided and the groups an approved applicant joins.

Applying joins no group: membership follows the approval. The course group mode, stated first, says whether the groups also separate who decides each application.';
$string['sectionnotify'] = 'Notifications';
$string['sectionnotify_help'] = 'Who is told when a new application arrives.';
$string['sectionwhen'] = 'When and how many';
$string['sectionwhen_help'] = 'When applications are taken, and how many. These limits belong to this method alone: another method of the course counts its own applicants and places.';
$string['sectionwho'] = 'Who may apply';
$string['sectionwho_help'] = 'Restricts who can apply through this method. With no restriction, anybody who reaches the course\'s enrolment page can apply.';
$string['selectapplicant'] = 'Select {$a}';
$string['sendexpirynotificationstask'] = 'Apply enrolment send expiry notifications task';
$string['startapplication'] = 'Start application';
$string['status'] = 'Allow existing enrolments';
$string['status_desc'] = 'Whether a method added to a course starts enabled. Each course can change it afterwards.

* **Yes**: people can apply as soon as the method is added, and whoever it enrols can enter the course.
* **No**: the method starts disabled. Nobody can apply through it, and people already enrolled through it cannot enter the course by it, until somebody enables it.

**Example**: teachers add the method while still preparing the course. With No, applications begin only when they enable it.';
$string['status_help'] = 'Switches the whole method on or off.

* **Yes**: approved enrolments give access to the course, and applications can be sent and decided.
* **No**: every enrolment made through this method is suspended, and nobody can apply.

**Example**: to stop taking applications without affecting the people already enrolled, leave this on Yes and set "Accept new applications" to No.';
$string['submissiondecidedby'] = 'Decided by';
$string['submissionenrolment'] = 'Enrolment now';
$string['submissionmethod'] = 'Enrolment method';
$string['submissionmethodgone'] = 'A method deleted since';
$string['submissionoutcome'] = 'Outcome';
$string['submissionsnapshot'] = 'Details submitted';
$string['submissionstatus'] = 'Status';
$string['submissionstatusapproved'] = 'Approved';
$string['submissionstatuscancelled'] = 'Cancelled';
$string['submissionstatuspending'] = 'Pending';
$string['submissionstatuswaiting'] = 'Deferred';
$string['submissiontimecreated'] = 'Submitted on';
$string['submissiontimedecided'] = 'Decided on';
$string['submissiontimefirstdecided'] = 'First decided on';
$string['submitapplication'] = 'Submit application';
$string['submitted_info'] = 'Enrol info';
$string['submittedprofile'] = 'Submitted details';
$string['summaryaccepting'] = 'Accepting applications';
$string['summaryacceptinguntil'] = 'Accepting applications until {$a}';
$string['summarychoice'] = 'Applicants choose among {$a} groups';
$string['summaryclosed'] = 'Applications closed on {$a}';
$string['summarydecidersallgroups'] = 'Decided only by those who see every group';
$string['summarydisabled'] = 'Method disabled: nobody can apply';
$string['summaryfull'] = 'Not accepting applications: the applicant limit is reached';
$string['summarygroupmode'] = 'Course group mode: {$a}';
$string['summarykeysany'] = 'A valid group key enrols at once; other applications are reviewed';
$string['summarykeysoff'] = 'Group enrolment keys are not used';
$string['summarykeysrequired'] = 'Key only: a valid group key enrols at once';
$string['summarykeysreview'] = 'Key only: a valid group key sends the application for review';
$string['summarylabel'] = 'Summary of this method';
$string['summarynotaccepting'] = 'Not accepting new applications';
$string['summarynotopen'] = 'Applications open on {$a}';
$string['summaryplaces'] = '{$a->taken} of {$a->limit} places taken';
$string['summaryplacesnolimit'] = 'Places taken: {$a}, no limit';
$string['syncenrolmentstask'] = 'Apply enrolment synchronise expired enrolments task';
$string['updateprofile'] = 'Save to my profile';
$string['user_profile'] = 'User Profile';
$string['waitbykey'] = 'By key';
$string['waitdays'] = '{$a} d';
$string['waitdayshours'] = '{$a->days} d {$a->hours} h';
$string['waitdeferredopen'] = 'Deferred, open {$a}';
$string['waithours'] = '{$a} h';
$string['waitlastdecision'] = 'To the last decision';
$string['waitmail_desc'] = '';
$string['waitmail_heading'] = 'Deferral email';
$string['waitmailcontent'] = 'Deferral email content';
$string['waitmailcontent_default'] = '<p>Hello {firstname},</p><p>Your enrolment application for {content} has been deferred. No decision has been taken on it yet; you will be notified by email when it is.</p>';
$string['waitmailcontent_desc'] = 'Leave empty to use the wording this plugin ships. Please use the following special marks to replace email content with data from Moodle.<br/>{firstname}:The first name of the user; {content}:The course name;{lastname}:The last name of the user;{username}:The users registration username';
$string['waitmailsubject'] = 'Deferral email subject';
$string['waitmailsubject_default'] = 'Your enrolment application for {$a} was deferred';
$string['waitmailsubject_desc'] = 'Leave empty to use the wording this plugin ships.';
$string['waitminutes'] = '{$a} min';
$string['waitopen'] = '{$a}, open';
$string['waitresolvedafter'] = 'Resolved after {$a}';
$string['waittime'] = 'Wait';
$string['warndecidingbygroups'] = 'This method grants a role that decides applications, and each group\'s deciders decide its applications: a moderator of a group could approve another moderator. Set "Who decides applications to this method?" to "Only those who see every group".';
$string['warnofferleak'] = 'Offered here and joined on approval through another method of this course, whose role decides applications: {$a}. The people that method approves would decide every application to these groups.';
$string['warnofferleakunnamed'] = 'A group offered here is joined on approval through another method of this course, whose role decides applications. The people that method approves would decide every application to that group.';
$string['whatyouentered'] = 'What you entered';
$string['withoutkey'] = 'Send my application for review without the key';
$string['youwillchecknddetails'] = 'You will be asked to check a few details before your application is submitted for review.';
