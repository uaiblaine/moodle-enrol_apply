import{Html as i,Lines as l,splitLines as s}from"../datareport/cells";import{makeSizing as m}from"../datareport/sizing";import{plain as c}from"../datareport/str";import{Fragment as R,jsx as o}from"react/jsx-runtime";/**
 * The report's cells as the grid and the cards draw them, and the columns' widths.
 *
 * A cell is the report's own formatted HTML (format_row(): the masking and the escaping already ran
 * on the server, as on core's table), so it is inserted as HTML and never built here. A few cells hold
 * several facts, one per line (the formatters join them with a newline: the outcome and what the
 * record says, the wait and how it ended, the date and who decided, the group and the groups joined);
 * the first line is the cell's line and the others its sub-lines. Every line ends in an ellipsis, its
 * whole text in its title.
 *
 * @module     enrol_apply/report/cells
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const p=["outcome","wait","decided","group"],a={applicant:260,outcome:180,submitted:132,wait:150,decided:172,group:200,method:170,route:170,comment:240,note:240},u=180,d={applicant:200,submitted:104,decided:104},g=80,w=800,L=m(a,u,d,g,w),y=(t,e)=>t.cells.find(n=>n.key===e)?.html??"",I=(t,e)=>s(e,p.includes(t)),h=({column:t,html:e})=>o(l,{parts:I(t,e)}),v=({row:t,label:e})=>t.reviewurl===""?null:o("a",{className:"btn btn-sm btn-outline-secondary enrol_apply-rview-review",href:t.reviewurl,children:e}),E=({row:t,identity:e})=>o(R,{children:e.map(n=>{const r=y(t,n.key);return r===""?null:o(i,{name:"enrol_apply-rview-sub",title:c(r),html:r},n.key)})});export{h as CellLines,E as IdentityLines,v as ReviewButton,L as SIZING,y as cellHtml,I as lines};
