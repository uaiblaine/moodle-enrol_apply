import{useMemo as r}from"react";import{jsx as l}from"react/jsx-runtime";/**
 * An icon of the assets, always decorative: the control it is in has the name.
 *
 * The only place that writes HTML. It takes a key of the assets' icons and no markup, so nothing but what PHP's
 * renderer wrote there can reach it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/Icon
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const c=({assets:e,name:n,className:s=""})=>{const t=Object.hasOwn(e.icons,n)?e.icons[n]:null,o=r(()=>({__html:t??""}),[t]);return t===null?null:l("span",{className:`enrol-apply-kit-icon ${s}`.trim(),"aria-hidden":"true",dangerouslySetInnerHTML:o})};export{c as Icon};
