# NM17: the waits probe the enrolment in a subquery, which an average then holds.
s#queue::awaiting_decision_condition\(\$this->get_table_alias\('user_enrolments'\)\)#queue::awaiting_decision_exists("{\$alias}.userenrolmentid")#g;
