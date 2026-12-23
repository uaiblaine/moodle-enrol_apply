# NM8: with the lock store down every row of a batch waits in turn.
s#\$this->lockmissed \? 0 : self::DECISION_LOCK_TIMEOUT#self::DECISION_LOCK_TIMEOUT#;
