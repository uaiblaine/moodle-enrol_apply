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
 * The queue's grid choices, its selection's announcement and its figures' failure.
 *
 * The bar is replaced by a stand-in that hands its handlers to the test, and the server is a list of
 * requests each answered by the test.
 *
 * @module     enrol_apply/queue/QueueView.test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {act, fireEvent, render, screen} from '@testing-library/react';
import {fetchOne} from '@moodle/lms/core/ajax';
import QueueView from '../../src/queue/QueueView';
import {Tiles} from '../../src/queue/Tiles';
import type {SummaryAnswer, ViewProps} from '../../src/queue/types';

type Handlers = {onColumn: (key: string, on: boolean) => void, onScope: (scope: string) => void};

type Request = {methodname: string, args: Record<string, unknown>, resolve: (answer: unknown) => void, reject: () => void};

const mockbar: {props: Handlers | null} = {props: null};

jest.mock('@moodle/lms/core/ajax', () => ({fetchOne: jest.fn()}));
jest.mock('../../src/queue/Bar', () => ({
    ANY_GROUP: 'all',
    GROUP: 'group',
    Bar: (props: Handlers): null => {
        mockbar.props = props;
        return null;
    },
}));

const ROWS = 'enrol_apply_queue_rows';
const SUMMARY = 'enrol_apply_queue_summary';
const GRID = 'enrol_apply_set_queue_preference';

let sent: Request[] = [];
let waiting: Request[] = [];

/** Every label reads as its own key, but the ones whose figure a test reads. */
const labels = new Proxy({selected: '{$a} selected'} as Record<string, string>, {
    get: (known, key) => known[String(key)] ?? String(key),
}) as Record<string, string>;

const props = {
    mount: 'queue', enrolid: 5, kind: 'method', perpage: 30, perpages: [30], searchmin: 2, pageurl: 'http://localhost/m.php?id=5',
    initial: {scope: 'all', search: '', filters: [], sort: '', direction: 'asc', page: 0, perpage: 30, show: ''},
    statuses: {pending: 1, deferred: 2}, reporturl: '', methods: null, labels,
    decision: {
        sesskey: 'x', actions: [{value: 'confirm', label: 'Confirm', classes: 'btn-primary'}], message: {label: 'm', help: ''},
        note: {label: 'n', help: ''}, groups: null, roles: null, summary: null, placesfull: '',
    },
} as unknown as ViewProps;

const FIGURES = {
    places: 0, placestaken: 0, applicantlimit: 0, applicants: 0, awaiting: 77, deferred: 0, oldestwait: 0, late: 0, latedays: 7,
    open: true, closes: 0, narrowed: false,
} as unknown as SummaryAnswer;

/**
 * A rows answer with one row that may be selected.
 *
 * @param {string} name The applicant.
 * @param {Array} active The columns shown.
 * @returns {object} The answer.
 */
const rows = (name: string, active: string[] = []): unknown => ({
    kind: 'method', scope: 'all', search: '', sort: '', direction: 'asc', page: 0, perpage: 30, total: 1,
    counts: {all: 1, pending: 1, deferred: 0}, candecide: true, narrowed: false, notingroup: false, groupdefault: '',
    columns: ['applicant', 'one', 'two', 'three'].map((key) => ({
        key, title: key, sortable: false, "default": false, active: key === 'applicant' || active.includes(key),
        fixed: key === 'applicant',
    })),
    presets: [], facets: [], fieldfilters: [], filters: [], preference: {usedefault: false, columns: active, widths: []},
    rows: [{
        userenrolmentid: 7, userid: 3, selectable: true, reviewurl: '', status: 1, applied: 1, wait: 1, cells: [],
        applicant: {fullname: name, profileurl: '', picture: '', identity: [], tags: []},
        course: {id: 0, name: '', url: ''}, method: {id: 0, name: '', deciding: true, full: false, queueurl: ''},
    }],
});

/**
 * Answer the oldest request of a service still waiting.
 *
 * @param {string} methodname The service.
 * @param {*} answer Its answer.
 * @returns {Promise} Once what it caused has been drawn.
 */
const reply = async(methodname: string, answer: unknown): Promise<void> => {
    const index = waiting.findIndex((request) => request.methodname === methodname);
    expect(index).toBeGreaterThanOrEqual(0);
    const [request] = waiting.splice(index, 1);
    await act(async() => request.resolve(answer));
};

/**
 * Fail the oldest request of a service still waiting.
 *
 * @param {string} methodname The service.
 * @returns {Promise} Once what it caused has been drawn.
 */
const refuse = async(methodname: string): Promise<void> => {
    const [request] = waiting.splice(waiting.findIndex((one) => one.methodname === methodname), 1);
    await act(async() => request.reject());
};

/**
 * How many requests of a service are waiting for an answer.
 *
 * @param {string} methodname The service.
 * @returns {number} The count.
 */
const pending = (methodname: string): number => waiting.filter((request) => request.methodname === methodname).length;

/**
 * Show a column from the Columns menu.
 *
 * @param {string} key The column.
 * @returns {Promise} Once drawn.
 */
const show = async(key: string): Promise<void> => {
    await act(async() => mockbar.props?.onColumn(key, true));
};

