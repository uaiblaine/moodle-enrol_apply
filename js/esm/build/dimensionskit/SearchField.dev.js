var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The search in place: a button that opens into a field, and the eraser that empties the field and keeps it open.
 *
 * Its owner decides when it folds, since that moves what is around it; Escape alone folds it at once from here, the
 * text staying in force, and gives the keyboard back to the button.
 *
 * Generated copy of local_dimensionskit: change it there and run mdl kit sync, never here.
 *
 * @module     enrol_apply/dimensionskit/SearchField
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useEffect, useRef } from "react";
import { Icon } from "./Icon";
import { IconButton } from "./IconButton";
const SearchField = /* @__PURE__ */ __name(({
  assets,
  search,
  open,
  narrow = false,
  onOpen,
  onEscape,
  onLeave,
  button,
  input
}) => {
  const wasopen = useRef(open);
  useEffect(() => {
    if (open && !wasopen.current) {
      input.current?.focus();
    }
    wasopen.current = open;
  }, [open, input]);
  if (!open) {
    return /* @__PURE__ */ jsxDEV(IconButton, { assets, icon: "search", label: search.placeholder, onClick: onOpen, ref: button }, void 0, false, {
      fileName: "public/enrol/apply/js/esm/src/dimensionskit/SearchField.tsx",
      lineNumber: 66,
      columnNumber: 16
    });
  }
  return /* @__PURE__ */ jsxDEV(
    "span",
    {
      className: "enrol-apply-kit-search-field",
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          onLeave(event.relatedTarget);
        }
      },
      children: [
        search.busy && search.value.trim().length >= search.min ? /* @__PURE__ */ jsxDEV("span", { className: "enrol-apply-kit-spin", "aria-hidden": "true" }, void 0, false, {
          fileName: "public/enrol/apply/js/esm/src/dimensionskit/SearchField.tsx",
          lineNumber: 79,
          columnNumber: 19
        }) : /* @__PURE__ */ jsxDEV(Icon, { assets, name: "search" }, void 0, false, {
          fileName: "public/enrol/apply/js/esm/src/dimensionskit/SearchField.tsx",
          lineNumber: 80,
          columnNumber: 19
        }),
        /* @__PURE__ */ jsxDEV(
          "input",
          {
            ref: input,
            type: "search",
            className: "enrol-apply-kit-search-input",
            "aria-label": search.placeholder,
            placeholder: narrow && search.short ? search.short : search.placeholder,
            autoComplete: "off",
            value: search.value,
            onChange: (event) => search.onChange(event.target.value),
            onKeyDown: (event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                onEscape();
              }
            }
          },
          void 0,
          false,
          {
            fileName: "public/enrol/apply/js/esm/src/dimensionskit/SearchField.tsx",
            lineNumber: 81,
            columnNumber: 13
          }
        ),
        search.value !== "" ? /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "enrol-apply-kit-eraser",
            "aria-label": assets.strings.cleartext,
            "data-enrol-apply-kit-tip": assets.strings.cleartext,
            onMouseDown: (event) => event.preventDefault(),
            onClick: () => {
              search.onChange("");
              input.current?.focus();
            },
            children: /* @__PURE__ */ jsxDEV(Icon, { assets, name: "eraser" }, void 0, false, {
              fileName: "public/enrol/apply/js/esm/src/dimensionskit/SearchField.tsx",
              lineNumber: 110,
              columnNumber: 21
            })
          },
          void 0,
          false,
          {
            fileName: "public/enrol/apply/js/esm/src/dimensionskit/SearchField.tsx",
            lineNumber: 99,
            columnNumber: 17
          }
        ) : null
      ]
    },
    void 0,
    true,
    {
      fileName: "public/enrol/apply/js/esm/src/dimensionskit/SearchField.tsx",
      lineNumber: 70,
      columnNumber: 9
    }
  );
}, "SearchField");
export {
  SearchField
};
//# sourceMappingURL=SearchField.dev.js.map
