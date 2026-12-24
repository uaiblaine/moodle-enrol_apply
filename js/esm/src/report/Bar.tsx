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
 * The course report's filter bar: the kit's bar with the report's facts and nouns.
 *
 * The scope is all, awaiting or decided. Filters draws the report's facets, which live in core's store
 * (core_reportbuilder_set_filters, filters.ts): the filters that pick one option of a list, "Waited more
 * than" for the wait the band measures and "Decided by", each option with the rows it would list under
 * every other filter in force, the scope and the search (the rows answer counts them). The other
 * filters are set in core's table view, which the panel's note links, and appear as chips that remove
 * them; so does one of a facet whose value the panel does not offer. Columns starts with three sets
 * (Decisions, Answers, Groups). View is Automatic, Table or Cards, and core's own table view. Download
 * links core's download of the report with the measure, the scope and the search in force, which the
 * report applies itself.
 *
 * @module     enrol_apply/report/Bar
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {ReactElement} from 'react';
import {barColumns, barView, facetChanges, singleValues} from '../datareport/barprops';
import {FilterBar, fillObject} from '../kit';
import type {BarAssets, Chip, Facet, Link} from '../kit';
import {choosable, chosen, chosenLabel} from './filters';
import type {Column, Filter, Format, Measure, Preset, Scope, ViewMode} from './types';

type BarProps = {
    labels: Record<string, string>,
    assets: BarAssets,
    narrow: boolean,
    scope: Scope,
    total: number | null,
    filters: Filter[],
    columns: Column[],
    presets: Preset[],
    usedefault: boolean,
    haswidths: boolean,
    view: ViewMode,
    measure: Measure,
    search: string,
    appliedsearch: string,
    searchmin: number,
    searching: boolean,
    tableurl: string,
    downloadurl: string,
    formats: Format[],
    onScope: (scope: Scope) => void,
    onSearch: (text: string) => void,
    onFilter: (filter: Filter, value: string) => void,
    onRemoveFilter: (filter: Filter) => void,
    onClearFilters: () => void,
    onClearAll: () => void,
    onColumn: (key: string, on: boolean) => void,
    onPreset: (preset: Preset) => void,
    onDefaultColumns: () => void,
    onResetWidths: () => void,
    onView: (view: ViewMode) => void,
};

/**
 * The heading a facet is drawn under: the panel's own words for the wait and the decider, whose filters
 * are named for core's form.
 *
 * @param {object} labels The strings.
 * @param {object} filter The filter.
 * @returns {string} The heading.
 */
const facetTitle = (labels: Record<string, string>, filter: Filter): string => {
    if (filter.facet === 'waited') {
        return labels.waitedmore;
    }

    return filter.facet === 'decider' ? labels.decidedby : filter.title;
};

/**
 * A Columns set's name, by the literal key of each (a label is never looked up by a computed name).
 *
 * @param {object} labels The strings.
 * @param {string} name The set's name.
 * @returns {string} Its label.
 */
const presetLabel = (labels: Record<string, string>, name: string): string => {
    switch (name) {
        case 'decisions':
            return labels.presetdecisions;
        case 'answers':
            return labels.presetanswers;
        case 'groups':
            return labels.presetgroups;
        default:
            return name;
    }
};

/**
 * The report parameters of the download link: the rows in view, as the report applies the scope and the
 * search from its own parameters (course_applications::initialise()).
 *
 * @param {string} measure What the wait measures.
 * @param {string} scope Which rows.
 * @param {string} search The name search in force, or ''.
 * @returns {string} The parameters, JSON, encoded for a url.
 */
const downloadParameters = (measure: Measure, scope: Scope, search: string): string => {
    const parameters: Record<string, string> = {measure};
    if (scope !== 'all') {
        parameters.scope = scope;
    }
    if (search !== '') {
        parameters.search = search;
    }

    return encodeURIComponent(JSON.stringify(parameters));
};

/**
 * A report filter as a facet of the panel: a searched list's words are the groups' or the deciders'.
 *
 * @param {object} labels The strings.
 * @param {object} filter The filter, one the panel draws.
 * @returns {object} The facet.
 */
