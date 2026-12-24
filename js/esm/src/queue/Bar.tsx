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

/**
 * The queue's filter bar: the kit's bar with the queue's facts and nouns.
 *
 * The scope is All, Pending or Deferred. Filters draws the facets the rows answer counts (group, how
 * the group was named, waited more than, applied before; on the site-wide queue the course and the
 * category, each searched and capped with a note of what was left out, the method once a course with two
 * is chosen, and with or without a group) and the identity fields the reader may filter
 * by from a list, which the service does not count; the text fields and the dates are set in the
 * table view, which the panel's note links, and show here as chips that remove them. Columns starts
 * with the three sets (CQ-D7). View is Automatic, Table or Cards, and the table view; the site-wide queue
 * adds "By course" (SQ-D9), whose body the queue view draws itself: while it is shown Columns is left out and
 * the count states the enrolment methods, while the panel's "Show" still states the applications the filters
 * list. No Download (CQ-D11): "Open the report" ends the chips' row for a reader the report admits.
 *
 * @module     enrol_apply/queue/Bar
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {ReactElement} from 'react';
import {barColumns, barView, facetChanges, singleValues} from '../datareport/barprops';
import {FilterBar, fill, fillCount, fillObject, num} from '../kit';
import type {BarAssets, BarCount, Chip, Facet as BarFacet, ViewChoice} from '../kit';
import type {Column, Facet, Preset, Query, RowsAnswer, Scope, ViewMode} from './types';

/** The group filter's value for every group, explicitly (groupfilter::ANY). */
export const ANY_GROUP = 'all';

/** The group filter's name (groupfilter::NAME). */
export const GROUP = 'group';

type BarProps = {
    labels: Record<string, string>,
    assets: BarAssets,
    narrow: boolean,
    query: Query,
    rows: RowsAnswer | null,
    columns: Column[],
    presets: Preset[],
    usedefault: boolean,
    haswidths: boolean,
    view: ViewMode,
    /** The caller's own views after the built-in ones: "By course" on the site-wide queue, none elsewhere. */
    extraViews: ViewChoice[],
    /** The "By course" view's methods while it is shown (null while they load), undefined while the list is. */
    methods?: number | null,
    search: string,
    searchmin: number,
    searching: boolean,
    tableurl: string,
    reporturl: string,
    onScope: (scope: Scope) => void,
    onSearch: (text: string) => void,
    onFilter: (name: string, value: string) => void,
    onClearFilters: () => void,
    onClearAll: () => void,
    onColumn: (key: string, on: boolean) => void,
    onPreset: (preset: Preset) => void,
    onDefaultColumns: () => void,
    onResetWidths: () => void,
    onView: (view: ViewMode | string) => void,
};

/**
 * A Columns set's name, by the literal key of each (a label is never looked up by a computed name).
 *
 * @param {object} labels The strings.
 * @param {string} name The set's name (queueengine::PRESETS).
 * @returns {string} Its label.
 */
const presetLabel = (labels: Record<string, string>, name: string): string => {
    switch (name) {
        case 'everything':
            return labels.preseteverything;
        case 'glance':
            return labels.presetglance;
        case 'answers':
            return labels.presetanswers;
        default:
            return name;
    }
};

/**
 * A searched facet's search label and no-match line, by the literal keys of each facet's.
 *
 * @param {object} labels The strings.
 * @param {string} name The facet's name.
 * @returns {object} The label (with the options' count as {$a}) and the no-match line.
 */
const finder = (labels: Record<string, string>, name: string): {label: string, nomatch: string} => {
    switch (name) {
        case 'course':
            return {label: labels.searchcourses, nomatch: labels.nocoursematch};
        case 'category':
            return {label: labels.searchcategories, nomatch: labels.nocategorymatch};
        default:
            return {label: labels.searchgroups, nomatch: labels.nogroupmatch};
    }
};

/**
 * The line under a capped facet (SQ-D6): how many options the server left out, and for the courses that
 * the bar's search finds a course by its name.
 *
 * @param {object} labels The strings.
 * @param {object} facet The facet as the rows answer counts it.
 * @returns {string} The line, '' when nothing was left out.
 */
const omittedNote = (labels: Record<string, string>, facet: Facet): string => {
    if (facet.omitted <= 0) {
        return '';
    }

    return fill(facet.name === 'category' ? labels.omittedcategories : labels.omittedcourses, num(facet.omitted));
};

/**
 * The panel's facets: the counted ones, then the identity fields offered as a list, uncounted.
 *
 * @param {object} labels The strings.
 * @param {object} rows The rows answer.
 * @returns {Array} The facets.
 */
