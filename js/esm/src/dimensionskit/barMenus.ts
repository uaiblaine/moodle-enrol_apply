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
 * What the bar's three menus hold, from the props a surface gives: Columns, View and Download.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/barMenus
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {MenuItem, MenuSection} from './Menu';
import type {BarAssets, Columns, Link, View, ViewChoice} from './types';

/**
 * A menu's links, each with its icon.
 *
 * @param {Array} links The links.
 * @param {string} icon The icon of a link that names none.
 * @returns {Array} The items.
 */
export const linkItems = (links: Link[], icon: string): MenuItem[] => links.map((link, place) => ({
    key: `link-${place}`,
    label: link.label,
    icon: link.icon ?? icon,
    href: link.href,
}));

/**
 * The views in the menu's order, "Automatic" first where the surface offers it, each with its words.
 *
 * @param {object} assets The bar's words.
 * @param {object} view The surface's views.
 * @returns {Array} The choices, label and icon settled.
 */
export const viewChoices = ({strings}: BarAssets, view: View): (ViewChoice & {label: string, icon: string})[] => {
    const own: Record<string, string> = {
        auto: strings.viewauto,
        table: strings.table,
        cards: strings.cards,
        list: strings.list,
    };
    const automatic: ViewChoice[] = view.automatic ? [{value: 'auto', hint: strings.viewautohint}] : [];

    return [...automatic, ...view.choices].map((choice) => ({
        ...choice,
        label: choice.label ?? own[choice.value] ?? choice.value,
        icon: choice.icon ?? choice.value,
    }));
};

/**
 * The View menu: the choices, a separator before each run of the surface's own, then the links.
 *
 * @param {object} assets The bar's words.
 * @param {object} view The surface's views.
 * @returns {Array} The sections.
 */
export const viewSections = (assets: BarAssets, view: View): MenuSection[] => {
    const plain: MenuItem[] = [];
    const separated: MenuItem[] = [];
    viewChoices(assets, view).forEach((choice) => (choice.separated ? separated : plain).push({
        key: `view-${choice.value}`,
        label: choice.label,
        icon: choice.icon,
        hint: choice.hint,
        checked: choice.value === view.value,
        /**
         * Hand over the view.
         *
         * @returns {void}
         */
        onSelect: () => view.onChange(choice.value),
    }));

    return [
        {choices: true, items: plain},
        {choices: true, items: separated},
        {items: linkItems(view.links ?? [], 'table')},
    ];
};

/**
 * The Columns menu's check boxes: the surface's sets under their heading, then the catalogue.
 *
 * @param {object} assets The bar's words.
 * @param {object} columns The surface's columns.
 * @returns {Array} The groups.
 */
export const columnGroups = ({strings}: BarAssets, columns: Columns): {label?: string, items: MenuItem[]}[] => {
    const shown = new Set(columns.shown);
    /**
     * Turn one column on or off.
     *
     * @param {string} key The column.
     * @returns {void}
     */
    const toggle = (key: string): void => columns.onChange(columns.catalogue
        .filter((column) => column.fixed || (column.key === key ? !shown.has(key) : shown.has(column.key)))
        .map((column) => column.key));

    return [
        {
            label: strings.columnsets,
            items: (columns.sets ?? []).map((set) => ({
                key: `set-${set.name}`,
                label: set.label,
                checked: set.active,
                /**
                 * Hand over the set, unless it is the one in force.
                 *
                 * @returns {void}
                 */
                onSelect: () => {
                    if (!set.active) {
                        columns.onSet?.(set.name);
                    }
                },
            })),
        },
        {
            items: columns.catalogue.map((column) => ({
                key: `column-${column.key}`,
                label: column.label,
                hint: column.hint ?? (column.fixed && strings.alwaysshown || column.isnew && strings.new || undefined),
                marked: column.isnew && !column.hint && !column.fixed,
                checked: column.fixed || shown.has(column.key),
                disabled: column.fixed,
                /**
                 * Turn the column on or off.
                 *
                 * @returns {void}
                 */
                onSelect: () => toggle(column.key),
            })),
        },
    ];
};

/**
 * The Columns menu's actions, each off while it has nothing to do.
 *
 * @param {object} assets The bar's words.
 * @param {object} columns The surface's columns.
 * @returns {Array} The items.
 */
export const columnActions = ({strings}: BarAssets, columns: Columns): MenuItem[] => [
    {
        key: 'default',
        label: strings.defaultcolumns,
        icon: 'columns',
        disabled: columns.isDefault,
        onSelect: columns.onDefault,
    },
    ...(columns.onResetWidths ? [{
        key: 'widths',
        label: strings.resetwidths,
        icon: 'reset',
        disabled: !columns.hasWidths,
        onSelect: columns.onResetWidths,
    }] : []),
];
