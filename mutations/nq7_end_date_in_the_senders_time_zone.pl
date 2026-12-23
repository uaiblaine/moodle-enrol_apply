# NQ7: the end date of a message is written in the current time zone.
s#userdate\(\$userenrolment->timeend, '', \$user->timezone\)#userdate(\$userenrolment->timeend)#;
