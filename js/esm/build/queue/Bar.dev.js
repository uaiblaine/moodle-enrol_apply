var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * The queue's filter bar: the kit's bar with the queue's facts and nouns.
 *
 * The scope is All, Pending or Deferred. Filters draws the facets the rows answer counts (group, how
 * the group was named, waited more than, applied before; on the site-wide queue the course and the
 * category, each searched and capped with a note of what was left out, the method once a course with two
 * is chosen, and with or without a group) and the identity fields the reader may filter
 * by from a list, which the service does not count; the text fields and the dates are set in the
 * table view, which the panel's note links, and show here as chips that remove them. Columns starts
 * with the three sets (CQ-D7). View is Automatic, Table or Cards, and the table view; the site-wide queue
 * adds "By course" (SQ-D9), whose body the queue view draws itself: while it is shown Columns is left out and
 * the count states the enrolment methods, while the panel's "Show" still states the applications the filters
 * list. No Download (CQ-D11): "Open the report" ends the chips' row for a reader the report admits.
 *
 * @module     enrol_apply/queue/Bar
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { barColumns, barView, facetChanges, singleValues } from "../datareport/barprops";
import { FilterBar, fill, fillCount, fillObject, num } from "../kit";
const ANY_GROUP = "all";
const GROUP = "group";
const presetLabel = /* @__PURE__ */ __name((labels, name) => {
  switch (name) {
    case "everything":
      return labels.preseteverything;
    case "glance":
      return labels.presetglance;
    case "answers":
      return labels.presetanswers;
    default:
      return name;
  }
}, "presetLabel");
const finder = /* @__PURE__ */ __name((labels, name) => {
  switch (name) {
    case "course":
      return { label: labels.searchcourses, nomatch: labels.nocoursematch };
    case "category":
      return { label: labels.searchcategories, nomatch: labels.nocategorymatch };
    default:
      return { label: labels.searchgroups, nomatch: labels.nogroupmatch };
  }
}, "finder");
const omittedNote = /* @__PURE__ */ __name((labels, facet) => {
  if (facet.omitted <= 0) {
    return "";
  }
  return fill(facet.name === "category" ? labels.omittedcategories : labels.omittedcourses, num(facet.omitted));
}, "omittedNote");
const facets = /* @__PURE__ */ __name((labels, rows) => [
  ...rows.facets.map((facet) => ({
    key: facet.name,
    label: facet.title,
    kind: "single",
    options: facet.options,
    find: finder(labels, facet.name),
    note: omittedNote(labels, facet),
    // The search names every option the facet has, the ones the cap left out included.
    total: facet.options.length + Math.max(0, facet.omitted)
  })),
  ...rows.fieldfilters.filter((field) => field.control === "select").map((field) => ({
    key: field.name,
    label: field.title,
    kind: "single",
    options: field.options,
    find: finder(labels, "")
  }))
], "facets");
const inForce = /* @__PURE__ */ __name((query, rows, offered) => offered.map((facet) => {
  const value = query.filters[facet.key] ?? "";
  const known = facet.options.some((option) => option.value === value) || rows.filters.some((filter) => filter.name === facet.key && filter.value === value);
  return [facet.key, known && !(facet.key === GROUP && value === ANY_GROUP) ? value : ""];
}), "inForce");
const chipTitle = /* @__PURE__ */ __name((labels, rows, name) => {
  if (name === "appliedfrom") {
    return labels.appliedfrom;
  }
  if (name === "appliedto") {
    return labels.appliedto;
  }
  return rows.fieldfilters.find((entry) => entry.name === name)?.title ?? name;
}, "chipTitle");
const count = /* @__PURE__ */ __name(({ labels, rows, methods, narrow }) => {
  const total = rows === null ? null : rows.total;
  if (methods === void 0) {
    return { total };
  }
  if (methods === null) {
    return { total, text: "" };
  }
  const sentence = fillCount(labels, "methods", methods);
  return { total, text: narrow ? num(methods) : sentence, spoken: sentence };
}, "count");
const Bar = /* @__PURE__ */ __name((props) => {
  const { labels, assets, rows, query } = props;
  const bycourse = props.methods !== void 0;
  const offered = rows === null ? [] : facets(labels, rows);
  const values = rows === null ? {} : singleValues(inForce(query, rows, offered));
  const chips = rows === null ? [] : rows.filters.filter((filter) => !offered.some((facet) => facet.key === filter.name)).map((filter) => ({
    key: filter.name,
    text: fillObject(assets.strings.facetchip, { facet: chipTitle(labels, rows, filter.name), value: filter.value }),
    /**
     * Release the filter.
     *
     * @returns {void}
     */
    onRemove: /* @__PURE__ */ __name(() => props.onFilter(filter.name, ""), "onRemove")
  }));
  return /* @__PURE__ */ jsxDEV(
    FilterBar,
    {
      id: "enrol_apply-queuebar",
      label: labels.bar,
      assets,
      words: { things: labels.things, thingsOne: labels.thing },
      narrow: props.narrow,
      count: count(props),
      scope: {
        label: labels.scope,
        value: query.scope,
        cells: [
          { value: "all", label: labels.all },
          { value: "pending", label: labels.pending },
          { value: "deferred", label: labels.deferred }
        ],
        onChange: props.onScope
      },
      facets: offered,
      values,
      onFacets: (next) => facetChanges(values, next).forEach(([name, value]) => props.onFilter(name, value)),
      panelNote: /* @__PURE__ */ jsxDEV(Fragment, { children: [
        labels.morefiltershelp,
        " ",
        /* @__PURE__ */ jsxDEV("a", { href: props.tableurl, children: labels.morefilters }, void 0, false, {
          fileName: "public/enrol/apply/js/esm/src/queue/Bar.tsx",
          lineNumber: 264,
          columnNumber: 55
        })
      ] }, void 0, true, {
        fileName: "public/enrol/apply/js/esm/src/queue/Bar.tsx",
        lineNumber: 264,
        columnNumber: 24
      }),
      extraChips: chips,
      aside: props.reporturl !== "" ? /* @__PURE__ */ jsxDEV("a", { className: "enrol_apply-qview-tolink", href: props.reporturl, children: labels.openreport }, void 0, false, {
        fileName: "public/enrol/apply/js/esm/src/queue/Bar.tsx",
        lineNumber: 267,
        columnNumber: 17
      }) : null,
      columns: bycourse ? void 0 : barColumns(props, (name) => presetLabel(labels, name)),
      view: barView(
        bycourse ? query.show : props.view,
        props.extraViews,
        { label: labels.coretable, href: props.tableurl },
        props.onView
      ),
      search: {
        value: props.search,
        min: props.searchmin,
        placeholder: labels.search,
        busy: props.searching,
        onChange: props.onSearch
      },
      onClearFilters: props.onClearFilters,
      onClearAll: props.onClearAll
    },
    void 0,
    false,
    {
      fileName: "public/enrol/apply/js/esm/src/queue/Bar.tsx",
      lineNumber: 244,
      columnNumber: 9
    }
  );
}, "Bar");
export {
  ANY_GROUP,
  Bar,
  GROUP
};
//# sourceMappingURL=Bar.dev.js.map
