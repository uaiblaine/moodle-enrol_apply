# NM9: each method of a selection has a plugin object of its own, which waits again.
s#(\$decided \+= self::decide\()\$plugin,#\$plugin = enrol_get_plugin('apply');\n            ${1}\$plugin,#;