const facet = (labels: Record<string, string>, filter: Filter): Facet => ({
    key: filter.name,
    label: facetTitle(labels, filter),
    kind: 'single',
    options: filter.options.map((option) => (option.count < 0 ? {value: option.value, label: option.label} : option)),
    groupings: filter.groupings.map((entry) => ({
        id: String(entry.id),
        name: entry.name,
        options: entry.groups.map(String),
    })),
    find: filter.facet === 'decider'
        ? {label: labels.searchdeciders, nomatch: labels.nodecidermatch}
        : {label: labels.searchgroups, nomatch: labels.nogroupmatch},
});

/**
 * What a filter no facet of the panel says reads as on its chip: its title in core's form, with its option where it
 * has one. Its own title, so the wait the panel does not draw never reads as the one it does.
 *
 * @param {object} assets The bar's words.
 * @param {object} filter The filter, applied.
 * @returns {string} The text.
 */
const chipText = (assets: BarAssets, filter: Filter): string => {
    const value = chosenLabel(filter);

    return value === '' ? filter.title : fillObject(assets.strings.facetchip, {facet: filter.title, value});
};

/**
 * The bar.
 *
 * @param {object} props See BarProps.
 * @returns {object} The bar.
 */
export const Bar = (props: BarProps): ReactElement => {
    const {labels, assets, filters} = props;
    // The wait the panel draws is the one the band measures; the other stays in core's table view.
    const waited = props.measure === 'resolution' ? 'submission:resolutiontime' : 'submission:waittime';
    /**
     * Whether the panel draws a filter.
     *
     * @param {object} filter The filter.
     * @returns {boolean} True for a facet with options, a wait only for the measure's.
     */
    const inpanel = (filter: Filter): boolean => choosable(filter) && (filter.facet !== 'waited' || filter.name === waited);
    const panelfilters = filters.filter(inpanel);
    const values = singleValues(panelfilters.map((filter) => [filter.name, chosenLabel(filter) === '' ? '' : chosen(filter)]));
    const chips: Chip[] = filters.filter((filter) => filter.applied && !values[filter.name]).map((filter) => ({
        key: filter.name,
        text: chipText(assets, filter),
        /**
         * Release the filter.
         *
         * @returns {void}
         */
        onRemove: () => props.onRemoveFilter(filter),
    }));

    const parameters = downloadParameters(props.measure, props.scope, props.appliedsearch);
    const downloads: Link[] = props.downloadurl !== '' ? props.formats.map((format) => ({
        label: format.label,
        href: `${props.downloadurl}&parameters=${parameters}&download=${encodeURIComponent(format.value)}`,
    })) : [];

    return (
        <FilterBar
            id="enrol_apply-reportbar"
            label={labels.bar}
            assets={assets}
            words={{things: labels.things, thingsOne: labels.thing}}
            narrow={props.narrow}
            count={{total: props.total}}
            scope={{
                label: labels.scope,
                value: props.scope,
                cells: [
                    {value: 'all', label: labels.all},
                    {value: 'awaiting', label: labels.awaiting},
                    {value: 'decided', label: labels.decided},
                ],
                onChange: props.onScope as (scope: string) => void,
            }}
            facets={panelfilters.map((filter) => facet(labels, filter))}
            values={values}
            onFacets={(next) => facetChanges(values, next).forEach(([name, value]) => {
                const filter = filters.find((entry) => entry.name === name);
                if (filter) {
                    props.onFilter(filter, value);
                }
            })}
            panelNote={panelfilters.length < filters.length ? (
                <>{labels.morefiltershelp}{' '}<a href={props.tableurl}>{labels.morefilters}</a></>
            ) : null}
            extraChips={chips}
            columns={barColumns(props, (name) => presetLabel(labels, name))}
            view={barView(props.view, [], {label: labels.coretable, href: props.tableurl},
                props.onView as (view: string) => void)}
            downloads={downloads}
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
