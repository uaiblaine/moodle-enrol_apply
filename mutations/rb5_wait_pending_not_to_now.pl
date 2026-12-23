# RB5: the wait of an open record is no longer measured to now.
s#WHEN \{\$inqueue\} THEN :\{\$now\} - \{\$alias\}\.timecreated END#WHEN {\$inqueue} THEN 0 END#g;
