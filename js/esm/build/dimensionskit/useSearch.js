import{useCallback as y,useEffect as d,useRef as f,useState as S}from"react";import{usePress as L}from"./usePress";/**
 * The search in place: when it opens and when it folds.
 *
 * The search opens on its button and on `/`. It folds on Escape, and when the reader leaves it, which waits for the
 * click of a press. A text left in it stays in force.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/useSearch
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const T=n=>{const o=n?.getBoundingClientRect();return o!==void 0&&o.width>0&&o.bottom>0&&o.top<window.innerHeight},g=()=>{const n=document.activeElement;return n instanceof HTMLElement&&(n.isContentEditable||n.matches("input, textarea, select"))},k=(n,o,m)=>{const p=f(null),v=f(null),c=f(!1),[E,l]=S(!1),{afterPress:h,forget:u}=L("enrol-apply-kit-fold"),s=o!==void 0,r=s&&E,a=y(()=>h(()=>l(!1)),[h]),i=y(()=>{u(),m(),l(!0),v.current?.focus()},[u,m]),b=()=>{u(),c.current=!0,l(!1)};return d(()=>{c.current&&(c.current=!1,p.current?.focus())},[E]),d(()=>{if(!s)return;const e=t=>{t.key!=="/"||t.ctrlKey||t.metaKey||t.altKey||t.defaultPrevented||g()||!T(n.current)||(t.preventDefault(),i())};return document.addEventListener("keydown",e),()=>document.removeEventListener("keydown",e)},[s,i,n]),d(()=>{if(!r)return;const e=t=>{n.current?.contains(t.target)||a()};return document.addEventListener("pointerdown",e,!0),()=>document.removeEventListener("pointerdown",e,!0)},[r,a,n]),{searching:r,openSearch:i,closeSearch:b,leaveSearch:e=>{(o===""||e!==null&&!n.current?.contains(e))&&a()},escape:e=>{e.key==="Escape"&&!e.defaultPrevented&&r&&(e.preventDefault(),b())},button:p,input:v}};export{k as useSearch};
