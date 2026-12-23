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
 * What the dock covers: the page scrolls clear of it while it is drawn.
 *
 * jsdom lays nothing out, so the boxes are stated by the test.
 *
 * @module     enrol_apply/queue/Dock.test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {render} from '@testing-library/react';
import {Dock} from '../../src/queue/Dock';

const labels = {selected: '{$a} selected', dock: 'Decisions'};

const box = {height: 56, top: 552};

let resized: (() => void) | null = null;

/** What was asked to come into view. */
const brought = jest.fn();

/**
 * A control of a row that has the focus, at a height of the window.
 *
 * @param {number} bottom Its bottom edge.
 * @returns {void}
 */
const focusAt = (bottom: number): void => {
    const control = document.createElement('input');
    control.getBoundingClientRect = () => ({top: bottom - 16, bottom}) as DOMRect;
    document.body.append(control);
    control.focus();
};

/**
 * Draw the dock.
 *
 * @returns {object} What the library answers.
 */
const draw = (): ReturnType<typeof render> =>
    render(<Dock labels={labels} count={1} methods={1} actions={[]} onDecide={jest.fn()} />);

beforeEach(() => {
    box.height = 56;
    brought.mockReset();
    document.body.replaceChildren();
    document.documentElement.style.scrollPaddingBottom = '';
    HTMLElement.prototype.scrollIntoView = brought;
    jest.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(() => box.height);
    jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(() => ({top: box.top}) as DOMRect);
    (globalThis as unknown as {ResizeObserver: unknown}).ResizeObserver = class {
        constructor(changed: () => void) {
            resized = changed;
        }
        observe(): void {
            // The test calls the observer itself.
        }
        disconnect(): void {
            resized = null;
        }
    };
});

afterEach(() => {
    jest.restoreAllMocks();
    delete (globalThis as unknown as {ResizeObserver?: unknown}).ResizeObserver;
});

it('has the page scroll clear of its height, followed as it wraps, and no longer once it is gone', () => {
    document.documentElement.style.scrollPaddingBottom = '7px';
    const {unmount} = draw();
    expect(document.documentElement.style.scrollPaddingBottom).toBe('60px');
    box.height = 134;
    resized?.();
    expect(document.documentElement.style.scrollPaddingBottom).toBe('138px');
    unmount();
    expect(document.documentElement.style.scrollPaddingBottom).toBe('7px');
    expect(resized).toBeNull();
});

it('brings back the control it appears over, and moves nothing for one it leaves in sight', () => {
    focusAt(400);
    draw().unmount();
    expect(brought).not.toHaveBeenCalled();
    focusAt(570);
    draw();
    expect(brought).toHaveBeenCalledTimes(1);
    expect(brought).toHaveBeenCalledWith({block: 'nearest', inline: 'nearest'});
});
