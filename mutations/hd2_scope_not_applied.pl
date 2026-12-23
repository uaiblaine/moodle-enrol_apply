# HD2: the scope narrows the table.
s#if \(\$scope === .awaiting.\) \{\n.*?\n        \}\n#// Scope dropped.\n#s;