const facets = (labels: Record<string, string>, rows: RowsAnswer): BarFacet[] => [
    ...rows.facets.map((facet): BarFacet => ({
        key: facet.name,
        label: facet.title,
        kind: 'single',
        options: facet.options,
        find: finder(labels, facet.name),
        note: omittedNote(labels, facet),
        // The search names every option the facet has, the ones the cap left out included.
        total: facet.options.length + Math.max(0, facet.omitted),
    })),
    ...rows.fieldfilters.filter((field) => field.control === 'select').map((field): BarFacet => ({
        key: field.name,
        label: field.title,
        kind: 'single',
        options: field.options,
        find: finder(labels, ''),
    })),
];

/**
 * What the panel and its chips say is in force: what is asked now, where the panel offers it or the server applied it.
 *
 * A value the server refused (one an address was forged with) is neither, and "every group" is the panel's "Any".
 *
 * @param {object} query What is asked.
 * @param {object} rows The rows answer.
 * @param {Array} offered The panel's facets.
 * @returns {Array} Each facet's key and value.
 */
const inForce = (query: Query, rows: RowsAnswer, offered: BarFacet[]): [string, string][] =>
    offered.map((facet): [string, string] => {
        const value = query.filters[facet.key] ?? '';
        const known = facet.options.some((option) => option.value === value)
            || rows.filters.some((filter) => filter.name === facet.key && filter.value === value);

        return [facet.key, known && !(facet.key === GROUP && value === ANY_GROUP) ? value : ''];
    });

/**
 * What a filter the panel does not draw reads as on its chip: its heading and its value.
 *
 * @param {object} labels The strings.
 * @param {object} rows The rows answer.
 * @param {string} name The filter's name.
 * @returns {string} The heading.
 */
const chipTitle = (labels: Record<string, string>, rows: RowsAnswer, name: string): string => {
    if (name === 'appliedfrom') {
        return labels.appliedfrom;
    }
    if (name === 'appliedto') {
        return labels.appliedto;
    }

    return rows.fieldfilters.find((entry) => entry.name === name)?.title ?? name;
};

/**
 * The count: the applications, or the enrolment methods while the "By course" view is shown.
 *
 * @param {object} props The bar's props.
 * @returns {object} The bar's count, whose total is always the applications the filters list.
 */
const count = ({labels, rows, methods, narrow}: BarProps): BarCount => {
    const total = rows === null ? null : rows.total;
    if (methods === undefined) {
        return {total};
    }
    if (methods === null) {
        return {total, text: ''};
    }
    const sentence = fillCount(labels, 'methods', methods);

    return {total, text: narrow ? num(methods) : sentence, spoken: sentence};
};

/**
 * The bar.
 *
 * @param {object} props See BarProps.
 * @returns {object} The bar.
 */
export const Bar = (props: BarProps): ReactElement => {
    const {labels, assets, rows, query} = props;
    // The "By course" view is shown: its value is the View menu's choice, and its body has no chosen columns.
    const bycourse = props.methods !== undefined;
    const offered = rows === null ? [] : facets(labels, rows);
    const values = rows === null ? {} : singleValues(inForce(query, rows, offered));
    // What the panel does not draw, as the server cleaned it.
    const chips: Chip[] = rows === null ? [] : rows.filters
        .filter((filter) => !offered.some((facet) => facet.key === filter.name))
        .map((filter) => ({
            key: filter.name,
            text: fillObject(assets.strings.facetchip, {facet: chipTitle(labels, rows, filter.name), value: filter.value}),
            /**
             * Release the filter.
             *
             * @returns {void}
             */
            onRemove: () => props.onFilter(filter.name, ''),
        }));

    return (
        <FilterBar
            id="enrol_apply-queuebar"
            label={labels.bar}
            assets={assets}
            words={{things: labels.things, thingsOne: labels.thing}}
            narrow={props.narrow}
            count={count(props)}
            scope={{
                label: labels.scope,
                value: query.scope,
                cells: [
                    {value: 'all', label: labels.all},
                    {value: 'pending', label: labels.pending},
                    {value: 'deferred', label: labels.deferred},
                ],
                onChange: props.onScope as (scope: string) => void,
            }}
            facets={offered}
            values={values}
            onFacets={(next) => facetChanges(values, next).forEach(([name, value]) => props.onFilter(name, value))}
            panelNote={<>{labels.morefiltershelp}{' '}<a href={props.tableurl}>{labels.morefilters}</a></>}
            extraChips={chips}
            aside={props.reporturl !== '' ? (
                <a className="enrol_apply-qview-tolink" href={props.reporturl}>{labels.openreport}</a>
            ) : null}
            columns={bycourse ? undefined : barColumns(props, (name) => presetLabel(labels, name))}
            view={barView(bycourse ? query.show : props.view, props.extraViews,
                {label: labels.coretable, href: props.tableurl}, props.onView)}
            search={{
                value: props.search,
                min: props.searchmin,
                placeholder: labels.search,
                busy: props.searching,
                onChange: props.onSearch,
            }}
            onClearFilters={props.onClearFilters}
            onClearAll={props.onClearAll}
        />
    );
};
