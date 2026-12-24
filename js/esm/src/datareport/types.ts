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
 * The shapes the data report's shared parts read (the Design System's data-report.md).
 *
 * Nothing here names a view's rows, scopes or web services: a view (the course report, the approval
 * queue) adapts its own answers to these shapes and keeps its own types beside its own code.
 *
 * @module     enrol_apply/datareport/types
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

export type ViewMode = 'auto' | 'table' | 'cards';

/** A column a view shows or offers; fixed is always shown and cannot be chosen away. */
export type Column = {
    key: string,
    title: string,
    sortable: boolean,
    default: boolean,
    active: boolean,
    fixed: boolean,
};

/** The least a row carries for the grid and the cards: its id, unique in the page. */
export type RowBase = {id: number};

/** One option of a facet, with the rows it would list under every other filter; -1 when not counted. */
export type FilterOption = {value: string, label: string, count: number};

/** A grouping of the groups a group facet offers: a select above its searched list. */
export type Grouping = {id: number, name: string, groups: number[]};

/** A column's width policy: its default and minimum by key, and the widest any column may be dragged. */
export type Sizing = {
    defaultWidth: (key: string) => number,
    minimumWidth: (key: string) => number,
    maximum: number,
};

/**
 * A leading selection over the rows of the page, drawn in the first column's heading and cells and on
 * each card. A view without one passes none, and nothing of it is drawn.
 */
export type Selection<R extends RowBase> = {
    /** The ids of the rows selected. */
    selected: ReadonlySet<number>,
    /** The ids of the rows that cannot be selected: they get no box. */
    locked: ReadonlySet<number>,
    /** The box's accessible name for a row ("Select <name>"). */
    label: (row: R) => string,
    /** The heading box's accessible name. */
    pagelabel: string,
    onSelect: (id: number, on: boolean) => void,
    /** Select or release every selectable row of the page. */
    onSelectPage: (on: boolean) => void,
};
