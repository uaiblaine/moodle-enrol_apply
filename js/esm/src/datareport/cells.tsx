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
 * A cell drawn from the server's formatted HTML, one fact per line.
 *
 * A data report's cells are formatted on the server, where the masking and the escaping ran, so a cell
 * is inserted as HTML and never built here. A cell that holds several facts has them joined by a
 * newline; the first line is the cell's line and the others its sub-lines. Every line ends in an
 * ellipsis, its whole text in its title.
 *
 * @module     enrol_apply/datareport/cells
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {memo} from 'react';
import type {ReactElement} from 'react';
import {plain} from './str';

/**
 * A cell's lines: the whole HTML as one line, or one per newline-joined fact.
 *
 * @param {string} html The cell's HTML.
 * @param {boolean} multiline Whether the cell's formatter joins several facts.
 * @returns {Array} The lines, as HTML.
 */
export const splitLines = (html: string, multiline: boolean): string[] => {
    if (!multiline) {
        return [html];
    }

    return html.split('\n').map((line) => line.trim()).filter((line) => line !== '');
};

/** One piece of the report's HTML: its class, its title, whether it is decorative, and a div instead of a span. */
type Piece = {html: string, name?: string, title?: string, decorative?: boolean, block?: boolean};

/**
 * One piece of the report's HTML, as the server gave it.
 *
 * @param {object} props The piece.
 * @returns {object} The element that holds it.
 */
const Drawn = ({html, name, title, decorative = false, block = false}: Piece): ReactElement => {
    const Tag = block ? 'div' : 'span';

    return (
        <Tag
            className={name}
            title={title}
            aria-hidden={decorative || undefined}
            dangerouslySetInnerHTML={{__html: html}}
        />
    );
};

/**
 * The piece, drawn anew only when it changes: React writes the HTML again at every render otherwise, and a link
 * replaced between a press and its release loses its click, and the focus with it.
 */
export const Html = memo(Drawn);

/**
 * One cell's content: its first line, then its sub-lines.
 *
 * @param {object} props The cell's lines, as HTML.
 * @returns {object} The lines.
 */
export const Lines = ({parts}: {parts: string[]}): ReactElement => (
    <>
        {parts.map((part, index) => (
            <Html
                key={index}
                name={index === 0 ? 'enrol_apply-rview-c' : 'enrol_apply-rview-sub'}
                title={plain(part)}
                html={part}
            />
        ))}
    </>
);
