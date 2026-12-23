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
 * Tests for what waits for a press to end, read from the sources of the data report's bar.
 *
 * @package    enrol_apply
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace enrol_apply\local;

use PHPUnit\Framework\Attributes\CoversNothing;

/**
 * The bar's empty search folds as the click that leaves it arrives: the buttons beside the field move with the fold,
 * so at the press it left nothing under the pointer and the click was lost.
 *
 * The behaviour is Jest's (js/esm/tests/datareport/Bar.test.tsx); this holds the sources where Jest does not run.
 *
 * @package    enrol_apply
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversNothing]
final class press_source_test extends \basic_testcase {
    /**
     * A source of the views' shared parts.
     *
     * @param string $name The file's name under js/esm/src/datareport.
     * @return string Its text.
     */
    private function source(string $name): string {
        $file = dirname(__DIR__, 2) . '/js/esm/src/datareport/' . $name;
        $this->assertFileExists($file);

        return (string) file_get_contents($file);
    }

    /**
     * The bar follows the page's presses and hands them its fold.
     *
     * Changes that must make it fail: the blur closing the search at once; the listeners not put on the document, or
     * left there; a fold that waits closing a search the reader is back in.
     *
     * @return void
     */
    public function test_the_bar_folds_with_the_click(): void {
        $bar = $this->source('Bar.tsx');
        $this->assertStringContainsString("import {followPress} from './press';", $bar);
        $this->assertMatchesRegularExpression(
            "~onBlur=\{\(\) => \{\s*if \(props\.search === ''\) \{\s*press\.afterPress\(\(\) => closeSearch\(false\)\);~",
            $bar
        );
        $this->assertSame(1, substr_count($bar, 'closeSearch(false)'), 'Nothing else folds it without the focus.');
        $this->assertStringContainsString('onFocus={press.forget}', $bar);
        $this->assertStringContainsString(
            'press.listeners.forEach(([type, listener]) => document.addEventListener(type, listener, true));',
            $bar
        );
        $this->assertMatchesRegularExpression(
            '~document\.removeEventListener\(type, listener, true\)\);\s*press\.stop\(\);~',
            $bar
        );
    }

    /**
     * A press ends with its click, or with what says there will be none, never with the release alone.
     *
     * Changes that must make it fail: a press that ends with the release (a tap is aimed after it) or never ends; the
     * Tab key waiting for a pointer.
     *
     * @return void
     */
    public function test_a_press_ends_with_its_click(): void {
        $press = $this->source('press.ts');
        $this->assertStringContainsString("\nconst CLICK_WAIT = 400;", $press);
        preg_match_all("~\['([a-z]+)', (end\b|\()~", $press, $found, PREG_SET_ORDER);
        $this->assertSame(
            ['pointerdown', 'pointerup', 'click ends', 'contextmenu ends', 'pointercancel ends', 'keydown'],
            array_map(fn(array $one): string => $one[1] . ($one[2] === 'end' ? ' ends' : ''), $found)
        );
        $this->assertMatchesRegularExpression(
            '~window\.clearTimeout\(timer\);\s*timer = window\.setTimeout\(end, CLICK_WAIT\);~',
            $press
        );
        $this->assertMatchesRegularExpression("~\.key === 'Tab'\) \{\s*end\(\);~", $press);
    }

    /**
     * The report's HTML is written by one component, drawn anew only when it changes: React writes it again at every
     * render otherwise, and a row's link replaced between a press and its release loses its click.
     *
     * @return void
     */
    public function test_the_reports_html_is_written_once(): void {
        $root = dirname(__DIR__, 2) . '/js/esm/src/';
        $users = [];
        foreach (new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($root, \FilesystemIterator::SKIP_DOTS)) as $file) {
            if (str_contains((string) file_get_contents($file->getPathname()), 'dangerouslySetInnerHTML=')) {
                $users[] = substr($file->getPathname(), strlen($root));
            }
        }
        $this->assertSame(['datareport/cells.tsx'], $users);
        $this->assertStringContainsString("\nexport const Html = memo(Drawn);\n", (string) file_get_contents($root . $users[0]));
    }
}
