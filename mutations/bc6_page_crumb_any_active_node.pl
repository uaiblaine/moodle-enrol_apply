# BC6: an active node of another page stands for this one.
s/if \(\$active && \$active->action instanceof moodle_url && \$active->action->compare\(\$url, URL_MATCH_EXACT\)\) \{/if (\$active) {/;
