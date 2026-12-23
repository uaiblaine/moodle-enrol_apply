# NM10: the participants page counts an application a colleague is deciding as its own, or as unchanged.
s#\$reached = array_diff\(\$candidates, \$busy\);#\$reached = \$candidates;#;
