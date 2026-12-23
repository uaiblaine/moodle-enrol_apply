# FE6: a role still held is forgotten, so the method's own is added beside it.
s#self::record_decided_role\(\$userenrolmentid, \$held \? \$role : 0\);#self::record_decided_role(\$userenrolmentid, 0);#;
