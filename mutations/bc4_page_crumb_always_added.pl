# BC4: a page the navigation names gets a crumb of its own as well.
s/if \(\$active && \$active->action instanceof moodle_url && \$active->action->compare\(\$url, URL_MATCH_EXACT\)\) \{/if (false) {/;
