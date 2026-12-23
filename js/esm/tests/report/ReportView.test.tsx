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
 * The course report's requests, in the order a reader in a hurry makes them.
 *
 * The bar is replaced by a stand-in that hands its handlers to the test, so a press is a call; the
 * server is a list of requests each answered by the test, so an answer can arrive late or not at all.
 *
 * @module     enrol_apply/report/ReportView.test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {act, fireEvent, render, screen} from '@testing-library/react';
import {fetchOne} from '@moodle/lms/core/ajax';
import ReportView from '../../src/report/ReportView';
import type {Filter, ViewProps} from '../../src/report/types';

type Handlers = {
    filters: Filter[],
    onFilter: (filter: Filter, value: string) => void,
    onRemoveFilter: (filter: Filter) => void,
    onClearAll: () => void,
    onSearch: (text: string) => void,
    onColumn: (key: string, on: boolean) => void,
    onScope: (scope: string) => void,
};

type Request = {methodname: string, args: Record<string, unknown>, resolve: (answer: unknown) => void, reject: () => void};

const mockbar: {props: Handlers | null} = {props: null};

jest.mock('@moodle/lms/core/ajax', () => ({fetchOne: jest.fn()}));
jest.mock('../../src/report/Bar', () => ({
    Bar: (props: Handlers): null => {
        mockbar.props = props;
        return null;
    },
}));

const ROWS = 'enrol_apply_report_rows';
const BAND = 'enrol_apply_report_summary';
const WRITE = 'core_reportbuilder_set_filters';
const RESET = 'core_reportbuilder_filters_reset';
const GRID = 'enrol_apply_set_report_preference';

let sent: Request[] = [];
let waiting: Request[] = [];

/** Every label reads as its own key. */
const labels = new Proxy({}, {get: (_, key) => String(key)}) as Record<string, string>;

const props = {
    enrolid: 5, reportid: 9, measure: 'first', perpage: 30, perpages: [30], searchmin: 2, downloadurl: '', formats: [],
    queueurl: '', pendingstatus: 0, tableurl: '', retention: '', retentionurl: '', methods: 1, labels,
} as unknown as ViewProps;

/**
 * A filter of the panel.
 *
 * @param {string} name Its name.
 * @param {string} value The option it is set to, '' for none.
 * @returns {object} The filter, as the rows answer carries it.
 */
const filter = (name: string, value = ''): Filter => ({
    name, title: name, type: 'select', facet: 'choice', options: [{value: '1', label: 'One', count: 1}], groupings: [],
    applied: value !== '', values: value === '' ? '{}' : JSON.stringify({[`${name}_operator`]: 1, [`${name}_value`]: value}),
} as unknown as Filter);

/**
 * A rows answer with one row.
 *
 * @param {string} name What the row reads.
 * @param {Array} filters The filters in force.
 * @param {Array} active The columns shown.
 * @returns {object} The answer.
 */
const rows = (name: string, filters: Filter[] = [filter('a'), filter('b'), filter('c')], active: string[] = []): unknown => ({
    measure: 'first', scope: 'all', search: '', sort: '', direction: '', page: 0, perpage: 30, total: 1, narrowed: false,
    notingroup: false,
    columns: ['applicant', 'one', 'two', 'three'].map((key) => ({
        key, title: key, sortable: false, "default": false, active: key === 'applicant' || active.includes(key),
        fixed: key === 'applicant',
    })),
    presets: [], counted: true, filters, preference: {usedefault: false, columns: active, widths: []},
    rows: [{
        id: 1, userid: 1, userenrolmentid: 1, status: 0, timecreated: 1, timedecided: 0, timefirstdecided: 0,
        decidedbyperson: false, open: true, wait: 1, reviewurl: '', cells: [{key: 'applicant', html: name}],
    }],
});

/**
 * A summary answer.
 *
 * @param {number} ended Applications nobody can decide any more.
 * @returns {object} The answer.
 */
