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
 * The course report's bar: what the report's filters, columns and formats become on it, and what a press asks for.
 *
 * @module     enrol_apply/report/Bar.test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {fireEvent, render, screen, within} from '@testing-library/react';
import {Bar} from '../../src/report/Bar';
import type {Filter} from '../../src/report/types';
import {assets, chips, named, press} from '../datareport/barpage';

/** The day a duration filter counts in. */
const DAY = 86400;

/**
 * A filter of the report.
 *
 * @param {string} name Its name.
 * @param {string} facet The facet that draws it, '' for one set in core's table view.
 * @param {object} stored What core stores for it; none when it is not in force.
 * @returns {object} The filter, as the rows answer carries it.
 */
const filter = (name: string, facet: string, stored: Record<string, unknown> = {}): Filter => ({
    name, title: `${name} title`, type: 'select', facet,
    options: facet === '' ? [] : [{value: '1', label: 'One', count: 4}, {value: '2', label: 'Two', count: 5}],
    groupings: [], applied: Object.keys(stored).length > 0,
    values: JSON.stringify(Object.fromEntries(Object.entries(stored).map(([key, value]) => [`${name}_${key}`, value]))),
} as unknown as Filter);

const STATUS = filter('status', 'choice', {operator: 1, value: 1});
const WAIT = 'submission:waittime';
const RESOLUTION = 'submission:resolutiontime';

const calls = {
    onScope: jest.fn(), onSearch: jest.fn(), onFilter: jest.fn(), onRemoveFilter: jest.fn(), onClearFilters: jest.fn(),
    onClearAll: jest.fn(), onColumn: jest.fn(), onPreset: jest.fn(), onDefaultColumns: jest.fn(), onResetWidths: jest.fn(),
    onView: jest.fn(),
};

const given = {
    labels: named(), assets, narrow: false, scope: 'all' as const, total: 9, filters: [STATUS], columns: [], presets: [],
    usedefault: true, haswidths: false, view: 'auto' as const, measure: 'first' as const, search: '', appliedsearch: '',
    searchmin: 2, searching: false, tableurl: '#table', downloadurl: '', formats: [], ...calls,
};

beforeEach(() => jest.clearAllMocks());

describe('the filters', () => {
    it('says a facet by its option, and releases it as the panel does', () => {
        render(<Bar {...given} />);
        expect(chips()).toEqual(['status title: One']);
        press('button', 'remove status title: One');
        expect(calls.onFilter.mock.calls).toEqual([[STATUS, '']]);
        expect(calls.onRemoveFilter).not.toHaveBeenCalled();
    });

    it('asks for the one facet whose option was pressed', () => {
        const group = filter('group', 'choice');
        render(<Bar {...given} filters={[STATUS, group]} />);
        press('button', 'filters 1');
        fireEvent.click(within(screen.getByRole('radiogroup', {name: 'group title'})).getByRole('radio', {name: 'Two 5'}));
        expect(calls.onFilter.mock.calls).toEqual([[group, '2']]);
    });

    it('says one set in the table view by its title, and removes it whole', () => {
        const comment = filter('comment', '', {operator: 2, value: 'x'});
        render(<Bar {...given} filters={[STATUS, comment]} />);
        expect(chips()).toEqual(['status title: One', 'comment title']);
        press('button', 'remove comment title');
        expect(calls.onRemoveFilter.mock.calls).toEqual([[comment]]);
        expect(calls.onFilter).not.toHaveBeenCalled();
    });

    it('never says the option the rows leave out as if it were the one they hold', () => {
        const not = filter('status', 'choice', {operator: 2, value: 1});
        render(<Bar {...given} filters={[not]} />);
        expect(chips()).toEqual(['status title']);
        press('button', 'filters 1');
        const status = within(screen.getByRole('radiogroup', {name: 'status title'}));
        expect(status.getByRole('radio', {name: 'One 4'})).not.toBeChecked();
        press('button', 'remove status title');
        expect(calls.onRemoveFilter.mock.calls).toEqual([[not]]);
    });

    it('never says a number of days the panel does not offer as if it were an option', () => {
        const wait = filter(WAIT, 'waited', {operator: 2, value: 12, unit: DAY});
        render(<Bar {...given} filters={[wait]} />);
        expect(chips()).toEqual([`${WAIT} title`]);
        press('button', `remove ${WAIT} title`);
        expect(calls.onRemoveFilter.mock.calls).toEqual([[wait]]);
    });

    it.each([['first', WAIT, RESOLUTION], ['resolution', RESOLUTION, WAIT]] as const)(
        'draws the wait the band measures (%s), and says the other by its chip',
        (measure, drawn, other) => {
            const both = [drawn, other].map((name) => filter(name, 'waited', {operator: 2, value: 1, unit: DAY}));
            render(<Bar {...given} measure={measure} filters={both} />);
            press('button', 'filters 2');
            expect(screen.getAllByRole('radiogroup', {name: 'waitedmore'})).toHaveLength(1);
            expect(chips()).toEqual(['waitedmore: One', `${other} title: One`]);
            press('button', `remove ${other} title: One`);
            expect(calls.onRemoveFilter.mock.calls).toEqual([[both[1]]]);
        }
    );

    it('links the table view under the facets only while it has filters of its own', () => {
        const {rerender} = render(<Bar {...given} />);
        press('button', 'filters 1');
        expect(screen.queryByRole('link', {name: 'morefilters'})).toBeNull();
        rerender(<Bar {...given} filters={[STATUS, filter('comment', '')]} />);
        expect(screen.getByRole('link', {name: 'morefilters'})).toHaveAttribute('href', '#table');
    });
});

it('hands the file the rows in view: the measure, the scope and the search in force', () => {
    render(<Bar
        {...given}
        downloadurl="/download.php?id=3"
        formats={[{value: 'csv', label: 'CSV'}]}
        scope="decided"
        search="Ana B"
        appliedsearch="Ana"
    />);
    press('button', 'download');
    const url = new URL((screen.getByRole('menuitem', {name: 'CSV'}) as HTMLAnchorElement).href);
    expect(url.searchParams.get('download')).toBe('csv');
    expect(JSON.parse(url.searchParams.get('parameters') ?? '')).toEqual({measure: 'first', scope: 'decided', search: 'Ana'});
});

it('has no Download for a reader who may not download, nor without a format', () => {
    const {rerender} = render(<Bar {...given} formats={[{value: 'csv', label: 'CSV'}]} />);
    expect(screen.queryByRole('button', {name: 'download'})).toBeNull();
    rerender(<Bar {...given} downloadurl="/download.php?id=3" />);
    expect(screen.queryByRole('button', {name: 'download'})).toBeNull();
});
