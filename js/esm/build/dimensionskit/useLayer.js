import{useCallback as y,useEffect as $,useLayoutEffect as k,useState as f}from"react";import{usePress as T}from"./usePress";/**
 * The one open layer of a bar: which it is, and what closes it. A layer the bar no longer offers is closed, not hidden:
 * it takes no key while it is away and does not open by itself when it is offered again.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/useLayer
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const M=(u,l,b,L=null)=>{const[o,S]=f(L),[s,p]=f(L!==null),[c,v]=f(null),n=o===null?null:`${u}-${o}`,{afterPress:E}=T("enrol-apply-kit-layer"),r=y(e=>{p(!1),S(e)},[]);o!==null&&!b[o]&&(r(null),v(o)),k(()=>{if(c!==null){const e=`${u}-${c}`;document.getElementById(e)?.contains(document.activeElement)&&l.current?.querySelector(`[aria-controls="${CSS.escape(e)}"]`)?.focus(),v(null)}},[u,l,c]);const a=y(()=>n===null?null:l.current?.querySelector(`[aria-controls="${CSS.escape(n)}"]`)??null,[n,l]),i=y(()=>{a()?.focus(),r(null)},[a,r]);return $(()=>{if(n===null)return;const e=t=>{const d=t.target;if(s&&t.type==="focusin"){p(!document.getElementById(n)?.contains(d));return}const g=document.getElementById(n),N=a();g?.contains(d)||N?.contains(d)||(r(null),t.type==="pointerdown"&&E(()=>{const m=document.activeElement;(m===null||m===document.body||g?.contains(m))&&N?.focus({preventScroll:!0})}))},w=t=>{t.key==="Escape"&&!t.defaultPrevented&&(t.preventDefault(),i())};return document.addEventListener("pointerdown",e,!0),document.addEventListener("focusin",e,!0),document.addEventListener("keydown",w),()=>{document.removeEventListener("pointerdown",e,!0),document.removeEventListener("focusin",e,!0),document.removeEventListener("keydown",w)}},[n,s,a,r,i,E]),{layer:o,setLayer:r,closeLayer:i,restored:s}};export{M as useLayer};
