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
 * The report's HTML in the page: a link in a cell is the same element after a repaint, or a press on it is lost.
 *
 * @module     enrol_apply/tests/datareport/cells
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {render} from '@testing-library/react';
import {Lines} from '../../src/datareport/cells';

describe('a cell drawn again', () => {
    it('keeps its link while its HTML is the same, and draws what changed', () => {
        const ana = '<a href="#ana">Ana</a>';
        const view = render(<Lines parts={[ana, 'Fire']} />);
        const link = view.container.querySelector('a');
        expect(link).not.toBeNull();

        view.rerender(<Lines parts={[ana, 'Water']} />);
        expect(view.container.querySelector('a')).toBe(link);
        expect(view.container.textContent).toBe('AnaWater');

        view.rerender(<Lines parts={['<a href="#bia">Bia</a>', 'Water']} />);
        expect(view.container.querySelector('a')?.getAttribute('href')).toBe('#bia');
    });
});
