import{createRoot as l}from"react-dom/client";import{FilterBar as d}from"./FilterBar";import{jsx as C}from"react/jsx-runtime";/**
 * The bar on a page that is not React: an island over an element the page's template drew.
 *
 * The element carries the bar's data, everything in the props but the functions, as JSON in
 * data-enrol-apply-kit-props. The page keeps what is in force: a callback changes it there, and the page hands the
 * bar the data that changed with update(). The bar never reads the page, and the page never reaches into the bar.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/mount
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const u="data-enrol-apply-kit-props",p=({scope:t,columns:a,view:n,search:r,extraChips:i,...s},e)=>({...s,onFacets:e.onFacets,onClearAll:e.onClearAll,onClearFilters:e.onClearFilters,scope:t?{...t,onChange:o=>e.onScope?.(o)}:void 0,columns:a?{...a,onChange:o=>e.onColumns?.(o),onSet:e.onColumnSet,onDefault:()=>e.onDefaultColumns?.(),onResetWidths:e.onResetWidths}:void 0,view:n?{...n,onChange:o=>e.onView?.(o)}:void 0,search:r?{...r,onChange:o=>e.onSearch?.(o)}:void 0,extraChips:i?.map(o=>({...o,onRemove:()=>e.onRemoveChip?.(o.key)}))}),v=(t,a)=>{let n=JSON.parse(t.getAttribute(u)??"");const r=l(t),i=()=>r.render(C(d,{...p(n,a)}));return i(),{update:s=>{n={...n,...s},i()},unmount:()=>r.unmount()}};export{v as mount};
