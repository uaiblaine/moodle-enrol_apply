# NQ3: an application decided before cron ran is announced as new.
s#: \\enrol_apply\\local\\queue::is_awaiting_decision\(\$userenrolment\);\n        if \(!\$stands\)#: true;\n        if (!\$stands)#;
