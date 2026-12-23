import{useEffect as u,useLayoutEffect as d,useState as i}from"react";/**
 * The narrow step, the grid's sideways overflow and the reader's view choice, shared by every view of the data report.
 *
 * The narrow step is read from an element's own width, never the window's: the view sits in a page
 * whose drawers and blocks take a width the window does not show (AR-D9; stylelint refuses a
 * container query, which would otherwise say this in CSS).
 *
 * @module     enrol_apply/datareport/layout
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const l=576,f=t=>{const[e,c]=i(!1);return u(()=>{const o=t.current;if(!o||typeof ResizeObserver>"u")return;const r=new ResizeObserver(s=>{const n=s[0]?.contentRect.width??o.clientWidth;c(n>0&&n<l)});return r.observe(o),()=>r.disconnect()},[t]),e},w=(t,e)=>{const[c,o]=i(!1);return d(()=>{const r=t.current;if(!r)return;const s=()=>o(r.scrollWidth>r.clientWidth+1);if(s(),typeof ResizeObserver>"u")return;const n=new ResizeObserver(s);return n.observe(r),e.current&&n.observe(e.current),()=>n.disconnect()},[t,e]),c},b=t=>{try{const e=window.localStorage.getItem(t);return e==="table"||e==="cards"?e:"auto"}catch{return"auto"}},m=(t,e)=>{try{window.localStorage.setItem(t,e)}catch{}};export{l as NARROW,m as rememberView,b as storedView,f as useNarrow,w as useSideways};
