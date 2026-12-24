var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * The course report's filter bar: the kit's bar with the report's facts and nouns.
 *
 * The scope is all, awaiting or decided. Filters draws the report's facets, which live in core's store
 * (core_reportbuilder_set_filters, filters.ts): the filters that pick one option of a list, "Waited more
 * than" for the wait the band measures and "Decided by", each option with the rows it would list under
 * every other filter in force, the scope and the search (the rows answer counts them). The other
 * filters are set in core's table view, which the panel's note links, and appear as chips that remove
 * them; so does one of a facet whose value the panel does not offer. Columns starts with three sets
 * (Decisions, Answers, Groups). View is Automatic, Table or Cards, and core's own table view. Download
 * links core's download of the report with the measure, the scope and the search in force, which the
 * report applies itself.
 *
 * @module     enrol_apply/report/Bar
 * @copyright  2026 Anderson Blaine
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { barColumns, barView, facetChanges, singleValues } from "../datareport/barprops";
import { FilterBar, fillObject } from "../kit";
import { choosable, chosen, chosenLabel } from "./filters";
const facetTitle = /* @__PURE__ */ __name((labels, filter) => {
  if (filter.facet === "waited") {
    return labels.waitedmore;
  }
  return filter.facet === "decider" ? labels.decidedby : filter.title;
}, "facetTitle");
const presetLabel = /* @__PURE__ */ __name((labels, name) => {
  switch (name) {
    case "decisions":
      return labels.presetdecisions;
    case "answers":
      return labels.presetanswers;
    case "groups":
      return labels.presetgroups;
    default:
      return name;
  }
}, "presetLabel");
const downloadParameters = /* @__PURE__ */ __name((measure, scope, search) => {
  const parameters = { measure };
  if (scope !== "all") {
    parameters.scope = scope;
  }
  if (search !== "") {
    parameters.search = search;
  }
  return encodeURIComponent(JSON.stringify(parameters));
}, "downloadParameters");
const facet = /* @__PURE__ */ __name((labels, filter) => ({
  key: filter.name,
  label: facetTitle(labels, filter),
  kind: "single",
  options: filter.options.map((option) => option.count < 0 ? { value: option.value, label: option.label } : option),
  groupings: filter.groupings.map((entry) => ({
    id: String(entry.id),
    name: entry.name,
    options: entry.groups.map(String)
  })),
  find: filter.facet === "decider" ? { label: labels.searchdeciders, nomatch: labels.nodecidermatch } : { label: labels.searchgroups, nomatch: labels.nogroupmatch }
}), "facet");
const chipText = /* @__PURE__ */ __name((assets, filter) => {
  const value = chosenLabel(filter);
  return value === "" ? filter.title : fillObject(assets.strings.facetchip, { facet: filter.title, value });
}, "chipText");
const Bar = /* @__PURE__ */ __name((props) => {
  const { labels, assets, filters } = props;
  const waited = props.measure === "resolution" ? "submission:resolutiontime" : "submission:waittime";
  const inpanel = /* @__PURE__ */ __name((filter) => choosable(filter) && (filter.facet !== "waited" || filter.name === waited), "inpanel");
  const panelfilters = filters.filter(inpanel);
  const values = singleValues(panelfilters.map((filter) => [filter.name, chosenLabel(filter) === "" ? "" : chosen(filter)]));
  const chips = filters.filter((filter) => filter.applied && !values[filter.name]).map((filter) => ({
    key: filter.name,
    text: chipText(assets, filter),
    /**
     * Release the filter.
     *
     * @returns {void}
     */
    onRemove: /* @__PURE__ */ __name(() => props.onRemoveFilter(filter), "onRemove")
  }));
  const parameters = downloadParameters(props.measure, props.scope, props.appliedsearch);
  const downloads = props.downloadurl !== "" ? props.formats.map((format) => ({
    label: format.label,
    href: `${props.downloadurl}&parameters=${parameters}&download=${encodeURIComponent(format.value)}`
  })) : [];
  return /* @__PURE__ */ jsxDEV(
    FilterBar,
    {
      id: "enrol_apply-reportbar",
      label: labels.bar,
      assets,
      words: { things: labels.things, thingsOne: labels.thing },
      narrow: props.narrow,
      count: { total: props.total },
      scope: {
        label: labels.scope,
        value: props.scope,
        cells: [
          { value: "all", label: labels.all },
          { value: "awaiting", label: labels.awaiting },
          { value: "decided", label: labels.decided }
        ],
        onChange: props.onScope
      },
      facets: panelfilters.map((filter) => facet(labels, filter)),
      values,
      onFacets: (next) => facetChanges(values, next).forEach(([name, value]) => {
        const filter = filters.find((entry) => entry.name === name);
        if (filter) {
          props.onFilter(filter, value);
        }
      }),
      panelNote: panelfilters.length < filters.length ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
        labels.morefiltershelp,
        " ",
        /* @__PURE__ */ jsxDEV("a", { href: props.tableurl, children: labels.morefilters }, void 0, false, {
          fileName: "public/enrol/apply/js/esm/src/report/Bar.tsx",
          lineNumber: 230,
          columnNumber: 48
        })
      ] }, void 0, true, {
        fileName: "public/enrol/apply/js/esm/src/report/Bar.tsx",
        lineNumber: 230,
        columnNumber: 17
      }) : null,
      extraChips: chips,
      columns: barColumns(props, (name) => presetLabel(labels, name)),
      view: barView(
        props.view,
        [],
        { label: labels.coretable, href: props.tableurl },
        props.onView
      ),
      downloads,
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
      fileName: "public/enrol/apply/js/esm/src/report/Bar.tsx",
      lineNumber: 204,
      columnNumber: 9
    }
  );
}, "Bar");
export {
  Bar
};
//# sourceMappingURL=Bar.dev.js.map
