# NQ1: the applicant waits for every decider's message.
s#            \$task = new \\enrol_apply\\task\\notify_application\(\);\n.*?queue_adhoc_task\(\$task\);\n#            \$this->notify_new_application(\$submissionid);\n#s;
