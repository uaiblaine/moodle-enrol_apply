# Fold the empty search as a press takes its focus.
s/press\.afterPress\(\(\) => closeSearch\(false\)\);/closeSearch(false);/;
