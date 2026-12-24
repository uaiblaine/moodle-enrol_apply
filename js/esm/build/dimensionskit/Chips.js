import{useRef as u}from"react";import{useKeptFocus as y}from"./focus";import{Icon as f}from"./Icon";import{fill as h}from"./str";import{jsx as o,jsxs as i}from"react/jsx-runtime";/**
 * The filters in force, each removed with one press, then "Clear all" from two up.
 *
 * The row stays in the page while it is empty, hidden: a chip that goes leaves the keyboard on the chip that takes
 * its place, or where the row's owner says when none is left.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/Chips
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const v=({assets:l,chips:n,onClearAll:m,aside:r,fallback:c})=>{const p=u(null),a=y(),s=e=>{const t=p.current?.querySelectorAll(".enrol-apply-kit-chip")??[];return t[Math.min(e,t.length-1)]??c?.()??null};return i("div",{className:"enrol-apply-kit-chips","data-region":"enrol-apply-kit-chips",hidden:n.length===0&&!r,ref:p,children:[n.map((e,t)=>i("button",{type:"button",className:"enrol-apply-kit-chip","aria-label":h(l.strings.removefilter,e.text),onClick:()=>{a(()=>s(t)),e.onRemove()},children:[o("span",{className:"enrol-apply-kit-chip-text",children:e.text}),o(f,{assets:l,name:"remove"})]},e.key)),n.length>1?o("button",{type:"button",className:"enrol-apply-kit-clearall",onClick:()=>{a(()=>s(0)),m()},children:l.strings.clearall}):null,r]})};export{v as Chips};
