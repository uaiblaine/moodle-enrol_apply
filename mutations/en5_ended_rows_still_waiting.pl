# EN5: the wait of an application nobody can decide runs on.
s#WHEN \{\$inqueue\} THEN :\{\$now\}#WHEN 1 = 1 THEN :{\$now}#g;
