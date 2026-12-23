# KS19: the admission notice names the key group to every recipient, a mentor and a site-wide
# recipient with no claim on the course's groups included (it is judged by group_name_for(), as the choice is).
s#: \$this->group_name_for\(\$admission->grouprecord, \$coursecontext, \(int\) \$recipient->id\),#: format_string(\$admission->grouprecord->name ?? ''),#;
