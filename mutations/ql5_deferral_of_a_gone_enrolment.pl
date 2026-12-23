# QL5: a deferral is recorded for an enrolment removed while it was written.
s#if \(!\$DB->record_exists\('user_enrolments', \['id' => \$userenrolment->id, 'status' => ENROL_APPLY_USER_WAIT\]\)\) \{#if (false) {#;
