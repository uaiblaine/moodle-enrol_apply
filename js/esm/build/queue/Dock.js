import{useLayoutEffect as f,useRef as v}from"react";import{fill as i,num as a}from"../datareport/str";import{jsx as r,jsxs as b}from"react/jsx-runtime";/**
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
 */const y=4,g=t=>{f(()=>{const e=t.current;if(!e)return;const o=document.documentElement.style,d=o.scrollPaddingBottom,l=()=>{const n=parseFloat(window.getComputedStyle(e).bottom)||0,c=`${Math.ceil(e.offsetHeight+n)+y}px`;o.scrollPaddingBottom=c,e.style.setProperty("--enrol-apply-dock-room",c);const p=document.activeElement;if(!p?.closest('[data-region="enrol_apply-rows"]'))return;const m=e.getBoundingClientRect(),u=p.getBoundingClientRect();u.bottom>m.top&&u.top<m.bottom&&p.scrollIntoView({block:"nearest",inline:"nearest"})};l();const s=typeof ResizeObserver>"u"?null:new ResizeObserver(l);return s?.observe(e),()=>{s?.disconnect(),o.scrollPaddingBottom=d}},[t])},w=({labels:t,count:e,methods:o})=>r("span",{className:"visually-hidden",role:"status","data-region":"enrol_apply-selected",children:e>0?i(t.selected,a(e))+(o>1?" "+i(t.dockmethods,a(o)):""):""}),E=({labels:t,count:e,methods:o,actions:d,onDecide:l})=>{const s=v(null);return g(s),b("div",{className:"enrol_apply-qview-dock",ref:s,role:"region","aria-label":t.dock,"data-region":"enrol_apply-dock",children:[b("span",{className:"enrol_apply-qview-dockcount",children:[i(t.selected,a(e)),o>1?r("span",{className:"enrol_apply-qview-dockmethods",children:" "+i(t.dockmethods,a(o))}):null]}),r("div",{className:"enrol_apply-qview-dockactions",children:d.map(n=>r("button",{type:"button",className:"btn "+n.classes,onClick:c=>l(n.value,c.currentTarget),children:n.label},n.value))})]})};export{E as Dock,w as SelectionStatus};
