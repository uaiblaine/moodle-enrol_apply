import{useEffect as m,useRef as d}from"react";import{Icon as p}from"./Icon";import{IconButton as y}from"./IconButton";import{jsx as a,jsxs as b}from"react/jsx-runtime";/**
 * The search in place: a button that opens into a field, and the eraser that empties the field and keeps it open.
 *
 * Its owner decides when it folds, since that moves what is around it; Escape alone folds it at once from here, the
 * text staying in force, and gives the keyboard back to the button.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/SearchField
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const v=({assets:n,search:e,open:l,narrow:s=!1,onOpen:c,onEscape:u,onLeave:i,button:f,input:r})=>{const o=d(l);return m(()=>{l&&!o.current&&r.current?.focus(),o.current=l},[l,r]),l?b("span",{className:"enrol-apply-kit-search-field",onBlur:t=>{t.currentTarget.contains(t.relatedTarget)||i(t.relatedTarget)},children:[e.busy&&e.value.trim().length>=e.min?a("span",{className:"enrol-apply-kit-spin","aria-hidden":"true"}):a(p,{assets:n,name:"search"}),a("input",{ref:r,type:"search",className:"enrol-apply-kit-search-input","aria-label":e.placeholder,placeholder:s&&e.short?e.short:e.placeholder,autoComplete:"off",value:e.value,onChange:t=>e.onChange(t.target.value),onKeyDown:t=>{t.key==="Escape"&&(t.preventDefault(),u())}}),e.value!==""?a("button",{type:"button",className:"enrol-apply-kit-eraser","aria-label":n.strings.cleartext,"data-enrol-apply-kit-tip":n.strings.cleartext,onMouseDown:t=>t.preventDefault(),onClick:()=>{e.onChange(""),r.current?.focus()},children:a(p,{assets:n,name:"eraser"})}):null]}):a(y,{assets:n,icon:"search",label:e.placeholder,onClick:c,ref:f})};export{v as SearchField};
