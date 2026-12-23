# FE2: the queue's own approval loses the message its decider has just typed.
s#if \(!approvalwrite::is_own\(\$userenrolmentid\)\) \{#if (true) {#;
