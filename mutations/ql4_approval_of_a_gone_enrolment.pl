# QL4: an approval is completed for an enrolment removed while it was written.
s#if \(!\$DB->record_exists\('user_enrolments', \$active\)\) \{#if (false) {#;
