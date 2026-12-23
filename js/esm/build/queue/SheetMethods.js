import{Html as g}from"../datareport/cells";import{fill as d,num as p}from"../datareport/str";import{MethodTags as w}from"./cells";import{Fragment as c,jsx as t,jsxs as l}from"react/jsx-runtime";/**
 * The decision sheet's lists of who is decided: the whole selection's, and, when a selection on the
 * site-wide queue spans enrolment methods, one section per method (SQ-D10, the table's sheet in
 * amd/src/manage.js, methodSection()).
 *
 * A section names the course and the method (text), the method's labels (it grants a deciding role, it is
 * at its limit, with the warning for an approval there), how many of the selection are its and who, and a
 * message box for them, posted as outcomemessages[<the method's id>]; the id is the one the rows service
 * gave the row, and the server groups the posted rows by the method the database names whatever the key
 * says. Each section links to the method's own queue where the reader may open it, the one place groups
 * and a role are chosen; a mentor may open none (the rows service sends them no address), so their
 * sections carry neither the link nor the sentence about choosing there.
 *
 * @module     enrol_apply/queue/SheetMethods
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const h=5,b=e=>{const s=[];return e.forEach(o=>{const a=s.find(r=>r.id===o.method.id);a?a.rows.push(o):s.push({id:o.method.id,rows:[o]})}),s},v=({labels:e,rows:s})=>{const o=s.length-h;return l("ul",{className:"enrol_apply-qview-sheetwho",children:[s.slice(0,h).map(a=>l("li",{children:[t(g,{decorative:!0,name:"enrol_apply-qview-picture",html:a.applicant.picture}),t("span",{children:a.applicant.fullname})]},a.id)),o>0?t("li",{className:"enrol_apply-qview-sheetmore",children:d(e.andmore,p(o))}):null]})},y=({labels:e,id:s,group:o,approval:a,message:r,onMessage:m})=>{const n=o.rows[0],i=o.rows.length;return l("section",{className:"enrol_apply-qview-sheetmethod","aria-labelledby":`${s}-head`,children:[l("div",{className:"enrol_apply-qview-sheetmethodhead",id:`${s}-head`,children:[t("strong",{children:n.course.name}),t("span",{children:" \xB7 "+n.method.name})," ",t(w,{labels:e,row:n})]}),t("div",{className:"enrol_apply-qview-sheetline",children:i===1?e.count_one:d(e.count,p(i))}),a&&n.method.full?t("div",{className:"alert alert-warning",children:e.methodfullwarn}):null,t(v,{labels:e,rows:o.rows}),t("label",{className:"form-label",htmlFor:`${s}-message`,children:e.sheetmessage}),t("textarea",{className:"form-control",id:`${s}-message`,rows:2,value:r,"aria-describedby":`${s}-head`,onChange:u=>m(o.id,u.target.value)}),n.method.queueurl!==""?l("p",{className:"enrol_apply-qview-sheetopen",children:[t("a",{href:n.method.queueurl,children:e.openmethod}),a?l(c,{children:[" ",t("span",{className:"enrol_apply-qview-sheetline",children:e.openmethodline})]}):null]}):null]})},N=({labels:e,id:s,groups:o,approval:a,messages:r,onMessage:m})=>l(c,{children:[t("div",{className:"alert alert-info",children:d(e.spans,p(o.length))}),o.map((n,i)=>t(y,{labels:e,id:`${s}-method${i}`,group:n,approval:a,message:r[n.id]??"",onMessage:m},n.id))]});export{N as SheetMethods,v as WhoList,b as byMethod};
