import{useEffect as b,useRef as v}from"react";import{num as h}from"./str";import{markParts as N}from"./suggest";import{Fragment as y,jsx as n,jsxs as i}from"react/jsx-runtime";/**
 * The list under the open search: filters to put in force, then items to go to.
 *
 * The focus stays in the field, whose aria-activedescendant names the active option: a press here never takes it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/SuggestionList
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const $=({id:l,suggestion:s,typed:g,active:t,onChoose:m})=>{const{label:r,group:a,count:p}=s,[u,e,c]=N(r,g),o=v(null);return b(()=>{t&&o.current?.scrollIntoView?.({block:"nearest"})},[t]),i("div",{className:"enrol-apply-kit-suggest-option",id:l,role:"option","aria-selected":t,ref:o,onClick:m,children:[i("span",{className:"enrol-apply-kit-suggest-label",title:r,children:[u,e===""?null:n("mark",{className:"enrol-apply-kit-suggest-mark",children:e}),c]}),a?i(y,{children:[" ",n("span",{className:"enrol-apply-kit-suggest-group",children:a})]}):null,p===void 0?null:i(y,{children:[" ",n("span",{className:"enrol-apply-kit-suggest-count",children:h(p)})]})]})},P=({assets:l,id:s,label:g,offer:t,itemsLabel:m,typed:r,active:a,onChoose:p})=>{const u=[{name:"filters",head:r===""?l.strings.startfilter:l.strings.filters,from:0,list:t.filters},{name:"items",head:m,from:t.filters.length,list:t.items}].filter(({list:e})=>e.length>0);return n("div",{className:"enrol-apply-kit-suggest",id:s,role:"listbox","aria-label":g,onMouseDown:e=>e.preventDefault(),children:u.map(({name:e,head:c,from:o,list:k})=>i("div",{role:"group","aria-labelledby":`${s}-${e}`,children:[n("div",{className:"enrol-apply-kit-menu-head",id:`${s}-${e}`,role:"presentation",children:c}),k.map((d,f)=>n($,{id:`${s}-${o+f}`,suggestion:d,typed:r,active:o+f===a,onChoose:()=>p(o+f)},d.key))]},e))})};export{P as SuggestionList};
