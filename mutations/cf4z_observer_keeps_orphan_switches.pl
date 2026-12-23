# CF4Z: the course_deleted sweep leaves the switches of the shared categories a disabled plugin's method used.
s{\$DB->delete_records_select\(\n\s*'customfield_shared',\n[^;]*\);}{}s;
