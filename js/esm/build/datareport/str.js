import{fill as a,fillObject as u,num as e}from"../kit";import{fill as d,fillCount as h,fillObject as p,num as M}from"../kit";/**
 * Words and numbers: filling the strings the props carry, and the wait as the report words it.
 *
 * There is no core/str for an ES module, so the strings arrive translated with their placeholders
 * ("{$a} applications"), and only the client knows the value.
 *
 * @module     enrol_apply/datareport/str
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const m=(t,o)=>{const r=Math.max(0,o);if(r<3600)return a(t.waitminutes,e(Math.max(1,Math.round(r/60))));if(r<86400)return a(t.waithours,e(Math.round(r/3600)));let n=Math.floor(r/86400),i=Math.round((r-n*86400)/3600);return i===24&&(n++,i=0),i>0&&n<10?u(t.waitdayshours,{days:e(n),hours:e(i)}):a(t.waitdays,e(n))},f=t=>{const o=document.createElement("template");return o.innerHTML=t,(o.content.textContent||"").replace(/\s+/g," ").trim()};export{m as duration,d as fill,h as fillCount,p as fillObject,M as num,f as plain};
