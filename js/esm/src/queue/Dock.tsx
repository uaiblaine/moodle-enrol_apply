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
 * The dock under the rows: how many applications are selected and the three decisions.
 *
 * The decisions are the table's (renderer::queue_actions(), which the props carry): the same labels,
 * in the same order and the same styles, Cancel applications, Defer, Confirm. Each opens the decision
 * sheet; nothing posts from here. The count is worded "on this page", because that is what a selection
 * is: it is cleared
 * whenever the page, the scope, a filter, the search or the sort changes. On the queues that span
 * methods it adds how many methods the selection spans, when more than one, because the sheet then asks a
 * message per method. Drawn only while something is selected; the view keeps it out otherwise, so what
 * announces the count is {@link SelectionStatus}, which is on the page before there is anything to say.
 *
 * It sticks to the window's bottom edge over the rows still to scroll by, so while it is drawn the page
 * keeps what it scrolls into view clear of it (WCAG 2.4.11), as core does for its own sticky footer.
 *
 * @module     enrol_apply/queue/Dock
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useLayoutEffect, useRef} from 'react';
import type {ReactElement, RefObject} from 'react';
import {fill, num} from '../datareport/str';
import type {Action, Decision} from './types';

type DockProps = {
    labels: Record<string, string>,
    count: number,
    /** How many enrolment methods the selection spans; 1 on a method's queue. */
    methods: number,
    actions: Action[],
    /** Open the sheet for a decision; the button pressed gets the focus back when the sheet closes. */
    onDecide: (decision: Decision, button: HTMLButtonElement) => void,
};

/** What is left between the dock and what is scrolled clear of it, in pixels: room for a focus ring. */
const RING = 4;

/**
 * Keep what the page scrolls into view clear of the dock while it is drawn, at its own height: it wraps on
 * a phone. A row's control that has the focus as the dock appears, or grows, over it is brought back into
 * sight. The same room is handed to the stylesheet, which takes it back from the dock's own buttons: they
 * sit inside it, and the page would scroll for each one focused.
 *
 * @param {object} dock The dock.
 * @returns {void}
 */
const useClearOf = (dock: RefObject<HTMLDivElement | null>): void => {
    useLayoutEffect(() => {
        const element = dock.current;
        if (!element) {
            return undefined;
        }
        const page = document.documentElement.style;
        const before = page.scrollPaddingBottom;
        /**
         * State the dock's height, and its distance from the edge, as the page's scroll padding, and show what
         * it covers of the focus.
         *
         * @returns {void}
         */
        const measure = (): void => {
            const gap = parseFloat(window.getComputedStyle(element).bottom) || 0;
            const room = `${Math.ceil(element.offsetHeight + gap) + RING}px`;
            page.scrollPaddingBottom = room;
            element.style.setProperty('--enrol-apply-dock-room', room);

            const focused = document.activeElement;
            if (!focused?.closest('[data-region="enrol_apply-rows"]')) {
                return;
            }
            const covers = element.getBoundingClientRect();
            const box = focused.getBoundingClientRect();
            if (box.bottom > covers.top && box.top < covers.bottom) {
                focused.scrollIntoView({block: 'nearest', inline: 'nearest'});
            }
        };
        measure();

        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
        observer?.observe(element);

        return () => {
            observer?.disconnect();
            page.scrollPaddingBottom = before;
        };
    }, [dock]);
};

/**
 * What a screen reader hears of the selection: the dock's count, from a live region that outlives the dock.
 *
 * @param {object} props The strings, how many rows are selected and how many methods they span.
 * @returns {object} The region, empty while nothing is selected.
 */
export const SelectionStatus = ({labels, count, methods}: {labels: Record<string, string>, count: number,
        methods: number}): ReactElement => (
    <span className="visually-hidden" role="status" data-region="enrol_apply-selected">
        {count > 0 ? fill(labels.selected, num(count)) + (methods > 1 ? ' ' + fill(labels.dockmethods, num(methods)) : '') : ''}
    </span>
);

/**
 * The dock.
 *
 * @param {object} props See DockProps.
 * @returns {object} The dock.
 */
export const Dock = ({labels, count, methods, actions, onDecide}: DockProps): ReactElement => {
    const dock = useRef<HTMLDivElement | null>(null);
    useClearOf(dock);

    return (
        <div
            className="enrol_apply-qview-dock"
            ref={dock}
            role="region"
            aria-label={labels.dock}
            data-region="enrol_apply-dock"
        >
            <span className="enrol_apply-qview-dockcount">
                {fill(labels.selected, num(count))}
                {methods > 1 ? (
                    <span className="enrol_apply-qview-dockmethods">{' ' + fill(labels.dockmethods, num(methods))}</span>
                ) : null}
            </span>
            <div className="enrol_apply-qview-dockactions">
                {actions.map((action) => (
                    <button
                        key={action.value}
                        type="button"
                        className={'btn ' + action.classes}
                        onClick={(event) => onDecide(action.value, event.currentTarget)}
                    >
                        {action.label}
                    </button>
                ))}
            </div>
        </div>
    );
};
