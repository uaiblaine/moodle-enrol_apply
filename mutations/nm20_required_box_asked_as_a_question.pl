# NM20: a required checkbox left unticked asks for an answer, not for a tick.
s/=== 'checkbox'\n(\s+)\? get_string\('questionrequiredtick'/=== 'checkbox'\n$1? get_string('questionrequired'/;
