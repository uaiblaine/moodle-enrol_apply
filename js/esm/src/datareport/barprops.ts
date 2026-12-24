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
 * The report's and the queue's facts in the filter bar's shape: the columns, the views, and what a change means.
 *
 * The bar hands back the whole of what is now in force; both views write one change at a time, each its own way (the
 * report through core's stored filters, the queue in its address), so the whole is read here as its changes.
 *
 * @module     enrol_apply/datareport/barprops
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {Columns, FacetValues, Link, View, ViewChoice} from '../kit';
import type {Column} from './types';

/** One of the Columns menu's sets, as the rows answer names it. */
type Preset = {name: string, active: boolean};

/** The reader's grid, and what the Columns menu asks of the view that keeps it. */
type ColumnChoices<P extends Preset> = {
    columns: Column[],
    presets: P[],
    /** Whether the default columns are the ones shown. */
    usedefault: boolean,
    /** Whether the reader changed a width. */
    haswidths: boolean,
    onColumn: (key: string, on: boolean) => void,
    onPreset: (preset: P) => void,
    onDefaultColumns: () => void,
    onResetWidths: () => void,
};

/**
 * What is in force where each facet holds one value; a facet with '' is left out.
 *
 * @param {Array} chosen Each facet's key and value.
 * @returns {object} The values, by facet.
 */
export const singleValues = (chosen: [string, string][]): FacetValues =>
    Object.fromEntries(chosen.filter(([, value]) => value !== '').map(([key, value]) => [key, [value]]));

/**
 * The facets a change of the panel or a chip changed, each with its value now.
 *
 * @param {object} before The values the bar was drawn with.
 * @param {object} after The values it hands back.
 * @returns {Array} Each facet's key and value, '' for one released.
 */
export const facetChanges = (before: FacetValues, after: FacetValues): [string, string][] =>
    [...new Set([...Object.keys(before), ...Object.keys(after)])]
        .map((key): [string, string] => [key, after[key]?.[0] ?? ''])
        .filter(([key, value]) => value !== (before[key]?.[0] ?? ''));

/**
 * The Columns menu.
 *
 * @param {object} choices See ColumnChoices.
 * @param {Function} label A set's label, by its name.
 * @returns {object} The bar's columns.
 */
export const barColumns = <P extends Preset>(choices: ColumnChoices<P>, label: (name: string) => string): Columns => ({
    catalogue: choices.columns.map((column) => ({key: column.key, label: column.title, fixed: column.fixed})),
    shown: choices.columns.filter((column) => column.fixed || column.active).map((column) => column.key),
    sets: choices.presets.map((preset) => ({name: preset.name, label: label(preset.name), active: preset.active})),
    isDefault: choices.usedefault,
    hasWidths: choices.haswidths,
    /**
     * Turn on or off the columns whose choice changed.
     *
     * @param {string[]} shown The columns shown now.
     * @returns {void}
     */
    onChange: (shown) => choices.columns
        .filter((column) => !column.fixed && column.active !== shown.includes(column.key))
        .forEach((column) => choices.onColumn(column.key, !column.active)),
    /**
     * Hand over a set.
     *
     * @param {string} name Its name.
     * @returns {void}
     */
    onSet: (name) => choices.presets.filter((preset) => preset.name === name).forEach((preset) => choices.onPreset(preset)),
    onDefault: choices.onDefaultColumns,
    onResetWidths: choices.onResetWidths,
});

/**
 * The View menu: Automatic, Table and Cards, a view of the caller's own after them, then the page of the server's table.
 *
 * @param {string} value The view chosen.
 * @param {Array} own The caller's own views, whose bodies it draws itself.
 * @param {object} table The link to the server's table.
 * @param {Function} onChange Takes the view chosen.
 * @returns {object} The bar's views.
 */
export const barView = (value: string, own: ViewChoice[], table: Link, onChange: (value: string) => void): View => ({
    value,
    automatic: true,
    choices: [{value: 'table'}, {value: 'cards'}, ...own.map((choice) => ({...choice, separated: true}))],
    links: [table],
    onChange,
});
