# BK: ask allow_apply() before the applicant's own row on the FORM, which is the third decision
# surface. A method that stops taking applications then refuses everybody who already applied
# with "Enrolment is disabled or inactive" - a fact about somebody else's problem.
s#(        \$ownrow = \$DB->get_record\(\n            'user_enrolments',\n.*?\n        \}\n\n)(        if \(enrol_get_plugin\('apply'\)->allow_apply\(\$instance\) !== true\) \{\n            throw new \\moodle_exception\('cantenrol', 'enrol_apply'\);\n        \}\n\n)#${2}${1}#s;
