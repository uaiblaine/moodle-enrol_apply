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
 * The shared grid's widths: what the last column takes, and when the line under it says to scroll.
 *
 * jsdom lays nothing out, so the frame's width and its content's are stated by the test.
 *
 * @module     enrol_apply/datareport/Grid.test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {act, fireEvent, render, screen} from '@testing-library/react';
import {Grid} from '../../src/datareport/Grid';
import {makeSizing} from '../../src/datareport/sizing';
import type {Column} from '../../src/datareport/types';

const labels = {
    grid: 'Rows, scroll', caption: 'Rows', resize: 'Resize {$a}', scrollhint: 'Scroll sideways.', resizehint: 'Drag an edge.',
};

const columns = ['lead', 'middle', 'end'].map((key) => ({key, title: key, sortable: false, active: true})) as unknown as Column[];

/** The table is 600 px wide by its columns. */
const sizing = makeSizing({}, 200, {}, 100, 900);

const box = {client: 0, scroll: 0};

let resized: (() => void)[] = [];

/**
 * The grid in a frame of a width.
 *
 * @param {number} client The frame's width.
 * @param {number} scroll Its content's.
 * @returns {object} The spies on the width handlers.
 */
const draw = (client: number, scroll: number): jest.Mock => {
    box.client = client;
    box.scroll = scroll;
    const onWidth = jest.fn();
    render(
        <Grid
            labels={labels}
            columns={columns}
            lead="lead"
            rows={[{id: 1}] as never[]}
            widths={{}}
            sizing={sizing}
            sort=""
            direction="asc"
            renderLead={() => 'lead cell'}
            renderCell={() => 'cell'}
            onSort={jest.fn()}
            onWidth={onWidth}
            onWidthCommit={jest.fn()}
        />
    );

    return onWidth;
};

beforeEach(() => {
    resized = [];
    jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => box.client);
    jest.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockImplementation(() => box.scroll);
    (globalThis as unknown as {ResizeObserver: unknown}).ResizeObserver = class {
        constructor(changed: () => void) {
            resized.push(changed);
        }
        observe(): void {
            // The test calls the observer itself.
        }
        disconnect(): void {
            // Nothing is held.
        }
    };
});

afterEach(() => {
    jest.restoreAllMocks();
    delete (globalThis as unknown as {ResizeObserver?: unknown}).ResizeObserver;
});

describe('the grid', () => {
    it('says to scroll sideways only while there is something to scroll to', () => {
        draw(1000, 1000);
        expect(screen.queryByText(/Scroll sideways/)).toBeNull();
        expect(screen.getByText('Drag an edge.')).toBeTruthy();
        expect(screen.getByRole('region').getAttribute('aria-label')).toBe('Rows');

        // The control: the frame narrows under the table.
        box.client = 500;
        box.scroll = 600;
        act(() => resized.forEach((changed) => changed()));
        expect(screen.getByText('Scroll sideways. Drag an edge.')).toBeTruthy();
        expect(screen.getByRole('region').getAttribute('aria-label')).toBe('Rows, scroll');
    });

    it('leaves the last column the width the others do not take', () => {
        draw(1000, 1000);
        const widths = [...document.querySelectorAll('col')].map((col) => col.style.width);
        expect(widths).toEqual(['200px', '200px', '']);
        expect(document.querySelector('table')?.style.width).toBe('600px');
    });

    it('grows a stretched column from the edge it is drawn at, and never stores a change nobody sees', () => {
        const onWidth = draw(1000, 1000);
        const last = screen.getByRole('separator', {name: 'Resize end'});
        fireEvent.keyDown(last, {key: 'ArrowLeft'});
        expect(onWidth).not.toHaveBeenCalled();
        fireEvent.keyDown(last, {key: 'ArrowRight'});
        expect(onWidth).toHaveBeenCalledWith('end', 616, true);

        // The control: a column that is not stretched moves both ways, from its own width.
        fireEvent.keyDown(screen.getByRole('separator', {name: 'Resize middle'}), {key: 'ArrowLeft'});
        expect(onWidth).toHaveBeenLastCalledWith('middle', 184, true);
    });

    it('narrows the last column where the table is wider than its frame', () => {
        const onWidth = draw(500, 600);
        fireEvent.keyDown(screen.getByRole('separator', {name: 'Resize end'}), {key: 'ArrowLeft'});
        expect(onWidth).toHaveBeenCalledWith('end', 184, true);
    });
});
