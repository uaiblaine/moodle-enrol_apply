# QL3: a decision never releases its lock.
s#(yield \$userenrolment;\n                \}\n            \} finally \{\n)                \$lock->release\(\);\n#${1}#;
