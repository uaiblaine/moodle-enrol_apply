import{useCallback as d,useEffect as y,useState as m}from"react";/**
 * The one open layer of a bar: which it is, and what closes it.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/useLayer
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const v=(i,u)=>{const[l,o]=m(null),e=l===null?null:`${i}-${l}`,n=d(()=>e===null?null:u.current?.querySelector(`[aria-controls="${CSS.escape(e)}"]`)??null,[e,u]),a=d(()=>{n()?.focus(),o(null)},[n]);return y(()=>{if(e===null)return;const r=t=>{const c=t.target;!document.getElementById(e)?.contains(c)&&!n()?.contains(c)&&o(null)},s=t=>{t.key==="Escape"&&!t.defaultPrevented&&(t.preventDefault(),a())};return document.addEventListener("pointerdown",r,!0),document.addEventListener("focusin",r,!0),document.addEventListener("keydown",s),()=>{document.removeEventListener("pointerdown",r,!0),document.removeEventListener("focusin",r,!0),document.removeEventListener("keydown",s)}},[e,n,a]),{layer:l,setLayer:o,closeLayer:a}};export{v as useLayer};
