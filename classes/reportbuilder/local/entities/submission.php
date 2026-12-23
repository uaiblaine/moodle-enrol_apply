<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

namespace enrol_apply\reportbuilder\local\entities;

use core\lang_string;
use core_reportbuilder\local\entities\base;
use core_reportbuilder\local\filters\date;
use core_reportbuilder\local\filters\duration;
use core_reportbuilder\local\filters\select;
use core_reportbuilder\local\filters\text;
use core_reportbuilder\local\helpers\database;
use core_reportbuilder\local\report\column;
use core_reportbuilder\local\report\filter;
use enrol_apply\local\queue;
use enrol_apply\local\submission as submissionhelper;
use enrol_apply\reportbuilder\local\formatters\submission as formatter;

/**
 * The durable application record, as a Report Builder entity.
 *
 * initialise() is overridden to register every column and filter itself, rather than through
 * get_available_columns(), get_available_filters() and get_available_conditions(), which core's
 * base::initialise() drives. Core accepts either shape.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class submission extends base {
    /**
     * The database tables this entity uses.
     *
     * @return array Table names.
     */
    protected function get_default_tables(): array {
        return ['enrol_apply_submission', 'user_enrolments', 'groups'];
    }

    /**
     * The join onto the live enrolment the record was created for.
     *
     * LEFT, because the record outlives its user enrolment: cancellation and unenrolment delete
     * the enrolment while the record is kept, and an INNER join would drop exactly the rows the
     * outcome column exists to explain.
     *
     * Joined on userenrolmentid rather than on courseid + userid, which is not unique: an
     * applicant who was cancelled and applied again has two records for one course, and the
     * pair would attach the current enrolment to the earlier record too. A sequence never
     * recycles an id, so a stale one can only fail to match, which is the state the column
     * reports.
     *
     * @return string The join.
     */
    protected function enrolment_join(): string {
        $alias = $this->get_table_alias('enrol_apply_submission');
        $uealias = $this->get_table_alias('user_enrolments');

        return "LEFT JOIN {user_enrolments} {$uealias} ON {$uealias}.id = {$alias}.userenrolmentid";
    }

    /**
     * The join onto the group whose enrolment key the applicant presented.
     *
     * LEFT, because most records carry no key, and a key group can be deleted after the fact
     * while the record keeps its id.
     *
     * @return string The join.
     */
    protected function key_group_join(): string {
        $alias = $this->get_table_alias('enrol_apply_submission');
        $galias = $this->get_table_alias('groups');

        return "LEFT JOIN {groups} {$galias} ON {$galias}.id = {$alias}.keygroupid";
    }

    /**
     * The join onto the group the applicant chose (C-D4).
     *
     * LEFT, because most records carry no choice, and a chosen group can be deleted after the fact
     * while the record keeps its id. The alias is the entity's groups alias with a suffix: the key
     * group's join holds that alias already, and a generated alias ends in digits, so the suffixed
     * one cannot meet another.
     *
     * @return string The join.
     */
    protected function chosen_group_join(): string {
        $alias = $this->get_table_alias('enrol_apply_submission');
        $calias = $this->get_table_alias('groups') . 'chosen';

        return "LEFT JOIN {groups} {$calias} ON {$calias}.id = {$alias}.chosengroupid";
    }

    /**
     * The alias of the user who took the record's last decision.
     *
     * The entity's own, not a user entity's: the course report and the datasource add user
     * entities of their own, under generated aliases, and the "Decided" cell must not depend on
     * which of them a report carries. Suffixed like the chosen group's alias, so it cannot meet a
     * generated one.
     *
     * @return string The alias.
     */
    protected function decider_alias(): string {
        return $this->get_table_alias('enrol_apply_submission') . 'decider';
    }

    /**
     * The join onto the user who took the record's last decision.
     *
     * LEFT, because an undecided record carries decidedby = 0, and so does a decided one whose
     * decider has been deleted since (submission::pseudonymise_user()).
     *
     * @return string The join.
     */
    protected function decider_join(): string {
        $alias = $this->get_table_alias('enrol_apply_submission');
        $dalias = $this->decider_alias();

        return "LEFT JOIN {user} {$dalias} ON {$dalias}.id = {$alias}.decidedby";
    }

    /**
     * SQL giving how many seconds a record waited for a first response: to its first decision, to
     * its last one on a record decided before the first was recorded, or to now while it has none
     * and somebody can still decide it. NULL for one that ended undecided: it waits for nobody, and
     * an average leaves it out. Whatever uses it adds {@see enrolment_join()}, as a subquery here
     * would sit inside that average.
     *
     * A deferral is a response and a re-decision is not slowness (AR-D4), so a record deferred
     * and approved later waited as long as it took to defer it; {@see resolution_sql()} measures
     * the other wait.
     *
     * Plain integer arithmetic in a CASE, which every supported database runs alike. "Now" is
     * core's clock, read once per call and bound as a parameter, so a test can freeze it and the
     * value is the same across the rows of one page. Each call has its own parameter name: the
     * column, its sort and the filter each carry one, and a report may hold the filter as a
     * condition too.
     *
     * @return array The SQL and its parameters.
     */
    protected function wait_sql(): array {
        $alias = $this->get_table_alias('enrol_apply_submission');
        $now = database::generate_param_name();
        $inqueue = queue::awaiting_decision_condition($this->get_table_alias('user_enrolments'));
        $first = $this->first_response_ready()
            ? "WHEN {$alias}.timefirstdecided > 0 THEN {$alias}.timefirstdecided - {$alias}.timecreated"
            : '';

        return [
            "CASE {$first}
                  WHEN {$alias}.timedecided > 0 THEN {$alias}.timedecided - {$alias}.timecreated
                  WHEN {$inqueue} THEN :{$now} - {$alias}.timecreated END",
            [$now => \core\di::get(\core\clock::class)->time()],
        ];
    }

    /**
     * SQL giving how many seconds a record waited for a resolution: to the decision that settled
     * it (an approval or a cancellation, the last one when there were several), or to now while
     * it is pending or deferred and still in the queue; NULL for one that ended without either. It
     * needs {@see enrolment_join()} too.
     *
     * The clock and the parameter naming as {@see wait_sql()} has them.
     *
     * @return array The SQL and its parameters.
     */
    protected function resolution_sql(): array {
        $alias = $this->get_table_alias('enrol_apply_submission');
        $now = database::generate_param_name();
        $inqueue = queue::awaiting_decision_condition($this->get_table_alias('user_enrolments'));
        // Class constants, integers: interpolated rather than bound, so the expression stays one parameter.
        $settled = submissionhelper::STATUS_APPROVED . ', ' . submissionhelper::STATUS_CANCELLED;

        return [
            "CASE WHEN {$alias}.status IN ({$settled}) AND {$alias}.timedecided > 0
                  THEN {$alias}.timedecided - {$alias}.timecreated
                  WHEN {$inqueue} THEN :{$now} - {$alias}.timecreated END",
            [$now => \core\di::get(\core\clock::class)->time()],
        ];
    }

    /**
     * Whether the first decision's column exists yet ({@see \enrol_apply_plugin::first_response_schema_ready()}).
     *
     * @return bool True once the upgrade that adds it has run.
     */
    protected function first_response_ready(): bool {
        return enrol_get_plugin('apply')->first_response_schema_ready();
    }

    /**
     * The entity's title, as shown when picking columns.
     *
     * @return lang_string The title.
     */
    protected function get_default_entity_title(): lang_string {
        return new lang_string('entity:submission', 'enrol_apply');
    }

    /**
     * Register every column, filter and condition this entity offers.
     *
     * Each filter is registered as a condition as well, so a custom report can fix a question
     * ("every pending application on the site") rather than merely offer a control. Core's own
     * course entity registers the same object as both. A system report never reads conditions,
     * so this is inert for the course report.
     *
     * @return base This entity.
     */
    public function initialise(): base {
        foreach ($this->get_all_columns() as $column) {
            $this->add_column($column);
        }
        foreach ($this->get_all_filters() as $filter) {
            $this->add_filter($filter);
            $this->add_condition($filter);
        }

        return $this;
    }

    /**
     * The columns this entity offers.
     *
     * @return column[] The columns.
     */
    protected function get_all_columns(): array {
        $alias = $this->get_table_alias('enrol_apply_submission');
        $columns = [];

        /* The plugin's own status vocabulary, never core's enrolment status: core's labels
           (core_user\output\status_field: 0 active, 1 suspended, 2 not current) would mislabel
           every submission status, and core_course's enrolment formatter is deprecated from
           Moodle 5.2. */
        $columns[] = (new column(
            'status',
            new lang_string('submissionstatus', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->set_type(column::TYPE_INTEGER)
            ->add_field("{$alias}.status")
            ->set_is_sortable(true)
            ->add_callback([formatter::class, 'status']);

        $columns[] = (new column(
            'timecreated',
            new lang_string('submissiontimecreated', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->set_type(column::TYPE_TIMESTAMP)
            ->add_field("{$alias}.timecreated")
            ->set_is_sortable(true)
            ->add_callback([formatter::class, 'shortdate']);

        $columns[] = (new column(
            'timedecided',
            new lang_string('submissiontimedecided', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->set_type(column::TYPE_TIMESTAMP)
            ->add_field("{$alias}.timedecided")
            ->set_is_sortable(true)
            // An undecided record carries 0, which userdate() would render as 1970.
            ->add_callback([formatter::class, 'timeornever']);

        /* The first decision's date, apart from the last one's (AR-D4). Offered once the column
           exists; a record decided before it carries 0 and reads as never, which is what the
           record knows. */
        if ($this->first_response_ready()) {
            $columns[] = (new column(
                'timefirstdecided',
                new lang_string('submissiontimefirstdecided', 'enrol_apply'),
                $this->get_entity_name()
            ))
                ->add_joins($this->get_joins())
                ->set_type(column::TYPE_TIMESTAMP)
                ->add_field("{$alias}.timefirstdecided")
                ->set_is_sortable(true)
                ->add_callback([formatter::class, 'timeornever']);
        }

        $columns[] = (new column(
            'comment',
            new lang_string('applycomment', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->set_type(column::TYPE_LONGTEXT)
            ->add_field("{$alias}.comment", 'submissioncomment')
            ->set_is_sortable(false)
            // Same literal newlines and the same CSS as the snapshot; see the formatter.
            ->add_attributes(['class' => 'enrol_apply-linebreaks'])
            ->add_callback([formatter::class, 'plaintext']);

        /* The decider's note, rendered exactly like the applicant's comment beside it.

           No capability of its own: the site-wide datasource shares this entity and has no
           per-reader gate (see its class docblock), so the note gets the same exposure as the
           applicant's comment, which has the stronger claim to protection of the two. Only the
           snapshot, different in kind, is gated separately by each report. */
        $columns[] = (new column(
            'decisionnote',
            new lang_string('decisionnote', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->set_type(column::TYPE_LONGTEXT)
            ->add_field("{$alias}.decisionnote", 'submissiondecisionnote')
            ->set_is_sortable(false)
            ->add_attributes(['class' => 'enrol_apply-linebreaks'])
            ->add_callback([formatter::class, 'plaintext']);

        $uealias = $this->get_table_alias('user_enrolments');

        /* What the enrolment is doing now, which the stored status cannot say: the record holds
           the last decision this plugin took, while the participants page, course reset, user
           deletion and the expiry sweep change the enrolment and leave the record alone.

           It exists beside the outcome column because it is sortable: the outcome is computed in
           a display callback, which SQL sorting and filtering never reach. */
        $columns[] = (new column(
            'enrolment',
            new lang_string('submissionenrolment', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->add_join($this->enrolment_join())
            ->set_type(column::TYPE_TEXT)
            ->add_field("{$uealias}.status", 'liveenrolstatus')
            ->add_field("{$alias}.userenrolmentid", 'liveueid')
            ->set_is_sortable(true)
            ->add_callback([formatter::class, 'enrolment']);

        /* "What happened to this application", derived from the stored decision and the live
           enrolment with no new storage, drawn as a status label with the record's own decision
           under it where the enrolment has moved since; see formatter::outcome_label() and
           docs/design/audit-trail-analysis.md.

           Not sortable and no filter: the value is computed in a callback, so a sort would order
           by the first field and a filter would never reach it. The status and enrolment columns
           are the sortable, filterable primitives. */
        $columns[] = (new column(
            'outcome',
            new lang_string('submissionoutcome', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->add_join($this->enrolment_join())
            ->set_type(column::TYPE_TEXT)
            ->add_field("{$alias}.status", 'outcomerecordstatus')
            ->add_field("{$uealias}.status", 'outcomeenrolstatus')
            ->add_field("{$uealias}.timeend", 'outcomeenroltimeend')
            ->add_field("{$alias}.userenrolmentid", 'outcomeueid')
            ->add_field("{$alias}.keyoutcome", 'outcomekeyoutcome')
            ->add_field("{$alias}.userid", 'outcomeapplicant')
            ->add_field("{$alias}.decidedby", 'outcomedecidedby')
            ->set_is_sortable(false)
            // The record's line goes under the label on a newline, which this class draws.
            ->add_attributes(['class' => 'enrol_apply-linebreaks'])
            ->add_callback([formatter::class, 'outcome_label']);

        /* How long the application waited for a first response (wait_sql()), with the
           resolution under it when the two differ, a deferral's open wait, or a note that a
           record older than the first decision's column was measured to its last decision. SQL,
           so it sorts and filters, and a custom report can average it. */
        [$waitsql, $waitparams] = $this->wait_sql();
        [$resolutionsql, $resolutionparams] = $this->resolution_sql();
        $wait = (new column(
            'waittime',
            new lang_string('waittime', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->add_join($this->enrolment_join())
            ->set_type(column::TYPE_INTEGER)
            ->add_field($waitsql, 'waittime', $waitparams)
            ->add_field("{$alias}.timedecided", 'waitdecided')
            ->add_field("{$alias}.status", 'waitstatus')
            ->add_field("{$alias}.keyoutcome", 'waitkeyoutcome')
            ->add_field("{$alias}.userid", 'waitapplicant')
            ->add_field("{$alias}.decidedby", 'waitdecidedby')
            ->add_field($resolutionsql, 'waitresolution', $resolutionparams);
        if ($this->first_response_ready()) {
            $wait->add_field("{$alias}.timefirstdecided", 'waitfirst');
        }
        $columns[] = $wait
            ->set_is_sortable(true, ['waittime'])
            ->add_attributes(['class' => 'enrol_apply-linebreaks'])
            ->add_callback([formatter::class, 'wait']);

        /* How long the application waited for a resolution (resolution_sql()): a deferred one is
           still open. For a custom report that measures turnaround to the settling decision. */
        [$resolutionsql, $resolutionparams] = $this->resolution_sql();
        $columns[] = (new column(
            'resolutiontime',
            new lang_string('resolutiontime', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->add_join($this->enrolment_join())
            ->set_type(column::TYPE_INTEGER)
            ->add_field($resolutionsql, 'resolutiontime', $resolutionparams)
            ->add_field("{$alias}.status", 'resolutionstatus')
            ->add_field("{$alias}.keyoutcome", 'resolutionkeyoutcome')
            ->add_field("{$alias}.userid", 'resolutionapplicant')
            ->add_field("{$alias}.decidedby", 'resolutiondecidedby')
            ->set_is_sortable(true, ['resolutiontime'])
            ->add_callback([formatter::class, 'resolution']);

        /* The decision in one cell: the date and, under it, who took it, or the key that admitted
           the applicant (formatter::decided()). The decider's name comes from a join of this
           entity's own, so the column needs no user entity beside it. Sorted by the date.
           No aggregation: the cell names the key's group, which formatter::key_group() withholds
           from a reader who may not see it, and a grouped report would count those rows anyway
           (see the snapshot column below). */
        $galias = $this->get_table_alias('groups');
        $deciderselects = [];
        foreach (\core_user\fields::get_name_fields() as $field) {
            $deciderselects["{$this->decider_alias()}.{$field}"] = 'decider' . $field;
        }
        $decided = (new column(
            'decided',
            new lang_string('decided', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->add_join($this->decider_join())
            ->add_join($this->key_group_join())
            ->set_type(column::TYPE_TIMESTAMP)
            ->add_field("{$alias}.timedecided", 'decidedtime')
            ->add_field("{$alias}.status", 'decidedstatus')
            ->add_field("{$alias}.keyoutcome", 'decidedkeyoutcome')
            ->add_field("{$alias}.userid", 'decidedapplicant')
            ->add_field("{$alias}.decidedby", 'decidedby')
            ->add_field("{$this->decider_alias()}.id", 'deciderid')
            ->add_field("{$galias}.name", 'decidedkeygroupname')
            ->add_field("{$alias}.keygroupid", 'decidedkeygroupid')
            ->add_field("{$galias}.courseid", 'decidedkeygroupcourseid')
            ->add_field("{$galias}.visibility", 'decidedkeygroupvisibility');
        foreach ($deciderselects as $field => $fieldalias) {
            $decided->add_field($field, $fieldalias);
        }
        $columns[] = $decided
            ->set_is_sortable(true, ["{$alias}.timedecided"])
            ->set_disabled_aggregation_all()
            ->add_attributes(['class' => 'enrol_apply-linebreaks'])
            ->add_callback([formatter::class, 'decided']);

        /* How the application was admitted, from the record: through review, or by a group key,
           with what a valid key that could not admit ran into. Sortable and filterable, because
           it is a stored column and a plain vocabulary, unlike the outcome above. */
        $columns[] = (new column(
            'admissionroute',
            new lang_string('admissionroute', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->set_type(column::TYPE_INTEGER)
            ->add_field("{$alias}.keyoutcome")
            ->set_is_sortable(true)
            ->add_callback([formatter::class, 'admission_route']);

        /* The group whose key was presented, named only to a reader who may see it
           (formatter::key_group()), so the column carries the group's visibility and course and
           is not sortable: sorting by the name would place a withheld cell among the names it
           sits between. */
        $columns[] = (new column(
            'keygroup',
            new lang_string('keygroup', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->add_join($this->key_group_join())
            ->set_type(column::TYPE_TEXT)
            ->add_field("{$galias}.name", 'keygroupname')
            ->add_field("{$alias}.keygroupid", 'keygroupid')
            ->add_field("{$alias}.keyoutcome", 'keygroupoutcome')
            ->add_field("{$galias}.courseid", 'keygroupcourseid')
            ->add_field("{$galias}.visibility", 'keygroupvisibility')
            ->set_is_sortable(false)
            ->set_disabled_aggregation_all()
            ->add_callback([formatter::class, 'key_group']);

        /* The group the applicant chose (C-D4), a column of its own beside the key's rather than a
           second meaning of it: the record keeps "proved membership with a key" apart from "asked
           for a group", and the admission route column beside them already says which route ran.
           Named only to a reader who may see the group (formatter::chosen_group()), so not
           sortable, for the key group's reason. Offered only once the upgrade that adds the column
           has run: a node serving this code before it (a rolling deploy) would otherwise break the
           whole report on a missing column. */
        if (\enrol_apply\local\instanceoptions::schema_ready()) {
            $calias = $this->get_table_alias('groups') . 'chosen';
            $columns[] = (new column(
                'chosengroup',
                new lang_string('chosengroupcolumn', 'enrol_apply'),
                $this->get_entity_name()
            ))
                ->add_joins($this->get_joins())
                ->add_join($this->chosen_group_join())
                ->set_type(column::TYPE_TEXT)
                ->add_field("{$calias}.name", 'chosengroupname')
                ->add_field("{$alias}.chosengroupid", 'chosengroupid')
                ->add_field("{$calias}.courseid", 'chosengroupcourseid')
                ->add_field("{$calias}.visibility", 'chosengroupvisibility')
                ->set_is_sortable(false)
                ->set_disabled_aggregation_all()
                ->add_callback([formatter::class, 'chosen_group']);
        }

        /* The groups the last approval left the applicant in (joinedgroups, V-D10), named only to
           a reader who may see each one (formatter::joined_groups()). Not sortable and no filter
           in the entity, for the key group's reason: sorting by names would place withheld cells
           among them. The course report adds a group filter of its own, offered per reader; the
           custom-report source gets none (V-D11). Read from one aggregating subquery, so a page
           of rows costs no query per cell. */
        $columns[] = (new column(
            'joinedgroups',
            new lang_string('joinedgroups', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->set_type(column::TYPE_TEXT)
            ->add_field(submissionhelper::joined_groups_sql($alias), 'joinedgroups')
            ->set_is_sortable(false)
            ->set_disabled_aggregation_all()
            ->add_callback([formatter::class, 'joined_groups']);

        /* The group, once: the key's or the chosen one, then the groups the approval joined
           (formatter::group()), each named through its own column's visibility rule. Neither
           sortable nor aggregatable, for the reasons the three group columns above give. The
           chosen group's fields only once the upgrade adding them has run, as for the chosen
           group's column. */
        $group = (new column(
            'group',
            new lang_string('reportgroupcolumn', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->add_join($this->key_group_join())
            ->set_type(column::TYPE_TEXT)
            ->add_field("{$galias}.name", 'groupkeyname')
            ->add_field("{$alias}.keyoutcome", 'groupkeyoutcome')
            ->add_field("{$alias}.keygroupid", 'groupkeyid')
            ->add_field("{$galias}.courseid", 'groupkeycourseid')
            ->add_field("{$galias}.visibility", 'groupkeyvisibility');
        $chosenready = \enrol_apply\local\instanceoptions::schema_ready();
        if ($chosenready) {
            $chosenalias = $this->get_table_alias('groups') . 'chosen';
            $group->add_join($this->chosen_group_join())
                ->add_field("{$chosenalias}.name", 'groupchosenname')
                ->add_field("{$alias}.chosengroupid", 'groupchosenid')
                ->add_field("{$chosenalias}.courseid", 'groupchosencourseid')
                ->add_field("{$chosenalias}.visibility", 'groupchosenvisibility');
        }
        $columns[] = $group
            ->add_field(submissionhelper::joined_groups_sql($alias), 'groupjoined')
            ->set_is_sortable(false)
            ->set_disabled_aggregation_all()
            ->add_attributes(['class' => 'enrol_apply-linebreaks'])
            ->add_callback([formatter::class, 'group']);

        /* The frozen snapshot, as one long-text column that is neither sortable nor filterable.
           Built from the record's rows in SQL (submission::aggregate_sql()), because a display
           callback sees one row and could only read them with a query per row.
           A display callback is a sound place to mask values here only while no SQL path lets a
           reader recover a hidden one by filtering or sorting on it, and none does: this column
           and the three group columns above have no filter and are not sortable.
           set_disabled_aggregation_all() on all four closes the third path, because a Count or a
           Count distinct over them would see rows whatever the callback masks, and a grouped
           report would then count the withheld ones. What aggregation cannot reach is an ungrouped
           masked column beside a Count of another one: it still yields one blank row per hidden
           group, and the report's audience is the control there (see the datasource).
           test_the_snapshot_column_has_no_filter_and_is_not_sortable holds the first two
           preconditions and test_masked_columns_offer_no_aggregation the third; if either fails,
           the masking is unsound.
           The callback is registered with no argument, which formatter::snapshot() answers with
           the name parts alone - the restrictive default any report reusing this entity
           inherits until it calls set_callback() with a context-based decision.
           test_an_entity_column_used_without_the_report_shows_names_only pins it. */
        $columns[] = (new column(
            'snapshot',
            new lang_string('submissionsnapshot', 'enrol_apply'),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->set_type(column::TYPE_LONGTEXT)
            ->add_field(submissionhelper::aggregate_sql("{$alias}.id"), 'snapshot')
            ->set_is_sortable(false)
            ->set_disabled_aggregation_all()
            /* The pairs are separated by a literal newline, which this class makes CSS draw;
               markup would corrupt the download (see formatter::snapshot()). */
            ->add_attributes(['class' => 'enrol_apply-linebreaks'])
            ->add_callback([formatter::class, 'snapshot']);

        return $columns;
    }

    /**
     * SQL giving the frozen value one record holds for one question, or null when it has none.
     *
     * A correlated scalar subquery rather than a join: a join per question would need the key in
     * the join text, which Report Builder joins cannot carry as a parameter, and a scalar
     * subquery cannot multiply the row. It is a scalar because enrol_apply_answer is unique on
     * (submissionid, fieldkey).
     *
     * @param string $key Field key, bound as a parameter.
     * @return array The SQL and its parameters.
     */
    protected function answer_sql(string $key): array {
        $alias = $this->get_table_alias('enrol_apply_submission');
        $param = database::generate_param_name();

        return [
            "(SELECT eaans.value
                FROM {" . submissionhelper::ANSWER_TABLE . "} eaans
               WHERE eaans.submissionid = {$alias}.id AND eaans.fieldkey = :{$param})",
            [$param => $key],
        ];
    }

    /**
     * A column showing one question's frozen answer, sortable, named after the field key.
     *
     * Not registered by this entity: which questions exist depends on the report (one course's
     * instances, or the site's shared fields), and so does who may see them. The caller decides
     * both and adds what it builds.
     *
     * The header is the question's CURRENT name, while each cell holds the value frozen with the
     * record. A column spans every record and has one header, and the name the reader manages
     * today is how they find the column; the question each record was actually asked stays in its
     * snapshot, beside its own frozen label.
     *
     * @param string $key Field key: s_column, c_profilefieldid or a_customfieldid.
     * @param string $title The question's current name, plain spelling.
     * @return column The column.
     */
    public function answer_column(string $key, string $title): column {
        [$sql, $params] = $this->answer_sql($key);

        return (new column(
            $key,
            new lang_string('customfieldcolumn', 'core_reportbuilder', $title),
            $this->get_entity_name()
        ))
            ->add_joins($this->get_joins())
            ->set_type(column::TYPE_TEXT)
            ->add_field($sql, 'answer', $params)
            ->set_is_sortable(true)
            ->add_attributes(['class' => 'enrol_apply-linebreaks'])
            ->add_callback([formatter::class, 'plaintext']);
    }

    /**
     * A text filter on one question's frozen answer, for the column answer_column() builds.
     *
     * A new object per call, with its own parameter, so the same question can be both a filter
     * and a condition of one report.
     *
     * @param string $key Field key.
     * @param string $title The question's current name, plain spelling.
     * @return filter The filter.
     */
    public function answer_filter(string $key, string $title): filter {
        [$sql, $params] = $this->answer_sql($key);

        return (new filter(
            text::class,
            $key,
            new lang_string('customfieldcolumn', 'core_reportbuilder', $title),
            $this->get_entity_name(),
            $sql,
            $params
        ))
            ->add_joins($this->get_joins());
    }

    /**
     * The filters this entity offers.
     *
     * The snapshot deliberately has none; see get_all_columns().
     *
     * @return filter[] The filters.
     */
    protected function get_all_filters(): array {
        $alias = $this->get_table_alias('enrol_apply_submission');
        $filters = [];

        /* Four options, not a boolean: this is enrol_apply_submission.status (the
           submission::STATUS_* values), not user_enrolments.status. A boolean_select compiles to
           "= 1" or "= 0" and would make waiting and cancelled records unfindable. */
        $filters[] = (new filter(
            select::class,
            'status',
            new lang_string('submissionstatus', 'enrol_apply'),
            $this->get_entity_name(),
            "{$alias}.status"
        ))
            ->add_joins($this->get_joins())
            ->set_options([
                submissionhelper::STATUS_PENDING => new lang_string('submissionstatuspending', 'enrol_apply'),
                submissionhelper::STATUS_APPROVED => new lang_string('submissionstatusapproved', 'enrol_apply'),
                submissionhelper::STATUS_WAITING => new lang_string('submissionstatuswaiting', 'enrol_apply'),
                submissionhelper::STATUS_CANCELLED => new lang_string('submissionstatuscancelled', 'enrol_apply'),
            ]);

        $filters[] = (new filter(
            date::class,
            'timecreated',
            new lang_string('submissiontimecreated', 'enrol_apply'),
            $this->get_entity_name(),
            "{$alias}.timecreated"
        ))
            ->add_joins($this->get_joins())
            ->set_limited_operators([
                date::DATE_ANY,
                date::DATE_RANGE,
                date::DATE_PREVIOUS,
                date::DATE_CURRENT,
            ]);

        /* DATE_EMPTY is offered here and nowhere else: an undecided record carries
           timedecided = 0, so "never decided" is a question a manager actually asks. */
        $filters[] = (new filter(
            date::class,
            'timedecided',
            new lang_string('submissiontimedecided', 'enrol_apply'),
            $this->get_entity_name(),
            "{$alias}.timedecided"
        ))
            ->add_joins($this->get_joins())
            ->set_limited_operators([
                date::DATE_ANY,
                date::DATE_EMPTY,
                date::DATE_NOT_EMPTY,
                date::DATE_RANGE,
            ]);

        if ($this->first_response_ready()) {
            $filters[] = (new filter(
                date::class,
                'timefirstdecided',
                new lang_string('submissiontimefirstdecided', 'enrol_apply'),
                $this->get_entity_name(),
                "{$alias}.timefirstdecided"
            ))
                ->add_joins($this->get_joins())
                ->set_limited_operators([
                    date::DATE_ANY,
                    date::DATE_EMPTY,
                    date::DATE_NOT_EMPTY,
                    date::DATE_RANGE,
                ]);
        }

        /* "Waited more than N days": core's duration filter over the column's own expression, so
           the filter and the sort agree on every row, the open ones included. */
        [$waitsql, $waitparams] = $this->wait_sql();
        $filters[] = (new filter(
            duration::class,
            'waittime',
            new lang_string('waittime', 'enrol_apply'),
            $this->get_entity_name(),
            $waitsql,
            $waitparams
        ))
            ->add_joins($this->get_joins())
            ->add_join($this->enrolment_join());

        [$resolutionsql, $resolutionparams] = $this->resolution_sql();
        $filters[] = (new filter(
            duration::class,
            'resolutiontime',
            new lang_string('resolutiontime', 'enrol_apply'),
            $this->get_entity_name(),
            $resolutionsql,
            $resolutionparams
        ))
            ->add_joins($this->get_joins())
            ->add_join($this->enrolment_join());

        $filters[] = (new filter(
            text::class,
            'comment',
            new lang_string('applycomment', 'enrol_apply'),
            $this->get_entity_name(),
            "{$alias}.comment"
        ))
            ->add_joins($this->get_joins());

        /* A text filter, not a select, because the note is free text: the reasons it records
           (waiting for a place, waiting for something to be validated) are too thin a
           distinction to freeze into a coded column. */
        $filters[] = (new filter(
            text::class,
            'decisionnote',
            new lang_string('decisionnote', 'enrol_apply'),
            $this->get_entity_name(),
            "{$alias}.decisionnote"
        ))
            ->add_joins($this->get_joins());

        $filters[] = (new filter(
            select::class,
            'admissionroute',
            new lang_string('admissionroute', 'enrol_apply'),
            $this->get_entity_name(),
            "{$alias}.keyoutcome"
        ))
            ->add_joins($this->get_joins())
            ->set_options([
                submissionhelper::KEY_NONE => new lang_string('admissionroutereview', 'enrol_apply'),
                submissionhelper::KEY_ADMITTED => new lang_string('keyoutcomeadmitted', 'enrol_apply'),
                submissionhelper::KEY_NO_PLACE => new lang_string('keyoutcomenoplace', 'enrol_apply'),
                submissionhelper::KEY_GROUP_FULL => new lang_string('keyoutcomegroupfull', 'enrol_apply'),
                submissionhelper::KEY_SEAT_UNCONFIRMED => new lang_string('keyoutcomeseatunconfirmed', 'enrol_apply'),
                submissionhelper::KEY_FOR_REVIEW => new lang_string('keyoutcomeforreview', 'enrol_apply'),
            ]);

        return $filters;
    }
}
