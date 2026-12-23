# NM2: nothing in the custom data tells two messages of one application apart.
s#return sha1\(\\enrol_apply\\local\\submission::outcome_message\(\$userenrolmentid\)\);#return '';#;
