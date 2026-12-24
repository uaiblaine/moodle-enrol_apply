import{useCallback as m,useEffect as h,useLayoutEffect as y,useRef as b,useState as v}from"react";import{Counter as S}from"./Counter";import{radioKeys as k}from"./focus";import{jsx as u,jsxs as p}from"react/jsx-runtime";/**
 * A segmented control: one of two to four visible values, each with its count where the surface counts.
 *
 * A radio group with one tab stop. The chosen cell's ground is one thumb that slides to it; until the cells have a
 * size to measure, the chosen cell carries the ground itself.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/Segmented
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const g=o=>{const t=o?.querySelector('[aria-checked="true"]');if(!o||!t||t.offsetWidth===0)return null;const i=window.getComputedStyle(o).direction==="rtl"?t.offsetLeft+t.offsetWidth-o.clientWidth:t.offsetLeft;return{width:t.offsetWidth,height:t.offsetHeight,transform:`translate(${i}px, ${t.offsetTop}px)`}},L=({label:o,value:t,cells:i,onChange:f})=>{const r=b(null),[a,c]=v(null),n=i.filter(e=>e.count!==0||e.value===t),d=n.some(e=>e.value===t)?t:n[0]?.value,l=m(()=>{const e=g(r.current);c(s=>JSON.stringify(s)===JSON.stringify(e)?s:e)},[]);return y(l),h(()=>{if(!r.current||typeof ResizeObserver>"u")return;const e=new ResizeObserver(l);return e.observe(r.current),()=>e.disconnect()},[l]),p("div",{className:"enrol-apply-kit-root enrol-apply-kit-seg"+(a?" enrol-apply-kit-seg--thumb":""),role:"radiogroup","aria-label":o,ref:r,onKeyDown:e=>k(e,s=>f(n[s].value)),children:[a?u("span",{className:"enrol-apply-kit-seg-thumb","aria-hidden":"true",style:a}):null,n.map(e=>p("button",{type:"button",className:"enrol-apply-kit-seg-cell",role:"radio","aria-checked":e.value===t,tabIndex:e.value===d?0:-1,onClick:()=>f(e.value),children:[u("span",{children:e.label})," ",u(S,{value:e.count})]},e.value))]})};export{L as Segmented};
