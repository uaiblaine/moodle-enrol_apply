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
 * Tests for the wording of the plugin's Behat steps, read from its contexts.
 *
 * @package    enrol_apply
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace enrol_apply\local;

use Behat\Behat\Definition\Pattern\PatternTransformer;
use Behat\Behat\Definition\Pattern\Policy\RegexPatternPolicy;
use Behat\Behat\Definition\Pattern\Policy\TurnipPatternPolicy;
use PHPUnit\Framework\Attributes\CoversNothing;

/**
 * Behat loads the contexts of every plugin of a site into one suite and refuses all of it when two define one step,
 * which the continuous integration of a single plugin never meets.
 *
 * @package    enrol_apply
 * @category   test
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversNothing]
final class behat_steps_test extends \basic_testcase {
    /**
     * Each step names what this plugin is about (apply, applied, applicant, application) outside its quoted values, and is
     * read whole.
     *
     * No other plugin of the family writes a step about an application, so no other can write the same one.
     *
     * @return void
     */
    public function test_every_step_names_the_application(): void {
        foreach ($this->own_steps() as $step) {
            if ($step[0] === '/') {
                $this->assertMatchesRegularExpression('~^/\^.*\$/$~', $step, 'A step matches part of a line');
            }
            $words = preg_replace('~"\(\?P<.*?\)"|:\w+~', '', $step);
            $this->assertMatchesRegularExpression('~\b(?:apply|applied|applicants?|applications?)\b~', $words, $step);
        }
    }

    /**
     * Every step is used by a feature, and each line that uses one is answered by that step alone, core's included.
     *
     * A step's placeholders can take in the wording of another one: Behat then calls the line ambiguous.
     *
     * @return void
     */
    public function test_no_line_of_a_feature_is_answered_by_two_steps(): void {
        global $CFG;

        $transformer = new PatternTransformer();
        $transformer->registerPatternPolicy(new RegexPatternPolicy());
        $transformer->registerPatternPolicy(new TurnipPatternPolicy());

        $directories = array_filter(\core_component::get_core_subsystems());
        $directories[] = $CFG->libdir;
        $files = [];
        foreach ($directories as $directory) {
            $files = array_merge($files, glob($directory . '/tests/behat/behat_*.php'));
        }
        $core = $this->steps(array_unique($files));
        // The control: core's general steps are among them.
        $this->assertContains('/^I reload the page$/', $core);

        $lines = [];
        foreach (glob(dirname(__DIR__) . '/behat/*.feature') as $file) {
            preg_match_all('~^\s*(?:Given|When|Then|And|But) (.+?)\s*$~m', (string) file_get_contents($file), $matches);
            $lines = array_merge($lines, $matches[1]);
        }

        $own = $this->own_steps();
        $all = [];
        foreach (array_unique(array_merge($own, $core)) as $step) {
            $all[$step] = $transformer->transformPatternToRegex($step);
        }
        foreach ($own as $step) {
            $uses = preg_grep($all[$step], $lines);
            $this->assertNotEmpty($uses, "No feature uses: $step");
            foreach (array_unique($uses) as $line) {
                $answers = array_keys(array_filter($all, static fn(string $regex): bool => (bool) preg_match($regex, $line)));
                $this->assertSame([$step], $answers, $line);
            }
        }
    }

    /**
     * The steps this plugin's contexts define.
     *
     * @return string[]
     */
    private function own_steps(): array {
        $steps = $this->steps(glob(dirname(__DIR__) . '/behat/behat_*.php'));
        $this->assertNotEmpty($steps);

        return $steps;
    }

    /**
     * The steps some contexts define, as their docblocks or attributes write them.
     *
     * @param string[] $files The contexts' files.
     * @return string[]
     */
    private function steps(array $files): array {
        $steps = [];
        foreach ($files as $file) {
            preg_match_all(
                '~^\s*(?:\*\s*@(?:Given|When|Then)\s+(.+?)|\#\[(?:Given|When|Then)\([\'"](.+)[\'"]\)\])\s*$~m',
                (string) file_get_contents($file),
                $matches,
                PREG_SET_ORDER
            );
            foreach ($matches as $match) {
                $steps[] = $match[2] ?? $match[1];
            }
        }

        return $steps;
    }
}
