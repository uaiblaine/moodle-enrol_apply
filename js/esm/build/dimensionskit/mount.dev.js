var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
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
 */
import { createRoot } from "react-dom/client";
import { FilterBar } from "./FilterBar";
const ATTRIBUTE = "data-enrol-apply-kit-props";
const toProps = /* @__PURE__ */ __name(({ scope, columns, view, search, extraChips, ...data }, callbacks) => ({
  ...data,
  onFacets: callbacks.onFacets,
  onClearAll: callbacks.onClearAll,
  onClearFilters: callbacks.onClearFilters,
  scope: scope ? {
    ...scope,
    /**
     * Hand over the scope chosen.
     *
     * @param {string} value The scope.
     * @returns {void}
     */
    onChange: /* @__PURE__ */ __name((value) => callbacks.onScope?.(value), "onChange")
  } : void 0,
  columns: columns ? {
    ...columns,
    /**
     * Hand over the columns shown.
     *
     * @param {string[]} shown The columns.
     * @returns {void}
     */
    onChange: /* @__PURE__ */ __name((shown) => callbacks.onColumns?.(shown), "onChange"),
    onSet: callbacks.onColumnSet,
    /**
     * Ask for the default columns.
     *
     * @returns {void}
     */
    onDefault: /* @__PURE__ */ __name(() => callbacks.onDefaultColumns?.(), "onDefault"),
    onResetWidths: callbacks.onResetWidths
  } : void 0,
  view: view ? {
    ...view,
    /**
     * Hand over the view chosen.
     *
     * @param {string} value The view.
     * @returns {void}
     */
    onChange: /* @__PURE__ */ __name((value) => callbacks.onView?.(value), "onChange")
  } : void 0,
  search: search ? {
    ...search,
    /**
     * Hand over the text as it is typed.
     *
     * @param {string} value The text.
     * @returns {void}
     */
    onChange: /* @__PURE__ */ __name((value) => callbacks.onSearch?.(value), "onChange")
  } : void 0,
  extraChips: extraChips?.map((chip) => ({
    ...chip,
    /**
     * Name the chip released.
     *
     * @returns {void}
     */
    onRemove: /* @__PURE__ */ __name(() => callbacks.onRemoveChip?.(chip.key), "onRemove")
  }))
}), "toProps");
const mount = /* @__PURE__ */ __name((element, callbacks) => {
  let data = JSON.parse(element.getAttribute(ATTRIBUTE) ?? "");
  const root = createRoot(element);
  const draw = /* @__PURE__ */ __name(() => root.render(/* @__PURE__ */ jsxDEV(FilterBar, { ...toProps(data, callbacks) }, void 0, false, {
    fileName: "public/enrol/apply/js/esm/src/dimensionskit/mount.tsx",
    lineNumber: 154,
    columnNumber: 42
  })), "draw");
  draw();
  return {
    /**
     * Draw the bar again with the data that changed.
     *
     * @param {object} changed What changed.
     * @returns {void}
     */
    update: /* @__PURE__ */ __name((changed) => {
      data = { ...data, ...changed };
      draw();
    }, "update"),
    /**
     * Take the bar away.
     *
     * @returns {void}
     */
    unmount: /* @__PURE__ */ __name(() => root.unmount(), "unmount")
  };
}, "mount");
export {
  mount
};
//# sourceMappingURL=mount.dev.js.map
