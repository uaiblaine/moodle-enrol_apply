# NM23: a type's own words for a missing answer win over the form's.
s/(&& !conditions::is_answered\(\$field, \$data\[\$element\]\))/&& !isset(\$errors[\$element])\n                $1/;