beforeEach(async() => {
    sent = [];
    waiting = [];
    (fetchOne as jest.Mock).mockReset().mockImplementation(({methodname, args}) => new Promise((resolve, reject) => {
        const request = {methodname, args, resolve, reject: () => reject(new Error('refused'))};
        sent.push(request);
        waiting.push(request);
    }));
});

describe('the queue', () => {
    beforeEach(async() => {
        render(<QueueView {...props} />);
        await reply(ROWS, rows('Ana'));
        await reply(SUMMARY, FIGURES);
        expect(screen.getAllByText('Ana').length).toBeGreaterThan(0);
    });

    it('stores one grid at a time, the newest last, and draws none in between', async() => {
        await show('one');
        await reply(GRID, {});
        await show('two');
        await reply(ROWS, rows('older', ['one']));
        expect(screen.queryByText('older')).toBeNull();
        await show('three');
        expect(pending(GRID)).toBe(1);
        await reply(GRID, {});
        expect(pending(ROWS)).toBe(0);
        await reply(GRID, {});
        expect(sent.filter((request) => request.methodname === GRID).at(-1)?.args.columns).toEqual(['one', 'two', 'three']);
        await reply(ROWS, rows('newest', ['one', 'two', 'three']));
        expect(screen.getAllByText('newest').length).toBeGreaterThan(0);
    });

    it('announces the selection from a region that was there before it', async() => {
        const region = document.querySelector('[data-region="enrol_apply-selected"]');
        expect(region?.getAttribute('role')).toBe('status');
        expect(region?.textContent).toBe('');
        const boxes = screen.getAllByRole('checkbox');
        await act(async() => {
            fireEvent.click(boxes[boxes.length - 1]);
        });
        expect(document.querySelector('[data-region="enrol_apply-selected"]')).toBe(region);
        expect(region?.textContent).toBe('1 selected');
        expect(document.querySelector('[data-region="enrol_apply-dock"]')?.textContent).toContain('1 selected');
    });
});

describe('a selection that goes while its sheet is open', () => {
    it('takes the sheet with it, so the next tick opens none', async() => {
        render(<QueueView {...props} />);
        await reply(ROWS, rows('Ana'));
        await reply(SUMMARY, FIGURES);
        const entry = window.history.state;
        const tick = async(): Promise<void> => {
            const boxes = screen.getAllByRole('checkbox');
            await act(async() => {
                fireEvent.click(boxes[boxes.length - 1]);
            });
        };
        await tick();
        await act(async() => {
            fireEvent.click(screen.getByText('Confirm'));
        });
        expect(screen.queryByRole('dialog')).not.toBeNull();

        await act(async() => {
            window.dispatchEvent(new PopStateEvent('popstate', {state: entry}));
        });
        await reply(ROWS, rows('Ana'));
        expect(screen.queryByRole('dialog')).toBeNull();
        await tick();
        expect(document.querySelector('[data-region="enrol_apply-dock"]')).not.toBeNull();
        expect(screen.queryByRole('dialog')).toBeNull();
    });
});

describe('a column that could not be stored', () => {
    beforeEach(async() => {
        render(<QueueView {...props} />);
        await reply(ROWS, rows('Ana'));
        await reply(SUMMARY, FIGURES);
    });

    it('says so, and reads nothing for a list nobody changed', async() => {
        await show('one');
        await refuse(GRID);
        expect(screen.getByRole('alert')).toBeTruthy();
        expect(pending(ROWS)).toBe(0);
    });

    it.each([
        ['while it was being stored', false],
        ['just before, its answer dropped', true],
    ])('still reads the scope chosen %s, and still says so', async(_, before) => {
        if (before) {
            await act(async() => mockbar.props?.onScope('deferred'));
            await show('one');
            waiting = waiting.filter((request) => request.methodname !== ROWS);
        } else {
            await show('one');
            await act(async() => mockbar.props?.onScope('deferred'));
        }
        expect(pending(ROWS)).toBe(0);
        await refuse(GRID);
        expect(pending(ROWS)).toBe(1);
        expect(JSON.stringify(sent.filter((request) => request.methodname === ROWS).at(-1)?.args)).toContain('deferred');
        await reply(ROWS, rows('Bia'));
        expect(screen.getAllByText('Bia').length).toBeGreaterThan(0);
        expect(screen.getByRole('alert')).toBeTruthy();
    });
});

describe('the figures', () => {
    it('say they could not be read, over the last ones where there are some', () => {
        const retry = jest.fn();
        const {rerender} = render(<Tiles labels={labels} kind="method" summary={null} error onRetry={retry} />);
        expect(screen.getByRole('alert').textContent).toContain('loaderror');
        rerender(<Tiles labels={labels} kind="method" summary={FIGURES} error onRetry={retry} />);
        expect(screen.getByRole('alert').textContent).toContain('loaderror');
        expect(screen.getByText('77')).toBeTruthy();
        fireEvent.click(screen.getByText('retry'));
        expect(retry).toHaveBeenCalledTimes(1);
        rerender(<Tiles labels={labels} kind="method" summary={FIGURES} error={false} onRetry={retry} />);
        expect(screen.queryByRole('alert')).toBeNull();
    });
});
