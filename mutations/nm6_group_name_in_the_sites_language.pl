# NM6: a group's name is formatted in the site's language, not its reader's.
s#(        )(return format_string\(\$group->name, true, \['context' => \$coursecontext, 'escape' => false\]\);)#${1}force_current_language('');\n${1}${2}#;
