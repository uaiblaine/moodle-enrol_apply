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
 * Tests for the report bar's search: when an empty one folds.
 *
 * The buttons beside the field move as it folds, so a press that takes its focus must find them where they were until
 * its click has been aimed.
 *
 * @module     enrol_apply/datareport/Bar.test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useState} from 'react';
import type {ReactElement} from 'react';
import {act, fireEvent, render} from '@testing-library/react';
import {Bar} from '../../src/datareport/Bar';
import type {Chip} from '../../src/datareport/types';

/** The strings, each its own name. */
const LABELS: Record<string, string> = new Proxy({
    count: '{$a} pairs',
    removefilter: 'Remove filter {$a}',
}, {get: (target: Record<string, string>, name: string) => target[name] ?? name});

/** The filters the bar asked its view to release. */
const removed = jest.fn();

/**
 * The bar in a view that keeps the search's text and the chips.
 *
 * @returns {object} The bar.
 */
const View = (): ReactElement => {
    const [search, setSearch] = useState('');
    const [chips, setChips] = useState<Chip[]>([{key: 'status', text: 'Expired'}]);
    const nothing = (): void => undefined;

    return (
        <Bar
            labels={LABELS}
            narrow={false}
            scopes={[{value: 'attention', label: 'attention'}, {value: 'all', label: 'all'}]}
            scope="attention"
            total={3}
            facets={[]}
            values={{}}
            chips={chips}
            columns={[]}
            sets={[]}
            usedefault
            haswidths={false}
            view="auto"
            views={['auto', 'table', 'cards']}
            tableurl=""
            downloads={[]}
            search={search}
            searchmin={2}
            searching={false}
            onScope={nothing}
            onSearch={setSearch}
            onFacet={nothing}
            onRemoveChip={(key) => {
                removed(key);
                setChips([]);
            }}
            onClearFilters={nothing}
            onClearAll={nothing}
            onColumn={nothing}
            onSet={nothing}
            onDefaultColumns={nothing}
            onResetWidths={nothing}
            onView={nothing}
        />
    );
};

/** The holds on what waits for the page, by name (Behat). */
let held: string[] = [];

/** Take the bar away. */
let unmount: () => void;

/**
 * A control of the bar by its accessible name.
 *
 * @param {string} name The name.
 * @returns {HTMLElement} The control.
 */
const control = (name: string): HTMLElement => document.querySelector(`button[aria-label="${name}"]`) as HTMLElement;

/**
 * The search's field, or null while it is folded.
 *
 * @returns {HTMLElement|null} The field.
 */
const field = (): HTMLInputElement | null => document.querySelector('input[type="search"]');

/**
 * Open the empty search, then press a control and let go, its click still to come.
 *
 * @param {HTMLElement} target The control.
 * @returns {void}
 */
const leaveFor = (target: HTMLElement): void => {
    fireEvent.click(control('search'));
    expect(document.activeElement).toBe(field());
    fireEvent.pointerDown(target);
    fireEvent.mouseDown(target);
    act(() => target.focus());
    fireEvent.pointerUp(target);
};

/**
 * Let time go by.
 *
 * @param {number} ms How much of it.
 * @returns {void}
 */
const pass = (ms: number): void => act(() => {
    jest.advanceTimersByTime(ms);
});

beforeEach(() => {
    jest.useFakeTimers();
    held = [];
    const util = (window as unknown as {M: {util: Record<string, unknown>}}).M.util;
    util.js_pending = (key: string) => {
        held.push(key);
    };
    util.js_complete = (key: string) => {
        held.splice(held.indexOf(key), 1);
    };
    ({unmount} = render(<View />));
});

afterEach(() => {
    jest.useRealTimers();
});

describe('an empty search left by a press', () => {
    it('stays until the click, which opens the layer pressed and folds it', () => {
        // Changes that must make it fail: the blur folding the field at once; the bar following no press.
        leaveFor(control('columns'));
        expect(field()).not.toBeNull();
        expect(held).toEqual(['enrol_apply/datareport:fold']);
        fireEvent.click(control('columns'));
        expect(field()).toBeNull();
        expect(control('columns').getAttribute('aria-expanded')).toBe('true');
        expect(held).toEqual([]);
    });

    it('releases the filter of the chip pressed', () => {
        const chip = control('Remove filter Expired');
        leaveFor(chip);
        expect(field()).not.toBeNull();
        fireEvent.click(chip);
        expect(field()).toBeNull();
        expect(removed.mock.calls).toEqual([['status']]);
    });

    it('folds 400 ms after a release that no click follows, and not before', () => {
        leaveFor(control('columns'));
        pass(399);
        expect(field()).not.toBeNull();
        pass(1);
        expect(field()).toBeNull();
        expect(held).toEqual([]);
    });

    it.each(['pointercancel', 'contextmenu'])('folds at once when the press ends in a %s', (type) => {
        fireEvent.click(control('search'));
        fireEvent.pointerDown(control('columns'));
        act(() => control('columns').focus());
        expect(field()).not.toBeNull();
        fireEvent(control('columns'), new Event(type, {bubbles: true}));
        expect(field()).toBeNull();
    });

    it('stays open when the reader is back in it before the fold runs', () => {
        leaveFor(control('columns'));
        act(() => field()?.focus());
        expect(held).toEqual([]);
        pass(400);
        expect(field()).not.toBeNull();
    });

    it('leaves no hold behind when the bar goes', () => {
        leaveFor(control('columns'));
        expect(held).toHaveLength(1);
        unmount();
        expect(held).toEqual([]);
        // Nothing is left to run: a fold here would write to a bar that is gone.
        expect(jest.getTimerCount()).toBe(0);
    });
});

describe('an empty search left without a press', () => {
    it('folds at once', () => {
        fireEvent.click(control('search'));
        act(() => control('columns').focus());
        expect(field()).toBeNull();
        expect(held).toEqual([]);
    });

    it('folds at once on Tab, a press waiting for its click or not', () => {
        fireEvent.click(control('search'));
        fireEvent.pointerDown(field() as HTMLElement);
        fireEvent.pointerUp(field() as HTMLElement);
        fireEvent.keyDown(field() as HTMLElement, {key: 'Tab'});
        act(() => control('columns').focus());
        expect(field()).toBeNull();
    });
});

it('keeps a search with a text open, whatever is pressed', () => {
    fireEvent.click(control('search'));
    fireEvent.change(field() as HTMLElement, {target: {value: 'Ana'}});
    fireEvent.pointerDown(control('columns'));
    act(() => control('columns').focus());
    fireEvent.pointerUp(control('columns'));
    fireEvent.click(control('columns'));
    expect(field()?.value).toBe('Ana');
});