const band = (ended = 0): unknown => ({
    measure: 'first', scope: 'all', search: '', compact: true, total: 1, decided: 0, open: 1, withoutperson: 0, ended, late: 0,
    oldest: null, median: null, p90: null, buckets: [], bymethod: [], bygroup: [],
});

/**
 * Answer the oldest request of a service still waiting.
 *
 * @param {string} methodname The service.
 * @param {*} answer Its answer, or undefined for a failure.
 * @returns {Promise} Once what it caused has been drawn.
 */
const reply = async(methodname: string, answer?: unknown): Promise<void> => {
    const index = waiting.findIndex((request) => request.methodname === methodname);
    expect(index).toBeGreaterThanOrEqual(0);
    const [request] = waiting.splice(index, 1);
    await act(async() => {
        if (answer === undefined) {
            request.reject();
        } else {
            request.resolve(answer);
        }
    });
};

/**
 * Press something of the bar.
 *
 * @param {Function} press The press, given the bar as it is drawn now.
 * @returns {Promise} Once drawn.
 */
const press = async(press: (bar: Handlers) => void): Promise<void> => {
    await act(async() => press(mockbar.props as Handlers));
};

/**
 * How many requests of a service are waiting for an answer.
 *
 * @param {string} methodname The service.
 * @returns {number} The count.
 */
const pending = (methodname: string): number => waiting.filter((request) => request.methodname === methodname).length;

/**
 * The filter values of the newest write.
 *
 * @returns {object} The set.
 */
const written = (): Record<string, unknown> =>
    JSON.parse(String(sent.filter((request) => request.methodname === WRITE).at(-1)?.args.values));

beforeEach(async() => {
    sent = [];
    waiting = [];
    (window as unknown as {ResizeObserver: unknown}).ResizeObserver = class {
        observe(): void { /* The width never changes here. */ }
        disconnect(): void { /* Nothing to let go. */ }
        unobserve(): void { /* Nothing to let go. */ }
    };
    (fetchOne as jest.Mock).mockReset().mockImplementation(({methodname, args}) => new Promise((resolve, reject) => {
        const request = {methodname, args, resolve, reject: () => reject(new Error('refused'))};
        sent.push(request);
        waiting.push(request);
    }));
    render(<ReportView {...props} />);
    await reply(ROWS, rows('first load'));
    await reply(BAND, band());
    expect(screen.getAllByText('first load').length).toBeGreaterThan(0);
});

describe('two filters chosen in a row', () => {
    it('keeps the first when the second is chosen before the rows are back', async() => {
        await press((bar) => bar.onFilter(filter('a'), '1'));
        await press((bar) => bar.onFilter(filter('b'), '1'));
        // One write at a time, so the newest is the last the server stores.
        expect(pending(WRITE)).toBe(1);
        await reply(WRITE, true);
        expect(pending(ROWS)).toBe(0);
        await reply(WRITE, true);
        expect(written()).toMatchObject({'a_value': '1', 'b_value': '1'});
        expect(pending(ROWS)).toBe(1);
        expect(pending(BAND)).toBe(1);
        await reply(ROWS, rows('both', [filter('a', '1'), filter('b', '1'), filter('c')]));
        expect(screen.getAllByText('both').length).toBeGreaterThan(0);
    });

    it('never draws the answer the second choice made stale', async() => {
        await press((bar) => bar.onFilter(filter('a'), '1'));
        await reply(WRITE, true);
        await press((bar) => bar.onFilter(filter('b'), '1'));
        await reply(ROWS, rows('only the first', [filter('a', '1'), filter('b'), filter('c')]));
        expect(screen.queryByText('only the first')).toBeNull();
        await reply(BAND, band(41));
        expect(screen.queryByText('41')).toBeNull();
        await reply(WRITE, true);
        expect(written()).toMatchObject({'a_value': '1', 'b_value': '1'});
        await reply(ROWS, rows('both'));
        await reply(BAND, band(42));
        expect(screen.getAllByText('both').length).toBeGreaterThan(0);
        expect(screen.getByText('42')).toBeTruthy();
    });

    it('takes a removal and a clearing as choices of their own', async() => {
        await press((bar) => bar.onFilter(filter('a'), '1'));
        await press((bar) => bar.onRemoveFilter(filter('a')));
        await reply(WRITE, true);
        await press((bar) => bar.onFilter(filter('b'), '1'));
        await reply(sent.at(-1)?.methodname ?? '', true);
        if (pending(WRITE)) {
            await reply(WRITE, true);
        }
        expect(written()).toMatchObject({'b_value': '1'});
        expect(written()).not.toHaveProperty('a_value');
        await press((bar) => bar.onClearAll());
        await reply(RESET, true);
        await press((bar) => bar.onFilter(filter('c'), '1'));
        await reply(WRITE, true);
        expect(written()).toMatchObject({'c_value': '1'});
        expect(written()).not.toHaveProperty('b_value');
    });
});

