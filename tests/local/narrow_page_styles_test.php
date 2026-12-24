<?php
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
 * The style rules that keep the queue and the review page inside their width.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace enrol_apply\local;

use PHPUnit\Framework\Attributes\CoversNothing;

/**
 * Tests reading styles.css: a layout has no other expression PHPUnit can see.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversNothing]
final class narrow_page_styles_test extends \basic_testcase {
    /**
     * The declarations of every rule whose selector list is exactly the one given.
     *
     * @param string $selector The selector.
     * @return array Value by property, the last one winning.
     */
    private function declarations(string $selector): array {
        $css = preg_replace('~/\*.*?\*/~s', '', file_get_contents(__DIR__ . '/../../styles.css'));
        preg_match_all('~(?<=[{};]|^)\s*' . preg_quote($selector, '~') . '\s*\{([^{}]*)\}~', $css, $rules);
        $this->assertNotEmpty($rules[1], "no rule for {$selector}");
        $found = [];
        foreach (explode(';', implode(';', $rules[1])) as $declaration) {
            if (str_contains($declaration, ':')) {
                [$property, $value] = array_map('trim', explode(':', $declaration, 2));
                $found[$property] = $value;
            }
        }

        return $found;
    }

    /**
     * The grid is never narrower than its frame, and its last handle never wider than the grid: a
     * handle past the edge would give a table that fits something to scroll to.
     *
     * Changes that must make it fail: the table's minimum width dropped (gate GW1), or the last handle
     * back over the edge (gate GW2).
     *
     * @return void
     */
    public function test_the_grid_fills_its_frame_and_stays_inside_it(): void {
        $table = $this->declarations('.enrol_apply-rview table.enrol_apply-rview-grid');
        $this->assertSame('100%', $table['min-width'] ?? null);
        $this->assertSame('fixed', $table['table-layout'], 'the premise: a column without a width takes the rest');

        $handle = $this->declarations('.enrol_apply-rview .enrol_apply-rview-resize');
        $this->assertSame('-4px', $handle['right'], 'the premise: a handle straddles its edge');
        $last = $this->declarations('.enrol_apply-rview .enrol_apply-rview-grid th:last-child .enrol_apply-rview-resize');
        $this->assertSame('0', $last['right']);
    }

    /**
     * The list keeps its distance from the filter bar, whose own rules give none.
     *
     * Changes that must make it fail: the distance dropped (gate BS1).
     *
     * @return void
     */
    public function test_the_list_keeps_its_distance_from_the_bar(): void {
        $bar = $this->declarations('.enrol-apply-kit-bar');
        $this->assertSame([], preg_grep('/^margin/', array_keys($bar)), 'the premise: the bar brings no margin of its own');
        $list = $this->declarations('.enrol_apply-rview .enrol_apply-rview-region:not(.enrol_apply-rview-bandregion)');
        $this->assertSame('0.75rem', $list['margin-top'] ?? null);
    }

    /**
     * On a phone the review page is as wide as the screen: a chip that ends in a group's name wraps,
     * and the row's negative margins are gone where there is one column.
     *
     * Changes that must make it fail: the chip kept on one line (gate RN1), the gutter kept (gate RN2), or
     * the way back sharing its line with previous and next (gate RN3).
     *
     * @return void
     */
    public function test_the_review_page_fits_a_phone(): void {
        $chip = $this->declarations('.enrol_apply-reviewstrip .badge');
        $this->assertSame('normal', $chip['white-space'] ?? null);
        $this->assertSame('anywhere', $chip['overflow-wrap'] ?? null);

        $row = $this->declarations('.enrol_apply-review .enrol_apply-reviewcolumns');
        $this->assertSame('0', $row['--bs-gutter-x'] ?? null);

        $back = $this->declarations('.enrol_apply-applicationnav .enrol_apply-navqueue');
        $this->assertSame('0 0 100%', $back['flex'] ?? null, 'the way back has a line of its own');
        $next = $this->declarations('.enrol_apply-applicationnav .enrol_apply-navnext');
        $this->assertSame('auto', $next['margin-inline-start'] ?? null, 'next keeps the end of its line');
    }

    /**
     * The queue's boxes keep the brand on a light page and the page's own control colour on a dark one: a
     * theme lifts that colour until it reads there, and a colour stated on the box would beat it.
     *
     * Changes that must make it fail: the brand's fill kept on a dark page (gate CB1).
     *
     * @return void
     */
    public function test_the_queues_boxes_take_the_dark_pages_control_colour(): void {
        $light = $this->declarations('.enrol_apply-qview .enrol_apply-rview-pick');
        $this->assertSame('var(--enrol-apply-brand-fill)', $light['accent-color'], 'the control: the brand on a light page');
        $dark = $this->declarations(':root[data-bs-theme="dark"] .enrol_apply-qview .enrol_apply-rview-pick');
        $this->assertSame('inherit', $dark['accent-color']);
    }

    /**
     * A control of the table reached going up stops below the heading row that stays over the rows.
     *
     * Changes that must make it fail: the frame scrolling it to its very top (gate FO1).
     *
     * @return void
     */
    public function test_the_tables_heading_does_not_cover_the_focus(): void {
        $frame = $this->declarations('.enrol_apply-table .table-responsive');
        $heading = $this->declarations('.enrol_apply-table table thead th');
        $this->assertSame('sticky', $heading['position'], 'the premise: the heading stays');
        $this->assertSame('8.5rem', $frame['scroll-padding-top'] ?? null);
    }

    /**
     * The queue's dock, sticky over the rows, has the page scroll clear of it and brings back the control
     * it appears over. The behaviour is Jest's (js/esm/tests/queue/Dock.test.tsx); this holds the source.
     *
     * Changes that must make it fail: no scroll padding (gate FO2), one left behind when the dock goes
     * (gate FO3), the focus left under it (gate FO4), or the page scrolled for the dock's own buttons, which
     * sit in the room it keeps clear (gate FO5).
     *
     * @return void
     */
    public function test_the_dock_does_not_cover_the_focus(): void {
        $dock = file_get_contents(__DIR__ . '/../../js/esm/src/queue/Dock.tsx');
        $this->assertMatchesRegularExpression('~const room = .+offsetHeight.+px.;\n\s+page\.scrollPaddingBottom = room;~', $dock);
        $this->assertMatchesRegularExpression('~\n        measure\(\);\n~', $dock);
        $this->assertStringContainsString('page.scrollPaddingBottom = before;', $dock);
        $this->assertStringContainsString("focused.scrollIntoView({block: 'nearest', inline: 'nearest'});", $dock);

        $this->assertStringContainsString("element.style.setProperty('--enrol-apply-dock-room', room);", $dock);
        $button = $this->declarations('.enrol_apply-qview .enrol_apply-qview-dock .btn');
        $this->assertSame('calc(var(--enrol-apply-dock-room, 0px) * -1)', $button['scroll-margin-bottom'] ?? null);
    }
}
