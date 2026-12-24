import{num as n}from"./str";import{jsx as r}from"react/jsx-runtime";/**
 * A number that counts items: quiet beside what it counts, or loud on Filters.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/Counter
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const o=({value:e,loud:t=!1})=>e===void 0?null:t?r("span",{className:"enrol-apply-kit-badge","aria-hidden":"true",hidden:e===0,children:n(e)}):r("small",{className:"enrol-apply-kit-counter",children:n(e)});export{o as Counter};
