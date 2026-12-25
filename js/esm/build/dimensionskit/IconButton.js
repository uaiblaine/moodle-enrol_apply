import{Counter as y}from"./Counter";import{Icon as a}from"./Icon";import{jsx as n,jsxs as E}from"react/jsx-runtime";/**
 * A control with an icon and no visible word: its accessible name, and the tooltip that repeats it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/IconButton
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const H=({assets:o,icon:r,label:t,tip:s,chevron:l=!1,badge:p,pressed:i,popup:d,expanded:u,controls:c,held:e=!1,onClick:m,onKeyDown:b,ref:f})=>E("button",{type:"button",className:"enrol-apply-kit-iconbtn","aria-label":t,"data-enrol-apply-kit-tip":s??t,"aria-pressed":i,"aria-haspopup":d,"aria-expanded":u,"aria-controls":c,"aria-disabled":e||void 0,ref:f,onClick:e?void 0:m,onKeyDown:e?void 0:b,children:[n(a,{assets:o,name:r}),l?n(a,{assets:o,name:"chevron",className:"enrol-apply-kit-chevron"}):null,n(y,{value:p,loud:!0})]});export{H as IconButton};