describe('what fails', () => {
    it('says a filter could not be stored, sends it again on the retry, and takes other choices meanwhile', async() => {
        await press((bar) => bar.onFilter(filter('a'), '1'));
        await reply(WRITE);
        expect(screen.getByRole('alert').textContent).toContain('loaderror');
        expect(screen.getAllByText('first load').length).toBeGreaterThan(0);
        expect(pending(ROWS)).toBe(0);

        await act(async() => {
            fireEvent.click(screen.getByText('retry'));
        });
        expect(pending(WRITE)).toBe(1);
        await reply(WRITE);
        await press((bar) => bar.onFilter(filter('b'), '1'));
        await reply(WRITE, true);
        expect(written()).toMatchObject({'a_value': '1', 'b_value': '1'});
        await reply(ROWS, rows('both'));
        await reply(BAND, band());
        expect(screen.queryByRole('alert')).toBeNull();
        expect(screen.getAllByText('both').length).toBeGreaterThan(0);
    });

    it('says the rows and the turnaround could not be read, each with its own retry', async() => {
        await press((bar) => bar.onFilter(filter('a'), '1'));
        await reply(WRITE, true);
        await reply(ROWS);
        await reply(BAND);
        expect(screen.getAllByRole('alert')).toHaveLength(2);
        for (const button of screen.getAllByText('retry')) {
            await act(async() => {
                fireEvent.click(button);
            });
        }
        expect(pending(WRITE)).toBe(0);
        await reply(ROWS, rows('read again'));
        await reply(BAND, band());
        expect(screen.queryByRole('alert')).toBeNull();
        expect(screen.getAllByText('read again').length).toBeGreaterThan(0);
    });

    it('says so in place of an empty list, which would answer for what nobody read', async() => {
        await press((bar) => bar.onFilter(filter('a'), '1'));
        await reply(WRITE, true);
        await reply(ROWS, {...rows('nobody') as object, total: 0, rows: []});
        await reply(BAND, band());
        expect(screen.queryByRole('alert')).toBeNull();
        expect(screen.getByText(/^(nomatch|empty)$/)).toBeTruthy();
        await press((bar) => bar.onRemoveFilter(filter('a')));
        await reply(sent.at(-1)?.methodname ?? '', true);
        await reply(ROWS);
        await reply(BAND, band());
        expect(screen.getByRole('alert').textContent).toContain('loaderror');
        expect(screen.getByText('retry')).toBeTruthy();
        expect(screen.queryByText(/^(nomatch|empty)$/)).toBeNull();
    });
});

