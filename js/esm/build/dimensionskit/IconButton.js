import{Counter as y}from"./Counter";import{Icon as a}from"./Icon";import{previews as E}from"./preview";import{jsx as o,jsxs as B}from"react/jsx-runtime";/**
 * A control with an icon and no visible word: its accessible name, and the tooltip that repeats it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/IconButton
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const P=({assets:t,icon:i,label:r,tip:s,chevron:l=!1,badge:p,pressed:d,popup:u,expanded:c,controls:m,held:e=!1,preview:n,onClick:b,onKeyDown:f,ref:v})=>B("button",{type:"button",className:"enrol-apply-kit-iconbtn","aria-label":r,"data-enrol-apply-kit-tip":s??r,"aria-pressed":d,"aria-haspopup":u,"aria-expanded":c,"aria-controls":m,"aria-disabled":e||void 0,ref:v,onClick:e?void 0:b,onKeyDown:e?void 0:f,...n?E(n.onPreview,n.criterion):{},children:[o(a,{assets:t,name:i}),l?o(a,{assets:t,name:"chevron",className:"enrol-apply-kit-chevron"}):null,o(y,{value:p,loud:!0})]});export{P as IconButton};
