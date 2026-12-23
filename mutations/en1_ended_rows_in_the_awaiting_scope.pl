# EN1: the "awaiting" rows list applications nobody can decide.
s#return '\(' \. self::undecided_sql\(\$alias, \$measure\) \. ' AND '\n            \. queue::awaiting_decision_exists\("\{\$alias\}\.userenrolmentid"\) \. '\)';#return self::undecided_sql(\$alias, \$measure);#;
