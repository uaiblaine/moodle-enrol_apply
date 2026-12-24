/**
 * The report's and the queue's facts in the filter bar's shape: the columns, the views, and what a change means.
 *
 * The bar hands back the whole of what is now in force; both views write one change at a time, each its own way (the
 * report through core's stored filters, the queue in its address), so the whole is read here as its changes.
 *
 * @module     enrol_apply/datareport/barprops
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const i=t=>Object.fromEntries(t.filter(([,n])=>n!=="").map(([n,e])=>[n,[e]])),o=(t,n)=>[...new Set([...Object.keys(t),...Object.keys(n)])].map(e=>[e,n[e]?.[0]??""]).filter(([e,s])=>s!==(t[e]?.[0]??"")),l=(t,n)=>({catalogue:t.columns.map(e=>({key:e.key,label:e.title,fixed:e.fixed})),shown:t.columns.filter(e=>e.fixed||e.active).map(e=>e.key),sets:t.presets.map(e=>({name:e.name,label:n(e.name),active:e.active})),isDefault:t.usedefault,hasWidths:t.haswidths,onChange:e=>t.columns.filter(s=>!s.fixed&&s.active!==e.includes(s.key)).forEach(s=>t.onColumn(s.key,!s.active)),onSet:e=>t.presets.filter(s=>s.name===e).forEach(s=>t.onPreset(s)),onDefault:t.onDefaultColumns,onResetWidths:t.onResetWidths}),r=(t,n,e,s)=>({value:t,automatic:!0,choices:[{value:"table"},{value:"cards"},...n.map(a=>({...a,separated:!0}))],links:[e],onChange:s});export{l as barColumns,r as barView,o as facetChanges,i as singleValues};
