import{Counter as y}from"./Counter";import{Icon as t}from"./Icon";import{jsx as e,jsxs as f}from"react/jsx-runtime";/**
 * A control with an icon and no visible word: its accessible name, and the tooltip that repeats it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/IconButton
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const B=({assets:o,icon:a,label:n,tip:r,chevron:s=!1,badge:l,pressed:p,popup:i,expanded:c,controls:m,onClick:u,onKeyDown:d,ref:b})=>f("button",{type:"button",className:"enrol-apply-kit-iconbtn","aria-label":n,"data-enrol-apply-kit-tip":r??n,"aria-pressed":p,"aria-haspopup":i,"aria-expanded":c,"aria-controls":m,ref:b,onClick:u,onKeyDown:d,children:[e(t,{assets:o,name:a}),s?e(t,{assets:o,name:"chevron",className:"enrol-apply-kit-chevron"}):null,e(y,{value:l,loud:!0})]});export{B as IconButton};
