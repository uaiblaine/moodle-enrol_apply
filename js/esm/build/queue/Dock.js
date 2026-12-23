import{fill as a,num as l}from"../datareport/str";import{jsx as s,jsxs as c}from"react/jsx-runtime";/**
 * The dock under the rows: how many applications are selected and the three decisions.
 *
 * The decisions are the table's (renderer::queue_actions(), which the props carry): the same labels,
 * in the same order and the same styles, Cancel applications, Defer, Confirm. Each opens the decision
 * sheet; nothing posts from here. The count is worded "on this page", because that is what a selection
 * is: it is cleared
 * whenever the page, the scope, a filter, the search or the sort changes. On the queues that span
 * methods it adds how many methods the selection spans, when more than one, because the sheet then asks a
 * message per method. Drawn only while something is selected; the view keeps it out otherwise, so what
 * announces the count is {@link SelectionStatus}, which is on the page before there is anything to say.
 *
 * @module     enrol_apply/queue/Dock
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const m=({labels:e,count:t,methods:o})=>s("span",{className:"visually-hidden",role:"status","data-region":"enrol_apply-selected",children:t>0?a(e.selected,l(t))+(o>1?" "+a(e.dockmethods,l(o)):""):""}),u=({labels:e,count:t,methods:o,actions:r,onDecide:i})=>c("div",{className:"enrol_apply-qview-dock",role:"region","aria-label":e.dock,"data-region":"enrol_apply-dock",children:[c("span",{className:"enrol_apply-qview-dockcount",children:[a(e.selected,l(t)),o>1?s("span",{className:"enrol_apply-qview-dockmethods",children:" "+a(e.dockmethods,l(o))}):null]}),s("div",{className:"enrol_apply-qview-dockactions",children:r.map(n=>s("button",{type:"button",className:"btn "+n.classes,onClick:p=>i(n.value,p.currentTarget),children:n.label},n.value))})]});export{u as Dock,m as SelectionStatus};
