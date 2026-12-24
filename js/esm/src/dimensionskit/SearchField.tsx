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
 * The search in place: a button that opens into a field, and the eraser that empties the field and keeps it open.
 *
 * Its owner decides when it folds, since that moves what is around it; Escape alone folds it at once from here, the
 * text staying in force, and gives the keyboard back to the button.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/SearchField
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useEffect, useRef} from 'react';
import type {FocusEvent, ReactElement, RefObject} from 'react';
import {Icon} from './Icon';
import {IconButton} from './IconButton';
import type {BarAssets, Search} from './types';

type SearchFieldProps = {
    assets: BarAssets,
    search: Search,
    open: boolean,
    /** Whether the short placeholder is drawn; the name keeps the whole one. */
    narrow?: boolean,
    onOpen: () => void,
    onEscape: () => void,
    /** The focus left the field and its eraser, for this element or, when null, for nothing on the page. */
    onLeave: (next: Element | null) => void,
    button: RefObject<HTMLButtonElement | null>,
    input: RefObject<HTMLInputElement | null>,
};

/**
 * The button, or the open field.
 *
 * @param {object} props See SearchFieldProps.
 * @returns {object} The control.
 */
export const SearchField = ({assets, search, open, narrow = false, onOpen, onEscape, onLeave, button,
        input}: SearchFieldProps): ReactElement => {
    const wasopen = useRef(open);
    useEffect(() => {
        if (open && !wasopen.current) {
            input.current?.focus();
        }
        wasopen.current = open;
    }, [open, input]);

    if (!open) {
        return <IconButton assets={assets} icon="search" label={search.placeholder} onClick={onOpen} ref={button} />;
    }

    return (
        <span
            className="enrol-apply-kit-search-field"
            onBlur={(event: FocusEvent<HTMLSpanElement>) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    onLeave(event.relatedTarget);
                }
            }}
        >
            {search.busy && search.value.trim().length >= search.min
                ? <span className="enrol-apply-kit-spin" aria-hidden="true" />
                : <Icon assets={assets} name="search" />}
            <input
                ref={input}
                type="search"
                className="enrol-apply-kit-search-input"
                aria-label={search.placeholder}
                placeholder={narrow && search.short ? search.short : search.placeholder}
                autoComplete="off"
                value={search.value}
                onChange={(event) => search.onChange(event.target.value)}
                onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                        // The browser would empty a search field on this key.
                        event.preventDefault();
                        onEscape();
                    }
                }}
            />
            {search.value !== '' ? (
                <button
                    type="button"
                    className="enrol-apply-kit-eraser"
                    aria-label={assets.strings.cleartext}
                    data-enrol-apply-kit-tip={assets.strings.cleartext}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                        search.onChange('');
                        input.current?.focus();
                    }}
                >
                    <Icon assets={assets} name="eraser" />
                </button>
            ) : null}
        </span>
    );
};
