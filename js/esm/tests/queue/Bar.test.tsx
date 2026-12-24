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
 * The queue's bar: what the address asks for and the server applied become on it, and what a press asks for.
 *
 * @module     enrol_apply/queue/Bar.test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {render, screen} from '@testing-library/react';
import {Bar} from '../../src/queue/Bar';
import type {Query, RowsAnswer} from '../../src/queue/types';
import {assets, chips, named, press} from '../datareport/barpage';

const calls = {
    onScope: jest.fn(), onSearch: jest.fn(), onFilter: jest.fn(), onClearFilters: jest.fn(), onClearAll: jest.fn(),
    onColumn: jest.fn(), onPreset: jest.fn(), onDefaultColumns: jest.fn(), onResetWidths: jest.fn(), onView: jest.fn(),
};

/**
 * A column of the grid.
 *
 * @param {string} key Its key.
 * @param {boolean} active Whether it is shown.
 * @param {boolean} fixed Whether it always is.
 * @returns {object} The column.
 */
const column = (key: string, active: boolean, fixed = false) => ({key, title: key, sortable: false, 'default': false, active, fixed});

/**
 * What is asked of the queue.
 *
 * @param {object} filters The filters of the address.
 * @returns {object} The query.
 */
const asking = (filters: Record<string, string> = {}): Query => ({scope: 'all', filters, show: ''} as unknown as Query);

/**
 * A rows answer: a group facet, a course facet the server cut, and an identity field of each kind.
 *
 * @param {object} applied The filters the server applied.
 * @returns {object} The answer.
 */
const answer = (applied: Record<string, string> = {}): RowsAnswer => ({
    total: 3,
    facets: [
        {name: 'group', title: 'Group', value: '', omitted: 0, options: [{value: '7', label: 'Seven', count: 2}, {value: '8', label: 'Eight', count: 1}]},
        {name: 'course', title: 'Course', value: '', omitted: 4, options: Array.from({length: 9}, (_, place) => ({
            value: String(place), label: `Course ${place}`, count: 1,
        }))},
    ],
    fieldfilters: [
        {name: 'city', title: 'City', control: 'text', options: []},
        {name: 'team', title: 'Team', control: 'select', options: [{value: 'red', label: 'Red'}]},
    ],
    filters: Object.entries(applied).map(([name, value]) => ({name, value})),
} as unknown as RowsAnswer);

const given = {
    labels: named({methods: '{$a} methods', 'methods_one': '1 method', searchcourses: 'search {$a} courses', omittedcourses: '{$a} left out'}),
    assets, narrow: false, query: asking(), rows: answer(), columns: [column('applicant', true, true), column('one', true), column('two', false)],
    presets: [{name: 'glance', columns: [], active: false}], usedefault: false, haswidths: false, view: 'auto' as const,
    extraViews: [{value: 'methods', label: 'By course', icon: 'list'}], search: '', searchmin: 2, searching: false, tableurl: '#table',
    reporturl: '', ...calls,
};

beforeEach(() => jest.clearAllMocks());

