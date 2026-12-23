import{useLayoutEffect as u,useRef as p}from"react";import{fill as r,num as i}from"../datareport/str";import{jsx as c,jsxs as m}from"react/jsx-runtime";/**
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
 * It sticks to the window's bottom edge over the rows still to scroll by, so while it is drawn the page
 * keeps what it scrolls into view clear of it (WCAG 2.4.11), as core does for its own sticky footer.
 *
 * @module     enrol_apply/queue/Dock
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const b=4,f=t=>{u(()=>{const e=t.current;if(!e)return;const o=document.documentElement.style,a=o.scrollPaddingBottom,l=()=>{const d=parseFloat(window.getComputedStyle(e).bottom)||0;o.scrollPaddingBottom=`${Math.ceil(e.offsetHeight+d)+b}px`};l();const n=document.activeElement;n&&n!==document.body&&n.getBoundingClientRect().bottom>e.getBoundingClientRect().top&&n.scrollIntoView({block:"nearest",inline:"nearest"});const s=typeof ResizeObserver>"u"?null:new ResizeObserver(l);return s?.observe(e),()=>{s?.disconnect(),o.scrollPaddingBottom=a}},[t])},y=({labels:t,count:e,methods:o})=>c("span",{className:"visually-hidden",role:"status","data-region":"enrol_apply-selected",children:e>0?r(t.selected,i(e))+(o>1?" "+r(t.dockmethods,i(o)):""):""}),k=({labels:t,count:e,methods:o,actions:a,onDecide:l})=>{const n=p(null);return f(n),m("div",{className:"enrol_apply-qview-dock",ref:n,role:"region","aria-label":t.dock,"data-region":"enrol_apply-dock",children:[m("span",{className:"enrol_apply-qview-dockcount",children:[r(t.selected,i(e)),o>1?c("span",{className:"enrol_apply-qview-dockmethods",children:" "+r(t.dockmethods,i(o))}):null]}),c("div",{className:"enrol_apply-qview-dockactions",children:a.map(s=>c("button",{type:"button",className:"btn "+s.classes,onClick:d=>l(s.value,d.currentTarget),children:s.label},s.value))})]})};export{k as Dock,y as SelectionStatus};
