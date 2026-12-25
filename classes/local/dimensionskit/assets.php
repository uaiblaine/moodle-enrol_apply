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

namespace enrol_apply\local\dimensionskit;

use core\output\pix_icon;

/**
 * What the filter bar needs from the server: its words in the page's language and its icons, rendered.
 *
 * A surface puts export() in its props as "assets". The icons are core's pix keys, so a theme's icon map and its pix
 * overrides reach the bar; the client writes them as HTML, and takes HTML from nowhere else.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @package    enrol_apply
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class assets {
    /**
     * The automatic view: a table beside two cards, which is what it chooses between.
     *
     * Font Awesome has no glyph of it, and a pix file would be an image, which takes no colour from its button.
     */
    private const AUTO_ICON = '<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"'
        . ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'
        . '<path d="M2 3h7v10H2zM11 3h3v4h-3zM11 9h3v4h-3z"/></svg>';

    /**
     * The words and the icons.
     *
     * A surface may add icons of its own under keys of its own, rendered by the same renderer and never from text a
     * user wrote.
     *
     * @return array strings and icons, each name => value.
     */
    public static function export(): array {
        return ['strings' => self::strings(), 'icons' => self::icons()];
    }

    /**
     * The Font Awesome icons behind the pix keys core has no glyph for.
     *
     * The plugin's own icon map callback returns it. There is no pix file behind these keys: they are drawn by the
     * themes that render icons through Font Awesome.
     *
     * @return array Icon name => Font Awesome class.
     */
    public static function icon_map(): array {
        return [
            'enrol_apply:cards' => 'fa-grip',
            'enrol_apply:columns' => 'fa-table-columns',
            'enrol_apply:list' => 'fa-list',
            'enrol_apply:organise' => 'fa-arrow-down-wide-short',
        ];
    }

    /**
     * The words, with their placeholders: the client fills them, since only it knows the values.
     *
     * @return array Name => string.
     */
    private static function strings(): array {
        return [
            'allgroupings' => get_string('kit_allgroupings', 'enrol_apply'),
            'alwaysshown' => get_string('kit_alwaysshown', 'enrol_apply'),
            'any' => get_string('kit_any', 'enrol_apply'),
            'cards' => get_string('kit_cards', 'enrol_apply'),
            'clearall' => get_string('kit_clearall', 'enrol_apply'),
            'clearfilters' => get_string('kit_clearfilters', 'enrol_apply'),
            'cleartext' => get_string('kit_cleartext', 'enrol_apply'),
            'columns' => get_string('kit_columns', 'enrol_apply'),
            'columnsets' => get_string('kit_columnsets', 'enrol_apply'),
            'count' => get_string('kit_count', 'enrol_apply'),
            'defaultcolumns' => get_string('kit_defaultcolumns', 'enrol_apply'),
            'download' => get_string('kit_download', 'enrol_apply'),
            'facetchip' => get_string('kit_facetchip', 'enrol_apply'),
            'favourites' => get_string('kit_favourites', 'enrol_apply'),
            'favouritescount' => get_string('kit_favouritescount', 'enrol_apply'),
            'filters' => get_string('kit_filters', 'enrol_apply'),
            'filtersinforce' => get_string('kit_filtersinforce', 'enrol_apply'),
            'groupby' => get_string('kit_groupby', 'enrol_apply'),
            'grouping' => get_string('kit_grouping', 'enrol_apply'),
            'list' => get_string('kit_list', 'enrol_apply'),
            'more' => get_string('kit_more', 'enrol_apply'),
            'moregrouping' => get_string('kit_moregrouping', 'enrol_apply'),
            'new' => get_string('kit_new', 'enrol_apply'),
            'nomatch' => get_string('kit_nomatch', 'enrol_apply'),
            'organise' => get_string('kit_organise', 'enrol_apply'),
            'removefilter' => get_string('kit_removefilter', 'enrol_apply'),
            'resetwidths' => get_string('kit_resetwidths', 'enrol_apply'),
            'searchchip' => get_string('kit_searchchip', 'enrol_apply'),
            'searchoptions' => get_string('kit_searchoptions', 'enrol_apply'),
            'show' => get_string('kit_show', 'enrol_apply'),
            'showcount' => get_string('kit_showcount', 'enrol_apply'),
            'sortby' => get_string('kit_sortby', 'enrol_apply'),
            'startfilter' => get_string('kit_startfilter', 'enrol_apply'),
            'table' => get_string('kit_table', 'enrol_apply'),
            'view' => get_string('kit_view', 'enrol_apply'),
            'viewauto' => get_string('kit_viewauto', 'enrol_apply'),
            'viewautohint' => get_string('kit_viewautohint', 'enrol_apply'),
        ];
    }

    /**
     * The icons, each decorative: the control it is in has the name.
     *
     * @return array Name => HTML.
     */
    private static function icons(): array {
        global $OUTPUT;

        return [
            'auto' => self::AUTO_ICON,
            'cards' => $OUTPUT->render(new pix_icon('cards', '', 'enrol_apply')),
            'chevron' => $OUTPUT->render(new pix_icon('t/expanded', '')),
            'columns' => $OUTPUT->render(new pix_icon('columns', '', 'enrol_apply')),
            'download' => $OUTPUT->render(new pix_icon('t/download', '')),
            'eraser' => $OUTPUT->render(new pix_icon('e/clear_formatting', '')),
            'filter' => $OUTPUT->render(new pix_icon('i/filter', '')),
            'list' => $OUTPUT->render(new pix_icon('list', '', 'enrol_apply')),
            'organise' => $OUTPUT->render(new pix_icon('organise', '', 'enrol_apply')),
            'remove' => $OUTPUT->render(new pix_icon('e/cancel', '')),
            'reset' => $OUTPUT->render(new pix_icon('t/reset', '')),
            'search' => $OUTPUT->render(new pix_icon('i/search', '')),
            'star' => $OUTPUT->render(new pix_icon('i/star-o', '')),
            'staron' => $OUTPUT->render(new pix_icon('i/star', '')),
            'table' => $OUTPUT->render(new pix_icon('e/table', '')),
            'tick' => $OUTPUT->render(new pix_icon('i/checked', '')),
        ];
    }
}
