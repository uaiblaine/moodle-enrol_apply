# NQ2: a deferral or a cancellation sends its message from the decision.
s#        \$task = new \\enrol_apply\\task\\notify_decision\(\);\n.*?queue_adhoc_task\(\$task, true\);\n#        \$this->notify_decided_application((int) \$userenrolment->id, \$type, (int) \$userenrolment->timeend);\n#s;
