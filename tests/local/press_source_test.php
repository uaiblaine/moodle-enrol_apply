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
 * Tests for what a press must find still in place when its click arrives, read from the client's sources.
 *
 * @package    enrol_apply
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace enrol_apply\local;

use PHPUnit\Framework\Attributes\CoversNothing;

/**
 * HTML written again between a press and its release takes the element away from under the pointer, and the click is
 * lost.
 *
 * The behaviour is Jest's (js/esm/tests/datareport/cells.test.tsx); this holds the sources where Jest does not run.
 *
 * @package    enrol_apply
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversNothing]
final class press_source_test extends \basic_testcase {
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
        // The kit's copy writes its icons, from its own assets; the kit's suite holds how.
        sort($users);
        $this->assertSame(['datareport/cells.tsx', 'dimensionskit/Icon.tsx'], $users);
        $this->assertStringContainsString("\nexport const Html = memo(Drawn);\n", (string) file_get_contents($root . $users[0]));
    }
}
