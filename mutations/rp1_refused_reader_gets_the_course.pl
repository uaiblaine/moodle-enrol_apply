# RP1: a refusal is printed on a page that already names the course.
s#(\\enrol_apply\\form\\application_form::require_may_apply\(\$instance\);\n\n)(\$PAGE->set_course\(\$course\);\n)#${2}${1}#;
