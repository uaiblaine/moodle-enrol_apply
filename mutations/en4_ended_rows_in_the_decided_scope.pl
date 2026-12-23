# EN4: the "decided" rows are every row that is not open.
s#'NOT \(' \. self::undecided_sql\(\$alias, \$measure\) \. '\)'#'NOT (' . self::open_sql(\$alias, \$measure) . ')'#;
