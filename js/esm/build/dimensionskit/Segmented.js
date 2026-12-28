import{useCallback as v,useEffect as h,useLayoutEffect as y,useRef as b,useState as S}from"react";import{Counter as k}from"./Counter";import{radioKeys as w}from"./focus";import{previews as g}from"./preview";import{jsx as u,jsxs as f}from"react/jsx-runtime";/**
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
 */const E=r=>{const t=r?.querySelector('[aria-checked="true"]');if(!r||!t||t.offsetWidth===0)return null;const i=window.getComputedStyle(r).direction==="rtl"?t.offsetLeft+t.offsetWidth-r.clientWidth:t.offsetLeft;return{width:t.offsetWidth,height:t.offsetHeight,transform:`translate(${i}px, ${t.offsetTop}px)`}},x=({label:r,value:t,cells:i,onChange:p,onPreview:c})=>{const o=b(null),[a,m]=S(null),n=i.filter(e=>e.count!==0||e.value===t),d=n.some(e=>e.value===t)?t:n[0]?.value,l=v(()=>{const e=E(o.current);m(s=>JSON.stringify(s)===JSON.stringify(e)?s:e)},[]);return y(l),h(()=>{if(!o.current||typeof ResizeObserver>"u")return;const e=new ResizeObserver(l);return e.observe(o.current),()=>e.disconnect()},[l]),f("div",{className:"enrol-apply-kit-root enrol-apply-kit-seg"+(a?" enrol-apply-kit-seg--thumb":""),role:"radiogroup","aria-label":r,ref:o,onKeyDown:e=>w(e,s=>p(n[s].value)),children:[a?u("span",{className:"enrol-apply-kit-seg-thumb","aria-hidden":"true",style:a}):null,n.map(e=>f("button",{type:"button",className:"enrol-apply-kit-seg-cell",role:"radio","aria-checked":e.value===t,tabIndex:e.value===d?0:-1,onClick:()=>p(e.value),...g(c,{kind:"scope",value:e.value}),children:[u("span",{children:e.label})," ",u(k,{value:e.count})]},e.value))]})};export{x as Segmented};
