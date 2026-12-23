# SC12: the notice's recipient filter judges the applicant, not the recipient.
s#(\s+)\$groupid,\n(\s+)\(int\) \$user->id,\n(\s+)\\enrol_apply\\local\\groupscope::DECIDE,#$1\$groupid,\n$2(int) \$userenrolment->userid,\n$3\\enrol_apply\\local\\groupscope::DECIDE,#;
