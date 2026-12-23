# BF: narrow the deferral back to SUSPENDED only. An already-deferred application is then left
# alone, so its REASON can never be corrected - the state this plugin's model spends the longest
# in - while the page still reports "Applications updated".
s#(\$decided = 0;\n\n        foreach \(\$this->pending_one_at_a_time\(\$enrols\) as \$userenrolment\) \{\n)(            \$instance = [^\n]*\n\n            if \(!\$this->can_manage_application[^\n]*\n                continue;\n            \}\n\n            /\* Whether this call moves the enrolment at all\.)#${1}            if ((int) \$userenrolment->status !== ENROL_USER_SUSPENDED) {\n                continue;\n            }\n${2}#;