describe('what is in force', () => {
    it('says a choice as it is made, before the server has answered it', () => {
        render(<Bar {...given} query={asking({group: '7'})} />);
        expect(chips()).toEqual(['Group: Seven']);
        press('button', 'remove Group: Seven');
        expect(calls.onFilter.mock.calls).toEqual([['group', '']]);
    });

    it('releases one filter and asks nothing of the others', () => {
        render(<Bar {...given} query={asking({group: '7', team: 'red'})} />);
        expect(chips()).toEqual(['Group: Seven', 'Team: Red']);
        press('button', 'remove Team: Red');
        expect(calls.onFilter.mock.calls).toEqual([['team', '']]);
    });

    it('says nothing of a value the server refused', () => {
        render(<Bar {...given} query={asking({group: '999'})} />);
        expect(chips()).toEqual([]);
        press('button', 'filters');
        expect(screen.getAllByRole('radio', {name: 'any', checked: true})).toHaveLength(2);
    });

    it('says a value the server applied though the facet does not list it', () => {
        render(<Bar {...given} query={asking({course: '44'})} rows={answer({course: '44'})} />);
        expect(chips()).toEqual(['Course: 44']);
    });

    it('reads every group as any', () => {
        render(<Bar {...given} query={asking({group: 'all'})} rows={answer({group: 'all'})} />);
        expect(chips()).toEqual([]);
        press('button', 'filters');
        press('radio', 'Eight 1');
        expect(calls.onFilter.mock.calls).toEqual([['group', '8']]);
    });

    it('says the filters of the table view as the server cleaned them', () => {
        render(<Bar
            {...given}
            query={asking({city: ' Rio ', appliedfrom: '2026-01-02'})}
            rows={answer({city: 'Rio', appliedfrom: '2026-01-02'})}
        />);
        expect(chips()).toEqual(['City: Rio', 'appliedfrom: 2026-01-02']);
        press('button', 'remove City: Rio');
        expect(calls.onFilter.mock.calls).toEqual([['city', '']]);
    });
});

describe('the panel', () => {
    it('counts the courses the server left out in the search, and says how many', () => {
        render(<Bar {...given} />);
        press('button', 'filters');
        expect(screen.getByRole('searchbox', {name: 'search 13 courses'})).toBeInTheDocument();
        expect(screen.getByText('4 left out')).toBeInTheDocument();
    });

    it('gives no number to the option of a field nobody counts', () => {
        render(<Bar {...given} />);
        press('button', 'filters');
        press('radio', 'Red');
        expect(calls.onFilter.mock.calls).toEqual([['team', 'red']]);
    });
});

describe('the columns', () => {
    it('hands over the one turned on or off, never the one always shown', () => {
        // One the answer does not call active is always shown all the same.
        render(<Bar {...given} columns={[column('applicant', false, true), ...given.columns.slice(1)]} />);
        press('button', 'columns');
        press('menuitemcheckbox', 'two');
        press('menuitemcheckbox', 'one');
        press('menuitemcheckbox', /^applicant/);
        expect(calls.onColumn.mock.calls).toEqual([['two', true], ['one', false]]);
    });

    it('hands over a set', () => {
        render(<Bar {...given} />);
        press('button', 'columns');
        press('menuitemcheckbox', 'presetglance');
        expect(calls.onPreset.mock.calls).toEqual([[given.presets[0]]]);
    });
});

describe('the "By course" view', () => {
    it('counts the methods, has no Columns, and still shows the applications', () => {
        render(<Bar {...given} query={{...asking(), show: 'methods'} as Query} methods={2} />);
        expect(document.querySelector('[data-region="enrol-apply-kit-total"]')).toHaveTextContent(/^2 methods$/);
        expect(screen.queryByRole('button', {name: 'columns'})).toBeNull();
        press('button', 'filters');
        expect(screen.getByRole('button', {name: 'show 3'})).toBeInTheDocument();
        press('button', 'view');
        expect(screen.getByRole('menuitemradio', {name: 'By course', checked: true})).toBeInTheDocument();
    });

    it('draws the number alone where the bar is narrow, and says the rest', () => {
        const {rerender} = render(<Bar {...given} narrow methods={1} />);
        const total = document.querySelector('[data-region="enrol-apply-kit-total"]');
        expect(total?.querySelector('[aria-hidden]')).toHaveTextContent(/^1$/);
        expect(total?.querySelector('.visually-hidden')).toHaveTextContent('1 method');
        // While they load it states no number, least of all the applications'.
        rerender(<Bar {...given} narrow methods={null} />);
        expect(total).toHaveTextContent(/^$/);
    });
});

it('ends the chips with the report, for a reader it admits', () => {
    const {rerender} = render(<Bar {...given} />);
    expect(screen.queryByRole('link', {name: 'openreport'})).toBeNull();
    rerender(<Bar {...given} reporturl="#report" />);
    expect(screen.getByRole('link', {name: 'openreport'})).toHaveAttribute('href', '#report');
});