describe('a clearing whose filters could not be stored', () => {
    /**
     * Search for a text and let its rows be drawn, a filter in force.
     *
     * @returns {Promise} Once drawn.
     */
    const searched = async(): Promise<void> => {
        jest.useFakeTimers();
        await press((bar) => bar.onSearch('Ana'));
        await act(async() => {
            jest.advanceTimersByTime(300);
        });
        jest.useRealTimers();
        await reply(ROWS, rows('Ana only', [filter('a', '1'), filter('b'), filter('c')]));
        await reply(BAND, band(41));
        expect(screen.getAllByText('Ana only').length).toBeGreaterThan(0);
    };

    /**
     * The search the newest request of a service asked for.
     *
     * @param {string} methodname The service.
     * @returns {*} The search.
     */
    const asked = (methodname: string): unknown =>
        sent.filter((request) => request.methodname === methodname).at(-1)?.args.search;

    it('still reads the list without the search it cleared, and still says so', async() => {
        await searched();
        expect(asked(ROWS)).toBe('Ana');
        await press((bar) => bar.onClearAll());
        expect(pending(ROWS)).toBe(0);
        await reply(RESET);
        expect(pending(ROWS)).toBe(1);
        expect(pending(BAND)).toBe(1);
        expect(asked(ROWS)).toBe('');
        expect(asked(BAND)).toBe('');
        await reply(ROWS, rows('everybody', [filter('a', '1'), filter('b'), filter('c')]));
        await reply(BAND, band(42));
        expect(screen.getAllByText('everybody').length).toBeGreaterThan(0);
        expect(screen.getByText('42')).toBeTruthy();

        // The filters are still in force: the retry clears them.
        expect(screen.getByRole('alert').textContent).toContain('loaderror');
        await act(async() => {
            fireEvent.click(screen.getByText('retry'));
        });
        await reply(RESET, true);
        await reply(ROWS, rows('cleared'));
        await reply(BAND, band());
        expect(screen.queryByRole('alert')).toBeNull();
        expect(screen.getAllByText('cleared').length).toBeGreaterThan(0);
    });

    it('reads a search emptied while a filter was being stored', async() => {
        await searched();
        await press((bar) => bar.onFilter(filter('b'), '1'));
        await press((bar) => bar.onSearch(''));
        expect(pending(ROWS)).toBe(0);
        await reply(WRITE);
        expect(pending(ROWS)).toBe(1);
        expect(asked(ROWS)).toBe('');
    });
});

describe('a column that could not be stored', () => {
    it.each([
        ['while it was being stored', false],
        ['just before, its answer dropped', true],
    ])('still reads the scope chosen %s, and still says so', async(_, before) => {
        if (before) {
            await press((bar) => bar.onScope('decided'));
            await press((bar) => bar.onColumn('one', true));
            waiting = waiting.filter((request) => request.methodname !== ROWS);
        } else {
            await press((bar) => bar.onColumn('one', true));
            await press((bar) => bar.onScope('decided'));
        }
        expect(pending(ROWS)).toBe(0);
        await reply(GRID);
        expect(pending(ROWS)).toBe(1);
        expect(sent.filter((request) => request.methodname === ROWS).at(-1)?.args.scope).toBe('decided');
        await reply(ROWS, rows('decided ones'));
        expect(screen.getAllByText('decided ones').length).toBeGreaterThan(0);
        expect(screen.getByRole('alert').textContent).toContain('loaderror');
    });

    it('says so, and reads nothing for a list nobody changed', async() => {
        await press((bar) => bar.onColumn('one', true));
        await reply(GRID);
        expect(screen.getByRole('alert').textContent).toContain('loaderror');
        expect(pending(ROWS)).toBe(0);
    });
});

describe('two columns chosen in a row', () => {
    it('stores one grid at a time, the newest last, and draws none in between', async() => {
        await press((bar) => bar.onColumn('one', true));
        await press((bar) => bar.onColumn('two', true));
        expect(pending(GRID)).toBe(1);
        await reply(GRID, {});
        expect(pending(ROWS)).toBe(0);
        await press((bar) => bar.onColumn('three', true));
        while (pending(GRID)) {
            await reply(GRID, {});
        }
        expect(sent.filter((request) => request.methodname === GRID).at(-1)?.args.columns).toEqual(['one', 'two', 'three']);
        expect(pending(ROWS)).toBe(1);
    });
});

describe('the applications nobody can decide', () => {
    it('are a figure of their own, drawn only when there are some', async() => {
        expect(screen.queryByText('ended')).toBeNull();
        await press((bar) => bar.onFilter(filter('a'), '1'));
        await reply(WRITE, true);
        await reply(BAND, band(3));
        expect(screen.getByText('ended')).toBeTruthy();
        expect(screen.getByText('3')).toBeTruthy();
    });
});
