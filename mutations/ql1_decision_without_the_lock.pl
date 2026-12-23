# QL1: an application another request is deciding is decided all the same.
s#(            \$lock = \$this->lock_decision\(\(int\) \$enrol\);\n            if \(!\$lock\) \{\n)#${1}                yield \$this->get_pending_user_enrolment(\$enrol);\n#;
