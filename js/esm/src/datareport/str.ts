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
 * Words and numbers: filling the strings the props carry, and the wait as the report words it.
 *
 * There is no core/str for an ES module, so the strings arrive translated with their placeholders
 * ("{$a} applications"), and only the client knows the value.
 *
 * @module     enrol_apply/datareport/str
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {fill, fillObject, num} from '../kit';

export {fill, fillCount, fillObject, num} from '../kit';

/**
 * A wait in seconds as the report's formatter words it (formatters\submission::duration()).
 *
 * Minutes under an hour (at least one), hours under a day, then days and hours under ten days and
 * days alone after; keep the two in step.
 *
 * @param {object} labels The view's strings: waitminutes, waithours, waitdayshours, waitdays.
 * @param {number} seconds The wait.
 * @returns {string} The wait, worded.
 */
export const duration = (labels: Record<string, string>, seconds: number): string => {
    const s = Math.max(0, seconds);
    if (s < 3600) {
        return fill(labels.waitminutes, num(Math.max(1, Math.round(s / 60))));
    }
    if (s < 86400) {
        return fill(labels.waithours, num(Math.round(s / 3600)));
    }
    let days = Math.floor(s / 86400);
    let hours = Math.round((s - days * 86400) / 3600);
    if (hours === 24) {
        days++;
        hours = 0;
    }
    if (hours > 0 && days < 10) {
        return fillObject(labels.waitdayshours, {days: num(days), hours: num(hours)});
    }

    return fill(labels.waitdays, num(days));
};

/**
 * The text of a piece of the report's formatted HTML, for a title or an accessible name.
 *
 * Parsed in an inert template, so no script runs and no image loads.
 *
 * @param {string} html The cell's HTML.
 * @returns {string} Its text, with the line breaks between its parts read as one space.
 */
export const plain = (html: string): string => {
    const template = document.createElement('template');
    template.innerHTML = html;

    return (template.content.textContent || '').replace(/\s+/g, ' ').trim();
};
