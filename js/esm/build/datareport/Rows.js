import{CardsSkeleton as R}from"./Cards";import{GridSkeleton as g}from"./Grid";import{Fragment as s,jsx as o,jsxs as n}from"react/jsx-runtime";/**
 * The rows' region: what it holds while the rows load, fail, are none, or are there.
 *
 * The first load draws a skeleton of the grid or of the cards, with aria-busy and a status for
 * assistive technology; later loads keep the old rows, dimmed, under a 2 px progress line. A failed
 * read says so with a retry, above the old rows when there are some and in place of the empty state, which
 * would answer for criteria nobody read. No rows is the empty state, worded
 * for a filtered view or an empty one. The rows themselves (the view's grid or cards) are the children;
 * a dock the view keeps under them (a queue's decision bar) follows the region.
 *
 * Strings read from the view's labels: caption, loading, loaderror, retry, empty, nomatch, nomatchhelp.
 *
 * @module     enrol_apply/datareport/Rows
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const u=({labels:e,onRetry:r})=>n("p",{className:"enrol_apply-rview-error",role:"alert",children:[e.loaderror," ",o("button",{type:"button",className:"btn btn-sm btn-outline-secondary",onClick:r,children:e.retry})]}),b=({labels:e,loaded:r,error:t,total:l,filtered:a,cards:c,narrow:p,skeleton:d,children:m,onRetry:y})=>{const i=o(u,{labels:e,onRetry:y});return t&&(!r||l===0)?i:r?l===0?n("div",{className:"enrol_apply-rview-empty",children:[o("p",{className:"enrol_apply-rview-empty-title",children:a?e.nomatch:e.empty}),a?o("p",{className:"enrol_apply-rview-empty-text",children:e.nomatchhelp}):null]}):n("div",{className:"enrol_apply-rview-dim",children:[t?i:null,m]}):n(s,{children:[c?o(R,{single:p}):o(g,{...d}),o("span",{className:"visually-hidden",role:"status",children:e.loading})]})},N=e=>n(s,{children:[n("section",{className:"enrol_apply-rview-region","aria-label":e.labels.caption,"aria-busy":e.loading,"data-region":"enrol_apply-rows",children:[e.loading&&e.loaded?o("div",{className:"enrol_apply-rview-progress"}):null,o(b,{...e})]}),e.dock??null]});export{u as ReadError,N as RowsRegion};
