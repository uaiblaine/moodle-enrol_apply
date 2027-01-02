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
 * What closes the decision sheet, and what does not.
 *
 * @module     enrol_apply/queue/Sheet.test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {fireEvent, render, screen} from '@testing-library/react';
import {Sheet} from '../../src/queue/Sheet';
import type {DecisionProps, Row} from '../../src/queue/types';

/** Every label reads as its own key. */
const labels = new Proxy({} as Record<string, string>, {get: (_, key) => String(key)});

const offer: DecisionProps = {
    sesskey: 'x', actions: [], message: {label: 'Message', help: ''}, note: {label: 'Note', help: ''}, groups: null, roles: null,
    summary: null, placesfull: '',
};

const rows = [{
    userenrolmentid: 7, applicant: {fullname: 'Ana', profileurl: '', picture: '', identity: [], tags: []},
    course: {id: 0, name: '', url: ''}, method: {id: 0, name: '', deciding: true, full: false, queueurl: ''},
}] as unknown as Row[];

/**
 * Open the sheet.
 *
 * @returns {object} What hears that it closes, and what hears that it is posted.
 */
const open = (): {onClose: jest.Mock, onCommit: jest.Mock} => {
    const heard = {onClose: jest.fn(), onCommit: jest.fn()};
    render(<Sheet labels={labels} decision="wait" rows={rows} offer={offer} {...heard} />);
    return heard;
};

/**
 * Press the dimmed page around the sheet, as a mouse does.
 *
 * @returns {void}
 */
const pressOutside = (): void => {
    const page = screen.getByRole('dialog').closest('.enrol_apply-qview-sheet') as HTMLElement;
    [fireEvent.pointerDown, fireEvent.mouseDown, fireEvent.mouseUp, fireEvent.click].forEach((press) => press(page));
};

it('stays open under a press outside, with nothing typed and with a message in it', () => {
    const {onClose, onCommit} = open();
    pressOutside();
    fireEvent.change(screen.getByRole('textbox', {name: 'Message'}), {target: {value: 'Come back in March'}});
    pressOutside();
    expect([onClose.mock.calls, onCommit.mock.calls]).toEqual([[], []]);
    expect(screen.getByRole('textbox', {name: 'Message'})).toHaveValue('Come back in March');
});

it('is closed by Escape, by its cross and by Back, and posts nothing', () => {
    const {onClose, onCommit} = open();
    fireEvent.keyDown(screen.getByRole('dialog'), {key: 'Escape'});
    fireEvent.click(screen.getByRole('button', {name: 'close'}));
    fireEvent.click(screen.getByRole('button', {name: 'back'}));
    expect([onClose.mock.calls.length, onCommit.mock.calls.length]).toEqual([3, 0]);
});
