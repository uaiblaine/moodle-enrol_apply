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
 * What must wait for the pointer to come up: a change of layout a press causes.
 *
 * A browser sends the click to what the press and the release have in common. A layout that moves between the
 * two (the search folding as the press takes its focus) puts something else under the pointer, and the click is
 * lost. So such a change runs as the click arrives, its target settled and its handlers still to run; without a
 * press it runs at once, which is the keyboard's path.
 *
 * On a touch screen the focus moves, and the click is aimed, after the finger has left: the release alone does
 * not end a press, its click does.
 *
 * Copied from theme_dimensions' filterline/press.ts, over this plugin's own hold; nothing is shared.
 *
 * @module     enrol_apply/datareport/press
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {hold} from './pending';

/**
 * How long a release waits for its click, in ms: past the 300 to 350 ms a touch browser takes to rule out a
 * double tap. A press that ends in no click (a drag, a tap on what takes none) ends after it.
 */
const CLICK_WAIT = 400;

/** The page's presses, and the one change that waits for them. */
export type Press = {
    /** What the document listens to, each in the capture phase, so a handler that stops the event hides no press. */
    listeners: Array<[string, EventListener]>,
    /** Run a change now, or once the press in course has ended; the last one given wins. */
    afterPress: (change: () => void) => void,
    /** Drop the change that waits. */
    forget: () => void,
    /** Drop it, and the press in course with it. */
    stop: () => void,
};

/**
 * Follow the page's presses, through the listeners it answers for the caller to put on the document.
 *
 * @param {string} key The name the wait is counted under for what waits for the page (Behat).
 * @returns {object} See Press.
 */
export const followPress = (key: string): Press => {
    let pressed = false;
    let timer = 0;
    let waiting: (() => void) | null = null;
    let release: (() => void) | null = null;

    /**
     * Drop the change that waits, and the hold on what waits for the page.
     *
     * @returns {void}
     */
    const forget = (): void => {
        waiting = null;
        release?.();
        release = null;
    };

    /**
     * Drop the change that waits and the press in course.
     *
     * @returns {void}
     */
    const stop = (): void => {
        window.clearTimeout(timer);
        pressed = false;
        forget();
    };

    /**
     * The press is over, by its click or by what says there will be none: what waited runs, before the click's
     * own handlers, which find the page as the change left it.
     *
     * @returns {void}
     */
    const end = (): void => {
        const change = waiting;
        window.clearTimeout(timer);
        pressed = false;
        try {
            change?.();
        } finally {
            forget();
        }
    };

    /**
     * Run a change now, or keep it until the press in course has ended.
     *
     * @param {Function} change What changes the layout.
     * @returns {void}
     */
    const afterPress = (change: () => void): void => {
        if (!pressed) {
            change();
            return;
        }
        waiting = change;
        release = release ?? hold(key);
    };

    return {
        listeners: [
            ['pointerdown', () => {
                window.clearTimeout(timer);
                pressed = true;
            }],
            // The pointer is up: its click is still to come, or never will.
            ['pointerup', () => {
                window.clearTimeout(timer);
                timer = window.setTimeout(end, CLICK_WAIT);
            }],
            ['click', end],
            ['contextmenu', end],
            ['pointercancel', end],
            // The Tab key is about to move the focus: nothing it causes waits for a pointer.
            ['keydown', (event) => {
                if ((event as KeyboardEvent).key === 'Tab') {
                    end();
                }
            }],
        ],
        afterPress: afterPress,
        forget: forget,
        stop: stop,
    };
};
