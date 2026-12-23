# QL2: the row is read before its lock is held, so a decision taken meanwhile is taken again.
s#            \$lock = \$this->lock_decision\(\(int\) \$enrol\);\n(.*?)                \$userenrolment = \$this->get_pending_user_enrolment\(\$enrol\);\n#            \$userenrolment = \$this->get_pending_user_enrolment(\$enrol);\n            \$lock = \$this->lock_decision((int) \$enrol);\n${1}#s;
