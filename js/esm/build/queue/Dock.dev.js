var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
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
 */
import { useLayoutEffect, useRef } from "react";
import { fill, num } from "../datareport/str";
const RING = 4;
const useClearOf = /* @__PURE__ */ __name((dock) => {
  useLayoutEffect(() => {
    const element = dock.current;
    if (!element) {
      return void 0;
    }
    const page = document.documentElement.style;
    const before = page.scrollPaddingBottom;
    const measure = /* @__PURE__ */ __name(() => {
      const gap = parseFloat(window.getComputedStyle(element).bottom) || 0;
      const room = `${Math.ceil(element.offsetHeight + gap) + RING}px`;
      page.scrollPaddingBottom = room;
      element.style.setProperty("--enrol-apply-dock-room", room);
      const focused = document.activeElement;
      if (!focused?.closest('[data-region="enrol_apply-rows"]')) {
        return;
      }
      const covers = element.getBoundingClientRect();
      const box = focused.getBoundingClientRect();
      if (box.bottom > covers.top && box.top < covers.bottom) {
        focused.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    }, "measure");
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(element);
    return () => {
      observer?.disconnect();
      page.scrollPaddingBottom = before;
    };
  }, [dock]);
}, "useClearOf");
const SelectionStatus = /* @__PURE__ */ __name(({ labels, count, methods }) => /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", role: "status", "data-region": "enrol_apply-selected", children: count > 0 ? fill(labels.selected, num(count)) + (methods > 1 ? " " + fill(labels.dockmethods, num(methods)) : "") : "" }, void 0, false, {
  fileName: "public/enrol/apply/js/esm/src/queue/Dock.tsx",
  lineNumber: 113,
  columnNumber: 5
}), "SelectionStatus");
const Dock = /* @__PURE__ */ __name(({ labels, count, methods, actions, onDecide }) => {
  const dock = useRef(null);
  useClearOf(dock);
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      className: "enrol_apply-qview-dock",
      ref: dock,
      role: "region",
      "aria-label": labels.dock,
      "data-region": "enrol_apply-dock",
      children: [
        /* @__PURE__ */ jsxDEV("span", { className: "enrol_apply-qview-dockcount", children: [
          fill(labels.selected, num(count)),
          methods > 1 ? /* @__PURE__ */ jsxDEV("span", { className: "enrol_apply-qview-dockmethods", children: " " + fill(labels.dockmethods, num(methods)) }, void 0, false, {
            fileName: "public/enrol/apply/js/esm/src/queue/Dock.tsx",
            lineNumber: 139,
            columnNumber: 21
          }) : null
        ] }, void 0, true, {
          fileName: "public/enrol/apply/js/esm/src/queue/Dock.tsx",
          lineNumber: 136,
          columnNumber: 13
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "enrol_apply-qview-dockactions", children: actions.map((action) => /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "btn " + action.classes,
            onClick: (event) => onDecide(action.value, event.currentTarget),
            children: action.label
          },
          action.value,
          false,
          {
            fileName: "public/enrol/apply/js/esm/src/queue/Dock.tsx",
            lineNumber: 144,
            columnNumber: 21
          }
        )) }, void 0, false, {
          fileName: "public/enrol/apply/js/esm/src/queue/Dock.tsx",
          lineNumber: 142,
          columnNumber: 13
        })
      ]
    },
    void 0,
    true,
    {
      fileName: "public/enrol/apply/js/esm/src/queue/Dock.tsx",
      lineNumber: 129,
      columnNumber: 9
    }
  );
}, "Dock");
export {
  Dock,
  SelectionStatus
};
//# sourceMappingURL=Dock.dev.js.map
