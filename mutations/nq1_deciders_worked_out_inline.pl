# NQ1: the applicant's request works out who decides and queues a task for each, under the submission locks.
s#            \$task = new \\enrol_apply\\task\\notify_application\(\);\n.*?queue_adhoc_task\(\$task\);\n#            \$this->notify_new_application(\$submissionid);\n#s;
