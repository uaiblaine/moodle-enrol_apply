# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

### Changed

- **The decision sheet no longer closes by a press outside** (2026112513), with nothing typed in it either. It closed while its
  fields were empty and stayed once one held something, so the same press did two things. Escape, the cross and Back close it.

### Fixed

- **The filter bar is the family's kit 2026100508** (2026112512). A menu, a panel or a download whose button goes away or is held
  while it is open is closed: it took the page's next Escape and came back open by itself. A filter whose values all list
  nothing says so, instead of an empty panel. On a phone a panel left open inside a dialogue opens in it and not behind
  it, and in a narrow column a menu keeps to the column. A menu's link leads to web addresses alone, and one that is off
  leads nowhere and says why. The search no longer stays open for good after a press the page never saw end.
  An open panel or menu ends inside the window, a press outside gives the keyboard back to the button it came from, and `/`
  pressed in a dialogue opens no search behind it.

### Security

- **A refused applicant no longer sees the course on the refusal** (2026112504). `apply.php` set the
  course on the page before it asked whether the reader may apply, so the error page carried the
  course's name, menu and blocks. The rule is now `application_form::require_may_apply()`, asked first
  by the page and by the modal alike.
- **An application is decided by one request at a time.** Two deciders, or one pressing twice, could
  each read it as pending, and an approval could complete on an enrolment the other request had just
  cancelled, leaving a role and a message to somebody not enrolled. Each decision holds a lock for its
  application and reads it again under the lock; one somebody else is deciding is skipped, not
  counted, and reported in a sentence of its own. An enrolment removed from core's own pages in the middle gives nothing either.
- **`enrol/apply:manageapplications` carries `RISK_PERSONAL`**, as the viewing capability does:
  whoever decides reads what every applicant submitted.

### Fixed

- **The filter bar in a narrow column, and three smaller repairs** (2026112511), from the family's kit 2026100506. In a narrow column of a wide window (a block drawer,
  a side column) Filters opened a sheet across the whole window: the panel now hangs under the controls, as wide as the
  bar, and is a sheet on a narrow screen only. A bar whose controls do not fit beside a long scope takes its narrow form
  instead of wrapping. Escape puts a button's tooltip away until the reader comes to a button again. A filter with no value
  to offer no longer draws its heading, and the edges are thicker where the system asks for more contrast.
- **The bar's open search no longer closes under who comes back to it** (2026112510), in the queues and in the report:
  a press elsewhere folds it a moment later, and the fold ran although the reader was already in the field again.
- **In a menu of the bar a label no longer runs under its hint** (2026112510): on the narrowest phones "Automatic" touched
  "Cards on a narrow screen" in the View menu.
- **A filter set to "is not equal to" in the report's table view is no longer shown as its opposite** (2026112509): the
  bar named the one option the list leaves out, and marked it in the panel. It is now shown by the filter's name, and
  removed from there.
- **The bar's search no longer makes an iPhone zoom into the page** (2026112509).
- **The queues' and the report's list keeps its distance from the filter bar** (2026112508): since the shared bar
  came in (2026112506) the bar, or the chips under it, touched the list.
- **A declaration left unticked on the application form says what to do** (2026112507): "Check that 'City/town' is up
  to date, then tick this box", where the message repeated the text beside the box. A required question left
  empty says it too, in the same words whether the browser or the server refuses it.
- **A press on a link in a row is no longer lost when the list is drawn again** (2026112505), in the queue and in the
  report: each drawing replaced the row's own links with equal ones.
- **An approval given back from core's "Edit enrolment" no longer repeats an earlier decision.** The
  message and the internal note of that decision are cleared, and a role or a group it chose is given
  again only while the applicant still holds it. When none of the chosen groups is held any more, the
  approval joins none, not the method's own.
- **The applications report counts apart what nobody can decide any more.** An undecided application
  whose applicant was unenrolled, or whose end date passed, was "still open" for ever, with a wait that
  kept growing and pulled the averages of custom reports. It is now "Ended without a decision", a figure
  of its own (`ended` in `enrol_apply_report_summary`), listed under "All" only, with no wait.
- **A second filter chosen while the first loads keeps the first** in the applications report. Choices
  are stored one at a time and build on the one before, an answer overtaken by a newer choice is never
  drawn, and a filter that could not be stored says so and is sent again by "Retry". The columns of the
  report and of the queue had the same defect.
- **The grid of the queue, of "By course" and of the report fills its frame** (2026112505). The last
  column takes the room the others leave, the line under the grid says to scroll sideways only while
  there is something to scroll to (so does the name a screen reader gives the grid), and the handle of
  the last column no longer adds a few pixels to scroll. New string `reportviewresizehint`.
- The breadcrumb of the queue, of the site-wide queue and of the applications report names the page once. In
  a theme based on Boost, which draws no breadcrumb of a single item, the queues now show none; the page is
  named by its heading.
- On a phone, the application's page is as wide as the screen: the label that says what a group key did
  wraps instead of running off the edge.
- **The first press on Filters, Columns or View after opening the search is no longer lost.** The empty
  search folded as the press took its focus and moved the buttons 196 px before the release; it now
  folds with the click, or 400 ms after a release no click follows.
- On a phone, "Previous" and "Next" of the application's page share a line, one at each edge, under the
  link back to the queue; "Next" used to fall to a third place of its own, indented.
- The keyboard focus is never hidden in the queue. The bar of decisions that appears with the first
  selection covered controls reached with Tab, some of them wholly; the page now scrolls clear of it, at its
  own height, brings back the control it appears or grows over, and stays still while the focus moves among
  the bar's own buttons. In the table view the heading row did the same
  going up.
- On a dark page the queue's ticked boxes take the theme's control colour, which reads there, no longer
  the brand's.
- **"Clear all" in the applications report clears the search even when the filters cannot be stored.** The
  list and the turnaround stayed narrowed by a search the field no longer showed. They are read again
  without it under the error, whose retry sends the clearing again; a sort or another page chosen instead
  takes the error away, and the filters still in force stay on their chips. The same for a page, a scope or
  a search changed while a filter or a column is being stored, in the queue too.
- **A decision sheet left by the browser's Back button no longer opens by itself** on the next application
  ticked in the queue.
- A failed read is announced to screen readers and shown in place of an empty list and over the last figures
  too, and the queue announces the selection from a region that exists before the first tick.
- An end date in a message is written in the applicant's time zone.
- Uninstalling removes the questions the methods asked, and deleting a course while the plugin is
  disabled removes their fields as well as their categories. Fields of a type the site disabled, or
  no longer has, go too.
- The help of "Enrolment expiry action" and of the default status says what each option does; two
  English typing errors.

### Changed

- **"Automatic" in the View menu draws a table beside two cards** (2026112509), in place of the two arrows.
- **The filter bar of the applications report and of the queues is the one the Dimensions family shares**
  (2026112506), kept here as a generated copy, so nothing else has to be installed. What a reader sees change:
  a filter chosen in a queue shows its chip at once, before the list answers; on a phone the filters open as a sheet from
  the bottom of the screen; the search closes when the reader leaves it, with its text kept on a chip that reads
  "Search: ..." (it read "Name: ..."), also when a page opens with a search already in its address; the icons
  are the theme's; and a report filtered by both waits, by response and by resolution, says each by its own name.
  The two choices of the turnaround band have the size of the bar's. The 26 strings only the old bar read
  (`reportviewfilters`, `reportviewclearall`, `reportviewcolumns` and the like) are gone, their words now under
  `kit_`: a site that customised one does it again there.
- CI installs `customfield_pattern`, so the test and the scenario of a masked question run instead of
  being skipped.
- **Every notice is sent by a background task**, in its reader's language: a new application, an
  admission by key, a deferral and a cancellation join the approval, which already was. Applying and
  deciding in bulk no longer wait for the messages, and nobody is told of an application decided or
  withdrawn before cron ran. Each decider is told by a task of their own, so one notice that fails is
  retried alone; a message corrected before cron is sent once, as corrected. New ad-hoc tasks `notify_application` and `notify_decision`.
- The answers left without their record are swept by the daily purge, no longer on every course
  deletion, and on a site that keeps its records for ever too.
- The queue's meters and muted text follow the theme's own tokens where it declares them.
- Release zips and GitHub downloads now carry `lang/pt_br`, with every other language in the
  repository: many sites install straight from GitHub. The package for the Moodle plugins
  directory stays English-only and is built apart.

## v3.0 (2026112503) - 2026-11-25

The release is everything since v2.1: this section and the two below it, which keep the version each
change was made at.

### Added

- **The applications report's stored filters are the plugin's personal data, and an uninstall
  removes them** (2026112501, a data-only upgrade step; Design System D146). The filter values a reader
  applies to the course report are rows core's report builder writes (`reportbuilder_user_filter`)
  under the report's persistent, and core's own privacy provider covers custom reports only. The
  privacy provider now declares that table, finds a reader's rows in their own user context, exports
  them with the course and the enrolment method each report is of, and deletes them for the user,
  for a list of users and for the context. Deleting the account deletes them (the `user_deleted`
  observer: the user context is gone by then), deleting an enrolment method deletes its report, and
  deleting a course sweeps every report of the plugin whose context is gone (a disabled method's
  included). A new `db/uninstall.php` deletes the plugin's report persistents through core's model,
  with every reader's stored filters on them, and the three user preferences
  (`enrol_apply_report_columns`, `enrol_apply_queue_grid`, `enrol_apply_queue_grid_wide`). The
  upgrade step removes what earlier versions left: the reports of courses already deleted and the
  stored filters of accounts already deleted. A report is the plugin's when its source is one of the
  plugin's system report classes, whatever its component: core's
  `core_reportbuilder_retrieve_system_report` and `_can_view_system_report` build a report for any
  component a client sends, the plugin's own report under another one and another plugin's report
  under this one. Custom reports on the plugin's datasource stay their authors'. One definition,
  `\enrol_apply\local\reportpersistents`.

- **A mentor's queue is a grid too, with what its table shows** (2026112309, no upgrade step).
  `manage.php` with no id opens the grid view for a mentor (a holder of
  `enrol/apply:manageapplications` through a role assigned in their mentees' own user contexts), as it
  does for a site-wide reader; `view=table` and a browser without JavaScript keep the table. The grid
  shows what the mentee table shows and no more: the applicant without identity fields, the course
  and the method (the method's name is not a link to its queue, and no method is marked "Full"), the
  wait and the comment; two tiles (what awaits, with the oldest wait and the late ones, and what is
  deferred); the waited filter alone; no "By course" view and no report link. A mentor selects and
  decides as on the site-wide queue, one sheet section per method when the selection spans several,
  through the table's own form, so every per-row check applies unchanged. Everything withheld is
  withheld by the server. An address carrying the site-wide queue's course, category, method, grouped
  or `show` is read without them for a mentor. Mutation gates `QT1`-`QT5`; `QS2` retired.

- **The site-wide queue reads by course** (2026112308, no upgrade step). Its View menu adds
  **By course**: one row per enrolment method of what the list holds under the scope, the filters and
  the search, with how many applications await a decision, how many are deferred, the oldest wait,
  the places taken and whether the method is full, open (until when) or closed, and **Open the queue**
  to that method's queue; sortable by course, by what awaits and by the oldest application, paged as
  the list, and kept in the address as `show=methods`. No selection and no Columns there. The new
  read-only web service `enrol_apply_queue_methods` serves it to the site-wide readers alone (a
  mentor, an editing teacher of one course and a guest are refused); it reads one grouped count over
  the list's own table and the capacity of the page's methods only. Mutation gates `QM1`-`QM8`.
  A wide reader is told a method's capacity (places, places taken, applicant limit, applications held,
  the closing date, "Full") only where the course is visible to them or they hold
  `moodle/course:viewhiddencourses` in it, as `manage.php?id=` has always required: otherwise the
  "Full" label and the tile's count leave that method out, and the view draws a dash and says the
  capacity is not shown (the new return field `capacityknown`, gate `QM9`). A method with no places
  now shows how many are enrolled, "8,155, no limit" (`capacity::states()` takes an optional third
  argument for it; `state()` and the default are unchanged; gate `QM10`). The view preloads the
  course contexts of its page's methods only, so a site with more methods than core's context cache
  holds keeps a constant number of reads per page.

- **The site-wide queue is a grid, and decides across enrolment methods** (2026112307, no upgrade
  step). `manage.php` with no id opens the grid view for a holder of
  `enrol/apply:manageapplications` or `enrol/apply:viewapplications` at the site, as the queue of one
  method does; `view=table` keeps today's table, which links "Grid view", and a mentor's queue keeps
  the table. Its tiles are what awaits (the oldest wait, how many waited over a week), what is
  deferred and its share, the courses and methods holding an application, and the methods at their
  limit. A "Course · method" column follows the applicant: the course's name linking to the course,
  the method's name under it linking to its queue, with the table's "Grants a deciding role" and a
  "Full" label; it sorts by course. Filters are the course and the category (searched, with how many
  the list left out), the enrolment method once a course with two is chosen, waited more than, and
  with or without a group, all kept in the address. A selection that spans methods says so on the
  dock, and its sheet has a section per method (the course, the method, who, a message for them and
  a link to that method's queue, where groups and a role are chosen) and one note for all; the
  decision is the table's form posted to `manage.php`, with one `outcomemessages[<method>]` per
  method and no group or role chooser, so every per-row check applies unchanged. A site-wide viewer
  gets no selection and no dock. Mutation gates `QS1`-`QS8`; `QV1` and `QV2` retired into `QS2`,
  `QS3`.

- **The queues that span courses can be read without their page** (2026112306, no upgrade step;
  nothing a browser shows changes). The queue's three web services take `enrolid` 0 for the queue
  the reader is given on `manage.php` with no id: the site-wide queue to a holder of
  `enrol/apply:manageapplications` (deciding) or `enrol/apply:viewapplications` (read only) at the
  site, a mentor's queue to a mentor, and nobody else (an editing teacher of one course is refused).
  The rows are the site-wide table's, in set and order, with the course and the method of each row
  (whether its role decides, whether it is at its limit and its queue's address, the last two for a
  site-wide reader only), the submitted answers as one "Details submitted" cell masked in each row's
  own course, and filters and counted facets for the course, the course category, the enrolment
  method (once a course with two is chosen) and whether the application has a group; a mentor gets
  none of the identity fields, the answers, the group or the site's facets, as on the page. The
  summary gives what awaits, the oldest wait, the late and the deferred applications, and for a
  site-wide reader the courses and methods holding an application and the methods at their limit,
  counted for the whole set in two statements (`capacity::states()`). The columns a reader chooses
  there are kept in a user preference of their own, `enrol_apply_queue_grid_wide`, exported with the
  user's data. The group filter and its facet are offered only to a site-wide reader who holds
  `moodle/course:viewhiddengroups` in the system context (for any other reader a posted `grouped`
  is ignored and no facet is returned, since the filter would select on a group whose name the row
  withholds). `capacity::states()` reads the methods in chunks of 5000 ids, so a site with very
  many methods stays under the databases' bind-parameter caps. Mutation gates `QW1`-`QW24`.
- **The grid view decides, and is the queue page of a method** (2026112304, no upgrade step). A
  reader who may decide selects rows with a box per row and one for the page (never their own
  application, which has none); the selection is cleared when the page, the scope, a filter, the
  search or the sort changes, and the dock under the rows says how many are selected "on this page"
  beside the table's three decisions, Confirm, Defer and Cancel applications (the destructive one
  last; the grid's first cell on each row is a row header). Each opens a sheet that
  names the applicants and asks what the table's sheet asks: the message to the applicant, the note
  for the record and, for an approval, the groups and the role to a holder of
  `enrol/apply:choosedecision` (what an approval gives to a decider without it), with the table's
  warnings. The decision is the table's own form posted to `manage.php` (`formaction`,
  `userenrolments[]`, `outcomemessage`, `decisionnote`, `groups[]`, `roleid`, `sesskey`), so every
  check a decision has applies unchanged; no web service decides. It lands back on the grid with the
  scope, the filters, the search, the sort and the page it was posted from, cleaned again by the
  server (worked out before the decision runs, so an address that cannot be worked out falls back to
  the listing instead of failing a decision already applied). `manage.php?id=<method>` now shows the grid; `view=table` shows today's table to anyone,
  and a browser without JavaScript gets the table inside the grid page. A viewer reads the grid with
  no box, no dock and no sheet. The site-wide and mentee queues are unchanged. Mutation gates
  `QV1`, `QV2` (inverted) and `QV4`-`QV9`.
- **The queue of one method has a grid view, read only, on request** (2026112303, no upgrade step;
  the queue page is unchanged and stays the default). `manage.php?id=<method>&view=grid` draws the
  queue as the course report draws its rows, from the queue's own web services: tiles with the
  method's places and applications held, the applications awaiting a decision with the oldest wait,
  and whether the method accepts applications; a bar with All, Pending and Deferred, the count,
  Filters (group, how the group was named, waited more than, applied before, and the identity fields
  offered as a list, each counted where the server counts it), Columns with three sets (everything
  asked, decision at a glance, answers) kept in the reader's `enrol_apply_queue_grid` preference,
  View (automatic, table, cards), the search and the chips of what is in force; a grid or cards with
  each applicant's picture, name (linked where the profile would open), identity fields and labels,
  and a Review link; a pager of 30, 50 or 100 rows. No Download; "Open the report" for a holder of
  `enrol/apply:viewreports`. The scope, the filters, the search, the sort and the page live in the
  page's address, under the names the table page already reads (`status`, `search`, `group`, the
  identity fields, the dates) and `named`, `waited`, `appliedbefore`, `sort`, `dir`, `page` and
  `perpage`, so a filtered link lands filtered; they are not stored per user. Nothing is decided
  there yet: each row leads to its review page. The table page of a method links to the grid view
  ("Grid view") and the grid view back ("Table view"), with the filters in force; without
  JavaScript the grid view shows today's queue. The site-wide and mentee queues keep the table.
  Mutation gates `QV1`-`QV3`.

- **The approval queue of one method can be read without its page** (2026112302, no upgrade step;
  the queue page looks and behaves as before). `\enrol_apply\local\queueengine` builds the queue's
  own table for the scope `queue::listing_scope()` gives the reader and reads that table's SQL, so
  the rows, the filters and the masking are the page's. Three AJAX web services expose it. Each
  takes the method's id and derives the course from it, and refuses a guest, an id that names no
  Course enrol confirmation method (0, the site-wide queue, included) and a reader `manage.php?id=`
  refuses (neither `enrol/apply:manageapplications` nor `enrol/apply:viewapplications` in the
  course, or no access to it). None decides an application: decisions stay the queue's form. The
  engine also refuses such a reader on its own, whoever calls it.
  `enrol_apply_queue_rows` returns a page of 30, 50 or 100 rows (50 by default) of the applications
  awaiting a decision, the pending or the deferred ones, searched and filtered as the page's address
  does, sorted by the applied date, the applicant's name or an answer, ties broken by the user
  enrolment. Each row carries the applicant's name, picture, identity fields, profile link (where
  the profile would open for the reader), labels (deferred, the key's outcome, applied before,
  yours), whether it may be selected (never the reader's own application, never for a reader who
  may only view) and the cells of the columns in view. With the page come the counts of the three
  scopes, the columns the reader may choose (applicant, wait, group where the course has groups, one
  per profile field and question of the method the reader may see, comment, and the number of
  earlier applications for a holder of `enrol/apply:viewreports`), three column sets, and the
  facets (group, how the group was named, waited more than 1, 3, 7 or 14 days, applied before),
  each option counted under every other criterion in force. `enrol_apply_queue_summary` returns the
  method's places and applications held against their limits, whether it accepts applications now
  and when it closes, and the reader's applications awaiting a decision, deferred, waiting more than
  seven days and the oldest wait; the queue page's panel and the summary read open or closed from
  one place, `capacity::state()`. `enrol_apply_set_queue_preference` stores the columns and widths
  the reader chose in a new user preference, `enrol_apply_queue_grid`, one for the whole site and
  apart from the report's; a stored column the reader may not see adds nothing. The preference is
  declared in the privacy metadata and exported with the user's data. The queue's table gains three
  filters for those facets (`named`, `waited`, `appliedbefore`; the last only for a reader the
  earlier applications are shown to), which the page's own controls do not send. Fixed with it: the
  server-rendered queue joined every record of a user enrolment, so an enrolment carrying two
  records was listed twice; it now joins the newest one, the record the scope and the group column
  already judged the row by. Mutation gates `QE1`-`QE23` (`QE4`, `QE5` retired: the services' own check duplicated the engine's).

### Changed

- **Four adjustments to the queues, from the Design System's open items** (2026112502, no upgrade
  step). A mentor's queue names each application's course without linking it, in the grid and in the
  table: a mentor holds nothing in the course, as they already got the method's name without its queue
  (the site-wide readers keep both links). The search of a course or category filter that the server
  cut names every option it has ("Search 340 courses"), not the 200 sent. The bar's "in N enrolment
  methods" is set at the size of the grid's sub-line (0.8125rem). A selected row and card take an
  outline under forced colours, where the tint is dropped. A method's "Places taken" tile turns to the
  warning tone once every place is taken, as the "By course" meter does. The first column may be dragged
  down to 200 px where it carries a box, a picture or an action (the course report's applicant, as the
  queue's) and to 160 px where it carries none (the "By course" view's course). Mutation gates `QW28`,
  `QA2`.

- **Two adjustments from the browser pass of the site-wide queue** (2026112311, no upgrade step). In the
  "By course" view the "Awaiting decision" and "Places taken (approved)" columns open wide enough for
  their headings (170 and 220 px, from 130 and 170). In the decision sheet of a selection that spans
  enrolment methods, the sentence saying groups and a role are chosen on the method's own queue is
  shown for an approval only; the link to the method's queue stays for every decision. The README
  shows the site-wide queue. The hint under the "By course" grid says the course and its method stay
  in view, where it said the applicant does (2026112312, new string `queueviewmethodsscrollhint`).

- **The shared bar's View menu takes a caller's own views** (2026112305, no upgrade step). A view
  may hand the bar extra choices that follow the built-in ones behind a separator; nothing a reader
  sees changes, as no view passes any yet.
- **The course report's client is built from shared parts** (2026112301, no upgrade step; the
  report looks and behaves as before). The bar, the filter panel, the menus, the grid, the cards, the
  pager and the segmented control moved to `js/esm/src/datareport/` and take as props what differs
  between views: the scope's vocabulary, whether there is a download, the row's action, a leading
  selection column, a dock under the rows. `js/esm/src/report/` keeps what is the report's own (the
  band, its filters, its repository). The bundle's one entry is now `src/views.tsx`, which mounts
  the view the page's `mount` prop names, so a second page can ride the same bundle.

- **Moodle 5.3.1 or later only** (2026112300, no upgrade step). `requires` is 5.3.1 (`2026100501`)
  and `supported` is `[503, 503]`; Moodle 5.1 and 5.2 are no longer supported. Version `2026112109`
  is the last for them, kept on the branch `frozen/moodle-501-502`, to which nothing is back-ported.
  `MOODLE_503_STABLE` is the default branch and the one every change merges into; `master` is gone.
  CI keeps the Moodle 5.3 job alone (every PHP version and database), and its push trigger and
  concurrency rule name `MOODLE_503_STABLE`.
- **Three notes on the method's form are information, not warnings** (2026112300, no upgrade
  step). "The group the applicant chose is joined as well", "The key's group is joined as well" and
  the note that "Who decides" changes nothing outside separate groups state a fact and ask for
  nothing, so they show as the blue information alert instead of the amber one. Every other notice
  keeps its style. The template takes an optional `info` flag per item.

### Fixed

- **The review page's breadcrumb links the course only for a reader who may open it** (2026112503, no
  upgrade step). A mentor opening an application was given "Courses / category / course" as links, each
  refusing them. Where the reader cannot access the course, the breadcrumb names the course as text and
  then the plugin's own crumbs (the name escaped once); a reader who can keeps core's. Mutation gates `BC1`,
  `BC2`, `BC3`.

- **The review page's "Already in this course" panel reads a lapsed application as not current**
  (2026112503, no upgrade step). Another of the applicant's applications on this plugin that was no
  longer active and whose end date had passed was labelled "Awaiting a decision" (or "Deferred"),
  although the queue no longer lists it. The panel asks the queue's own `queue::is_awaiting_decision()`
  first, and such a row reads "Not current". Mutation gate `PN1`.

- **The reviewed key-only mode counts the applications made without a key by the newest record**
  (2026112503, no upgrade step). The warning on the method's form that applications are still waiting
  without a key read a bare `keygroupid` on any record of the enrolment, so an application whose older
  record carried a key, or whose record named a group with no key outcome, was left out. It reads the
  newest record's key outcome, the application-group rule of `groupscope::application_group_sql()`.
  Mutation gate `KP1`.

- **A method added through core's generic enrolment page carries the plugin's defaults** (2026112503,
  no upgrade step). `enrol/editinstance.php?type=apply` builds no form of this plugin's and created a
  method whose settings were all empty (no new applications accepted, no fields, no comment wording).
  `add_instance()` now completes every field the caller leaves out from the plugin's defaults, keeps
  every field it is given, and leaves the status to core (enabled). Mutation gates `NI1`, `NI2`.

- **The record of who writes a decision is held by a scanning test** (2026112503, no upgrade step).
  `tests/every_door_test.php` enumerates from the tree every entry script (each calls `require_login()`
  and then a capability check or a declared alternative), every web service (a class under
  `classes/external/` that validates its parameters, then its context, then refuses a guest, and names
  no decision: there is no decision web service), every page acting on a post (`manage.php` and
  `profile.php` require the sesskey and a POST first) and every caller of `submission::decide()` (four:
  the documentation said three and left out the group key's admission, corrected).

- **A filter change in the course report answers at the press** (2026112500, no upgrade step). The React
  view wrote the new filter to core's store and dimmed the rows only when that call had answered, so a reader
  waited for the write's round trip with nothing moving; the rows and the band now dim when the filter is
  pressed and stay dimmed through the write and the read that follows it.

- **The table view keeps its anchors, and the queues that span courses name the site** (2026112313, no
  upgrade step). A sort or paging link of the queue's table (`view=table`) did not carry the view, so
  opened in a new tab or followed without JavaScript it left the table for the grid; the table's base
  address now asks for the table. The header of the site-wide and mentee queues repeated "Confirm
  enrolments" above the same content heading; it names the site, as core's own site-level pages do.
  Mutation gate `QA1`.

- **The review page reads the newest record of an enrolment that carries two** (no upgrade step).
  `queue::application()` joined every record of the user enrolment, so an enrolment with two records
  (a restore, a hand edit) came back as two rows with the same id, raised core's duplicate-id notice
  and showed the decision, the note and the comment of whichever row came last. It joins the newest
  record, as the queue's table and `groupscope::where()` do. Mutation gate `QW25`.
- **The applicant sort reads core's name template** (no upgrade step). With the site's name format
  on "language", `queueengine::name_fields()` asked the `langconfig` component for a string that is
  the `moodle` component's, so it raised an invalid-identifier notice and never found the name
  columns in the result; a language that writes the family name first was not followed. Mutation gate
  `QW26`.
- **The "with a group" filter is written so that the database can plan it** (2026112310, no upgrade
  step). "Yes" was `NOT (NOT EXISTS ...)` over the "none" clause, which PostgreSQL cannot turn into a
  semi-join: on a site with 360 methods and 2,023 awaiting applications its count was estimated at
  cost 2.3 million, crossed `jit_above_cost` and took 159 to 767 ms for 3 rows (26 ms written
  positively); the whole rows request took 1.1 to 1.5 s. `groupfilter::where_named_group()` is the
  plain `EXISTS` of the same subquery `none` negates. Mutation gate `QW27`. The unused string
  `queueviewnolimit` is removed.

### Removed

- **What existed only for Moodle 5.1 and 5.2.** The course report's React view no longer checks the
  core branch (`report_view::available()` and `MIN_BRANCH` are gone): it is the report's page unless
  `view=table` asks for core's table, which stays, as does the noscript copy of core's table. The
  profile link calls `\core\user::can_view_profile()` and the profile write
  `\core\user::update_user()` directly, without the fallback to the functions 5.3 deprecated. The
  tests drop their 5.3-only skips (the stand-in auth plugin, the report shell) and the Behat
  scenarios of the report view their version step. Mutation gate `RX1`, which lowered the branch
  check, is retired with it.

### Security

- **The course report's own gate refuses that reader on core's routes too** (the report builder's
  retrieval and table services, `download.php`): `can_access_course()` handed a capability admits a
  guest-admitted reader through the course role a lapsed enrolment left behind, so the report, the
  link to it and the queue a decision returns to ask `groupscope::enters_with()`.
- **A course that grants guest access no longer lets a reader whose enrolment lapsed open the queue,
  the report and its services through the course role the enrolment left behind** (2026112503, no
  upgrade step). Core's `require_login($course)` admits such a reader as a temporary guest, so the
  bare `require_capability()` after it passed on the role a suspended or ended enrolment keeps. The
  report page, the fields, condition and method pages and the three report services now ask
  `groupscope::require_in_course()`, and `manage.php?id=` raises the refusal its resolver already
  reached instead of reading the capability a second time. Mutation gates `GA1`-`GA4`.

- **An accepted group key gives no wrong keys back** (2026112503, no upgrade step). The wrong-key
  throttle allows five wrong keys in fifteen minutes per applicant and course, and an admission by a
  key (or an application a key sent for review) used to reset the count. A student who knew one valid
  key could guess four times at another group's key, be admitted with their own, unenrol themselves,
  apply again and guess four more, as often as they liked, so the limit never bound. The count now
  only rises inside its window and expires with it; `keyattempts::clear()` is removed. Mutation gates
  `TK1`, `TK2` (the clear put back); `KW11`, `RV10` and `XA4`, which held the old reset, are retired.

- **A decider whose own enrolment is suspended or has ended no longer decides** (2026112503, no upgrade
  step). A role assignment survives the suspension or the end of the enrolment that gave it, so such a
  teacher (or a moderator recruited by a deciding method whose row was suspended) still held
  `enrol/apply:manageapplications` in the course and decided through the two doors that do not call
  `require_login($course)`: the one-application review page (`manage.php?userenrol=`, open to mentors on
  purpose) and core's participants-page bulk decisions. Every other surface of the plugin already
  refused them. The course level of the per-row check, and the course level of the viewing check,
  now refuse a reader who is enrolled in the course without access and does not otherwise view it
  (`groupscope::lapsed()`). A category manager, an operator holding the capability through a category
  role without being enrolled, and a mentor keep deciding. And a reader admitted by another level (a
  teacher whose enrolment lapsed and who also mentors the applicant, or a site-wide decider) no longer
  uses the course role their lapsed enrolment left behind: on the review page and its decision, the
  participants-page bulk route, the notices, the warning after an approval and the custom fields'
  view callback, every course capability is read through `groupscope::holds_in_course()`. Such a mentor
  reviews in the applicant's user context with no group or role chooser, no group names, earlier
  applications, other enrolments, capacity or identity fields, and an approval they post records an
  empty choice, exactly as for a plain mentor; a capability held in the system context still counts.
  The course report's set of reviewable rows agrees. Nor does a reader holding one capability in the
  system context take another from the lapsed course role: hidden groups' names (the review page, the
  site-wide queue's group cell, the report), the hidden and private profile fields of the snapshot,
  the decider's name in "Already in this course", and the roles the lapsed role could assign are read
  through the same rule; every capability read of the plugin goes through it, which a scanning test
  holds. Mutation gates `LP1`-`LP26`, `GV7`, `GV8`, `CG1`, `VK1`, `VK2`, `RD1`, `RJ1`, `RJ2`, `BC3`.

- **The site-wide queue's "at their limit" tile honours a course-level prohibit** (2026112503, no
  upgrade step). A reader holding `moodle/course:viewhiddencourses` in the system context was counted
  the capacity of every hidden course's method, even one where the capability is prohibited; the rows
  and the "By course" view already asked per course. The summary now asks the same per course, with
  the hidden courses' contexts read in one statement. Mutation gate `QM11`.

- **Accepting the profile offer needs a POST** (2026112503, no upgrade step). `profile.php` required the
  sesskey but took any request; it now refuses anything that is not a POST, as `manage.php` refuses a
  decision on a link. The offer on the acknowledgement page is a plain POST form, with or without
  JavaScript. Mutation gate `PO1`.

### Documentation

- What is known and accepted is written down in the README and the developer notes: a pending
  application is a suspended enrolment to core, so core's participant lists and user searches name
  pending applicants to anybody who may view the course's participants; the custom-report datasource
  shows the applicant's comment and the decision note to a report's audience, which its author
  chooses; the wrong-key throttle is per account.

## 2026112109, released in v3.0 (the last version for Moodle 5.1 and 5.2, kept on `frozen/moodle-501-502`)

### Added

- **A new method can start from a scenario** (settings hierarchy, stage S3; no upgrade step, no
  version bump). Adding the method shows four cards above its first section: "Simple review" (a
  decider places the applicant on approval, the group's deciders decide, everyone who may decide is
  told), "Classes with moderators" (the applicant must choose from a list, group seats apply, no key,
  the group's deciders decide and are told), "Group enrolment key" (a valid key enrols at once, the
  group's deciders decide and are told) and "Moderator recruitment" (the applicant chooses from a
  list, seats do not apply, only those who see every group decide, everyone is told, and the role on
  approval is an offered role that decides applications, a non-editing teacher's first). Each card
  says when to use it and what it sets in the form's own words; the two built on groups state the
  course's group mode and, outside separate groups, that they need it, with the course settings
  linked for whoever may change them. A card is a link (`edit.php?courseid=&preset=`) that rebuilds
  the form with the scenario's values as its initial data on top of the site defaults: nothing is
  written until the method is saved, no scenario is stored, and the key rides in a hidden element so
  a redisplay after a validation error keeps it. An unknown key is no scenario. Editing a saved
  method shows no cards. One class, `\enrol_apply\local\preset`, holds the four.

### Changed

- **The course report's facet counts read the rows once (2026112109, no upgrade step).** Every
  facet with no value of its own in force shares one WHERE, so its options are counted from one
  read of the filtered records (DISTINCT by record, every facet's value beside the id) tallied in
  PHP; only a facet whose own filter is applied is read apart, without that value. Each facet cost
  about 47 ms under a name search (seven of them, each re-evaluating the search over the user
  join), which put `enrol_apply_report_rows` at 318 ms p50 and 343 ms p95 on 10,000 applications
  (PostgreSQL 18, 38 statements) against AR-D16's 300 ms budget; the counts, their narrowing and
  their meaning are unchanged (`report_facets_test` chooses each option).
- **The method's settings say what the course's group mode does, and who decides has a section of
  its own** (settings hierarchy, stage S1; no upgrade step, no version bump). Groups opens with the
  course's group mode, one sentence on who sees an application in it and, for whoever may change
  it, a link to the course settings; the summary strip names the mode too. Groups keeps only the
  group questions: the warning about an offered group another deciding method joins sits beside
  the offer, and "Groups joined on approval" says that the chosen group, or the key's group, is
  joined as well. A new section, "Who decides and who is notified", placed before "After
  approval", holds "Who decides applications to this method?", every notice about deciders and
  "Notify of new applications"; it replaces "Notifications" (`sectionnotify` and
  `sectionnotify_help` are listed in `lang/en/deprecated.txt` and stay defined in both packs) and
  also opens in a separate-groups course. Outside separate groups "Who decides" is shown hard
  frozen with a note that it changes nothing, and a save keeps the stored answer whatever is
  posted. The warning that a moderator could approve another follows "Role on approval" as it is
  edited, hidden in the browser while the select holds a role that does not decide, instead of
  appearing only after a save of a deciding role.
- **"Notify of new applications" can tell only the deciders of the application's group**
  (settings hierarchy, stage S2; no upgrade step, no version bump). A third choice,
  `$@GROUP@$` in `customtext3` ("The deciders of the application's group", `notifygroupdeciders`),
  tells of each new application, and each admission by key, only the course deciders narrowed by
  separate groups to the application's group (its key's, or the chosen one), so a manager or an
  editing teacher who sees every group is no longer told of every class's applications. Without
  such a decider (no group, nobody narrowed decides it, a method decided only by those who see
  every group, a course not in separate groups) it tells whom "everyone" would, so it narrows and
  never silences. People picked by name can be combined with it (`$@GROUP@$,12,15`), each still
  told only of what they may decide; "everyone" still swallows every other pick. A restore from
  another site keeps the marker and drops the ids. The setting has one reader and writer,
  `\enrol_apply\local\notifyrecipients`, and `get_notifycoursebased_users()` takes the
  application's group as an optional second argument (0 by default, which changes nothing for any
  other setting).
- **Every help text of the method's settings is rewritten to one shape**: what the setting is, its
  options as a list, when to use each one and an example. "Notify before enrolment expires" and
  "Notification threshold" carry the plugin's own label and help (`expirynotify`,
  `expirythreshold`) instead of core's, which describe neither of this method's two options.

## 2026112108, released in v3.0

### Added

- **The course report's view finishes what R4 left out (2026112108, no upgrade step).** The filter
  panel's options carry their counts: each option says how many applications it would list under
  every other filter in force, the scope and the search, never under its own value, counted on the
  server over the report's own FROM and WHERE, one statement per filter, narrowed as the rows are
  (`enrol_apply_report_rows` takes `facets`; a sort or a page turn asks for none). An option no row
  would list is hidden unless chosen. Above eight groups the group filter adds a grouping menu
  beside its search (the groupings of the groups the reader is offered). "Waited more than" (1, 3, 7
  or 14 days, for the wait the band measures) and "Decided by" (the people who decided, never a key
  admission's applicant) are drawn in the panel, writing core's own duration and text filter values.
  The Columns menu starts with three sets, Decisions, Answers and Groups, stored as the reader's
  choice. A width set with the arrow keys is saved once, after the last key or when the handle loses
  the focus. The download lists the applications in view: the report applies the scope and the
  search from its own parameters, with the rows call's SQL, so core's `download.php` writes the same
  rows; a parameter can only narrow. The report says how long application records are kept
  (`enrol_apply/retentiondays`), in the view and above core's table, with a link to the setting for a
  site administrator, and nothing when records are kept forever (from the unmerged
  `feat/report-retention-notice`).

### Security

- **The wrong-key throttle can no longer be sidestepped** (audit A-01). A form post whose submission
  marker was a truthy value other than 1 was read as a submission by this plugin but not by formslib:
  it built step 2 for a valid key, or left the way out off a wrong one, with no sesskey check, no
  validation and no count, so a script could test keys without spending a try. It is a submission
  only when the marker equals 1. In the key-or-review mode a post that ticked "send without a key"
  now shows the checkbox for a valid key as for a wrong one. The count and its lock are kept per
  applicant and course, not per instance, because a key opens every group of the course: two apply
  instances of one course no longer give two budgets.
- **Core's "Edit enrolment" now asks the plugin's own decision rule** (external audit 2026-11-20,
  A-02). Any change to an enrolment the approval queue lists (activating it, or giving it a start or
  end date) is a decision on it: a user holding `enrol/apply:manage` in the course must also be able
  to decide that application, exactly as on the queue (`can_manage_application()`: the deciding
  capability, the separate-groups narrowing, the mentor level). Before, a role holding
  `enrol/apply:manage` alone approved any application of a course without separate groups, and in
  any course could set a past end date on an application of another group, dropping it from the
  queue. The new refusal is `editenrolmentrefused` (it replaces `groupscopeapprovalrefused`). An
  approved enrolment suspended from the participants page is back in the queue, so reactivating it
  is judged, and approved again, as on the queue. Dates of active enrolments stay core's.
- **The approval's effects follow core's write** (A-02.4). The hook only authorises the change; the
  role, the groups, the decision and the notification are given by the `user_enrolment_updated`
  observer once core has written the row, so a write that fails, or another listener that throws,
  leaves the application untouched.
- **Nobody decides their own application** (A-04), except a site administrator: on the queue, the
  review page, the participants page's bulk decisions and core's "Edit enrolment". The queue offers
  no selection box on the reader's own row and labels it, the review page says why it offers no
  decision, and the bulk form counts it among the applications it will leave alone. A group key
  still admits an applicant who holds `enrol/apply:manage` in the course.
- **The course report checks the course, not only the capability** (audit A-03). Core's
  `download.php` runs only the site-level login before `can_view()`, so a holder of
  `enrol/apply:viewreports` whose enrolment was suspended, or who had no access to a hidden course,
  could still download the report. `can_view()` now asks `can_access_course()` with the capability
  and `$onlyactive`, as `require_login($course)` does.
- **The "applied before" badge follows the rule of the review page's history** (audit M-04). It is
  computed only on one method's queue, for a reader holding `enrol/apply:viewreports` in the course,
  and a reader the report narrows by separate groups is badged only for an earlier application in
  their groups. The mentee and site-wide queues and a reader without the capability get none.
- **The seats warning and the "other applications" count respect the operator's groups** (audit
  M-05). The warning is read back only from the rows the decision confirmed, and names a group only
  to a reader whose scope reaches it; `queue::other_applications()` is narrowed by the same
  predicate as the queue's listing.
- **The report columns that mask a value per reader offer no aggregation** (audit B-04): the key,
  chosen and joined group columns and the snapshot. The datasource documents that an ungrouped masked
  column beside a Count still yields a blank row per hidden group, and that the audience is the
  control.
- **An anonymised backup carries no personal data of this plugin.** The application comment, the
  durable record and the typed answers were written to `course/enrolments.xml` whenever users were
  included, whether or not *Anonymise user information* was on, while core had already blanked the
  users file. With anonymisation on, none of the three is written.
- **A privacy export hands over the group conversations of the memberships this plugin added.** The
  export replaced core_group's for those memberships but left their conversations out, while erasure
  deleted them; the provider now exports them and declares the `core_message` link.
- **A user deleted while the plugin is disabled no longer leaves the application comment behind.**
  Core skips disabled plugins when unenrolling a deleted user; a `user_deleted` observer now runs the
  same orphan sweep as the course deletion one.
- **The profile write reads the applicant again before it decides what it may write** (audit
  M-01). `profile.php` hands over the session's `$USER`, which core refreshes only on its own
  profile page, so a field locked "unless empty" read as empty after the first write and could be
  overwritten again in the same session. The write now classifies the user row it reads from the
  database, and copies what it wrote into `$USER` afterwards, as `user/edit.php` does.
- **A user whose authentication method edits the profile elsewhere has nothing written** (audit
  M-01). Where the auth plugin names an `edit_profile_url()`, core's own profile page redirects
  there; the application form now shows every field of such a user read-only, custom fields
  included, and the write therefore writes nothing.
- **A profile value longer than its column is refused by the form** (audit M-01). Every standard
  text field carried `maxlength="255"`, while phone numbers hold 20 characters, first and last
  names 100 and the city 120; a longer value was accepted and made the later profile write fail
  half way. Each field now takes its column's length, in the browser and on the server.
- **The application fields' handler lets nobody edit through it** (audit A-05). `can_edit()` was
  true for anybody, and core's callers that take it as their only check build the handler from a
  request; the handler keeps no data, so it now answers false and the form reads every field it
  defines. A field of a type the handler does not offer (a textarea or a picture) is refused when
  saved, and one an administrator put in a shared category is left off the management page,
  where core could not name its type and warned.
- **A name or field label shown in four more places is escaped exactly once** (audit B-01): the
  confirmation checkbox under a profile field and its error, the notification list on the method's
  settings, the applicant's name on the queue and the question before cancelling an application.
- **A required question is no longer answered by spaces alone** (audit B-03). Only a question
  shown on a condition was checked; with `strictformsrequired` off, core's default, a single space
  satisfied any other required text question.
- **The applicant limit holds under concurrent applications** (audit M-03). A method with a limit takes
  its admission lock in `submit_application()`, after the submit and course locks, and counts under it, so
  two different applicants can no longer both take the last place. `apply_or_admit()` reads the method again
  once the locks are held and judges that copy: a mode switched to review meanwhile sends a valid key to
  the queue, and an instance disabled or closed meanwhile refuses.
- **A teacher cannot forge a group in the course report** (audit M-06). A group name carrying the report's
  separator characters could add a part naming a group of another course, whose context made the report
  throw for every reader. The part is dropped, and a missing course context skips the group.
- **A custom field hidden from everybody is judged at the site** (audit B-05.5). A `PROFILE_VISIBLE_NONE`
  field in an application's snapshot needs `moodle/user:viewalldetails` at the system context, as core
  judges it on a profile; a snapshot key of an unknown shape is never shown.
- **A deleted user's applications are pseudonymised at once** (external audit 2026-11-20, P7).
  `delete_user()` calls no privacy provider, so an application record (the comment, the outcome
  message, the decision note and the frozen profile answers) outlived the account until the retention
  sweep or the course's deletion. The `user_deleted` observer now gives the applicant's records
  `userid` 0, blank texts and no answers, and clears `decidedby` on the records the user decided,
  which stay the applicant's. Status, dates and course are kept. It runs whatever the plugin's
  state, is idempotent, and costs two indexed probes when the user has no record.

### Fixed

- **A late page of the course report costs what the first one does** (stage R6 of
  `docs/design/audit-report-study.md`). The React view's rows were read in core's one statement, which
  computes every column of every row before the page; with the group and answer columns that is a
  subquery per skipped row, so on a course of 10,000 applications the last page took 1.1 s on
  PostgreSQL (0.93 s on the mini cluster) where the first took 76 ms. The page is now read in two
  statements: the page's ids and the total, then those rows whole. The page's order now ends in the
  record's id, so rows tied on the sort fall on exactly one page. Core's own table view (5.1 and 5.2,
  and "Table view" on 5.3) still reads in one statement.

- **The course report's filters work on a method that asks a custom profile field.** Core's
  `core_reportbuilder_set_filters` and `_filters_reset` build the report from its id before they set
  a context, and the report names its profile questions while it is built: the label was formatted
  without a context, read `$PAGE->context` and failed, so every filter change of the React view (and
  a reset in core's table view) failed on such a method. The label is formatted in the system
  context, as core names a profile field. In the React view a long filter option wraps inside its
  button, and a card leaves out the fields that hold nothing.

- **A restore is stricter about what an archive may claim** (audit M-02): the user enrolment a record
  points to must be the applicant's in the restored method, a status outside the known ones skips the
  record, a pending record carries no decided role or groups, an answer key must be `a_<id>`, `c_<id>` or
  a known `s_` column, and a category with no name no longer lends its predecessor to its fields.
- The upgrade removes `ispassword` from the configuration of this plugin's own text questions, and a restore
  strips it; a pending record also restores without `joinedgroups`.
- `manage.php` changes state only on a POST; a repeated id in a decision is deferred once; a `{placeholder}`
  inside an applicant's first name is no longer expanded by the next one, and the course name in a notice
  is formatted in its course; the text field's "password" switch is gone from the question form (the
  answer is stored as plain text); `application_admitted_by_key` maps its object on a log restore; the
  privacy export names only groups of the course.

### Added

- **The course report's own view, on Moodle 5.3** (`docs/design/audit-report-study.md`, stage R4,
  decisions AR-D4, AR-D9, AR-D13, AR-D14, AR-D15, AR-D17 and AR-D18). `report.php` now draws the
  report in React from the three web services below: the turnaround band (median, 90th percentile,
  still open with a link to the queue, decided without a person, the wait's distribution and the
  median by method or group; compact for a reader narrowed by separate groups) with its measure
  switch (first response or resolution); a filter bar with the scope (all, awaiting, decided), the
  count, Filters (the report's own one-option filters, stored in core's filter store; a searched,
  capped list where a course has many groups), Columns, View and Download, a search by name and the
  chips of what is in force; a grid whose heading row and Applicant column stay in view while it
  scrolls both ways, with sortable headings and columns resized by drag or by the arrow keys and
  remembered in the reader's preference; cards under a narrow container; pages of 30, 50 or 100;
  skeletons on the first load and dimmed rows under a progress line on later ones. An application
  still awaiting a decision carries a **Review** button for a reader the review page admits. Core's
  own table is one link away ("Table view", `report.php?view=table`), and is what a browser without
  JavaScript gets. Moodle 5.1 and 5.2 keep core's table as before. The client is built from
  `js/esm/src/report/` into one module (`js/esm/build/bundle.js`).
- **The course report, read headlessly** (`docs/design/audit-report-study.md`, stage R3, decisions
  AR-D8, AR-D13, AR-D14, AR-D15 and AR-D17). The plugin's first web services, for the report's coming
  view: `enrol_apply_report_rows` (a page of rows with the report's own formatted cells and the raw
  facts a client computes with, the columns, the filters and their stored values),
  `enrol_apply_report_summary` (the turnaround band: decided, open, late, the oldest open, the median
  and, for a reader not narrowed by groups, the 90th percentile, a histogram and the median by method
  and by group) and `enrol_apply_set_report_preference`. Both readers start from the table core
  builds for the report, so the course, the separate-groups narrowing, the reader's filters and the
  masking hold as on the page, and the summary counts exactly the rows listed; a search by the
  applicant's name and a scope (awaiting, decided) narrow both. **The reader's columns and widths**
  are one user preference (`enrol_apply_report_columns`) the report reads on every request, the
  download included: a key the report does not offer this reader adds nothing. With no choice stored
  the report shows the columns it showed before. A new optional column, **Admission route**, can be
  chosen. Mutation gates `HD1`-`HD23`.
- **The first response, apart from the resolution** (`docs/design/audit-report-study.md`, stage R2,
  decision AR-D4). Each record now keeps the date of its first decision (`timefirstdecided`, a new
  column of `enrol_apply_submission`), stamped once and never moved: a deferral is a response, and a
  re-decision is not a slow one. The report's **Wait** is now the wait for that first response; under
  it, a deferred application says how long it has been open ("Deferred, open 5 d") and one settled
  later says after how long ("Resolved after 3 d"). A record decided before this version has no first
  decision to read and is measured to its last one, labelled "To the last decision". Two new columns
  for custom reports, **Wait for a resolution** (to the approval or cancellation, "open" while pending
  or deferred, with a filter) and **First decided on**, a date filter beside it. The date travels in
  backups and is in both subjects' privacy exports. Mutation gates `FD1`-`FD15`.
- **The course report shows each fact once** (`docs/design/audit-report-study.md`, stage R1,
  decisions AR-D3, AR-D5, AR-D6, AR-D11 and AR-D18). Its columns are now the applicant and their
  identity fields, **Outcome** (a status label, with the record's own decision under it where the
  enrolment has moved since: "Unenrolled", then "Approved, now unenrolled"), **Submitted on** (a short
  date, the full one on hover), **Wait** (calendar days and hours to the last decision, "4 d, open"
  while it is still waiting, "By key" for an admission by a key), **Decided** (the date and "by" the
  decider, "By key" and the key's group, or "Not yet"), **Group** ("Key: Evening A" or "Chose: Morning
  C", then the groups joined), **Enrolment method** where the course has two or more, the comment,
  the note for the record and the answers. The stored status, the live enrolment, the date decided,
  the admission route, the key group, the chosen group, the groups joined, the details submitted and
  the decider's own column left this report and stay in the entity, so a custom report on the
  Enrolment applications source can still pick each of them, together with the new Wait, Decided and
  Group columns. Every filter stays, and a **Wait** filter (core's duration filter: more or less than
  a number of minutes, hours or days) joins them in both reports. A group the reader may not see is
  never named in the new cells, and the Decided and Group columns cannot be aggregated.
- **A Review action on every application still awaiting a decision** (AR-D18), opening its review
  page, drawn only for a reader that page admits; a reader holding `enrol/apply:viewreports` alone
  gets none. The set of rows is read once per page (`queue::reviewable_in_course()`), never per row.
- **The course report becomes cards on a phone**, one per application, each value under its
  column's heading, from the plugin's stylesheet.

- **The decision side of the applicant's group choice** (`docs/design/applicant-group-choice.md`,
  stage G5). An application made with a chosen group is filed under that group exactly as one made
  with a group key (C-D4, C-D11): in a separate-groups course it reaches that group's deciders and no
  other group's (unless "Who decides" is "Only those who see every group"), in the queue, its group
  column and filter, the review page, the previous/next walk, the per-row check of every decision,
  the new-application notice and the course report's narrowing and group filter. The review page
  shows a **Chose: \<group\>** chip beside the status (never beside the key chip; unnamed to a reader
  who may not see the group) and ticks the chosen group on top of the method's groups; the decider
  may untick it or pick another (C-D10). An approval that records no choice (core's "Edit
  enrolment", a bulk approval with an empty choice, a decider without
  `enrol/apply:choosedecision`) joins the chosen group plus the method's groups, skipping a group
  deleted since. The managers' notice names the chosen group to each recipient who may see it.
- **"Already in this course"** on the review page (C-D5): the applicant's other enrolments in the
  course, through any method, with the method, its status, the roles that method gave, and for this
  plugin's methods the groups joined through it and how it was admitted (by a group key, or approved
  on a date, by whom for a holder of `enrol/apply:viewreports`), all read from what was recorded.
  Shown only to a reader holding core's `moodle/course:enrolreview` in the course, and a reader
  narrowed by separate groups is listed only the records the course report shows them.
- **Group chosen** column in the course report and the custom-report source, and in the review
  page's earlier applications, named only to a reader who may see the group; not sortable. The
  report's group filter is now **Group (applied for or joined)**.

- **Who applies as a moderator cannot apply as a student** (`docs/design/applicant-group-choice.md`,
  stage G3, C-D29). A method is a *deciding* method when the role it grants on approval holds
  `enrol/apply:manageapplications` in the course (overrides and prohibits resolved as core resolves
  a role's capability), and a *learner* method otherwise. A learner method refuses somebody who has
  an application awaiting a decision, or an active enrolment, through a deciding method of the same
  course: "You have applied to take part in this course in another role, so you cannot apply here."
  The refusal is in `allow_apply()`, so the enrolment page, the form and the write door all apply
  it. The other order stays open: a student may apply to moderate. The write door takes a second
  lock, on the course and the applicant, so two applications sent at once to the two methods cannot
  both pass.
- **The Groups section asks one question** (C-D6): "How is an applicant's group decided?" A
  decider chooses on approval, the applicant chooses from a list, or the applicant types a group
  enrolment key. Under the list: the groups offered (a group only its members see is marked as never
  offered), "Add the groups of a grouping" (copied once, on save), "The applicant must choose",
  "Group seats apply to this method" (C-D26) and "And with a group key?" (no, or a valid key enrols
  at once). Under the key: what the key does, as before. Always: **Who decides applications to this
  method?** and the groups joined on approval. A required choice with nothing to offer, and a group
  or grouping of another course, are refused. Nothing stored changes meaning: the answer maps onto
  the key mode and the choice option, and a choice never comes with a key-only mode.
- **"Who decides applications to this method?"** (C-D20). Set to "Only those who see every group",
  a method's applications reach no decider narrowed by separate groups, whatever their group: not in
  the queue, the review page, the previous/next walk, the group choosers, the new-application
  notice or the course report. For a method that recruits moderators, so a moderator never decides
  on another.
- **Hide a method's card from people outside its cohort** (C-D25), in **Who may apply** once a
  cohort is chosen. Somebody who already applied still sees theirs. `enrol_apply_plugin::hides_card_from()`
  answers the same question for other plugins (theme_dimensions, for a visitor).
- **Warnings in the Groups section** (C-D27): a method granting a role that decides, decided by each
  group's deciders ("a moderator of a group could approve another moderator"); a group offered here
  that another method of the course joins on approval with a role that decides; and the
  separate-groups notice now covers "No preference". The summary strip says how many groups the
  applicants choose among, and when only those who see every group decide.
- **The applicant chooses a group when applying** (`docs/design/applicant-group-choice.md`, stage
  G4). Where a method lets its applicants choose (optional or required) and no key-only mode is on,
  the application form asks for a **Group** after the method's text and before the details: in the
  modal, a searchable list that shows up to eight groups with places, says how many more there are,
  and finds every offered group by typing, ignoring case and accents, the full ones last and
  disabled; on `apply.php` without JavaScript, the plain select it enhances. Only groups the
  applicant may see are offered. "No preference" heads an optional list. Where the method counts
  seats (`local_groupdist`), each group says its places left. The write door judges the posted group
  again inside its lock (offered, visible to the applicant, with a place) and refuses anything else
  before writing, so a caller other than the form cannot record a group the form would refuse; the
  choice is recorded in `enrol_apply_submission.chosengroupid`. With "a valid key enrols at once"
  the list stays, and a valid key wins over it: the key's group is the application's group. The
  acknowledgement and the enrolment page name the chosen group ("Your application for Evening A is
  waiting for a decision."). A pending application takes no seat, so a choice reserves nothing.
- **Storage for the applicant's group choice and the per-method options**
  (`docs/design/applicant-group-choice.md`, stage G2). Two configuration tables,
  `enrol_apply_options` (one row per method at most; none means every option at its default) and
  `enrol_apply_offer` (the groups a method offers its applicants, kept apart from the groups an
  approval joins), and the column `enrol_apply_submission.chosengroupid`. All three travel in a
  backup, the group ids mapped; a value outside an option's vocabulary restores as its default.
  The chosen group is in the privacy metadata and the export. Nothing reads them yet, so nothing
  changes for a site: the upgrade step only creates the tables and the column.

### Changed

- **The course report's count is a bare number at the narrow step** (Design System D111). Under 576 px
  the bar shows "6,000" instead of "6,000 applications", so the count and the capsule leave room for
  the search button on the same line; the live region still announces the full sentence to screen
  readers. The pressed colour's fallback now follows the Design System (the brand tint over the
  surface) instead of Bootstrap's subtle border.
  The menu items' hover icon shift is mirrored in right-to-left languages (RTLCSS does not mirror
  `transform`).

- **The course report's filter bar follows the fleet Design System's** (Moodle 5.3 view;
  `filter-bar.md`, `menu.md`, `filter-panel.md`, `tooltip.md`, filter-line contract sections 2, 3
  and 8). The open search shows one clearing control, an eraser named "Clear text" with its tooltip,
  instead of the browser's cross beside the plugin's own; it clears the text and keeps the field open.
  Escape closes the field whatever it holds, keeping the text in force, and gives the focus back to
  the search button; `/` opens the search from anywhere outside a field. The name chip shows only
  once the field is closed, and "Clear all" counts the chips actually shown. Each menu (Columns,
  View, Download) hangs under its own button and Download carries a chevron like the other two; the
  filter panel hangs under the row of controls, never under the chips, and its foot stays in view
  while its groups scroll. Menu items move their icon 2 px on hover and darken when pressed; the
  tooltips wrap at 260 px, with an arrow and a shadow. Under a 576 px container the scope takes a
  line of its own with its cells sharing the width, the menus hang from the controls' end, and the
  open search takes the line. Filters' accessible name reads "Filters: 2 in force" ("Filtros em
  vigor: 2"), correct for any number.
- **The confirmation queue takes the fleet Design System's look** (`docs/design/manage-queue-study.md`,
  stage Q1). The heading reads "Confirm enrolments" and the description line under it is gone. A
  row's states are status labels: "Deferred" in the warning tone (no longer "Waiting list"), a group
  key's outcome in a short form ("Key: no seat", "Key: no place", "Key: not confirmed", "Key
  accepted") with the full sentence as its tooltip and as hidden text, "Applied before" neutral. The
  "Review" button moves from a last column into the applicant's cell. The grid scrolls inside a
  bounded frame with its heading row, selection and applicant columns fixed; the answers become one
  line and the comment is clamped to two, each with its full text as a tooltip; below 576 px each
  row is a card. The capacity panel is a band of tiles with the method's state as a status label,
  the filters are smaller, the chips follow the Design System, and an empty queue is drawn as its
  empty state. On the review page the status chips and meter counts lose their pill shape and
  "Next" is a plain link. Strings `confirmusers_desc` and `queuewaitinglist` removed;
  `keyoutcomegroupfullshort`, `keyoutcomenoplaceshort` and `keyoutcomeseatunconfirmedshort` added.
  Nothing changes in what the queue posts or in its no-JavaScript path.
- **The confirmation queue's controls** (`docs/design/manage-queue-study.md`, stage Q2). The status
  is a segmented control in the filter bar, *All · Pending · Deferred* with the scope's counts
  (MQ-D3); each value is a link carrying the other filters, so it works without JavaScript, and the
  band keeps places, applications held and the method's status, without the two plain count tiles.
  Group, course category, course, the field filters and the applied dates move into a **Filters**
  panel (a native details element, open while one of its filters is applied) with "Clear filters"
  and "Apply filters" at its foot. The sticky footer's "With selected users..." select and "Go"
  become three buttons, **Cancel applications**, **Defer** and **Confirm** (MQ-D4), short labels below
  576 px. Without JavaScript they post at once, as before, and the decision options sit above the
  grid in a "Decision options" panel (MQ-D5). With JavaScript a button opens a **decision sheet**
  naming the selected applicants, holding the page's own decision fields, and asking before a
  cancellation (MQ-D5, MQ-D6). On the site-wide and mentee queues the course cell names the
  enrolment method, with "Grants a deciding role" for a method whose role decides applications, and
  a selection spanning methods gets one section and one message per method in the sheet (MQ-D15,
  MQ-D16), posted as `outcomemessages[<enrolid>]`: `manage.php` groups the posted applications by the
  method `{user_enrolments}` names, in `\enrol_apply\local\decision`, and decides each group with its
  own message; per-row authorisation is unchanged. Strings `btncancel`, `btnconfirm` and `btnwait`
  reworded; `btncancelshort`, `btnconfirmshort`, `btnwaitshort`, `queuedecisionoptions`,
  `queuedecisionspans`, `queuefilters`, `queuegrantsdecidingrole`, `queuestatusall` and the
  `queuesheet*` strings added; `queuestatusany` removed.
- **A membership this plugin wrote on approval scopes a decider only through a deciding role**
  (C-D28, decided (b)). In a separate-groups course, a group membership stamped `enrol_apply` counts
  towards the groups whose applications somebody decides only when the role the same method gave
  them decides there; a student of Evening A who moderates Morning C decides Morning C alone.
  Memberships made by hand or by another plugin keep core's rule.
- **The method's settings form is redrawn in seven sections** (`docs/design/applicant-group-choice.md`,
  stage G1, C-D15 to C-D18; no new setting). General; When and how many; Who may apply;
  Application form; Groups; After approval; Notifications, each a collapsible section with its own
  help. General, When and how many, Application form and Groups open by default; Who may apply, After
  approval and Notifications open only when they hold something other than the default (a cohort,
  an enrolment duration, an expiry notice, the profile write, a recipient list other than the
  default), so nothing configured is hidden behind a closed section. The requested profile fields
  are part of Application form, which also says how many questions the method asks and how many
  are shown on a condition; the "Save and edit application fields" button stays at the foot.
  Every field keeps its name, default and behaviour.
- **A saved method's form opens with a one-line summary**: whether it accepts applications (or why
  not: disabled, not accepting new ones, not open yet, closed, the applicant limit reached), the
  closing date, the places taken of the limit, and what a group enrolment key does.
- **Clearer labels, and help where there was none.** "Allow Course enrol confirmation" is now
  "Allow existing enrolments", "Allow new course enrol request" "Accept new applications",
  "Default role" "Role on approval", "Group assignment" "Groups joined on approval", "Textarea
  description" "Text shown to applicants", "Commentary field" "Ask for a comment", "Custom label"
  "Comment prompt", the second "Places" row "Places taken" (saying "no limit" rather than "of 0"),
  and "Define who gets notified about new enrolment applications." "Notify of new applications".
  The first three, and "Ask for a comment", are also the labels of the site defaults. Help was
  added to the first two, the role, the text shown to applicants, the notification recipients and
  every section.

## v2.1 (2026110701) - 2026-11-07

### Added

- **The approval queue is listed among the course's reports** (Reports, `/report/view.php`), one
  link per apply instance, named by the instance when the course has several. It is offered to
  whoever `manage.php?id=` admits, the deciding or the viewing capability in the course, so a
  moderator who cannot edit enrolment methods, and so never sees the method's node, reaches the
  queue without typing its url. Where core removed an empty Reports node, it is put back on
  core's own condition, `moodle/site:viewreports`.

### Changed

- **Brazilian Portuguese calls the person who applies "solicitante" everywhere.** Six strings
  still said "candidato", among them the decision note's help, which named the message field
  "Mensagem para o candidato" while its label reads "Mensagem ao solicitante".
- **The review page is redrawn in two columns (Visual 1).** The page's heading is now the course,
  as on every course page; the breadcrumb and the title still name the applicant. "All
  applications" moved to the left as a plain link, with previous and next on the right. The left
  column opens with the status strip (the status and key chips, then how long the application has
  waited, in words, and when it was applied for; the method and the course left the strip), and
  the right column is the applicant's card: picture, name, the identity fields this reader may
  see (the same identity rule as before) and "View full profile" where core would open it. On a
  phone the card follows the left column.
- **"What weighs on the decision" is gone, replaced by what it summarised.** "Rules to observe"
  appears only when there is something to observe: one meter per limit a confirmation touches
  (each joined group that declares seats, the method's places, the applicant limit), its bar
  coloured by the occupancy after confirming (primary up to 60 %, warning above, danger above
  90 %) with a line saying what confirming leaves, worded in the singular where the count is
  one; how many deferred applications hold room under the applicant limit; and the earlier
  applications, with a "See the history" button. The applicant's comment follows as a quotation
  and the submitted details as tiles, counted ("3 of 4 filled in · 2 required"), a required field
  outlined and said to be required in words, an empty one hatched and saying "Not filled in";
  with neither, one muted line. Whether a field is required is read from the method's current
  definition of it (a profile field's flag on the method, a question's own setting), never from
  the applicant's live profile.
- **The earlier applications open in a dialogue.** Each says what the course report says of it
  to the same reader: the outcome as a badge, the applied and decided dates, who decided, the key
  group and the groups joined (each judged by core's group visibility for this reader) and the
  decision note, with a link to the report. The message written to the applicant is not shown,
  because the report does not show it. Without JavaScript the list is shown in place. Still
  gated on `enrol/apply:viewreports` and the report's separate-groups narrowing.
- **"On confirming" names the role, the groups and the notice in bold**, in the page's sentence
  and when the sentence follows the decider's ticks, and the card is outlined in a dark orange
  derived from the theme. Both accordions carry the chevron on the leading edge in Moodle's
  bordered square; their bodies are named regions, and the message accordion's hint now
  describes its button instead of lengthening its heading. Every section title of the left column
  shares one style and one inset. Strings removed with the signals: `nocomment`,
  `reviewattention*`, `reviewmethod*`, `reviewsignal*` (except `reviewsignalseats`, which names a
  group card's bar), `reviewstate*`, `reviewwaited` and `reviewwaitedjustnow`; the four outcome
  sentences take the notice as a parameter (`reviewoutcomenotice`) and so carry new ids
  (`reviewoutcomemanywithnotice`, `reviewoutcomenogroupinfowithnotice`,
  `reviewoutcomenonewithnotice`, `reviewoutcomeonewithnotice`); the old ids are listed in
  `lang/en/deprecated.txt`. The report link in the earlier applications is offered only to a
  reader who can open the report.

- **The review page's decision bar shows the three buttons alone.** The line under each button
  (what cancelling, deferring and confirming do) is gone from the bar, and so is the copy of those
  lines a phone showed above it. What confirming does is still the outcome card's sentence and the
  line after it, which name the groups, the role and a full group's overbooking; cancelling still
  asks first. Six strings went with them (`reviewcancelconsequence`, `reviewwaitconsequence`,
  `reviewwaitagainconsequence`, `reviewconfirmconsequencecourse`,
  `reviewconfirmconsequencegroups`, `reviewconfirmoverbook`), and gate `RP20`.

## v2.0.1 (2026110509) - 2026-11-06

### Fixed

- **The applicant's profile is linked only where core would open it.** The review page's "View
  profile" and the applicant's name in the queue linked `user/view.php?id=&course=` for every
  reader, and core refuses many of them: a moderator narrowed by separate groups is refused the
  profile of a pending applicant, who is in no group yet, with "You cannot view the profile of
  this user". The new `\enrol_apply\local\profilelink` takes user/view.php's decision in its
  order (the reader's own profile, core's "parent" branch, access to the course as
  `require_login()` judges it, which refuses a suspended or expired reader, then
  `\core\user::can_view_profile()` from 5.3 and `user_can_view_profile()` before it); the review
  page drops the link and the queue shows the name as text where it says no. The queue decides a
  page at once (`viewable_ids()`, the same steps in a few statements per course, with core's own
  per-user rule whenever a plugin implements `control_view_profile`), so a page costs the same
  however many rows it has. Gates `PL1`-`PL21`.

- **"Switch role to" previews a moderator's queue as core previews the participants page.** A
  site administrator who switched role to a moderator in a separate-groups course still listed
  and could decide every group's applications, because the system-level exemption was read at
  system level, where nothing is switched; core judges a switched user by the role switched to in
  that course alone. `\enrol_apply\local\groupscope::system_exempt()` withholds the exemption from
  the current user while they have switched role in the course, and both `narrowed_to()` and
  `can_manage_application()` read it; a switched administrator also skips the mentor level, whose
  user context is outside the course and so outside the switch, while a mentor who is not an
  administrator keeps it, as in core. Anybody else's answer (a notice's recipient) is unchanged.
  Gates `SW1`-`SW6`.

### Changed

- **The review page draws Concept A's boxes.** The summary strip, the signals (one bordered list
  with a divider per row), the evidence column's comment, submitted details and earlier
  applications are each a box in the theme's border colour and radius; "On confirming" is a card
  marked by the primary colour on its leading edge. "Adjust groups and role" and "Write to the
  applicant or add a note for the record" are Bootstrap accordions, as the theme draws them on
  course pages, the second with its hint under the title; without JavaScript both stay open. The
  submitted details' anchor moved from the box to its heading.

- **The instance form's keyed groups fold past the review page's threshold.** A course with dozens
  of groups carrying a key made the form a page long. The summary is a box, as on the review
  page; above `groupfilter::THRESHOLD` (8, RP-D18) it shows how many groups carry a key, lists
  only those needing attention (a full group, a shadowed key, a key nobody can type), and folds
  the whole list, in columns, into a closed accordion that stays open without JavaScript. The
  markup of one group is the new `enrol_apply/groupkey_item` partial. Gates `GF1`-`GF4`.

## v2.0 (2026110508) - 2026-11-06

### Added

- **The participants page's bulk decision chooses groups like the queue (V4 of
  `docs/design/group-screens.html`, V-D12, RP-D21, RP-D22, RP-D26).** The group chooser of the
  confirmation form is now moodleform's `autocomplete` (multiple) instead of a plain select, with
  the queue's option text (`{name} · {m} of {s} seats`, `no seats left, {m} of {s}` when full,
  the idnumber in parentheses, the name alone without seats) in natural order. The read of the
  choosable groups with their seats moved from the renderer to
  `\enrol_apply\local\groupfacts`, which the queue, the review page and this form all use. A
  decider narrowed by separate groups is told, on the confirmation form of all three decisions,
  how many of the selected applications are outside their groups and will be left alone, counted
  with the predicate the decision applies per row (`can_manage_application()`), so it agrees with
  the report's *unchanged* counter. The README sends a moderator to the queue. New strings
  `bulkoutsidegroups`, `bulkoutsidegroupsone` and `decisiongroupsnone`.

- **The groups an approval joined (V5 of `docs/design/group-screens.html`, V-D10, V-D11, V-D13).**
  A new nullable column, `enrol_apply_submission.joinedgroups`, records the groups the applicant is
  a member of through the method once an approval has run (the memberships stamped `enrol_apply`
  with the method's id), on the application's newest record, on every route: the queue and the
  review page, the participants page's bulk operation, core's *Edit enrolment* and a key
  admission. Both passes of `complete_approval()` read the memberships, so they write one answer;
  a group core refused to join, and a membership the applicant already held by another route, are
  not recorded; a second approval replaces the first one's list. `decidedgroups` stays the
  decider's choice. The upgrade adds the column and fills it for approved records whose
  enrolment still exists, from their stamped memberships in the record's course
  (`enrol_apply_backfill_joined_groups()`, idempotent per record); the rest stay NULL, not known.
  The course report's separate-groups narrowing and the review page's earlier applications
  (`groupscope::record_where()`) now read the key group or the groups joined, falling back to the
  decided groups only where the groups joined are not known, so an approval left on the method's
  defaults reaches the moderator of the group it joined. The course report gains a **Groups
  joined** column (names gated by the group visibility rule for the reader, hidden and deleted
  groups left out, natural order, not sortable) and a **Group (enrolment key or joined)** filter
  (`\enrol_apply\reportbuilder\local\filters\group`): the groups the reader may see, their own
  only when narrowed, a value outside them ignored. The custom-report source gets the column and no
  group filter. The column travels in backups (group ids mapped, unmapped ones dropped, an empty
  value restored as not known) and in the privacy export, and is declared in the metadata. New
  strings `joinedgroups`, `reportgroup`, `privacy:metadata:enrol_apply_submission:joinedgroups`.
  Version 2026110505.
- **The queue with groups (V2 of `docs/design/group-screens.html`).** A *Group* column names each
  application's key group (the newest record's, as the separate-groups scope reads it) on the
  instance and site-wide queues, not on the mentee queue, and not sortable: blank for a group the
  reader may not see (judged for the whole page in one batch, `groupvisibility::visible_ids()`),
  *Without a group* for a keyless application, *A group deleted since* for a key whose group is
  gone; on an instance queue only when the course has a group, and in the card view right under the
  applicant. A *Group* filter on the instance queue (`\enrol_apply\local\groupfilter`): a group
  id, `none` and `mine` per RP-D27, the groups in natural order, a plain select up to 8 groups and
  core's autocomplete above, every value cleaned against what the reader is offered and applied
  after the separate-groups scope. In a visible-groups course the page defaults it to the
  reader's own groups as a removable chip (`group=all` is the explicit every-group the page writes
  once it is removed). The previous/next walk is not narrowed by it, like every other filter. The
  *Deferred to the waiting list* tile counts the listing's scope, *in your groups* for a narrowed
  decider, whose capacity meters say *on this method*; a narrowed reader is told *You see the
  applications of: ...*. New strings `queuegroup`, `queuegroupany`, `queuegroupmine`,
  `queuegroupnone`, `queueinyourgroups`, `queueonthismethod`, `queuescopegroups`; `amd/build`
  rebuilt. Version 2026110504.
- **Decision events (V1 of `docs/design/group-screens.html`).** Three events log each decision in
  the site's log store, with the decider as the user, the applicant as the affected user and the
  application record as the object: `application_approved`, once per approval on every route
  (the queue, the review page, the participants page's bulk operation, core's *Edit enrolment*;
  none for a group key's admission, which keeps `application_admitted_by_key`),
  `application_deferred`, when an application moves to the waiting list or the decider writes the
  applicant a message about it (the rule its notification follows), and `application_cancelled`,
  once per application cancelled. `other` carries ids and flags only (the method, the user
  enrolment, the key group, and the groups joined, the role given and whether the decider chose
  them, or whether a deferral moved and carried a message). A request-scoped marker,
  `\enrol_apply\local\decisionlog`, keeps `complete_approval()`'s two passes from logging one
  approval twice; the event is logged once the enrolment is active on every route: on *Edit
  enrolment*, where only core's before-update hook runs, it is parked and fired by an observer of
  `user_enrolment_updated` after core saves the row, and only if the row is active. The README gains an audit trail section
  and a privacy paragraph: the standard log store keeps the lines about an applicant after the
  applicant's erasure. New strings `eventapplicationapproved`, `eventapplicationcancelled`,
  `eventapplicationdeferred`. Version 2026110503.
- **Two capabilities and the report's group scope (S5 and S8 of `docs/design/group-review-scope.md`).**
  `enrol/apply:choosedecision` (*Choose the groups and role an approval gives*): without it a
  decider approves or refuses only. The review page, the queue and the participants page's bulk
  form show what an approval gives read-only (the key route for an application a group key sent
  for review, the method's groups otherwise, and the method's role) instead of the choosers, and
  `confirm_enrolment()` records an empty choice for such a decider whatever is posted, judged in
  each application's course. `enrol/apply:viewapplications` (*View enrolment applications
  without deciding*, `RISK_PERSONAL`): opens the queue and the review page read-only, with no
  selection column, bulk bar, decision form or decision controls, narrowed by separate groups
  exactly as a decider is; granted at system level it opens the site-wide queue, read-only. The
  enrolment methods page's queue icon is offered to it too. Deciding still needs
  `enrol/apply:manageapplications` on every path. Both capabilities go to the editing teacher and
  manager archetypes, so nothing changes on an existing site. The separate-groups rule's system
  exemption now reads the capability being exercised (`groupscope::narrowed_to()` takes it).
  The course report narrows a holder of `enrol/apply:viewreports` whom separate groups scope to
  the records whose key group, or one of whose decided groups, is theirs; a reader in no group sees
  no row and core's "not a member of any group" notice. The custom-report source stays site-wide.
  New strings `apply:choosedecision`, `apply:viewapplications`, `decisionsummary*`,
  `queueviewonly`, `reviewviewonly`. Version 2026110502.
- **Deciders scoped by separate groups (S1 of `docs/design/group-review-scope.md`).** In a course
  in *Separate groups* mode, a decider without `moodle/site:accessallgroups` (the stock non-editing
  teacher given `enrol/apply:manageapplications`) decides only the applications whose enrolment key
  named one of their groups (`enrol_apply_submission.keygroupid`); an application without a key
  reaches only those who can access all groups. One rule, `\enrol_apply\local\groupscope`, is
  read by `can_manage_application()` (which now takes the user enrolment id, so every decision, the
  bulk operations and the review page skip or refuse a row outside the decider's groups), the
  queue's listing and count, its previous/next walk, the group choosers of the queue, the review
  page and the participants page's bulk form and the allowlist in `confirm_enrolment()` (own
  groups only), the managers' new-application notice (judged per recipient) and the participants
  page's decision icon. A decider in no group sees core's "you need to be part of a group" notice
  instead of the queue. Core's **Edit enrolment** route is refused to such a decider for an
  application outside their groups: the `before_user_enrolment_updated` callback throws before the
  enrolment is written (new string `groupscopeapprovalrefused`). Core's **Unenrol** route (the screen, the
  participants icon, its AJAX call) is closed the same way: `allow_unenrol_user()` answers false for
  a pending application outside the group of a decider holding `enrol/apply:unenrol`. The instance form of a
  separate-groups course warns, while the mode lets keyless applications in, that they reach only
  those who can access all groups (`groupscopekeyless`). *Visible groups* and *No groups* narrow
  nobody; a holder of the capability at system level and a mentor are never narrowed. No version
  bump: nothing in `db/` changed.
- **Group key only, reviewed (R1 of `docs/design/group-review-scope.md`).** A fourth answer to
  **What a group enrolment key does**: *Key only, reviewed*. The key is mandatory, as in *Key
  only*: no key, a wrong key, a locked field, no place left or a full group is refused with the
  same reasons and nothing is written, and "without the key" is never offered. A valid key does not
  enrol: it writes an ordinary application waiting for a decision, recording the key's group and
  the new outcome *Key accepted, sent for review* (`keyoutcome` 5). No admission lock is taken and
  no admission event is raised. Approved without a group choice (the bulk decision, core's "Edit
  enrolment"), such an application joins the key's group as well as the method's own list; every
  other outcome keeps the method's list alone. The managers' new-application notice names the key
  group to a recipient who may see it, by the admission notice's rule. The applicant is told the
  key was accepted and the application is waiting for review; the enrolment page's button reads
  **Apply with a key**, the form's second step says "Your application for *group* will be
  reviewed", and the page transport submits it with **Submit application**. An unnamed method in this mode is called **Application with a group key**. The
  site default, the report's admission route filter and the privacy metadata know the new value.
  Version 2026110500 (no upgrade step: the column's comment only).
  R2: the modal's footer on step 2 reads **Submit application** in this mode, where it said
  "Enrol me": the form carries the label (`data-enrol-apply-submit`, chosen by the server from the
  mode) and `enrol_page.js` only reads it, so `amd/build` is rebuilt. The teacher's warnings under
  the setting also show for this mode, worded for applying ("nobody can apply through this
  method"), and the "applications are still waiting" one counts only the pending applications
  without a key ("they stay in the queue"). A missing key reads "Enter your group enrolment key
  to apply." instead of "to enrol." where the key does not enrol. A Behat feature
  (`tests/behat/key_review.feature`) walks the mode through the modal and the queue. Version
  2026110501.
- **Group key only: what the teacher is told (Q3).** Under the setting, key-only mode warns, only
  while it is selected and only when it holds, that no group of the course has a key (so nobody can
  enrol), that every keyed group is full (with `local_groupdist`), or that applications made before
  are still waiting and switching does not decide them. Either key mode warns when the course's self
  enrolment accepts the same group keys without the questions. The empty queue of a key-only method
  says nothing waits there. The applicant limit's and the places' help say how they read on a
  key-only method. Version 2026110302 (no upgrade step).
- **Group key only: what the applicant sees (Q2).** On a key-only method the enrolment page says a
  key is needed before any form (**Enrol with a key**), and the form comes in two steps: the key
  alone, with **Continue**, then, once the key is valid and a place and its seats are free, "You will
  join *group*" and the rest, submitted with **Enrol me**. A wrong key, no place or a full group is
  said on the first step, so nothing typed is lost; Continue never validates the rest, and a wrong
  key there costs one try. In the modal the footer's submit is hidden on the first step. The key is
  read only from a real submission, so a link cannot test one. In both key modes the key is a block
  of its own with one sentence on what it does, a plain text field instead of a password one, and
  is trimmed (the group page never stores wrapping whitespace); a key ending in an unusual space,
  as a copied one often does, gets its own message and costs no try. The details and the comment
  box no longer speak of a reviewer on a key-only method. Version 2026110301 (no upgrade step).
- **Group key only (Q1 of `docs/design/group-key-only.md`).** A third answer to the instance's
  group key setting, now called **What a group enrolment key does**: *Key only*. A valid key enrols at
  once, as before, and nobody can enrol through the method without one. Nothing ever waits for a
  decision there: no key, a wrong key, no place left, a full group or a seat that could not be
  confirmed is refused with its reason, and nothing is written (no enrolment, no record, no
  message). "Without the key" is never offered and is ignored if posted; the key field is required;
  after five wrong keys the form cannot be submitted until the window passes. **Tell managers about
  each enrolment with a key** (`customchar2`, shown only in this mode) is off by default; the other
  mode keeps announcing every admission. An unnamed key-only method is called **Enrolment with a
  group key**. The site default offers the new mode too. Version 2026110300 (no upgrade step).
- **Group enrolment keys: what each surface says (K6).** The applicant's three surfaces (the
  enrolment page's card, `applied.php` and the form's refusal) say "Enrolled with your group key"
  after an admission, naming the group, and `applied.php` offers **Go to the course**; a valid key
  that could not admit says why (no place, the group full, or not confirmed in time), naming the
  key's group. A person's later decision over an admission reads as theirs. The queue badges what
  a key ran into; the review page says it too, naming the group to a reader who may see the
  course's groups, and offers ticked the groups the key would have joined. With `local_groupdist`,
  the group chooser reads each group's seats ("20 of 20 seats taken, full", still selectable), and
  `manage.php` warns after an approval that took a group past its seats. The report gains
  **Admission route** (with a filter) and **Group of the enrolment key**. Managers get an
  informational notice of an admission, with its own subject and a link to the applicant instead
  of the queue; it names the key group only to a recipient who may see the course's groups. Six mutation gates that K4 and K6 had moved out from under their patterns (AD, BK,
  DQ, F3G, F3H, KR4) were repointed; KW9 became KS9. Version 2026102502 (no upgrade step).
- **Group enrolment keys: the application form (K5).** With the instance's option on, the form
  starts with an optional **Group enrolment key**; a valid key enrols the applicant at once and
  sends them into the course with a message naming the group. A wrong key is refused and counted,
  and offers **Send my application for review without the key**; after five wrong keys in fifteen
  minutes the field gives way to a sentence and the application stays possible. A key with
  wrapping whitespace is left to the field's own message and costs no try. The enrolment page's
  card mentions the key where one counts. Version 2026102501.
- **Group enrolment keys: the write door (K4).** `submit_application()` resolves a posted
  `groupkey` itself, inside its lock and after every eligibility check, and admits the applicant at
  once when the key is valid, the method has a place and, with `local_groupdist`, every group the
  admission joins (the key's and the instance's own list) has a seat. Places and seats are checked
  and taken under a lock on the method and one per group, and the admission is one transaction.
  Otherwise the application waits, recorded with why (no place, group full, or a place or seat that
  could not be confirmed in time, a new outcome). The approval steps an
  admission shares with a decider's approval moved into `activate()`. An admission asks no manager
  to decide, sends no "approved" message, is decided by the applicant, clears the wrong-key count
  and raises `\enrol_apply\event\application_admitted_by_key`. Version 2026102500 (no upgrade
  step: new strings and an event class for Moodle to pick up). Nothing posts a key yet: the form is
  K5.
- **Group enrolment keys: the record (K3).** `enrol_apply_submission` gains `keygroupid` (the
  group whose key was entered) and `keyoutcome` (admitted without review, valid but no place,
  valid but a group full), written with the record by `submission::create()` and read back by
  `submission::key_of()`. The backup carries both and the restore maps the group (0 when it did not
  travel, the outcome kept); the privacy export names the group and the outcome. Version
  2026102400, with its upgrade step. Nothing writes a key route yet: that is K4.
- **A `LICENSE` file in the package** (the GPL v3 text, a copy of `COPYING.txt`), which the Moodle
  plugins directory requires, and `tests/marketplace_readiness_test.php`, which pins the
  directory's submission guidelines no other gate reads: the licence files, an English-only
  package, data-only lang files, a README naming every table, capability and dependency,
  per-plugin setting names, plugin-scoped CSS, the boilerplate, and the privacy cover of core rows
  stamped with the component.

- **Group enrolment keys, first half (setting and building blocks).** An instance can now accept
  the enrolment key of a course group ("Accept group enrolment keys", off by default, with a site
  default under `enrol_apply/groupkeys`). The instance form lists the groups that carry a key,
  never the keys, flags a key two groups share and a key nobody can type, and, with
  `local_groupdist` installed, shows each group's seats. The key route on the application form
  comes next; until then the setting changes nothing an applicant sees. New cache
  `keyattempts` (wrong keys per applicant, 15 minutes). Design:
  `docs/design/group-enrolment-key.md`.
- **"Save and edit application fields"** on the instance form saves and lands on the method's
  questions: they hang off the instance id, so they can only be edited once it exists.

### Changed

- **A moderator's approval keeps the method's groups outside their scope.** In a course with
  separate groups, a decider narrowed to their own groups who ticked a group on the review page,
  the queue or the participants page's bulk form joined the applicant to the ticked groups alone,
  so the method's groups outside the moderator's (the key route's listed groups, or the method's
  own list) were silently left out, while the same approval by a teacher seeing every group, a
  bulk decision with no choice or core's *Edit enrolment* kept them. `confirm_enrolment()` now adds
  the method's groups the decider may not choose to a ticked choice, which also covers a group
  hidden from the reader; an empty choice still means the method's groups, whole. The review page
  ticks the part of the route the reader may choose (RP-D19 no longer needs every group to be
  choosable), names the kept groups in the outcome sentence and says under the cards that they
  stay (new string `reviewkeptgroups`). New Behat step `the "<course>" apply enrolment method also
  joins "<group>"`.

- **The review page reads as a decision funnel (slice V3, concept A of
  `docs/design/review-page-concepts.html`, RP-D1 to RP-D28).** `manage.php?userenrol=` now answers
  the decider's questions in order. A strip gives the status chip, a short key chip (*Key accepted:
  Turma A* in the reviewed key mode, the other outcomes keep their wording), how long the
  application has waited, the method, the course and the identity line. *What weighs on the
  decision* lists one signal per row, each with an icon, its number and a state word: the seats of
  each group the approval joins that declares seats (key group first), the method's places, the
  earlier applications (with `enrol/apply:viewreports` only; *Read*, never red), the submitted
  details counted over the rows the reader may see, and the comment; attention from four fifths of
  a limit, over the limit at it, no row where no limit is set, and nothing ever disabled. An
  attention line counts the flagged signals and names the worst, never a verdict, and a method line
  gives the applications held and the deferred count, over the reader's own groups for a decider
  narrowed by separate groups (V-D3). *On confirming* states in a sentence who joins the course
  with which role and groups and that they are notified, with the counts afterwards; with no group
  ticked it names the method's default groups (the key's group included for an application a key
  sent for review), and says so under the cards. *Adjust groups and role*, collapsed unless a ticked
  group is over its seats or the method gives no group, holds the groups as checkbox cards named
  `groups[]` with an occupancy bar, and the role; above eight choosable groups (after the reader's
  narrowing) only the groups of the approval are cards and the rest are a multiple select named
  `groups[]`, enhanced by core's autocomplete, with natural order, the seats and the idnumber in
  each option and a grouping filter. A keyless application now starts with the method's groups
  ticked when the reader may choose every one of them (RP-D19), so the record names them. The
  message and the note share one disclosure, open whenever either holds a value. Each decision
  button has its consequence beside it; the button labels, the cancel confirmation and the form's
  post are unchanged. A viewer gets a *Read only* chip, the key group's name (V-D4, under the
  visibility rule), no seats, places or method line, no outcome and no bar; a mentor gets the role
  only. A new module, `enrol_apply/review`, keeps the sentence in step with the ticks; the plugin
  maps an icon of its own to `fa-key`, because core's `i/key` is deprecated on 5.3. The queue's
  group chooser lists groups in natural order too. Strings added (`keyoutcomeforreviewshort` and
  the `review*` set of this page) and removed (`reviewcapacity`, `reviewdeferred`,
  `reviewnolimit`). Version 2026110506.
- **The Brazilian Portuguese strings say "inscrição", never "matrícula".** Older strings had drifted
  to "matrícula", which reads as an administrative registration rather than an application someone
  approves; every enrolment word in `lang/pt_br` now follows core Moodle's "inscrição", and the
  plugin is named "Inscrição mediante aprovação". No English string changed.
- **`lang/pt_br` leaves the release package.** The plugins directory accepts English strings only
  in a package; the Brazilian Portuguese pack stays in the repository and reaches sites through
  AMOS.
- **The README** gains "Data stored" (every table, what it keeps, how long and what removes it),
  "Settings" and "Translations" sections, and its privacy section now names the three
  personal-data tables and the group memberships instead of "both" tables.

### Fixed

- **A unique profile value is checked again when the offer is accepted (SEC-01).** The
  application form validates each custom profile field when it is submitted, but the offer to save
  the answers to the profile is accepted later, on `profile.php`, from the session. A value the
  field requires to be unique could be taken by somebody else in between, and core keeps no unique
  index on `{user_info_data}`, so it was written as a duplicate. `profilewriter::write()` now asks
  each field's type again (`customfield::errors()`), leaves a refused field out of what it writes
  and reports, and fires no event when nothing was written. Mutation gates `SR1`-`SR3`.
- **A group key is read again once the admission locks are held (SEC-02).** The key was resolved
  before `lock_admission()`, which can wait seconds a lock, so a key rotated or moved, a group
  deleted or the option switched off during that wait still admitted. It is now resolved again
  under the locks, against the method read again; a key that no longer names the same group reads
  as a wrong one. The group page takes none of these locks, so this narrows the window rather than
  closing it, and the README now says so. Gates `SR4`, `SR4b`.
- **Restored answers keep pointing at the right question, and nothing at the wrong field
  (SEC-03, SEC-04).** Answer rows were restored with their archived keys. An `a_<id>` key named
  the source course's question, so the restored course's report columns and filters for its
  questions came back empty on every restore; it now follows the restored question, an unmapped
  one is kept only on the same site, where it can name a shared question. A `c_<id>` key from
  another site named whatever profile field has that id here, and the report's masking judged the
  frozen value by that unrelated field's visibility, so a value hidden on the source site could be
  shown to a teacher; such answers are no longer restored. Old archives' envelopes follow the same
  rule. Gates `SR5`-`SR8`.
- **The page form posts back to a clean url.** Without JavaScript, `apply.php` handed its
  `moodle_url` to the form, which escaped it twice, so the browser posted to
  `apply.php?instance=N&amp;id=M` and the course id arrived as `amp;id`. Nothing read that second
  id, so no application went wrong, but the address bar showed the entity after every press of
  Continue or Enrol me. The form now gets the plain url. `apply.php` requires `config.php` once,
  so `tests/apply_page_test.php` can run the page under PHPUnit. Mutation gate `AP1`.
- **The wrong-key limit holds across several sessions of one account.** The count was read and
  written with no lock, so parallel logins of the same account each read a count under the limit
  and got a real answer, and far more than five keys fitted in the 15 minutes. The first read of a
  request now takes a core lock on the applicant and the method (`enrol_apply_keyattempts`) and
  keeps it until the request ends, so the count is read and written by one request at a time; a
  request that cannot obtain it within 5 seconds reads as locked (the field gives way to the
  locked sentence, and a key-only form cannot be sent). Mutation gates `KA4`-`KA8`. Version
  2026110303 (no upgrade step).
- **Group names follow core's group visibility.** The review page's key chip, the managers' notice
  of an admission, the instance form's list of keyed groups, the warning after an approval takes a
  group past its seats and the reports' **Group of the enrolment key** read `{groups}` directly and named a group to readers core hides it from: a
  group whose visibility is not "visible to everyone", shown to somebody without
  `moodle/course:viewhiddengroups` who is not a member (or, for "hidden", to anybody without it).
  One helper, `\enrol_apply\local\groupvisibility`, now mirrors `groups_get_all_groups()` and
  judges each reader, each recipient of the notice included. Where it says no, the chip and the
  notice say the outcome without the group, the instance form leaves the group out (and the note
  naming it as the one that admits instead), the seats warning is not shown for it, and the report
  cell is empty. The report column is
  no longer sortable, since sorting by name would place a withheld cell among the names around it.
  Mutation gates `GV1`-`GV6`, `GK10`, `GK11`, `KS20`-`KS28`.
- **Custom profile fields are drawn, shown and saved by their own type.** The application form
  drew every custom field as a text box over its stored column, showed the column as it was and
  wrote back what was typed over it, which held for the text type only. A type with a shape of its
  own broke on every surface: `profilefield_brasilufmunicipio` (which stores JSON and draws two
  selects) showed the applicant and the approver the JSON, and a profile write replaced it with
  the typed text. The form now draws each custom field with the type's `edit_field_add()`, fills it
  with `edit_load_user_data()` and runs its `edit_validate_field()`; the snapshot, the notification,
  the read-only rows, the profile-update offer and the completeness check say what a value means
  through `display_data()`; and the write goes through the type's own `edit_save_data()`. A type
  that reads its extra elements from the request (as that one does) finds them there, as the
  browser posted them, on both transports and on `profile.php`. Dates, checkboxes, menus and textareas read as such in the
  snapshot instead of as a timestamp, `1`, an option key or markup. A field whose type has been
  uninstalled is no longer offered or drawn, and the queue's filter setting no longer offers a
  field the queue cannot filter by. CI installs `profilefield_brasilufmunicipio` as a test
  dependency; mutation gates `PF1`-`PF16`.
- **Group memberships an approval adds are covered by the privacy API.** They are written with
  component `enrol_apply`, which core_group's own provider leaves to the component, so no export
  or erasure reached them. The provider now links core_group, lists and deletes those memberships
  through core_group's helpers, and exports them for the request's subject itself:
  `core_group\privacy\provider::export_groups()` reads `$USER`, which the export task never sets
  to the subject.
- **The submitted details follow core's visibility rules for each reader.** The queue, the review
  page, the course report and the approver's e-mail showed every submitted field to anybody
  holding `moodle/site:viewuseridentity`. Now the address, phone numbers, institution and
  department appear only where `showuseridentity` names them, a field in `hiddenuserfields` needs
  `moodle/course:viewhiddenuserfields`, and a private custom profile field needs
  `moodle/user:viewalldetails`, as on the applicant's profile. The e-mail is masked per recipient,
  so a mentor gets the name fields only, as on the review page. A site whose approvers relied on
  seeing the department should add it to *Show user identity*.
- **The privacy provider credits its original author again.** The rewrite had dropped the
  upstream `@copyright` of Mikhail Golenkov; the plugins directory asks adapted code to keep it.
- **The display-condition page loads.** `condition.php` built its form without loading formslib
  and died with "Class 'moodleform' not found"; unit tests build the form in a process that already
  had it, and no Behat scenario opened the page. A scenario now drives it end to end. The message
  shown when nothing can control a question now says to drag a drop-down or checkbox above it.
- **Choosing the controlling question shows its answers at once.** The condition page had a
  "Choose" button that reloaded the page to draw them; every controller's answers are now on the
  page, each shown only while its question is chosen (without JavaScript all of them show, each
  labelled with its question). The page's explanation now says plainly that a hidden question is
  not required even if set as required, and that what was typed into it is not saved only when it
  is still hidden at submission.

- **Moodle 5.3 support.** `$plugin->supported` now ends at 5.3, with a CI job for
  `MOODLE_503_STABLE` running the full PHP x database matrix; the 5.2 job drops to one database,
  as the older branches do. The opt-in profile write calls `\core\user::update_user()` where it
  exists, because 5.3 deprecated `user_update_user()`; 5.1 and 5.2 keep the old call.

- **Application fields: an instance can define questions of its own.** A teacher who may configure
  the method opens *Application fields* from the instance's actions and builds categories of
  questions with core's custom field editor (text, select, checkbox, date and number), and can
  switch on the site's shared categories for that instance. Deleting the instance deletes its
  questions; with the plugin disabled, the course deletion sweep removes them instead. The
  questions are not asked yet; see `docs/design/custom-application-fields.md`.

- **Application fields are asked and kept with the application.** The application form asks the
  instance's questions after the profile fields, with each type's own validation, and the answers
  are frozen into the application's snapshot under `a_<fieldid>` keys with the question and a plain
  display value as they were at submission. The approval queue, the review page, the reports, the
  approver's e-mail and the privacy export therefore show them with no code of their own, masked
  like custom profile fields (`moodle/site:viewuseridentity`). Nothing is written to the profile
  or to `customfield_data`, and core's uniqueness check is skipped: it would compare a shared
  field against other components' data.

- **Backup and restore carry the application form's field definitions.** An instance's own
  custom-field categories and fields, and the site-wide shared categories it has switched on,
  travel in the course backup whether or not users are included, as the group mappings do. On
  restore the archive is treated as untrusted: only the field types the method offers (and that
  are installed) come back, shortnames are cleaned and kept unique, and a shared category is
  matched by id and name, else by name alone, and is skipped, never created, when the site has no
  such category. Text in descriptions travels; images embedded in them do not. Answers are not
  part of this: they live in each application's snapshot.

- **What an application submitted is stored as rows, one per value.** The frozen snapshot of the
  requested profile fields and the answers to the method's questions moves out of the JSON column
  `enrol_apply_submission.userinfodata` into a new table, `enrol_apply_answer` (field key, the
  question as it read at submission, the answer, and its position). The upgrade to 2026101300
  moves every stored snapshot with the reader it always had - an envelope of another version, a
  non-scalar part or a malformed entry is dropped as before - and then drops the column; it can be
  re-run safely after a failure. Every surface reads the rows: the approval queue (one query per
  page), the review page, both reports, the privacy export and the backup, where the answers are
  children of the application record and travel only with it. Every path that deletes a record -
  an applicant's erasure, the retention sweep - deletes its answers, course deletion discards them
  with the rest of the personal data, and the course deletion sweep removes any left without a
  record. A backup taken before this change still restores: the snapshot on its application record
  becomes rows with the same checks. Three rules are new and only reachable from a crafted archive:
  a key longer than 100 characters or carrying a control character is dropped, control characters
  are removed from labels and values, and a key repeated in one snapshot keeps its first value.

- **Reports can sort and filter by a single answer.** The course report has a column and a text
  filter per question its methods ask, requested profile fields included, each sortable; the header
  is the question's current name and the cell the value frozen with the application. A question the
  reader may not see under the snapshot's own rule (`moodle/site:viewuseridentity` in the course)
  gets no column and no filter at all. The custom report source gains an *Application answer*
  entity (one row per value: field key, question, answer) and a column and filter per question of a
  shared category that some method uses, the same field in every course; both are withheld, with
  their filters and conditions, from a reader without both `moodle/user:viewalldetails` and
  `moodle/site:viewuseridentity` in the system context. The snapshot column now needs both too
  (it needed only the first): the site-wide source must not be a wider door than the course
  report. It keeps its name, is built from the rows, and on MySQL (not MariaDB) can be cut short
  by the server's `group_concat_max_len`, 1024 bytes by default.

- **Application fields can be shown on a condition.** Below core's editor, *Application fields*
  lists each question with when it is shown, and a page per question (no JavaScript needed) makes
  it depend on ONE earlier question: a drop-down menu having one of the chosen answers, or a
  checkbox being checked or not checked. Conditions belong to the instance (new table
  `enrol_apply_fieldcond`), so a field of a shared category can be controlled differently in each
  method. Only an earlier question can control a later one, and a question whose controller is
  hidden is hidden too. The application form hides questions through core's `hideIf`; the server
  decides again from the submitted answers, so a hidden question is never required or validated
  and what was typed into it is not kept. A condition that stops holding (the questions reordered,
  an option removed, a shared category switched off) is ignored and the question is shown.
  Conditions are deleted with the instance or with either field, travel in the backup with the
  definitions, are remapped to the restored fields and checked again on restore.

- **The applications queue shows what the decision needs.** It was a list of names, an e-mail
  address and a date, with no way to open any of the rows it listed.

  Above the table there is now the decision context: how many applications are waiting, how many
  are deferred, how many places are taken and how many applications the method is holding against
  its limit, each of the last two with a bar, plus whether the method is still accepting
  applications and when it closes. **It renders on an empty queue too**, which is the state it
  explains best: a method that has reached its applicant limit holds no undecided applications and
  refuses new ones, and nothing on any screen used to say why.

  Every row now carries a **Review** link — the queue had no door into a single application at
  all; its only routes were the participants-page icon, the notification e-mail and the
  previous/next chain. The applicant's cell carries their picture, their name as a profile link,
  a badge when the application is deferred or when that person has applied to this course before,
  and their identity fields underneath rather than as columns of their own. The application date
  reads as how long ago it was, with the exact date beneath it. A queue opened from one enrolment
  method no longer repeats that method's course down the page.

  The queue also shows **what the applicant submitted** — the answers the decision is actually
  made on, which were on no screen but the review page. One pill per answer, read from the frozen
  record the submission wrote and never recomputed from the live enrolment method or the live
  profile, and masked by the same rule the review page applies, judged in each row's own course: a
  reader without `moodle/site:viewuseridentity` there sees the name fields and nothing else, on
  every row rather than only on the rows that hold a value — so a per-course permission override is
  honoured on the site-wide queue as well as on the review page. The mockup's "not given" pill is deliberately
  not drawn — an answer left blank was never recorded, so it cannot be told apart from a field the
  method never asked for. The column is absent on the mentee scope, where it would be empty on
  every row.

  **The queue can now be narrowed.** A search box matches the applicant's name, the identity fields
  the reader is allowed to see, the application comment, and — on the queues that span courses —
  the course name. It matches only what that reader could already read on the row: a column that
  merely happens to be in the query, such as the e-mail address core's user-picture fields always
  select, is not searchable, because a hit count answers a question about a value the page never
  showed. Accents are ignored on MySQL and MariaDB, and on PostgreSQL sites whose database allows
  the `unaccent` extension to be installed; elsewhere the search stays accent-sensitive, and the
  search field's help says so. A percent sign is matched literally rather than as a wildcard.

  Beside it a status filter separates applications still pending from those deferred to the waiting
  list, reading the enrolment's own status so that an approved participant later suspended — who
  re-enters this queue — is listed as pending rather than disappearing. Each applied filter gets a
  chip naming it, removable on its own, with a "Clear all" beside them and a count of how many
  applications match out of how many the queue holds. All of it works with JavaScript off, as a
  plain GET form, and paging and sorting keep the filters.

  **With JavaScript the queue narrows as you type.** A quarter-second after the last keystroke the
  rows are replaced without a page load, and the chip row, the "Clear all" control and the count
  line are redrawn with them — all three live outside the region a refresh replaces, so without
  that they would go on describing the filters that were applied when the page loaded. The chips
  are rendered from the same template the server uses, so the markup exists once. The address bar
  is kept in step as well: a search applied by typing survives a reload, a bookmark and a link
  copied out of the address bar, which it would not otherwise. Refreshes are serialised, because
  two in flight let the slower one overwrite the faster one's result with a stale queue. None of
  this is required: the search box is a plain form and everything above still works with
  JavaScript off, and pressing Enter still reloads onto a url carrying the filter.

  Two things that were wrong before and are corrected by the same change: the capacity header's
  first tile now counts the whole queue rather than the filtered rows, which it had to for the
  deferred count beside it to be arithmetically possible; and the decision controls, the bulk bar
  and the count line no longer disappear when the table has no rows — a filter that matches nothing
  used to take away the box the operator had just typed in.

  Below the breakpoint each row becomes a card. The bulk bar says how many rows are selected **on
  this page**, and resets itself when a page turn, a sort or a filter change replaces the table —
  the bar lives outside the region that gets replaced, so it used to survive with a stale count
  and a stale enabled state. Paging and sorting now refresh the table in place; both still work
  with JavaScript off, as real links.

- **Which fields the applications queue may be filtered by is now an administrator's decision.** A
  new site setting — *Profile fields the applications queue may be filtered by* — lists exactly the
  fields this site names in *Show user identity*, standard columns and custom profile fields alike,
  and each one ticked adds a control to the queue. It is the shape core's `userfiltersdefault` has,
  and for the same reason: a site that filters applicants by rank, unit or document number cannot
  be served by a fixed list, because the field it needs does not exist anywhere in this plugin's
  vocabulary.

  The setting ships **empty**, so an existing site upgrades with the two date filters and no field
  filters at all until somebody ticks a box. A seeded default would arrive as a wider filter row
  than the administrator asked for; a *static* seeded default would be worse than either, because
  `admin_setting_configmulticheckbox` silently drops a value that is not in its own choice list, so
  a site naming neither `city` nor `institution` would store the empty string and show a setting
  that looks configured and is not.

  **Ticking a box grants nobody anything.** The setting decides what the queue MAY offer; what it
  DOES offer any particular reader is the intersection with `\core_user\fields`' own identity
  resolution, which has already applied the capability gate, the `hiddenuserfields` gate and the
  drop of a custom field that has since been deleted. So the filter row is narrower for a teacher
  than for a manager, on the same site with the same setting, and a field an operator may not read
  is not a field they may filter by — which matters more than it sounds: a filter is an oracle, and
  narrowing a list by a value confirms that value as surely as printing it. On a site that names no
  identity fields at all, the setting is replaced by a line saying so and where to fix it.

  A field with a closed vocabulary — the country, a menu, a checkbox — becomes a **select over its
  own options**, taken from the field's definition and never from a query over the values applicants
  happen to hold. A list of the values PRESENT would enumerate rather than confirm, and the query
  behind it would be a third consumer of the queue's scope predicate: bounded by the enrolment
  method alone it would list the ranks of applicants already approved or cancelled. A free-text
  field becomes a text box, matched the same accent- and case-insensitive way the search box is. A
  date or a textarea is offered as neither, because this control set cannot ask that question.

  Beside them, **the applied-date range**: two dates bounding whole local days, the upper one
  including its own day. The bound is the midnight that starts the following day compared with a
  strict less-than, so an application made at any hour of the "to" date is inside the range with no
  second-level arithmetic — and neither bound is computed by adding 86400, which is not a day twice
  a year.

  Everything else about them is what the search and status filters already do: a chip each,
  removable on its own, counted in the same line, carried through paging and sorting, applied
  without a page load when there is JavaScript and by a plain GET form when there is not. The date
  chips are deliberately shown as the control holds them rather than in the site's date format,
  because that chip is redrawn in the browser on every refresh and no server-side formatting is
  reproducible there.

- **The site-wide queue can be narrowed to a category and a course.** Two controls, on that queue
  and no other: with `?id=<enrolid>` the queue already names one course, so the control would
  filter a set of one, and on the mentee queue a mentor sees a handful of courses and it would be
  noise. Both offer type-to-filter over the list rather than a plain menu.

  **The category reaches its whole subtree.** Filtering by *Engineering* finds the courses filed
  under *Engineering / Civil*, which is what an operator means by it — matched as a prefix on the
  materialised path core already keeps, rather than by walking the tree.

  **The course list is exactly the set that queue can show:** courses with an apply enrolment
  method. It needs no per-course permission check, and that is a property of the scope rather than
  an omission — the site-wide queue is only ever offered to somebody holding
  `enrol/apply:manageapplications` at the system context, so they can manage applications in every
  course it could list. A wider list would make the control an oracle over course names; a narrower
  one would hide rows the queue is showing.

  **These are the only filters on this queue a database can narrow with an index.** `{course}.id`
  and `{course}.category` both carry one, so they cut the row set before the search's `LIKE` has
  anything to scan — which the search itself can never do, whatever it is given. Measured at 5,000
  pending applications: the queue issues 17 queries for a page and the scope and count queries take
  about a millisecond each, so the database was never the constraint at that size; what these
  controls buy is the operator finding the right page, not the page arriving faster.


### Fixed

- **A lapsed pending or waiting-list application no longer reads as awaiting or deferred in the
  report.** The Outcome column split only the approved branch by the queue's rule
  (`queue::is_awaiting_decision()`); a pending or waiting record whose enrolment was not active
  and whose end had passed still showed "Awaiting a decision" or "Deferred", although the queue
  no longer lists it. Both now read the new *Lapsed without a decision*, and a live row keeps its
  old wording.

- **A lapsed waiting-list row is no longer described to its applicant as deferred.** A row on
  the waiting list (status 2) whose end date has passed is not counted by the queue
  (`queue::is_awaiting_decision()` is false for it) and not by the applicant limit either, yet the
  applicant's describer decided the waiting-list state by the status alone, so the enrolment page,
  the acknowledgement page and the form's refusal still told them the application was deferred.
  The describer now asks the queue first for every row that is not active: a lapsed one reads as
  *Enrolment not active*, whichever of pending or waiting list it was, and only a row the queue
  still counts is deferred. No new string, and nobody's place in the queue or in the applicant
  count changes. Such a row is not produced by the plugin itself (it clears any end date it
  defers); a restore or a hand edit can. Version 2026100502.

- **A lapsed application is no longer described to its applicant as waiting for a decision.**
  Under an enrolment expiry action that suspends (with or without removing roles), a row whose end
  date has passed keeps status 1 with a timeend in the past. The queue
  already holds no decision awaited on such a row, but the applicant's own describer sent every
  status other than active and deferred to the pending wording, so the enrolment page, the
  acknowledgement page and the form's refusal all said "submitted and waiting for a decision" to
  somebody nobody was going to answer. The describer now asks `queue::is_awaiting_decision()` for a
  row that is not active, and reads a lapsed one as *Enrolment not active*; the string existed
  already. A genuinely pending row keeps its wording, and a deferred one stays deferred whatever its
  timeend says. The three callers read `timeend` off the applicant's row for it. The default
  expiry action (keep) never produces such a row. Version 2026100501.

- **The queue's status filter listed the wrong things, and that is what broke the search.** The
  filter bar built its status options and its per-field options into the same local variable a few
  lines apart, so the status control published whatever the last configured profile field left
  there: a site that had ticked a *menu* field got a status select offering that field's values —
  ranks, in the case it was found on — and one that had ticked a text field got an empty control.

  The search broke for the same reason and looked unrelated. The status select then posted a value
  no status can hold, `integer_filter` refuses anything that is not an integer, and the as-you-type
  refresh threw before it reached the queue — so typing did nothing, with nothing on screen to say
  why.

  Invisible until an administrator ticks a box, which is why a green suite and seven green CI legs
  said nothing: no test rendered the queue with a field filter offered *and* then looked at the
  status select. The regression test now does, asserting inside each `<select>` element rather than
  over the page, because both vocabularies appear somewhere in it and a page-wide match would pass
  against the very defect.

- **A decision acts only on an application the queue would list.** Approving, deferring and
  cancelling looked the posted user enrolment up by its status alone. So a crafted request could
  cancel, re-defer (which put it back in the queue) or approve again an approval whose period had
  ended under the *suspend* expiry action, and a posted id belonging to another enrolment method
  stopped a batch half way, after the rows before it had already been decided. The lookup now
  applies the queue's own definition of "awaiting a decision" and only to this plugin's enrolments;
  anything else is skipped and left out of the count, like any row the decider may not act on.
- **Backing out of a cancellation no longer puts the decider's note in the address bar.** The
  confirmation's Keep button was a GET form carrying the private note and the message to the
  applicant, so both reached web server logs, the browser history and the Referer header. It posts
  now.
- **Category names in the site-wide queue's filter are escaped once.** A category called `R&D`
  appeared as `R&amp;D` in the category control and in its filter chip.
- **An empty queue no longer says "Showing 1-0 of 0"**, and the count line is redrawn after the
  queue narrows as you type, where it used to keep describing the page as it first loaded.
- **The new-application notice goes only to deciders whose own enrolment is active.** A teacher
  whose enrolment was suspended or had ended was still mailed a link to a queue the course would not
  let them open.
- **The link in the new-application notice is labelled as the approval queue it opens**, not as
  "Course".
- **The report's outcome column agrees with the queue at the edges.** An approval ending exactly
  now, or carrying the negative end date an archive can bring, read as back in the queue while the
  queue left it out.
- **Field filters offered as a drop-down list tell accented options apart on MySQL and MariaDB**,
  as they already did on PostgreSQL; case still does not matter.
- **A queue address naming an enrolment method whose course is gone** is refused like any unknown
  id instead of raising an exception.

### Removed

- **The decision-time enrolment period.** `confirm_enrolment()` accepted `timestart` and `timeend`
  in its decision array and nothing ever supplied them — no screen, no form, no web service. The
  period belongs to the enrolment method: access starts when the application is approved and runs
  for however long the method's own `enrolperiod` says, which is on the method's edit form. There
  was never a per-applicant date for a decider to choose, so there were no controls to build.

  Removed rather than left unreachable, an untested API capability with no caller being a liability
  rather than a feature. The two tests that replace the one written for those branches cover the
  path that actually ships, including the fact the old one carried: a `timeend` on a still-pending
  row is swept by `process_expirations()`'s `ENROL_EXT_REMOVED_UNENROL` branch, which selects on
  `timeend` with no status filter at all — so the applicant would be unenrolled instead of decided.

### Changed

- Internal: the code comments were rewritten to be accurate and objective, and notes about the
  development environment were taken out of the shipped code. No behaviour changed.
- **A negative applicant limit or number of places is refused.** Both read as "no limit" without a
  word, so a teacher who typed -1 meaning "none" opened the method to everybody. The instance form
  now says so, and the two site defaults accept only a whole number (0 for no limit), which also
  means an emptied default has to be set back to 0.
- **The Site administration entry for the site-wide queue is for site administrators.** Moodle
  builds an enrolment plugin's settings only for them, so the condition that seemed to offer it to
  anyone holding `enrol/apply:manageapplications` at system level never took effect. Such a user,
  and a mentor, open `/enrol/apply/manage.php` directly; the README now says so.
- **The retention setting's help says what the sweep does**: the period counts from submission,
  an application still awaiting a decision keeps its record whatever its age, and taking a decision
  does not restart the count.
- Internal: the queue page and the acknowledgement page render through templates only, the queue
  script no longer re-initialises core's dynamic table, and the test suite gained the cases and
  mutation gates that hold each of the fixes above.

- **The approval queue is a dynamic table.** Its rows now refresh over
  `core_table_get_dynamic_table_content` instead of reloading the page, which is what the rebuilt
  queue is assembled on. Paging and sorting still emit real anchors, so both keep working with
  JavaScript off.

  The queue's table moved from the root-level `enrol_apply_manage_table` to an autoloaded
  `\enrol_apply\table\applications`, beside the `\enrol_apply\table\applications_filterset`
  core derives the name of. Its unique id is unchanged, so no operator's stored sort was
  discarded.

  **The scope is the part worth reading.** Core builds a dynamic table, hands it the filters the
  CLIENT sent, and then applies exactly one capability check against exactly one context — while
  this queue has three scopes across two context levels, one of which is "the users you mentor".
  So exactly one integer travels, the enrol instance id, and the course, the context, the mentee
  id list and the capability are recomputed from it server-side on every request by a new
  `queue::listing_scope()`. The mentee restriction never travels at all, so no request can widen
  it; a forged instance id is answered by the capability check against that instance's own
  course, which is the refusal `manage.php?id=` already gave.

  `manage.php` resolves its own scope through the same method, so the page and the requests that
  replace its rows cannot answer differently about who sees what.

### Fixed

- **The applications report now belongs to the enrolment method whose icon opened it.**
  `report.php` takes an enrol instance id and used it only to choose the course and authorise the
  request, so a course with two apply methods produced byte-identical reports under two different
  urls — while the icon that opens it is built per method and puts that method's id in the url.
  Measured on a live course: one method held no applications at all and its report rendered the
  other's eight. An audit report of a method's applications, under that method's url, containing
  none of them.

  The scope is applied as a **filter value**, not as a base condition, and that is what keeps the
  fix outside the security boundary the page already had: the report reads
  `courseid = <context>` and always will, because a report's parameters arrive as `PARAM_RAW` and
  cannot be what decides which course is read. **The base condition is the whole of the safety**:
  a value outside the filter's own options list produces no filter at all and the report widens to
  the course, which is the view the reader already holds the capability for. Clearing the filter
  does the same thing deliberately, and the reader's other filters are merged rather than replaced.

  Each method also gets its own report identity, so the two do not share a stored scope. Without
  that the fix held only for the first page load: the scope lives in a per-user, per-report
  preference, while sorting, paging and the download carry nothing but the report id — so opening
  a second method's report answered the first one's next click with the second one's rows.

### Added

- **The participants-page bulk menu says what it will not reach.** A bulk decision taken from that
  page is filtered by core to **one** enrolment method — `user/action_redir.php` takes the first
  `{enrol}` row of the plugin in the course and there is nowhere in the menu's url to say which one
  was meant. Core warns about that only when the selected people are *different*; for one person
  holding an application on each of two methods it says nothing at all, and the plugin reported a
  clean success over a half-done decision. That case is the reachable one, because two apply
  methods in one course are supported on purpose: they are two intakes.

  It is now said twice — on the confirmation form **before** anything is written, which is the only
  surface in this flow that can speak first, and in the report after — and it names the method that
  was actually decided. The other applications are **warned about, never decided**: the decision
  carries per-instance data (the role fallback, the groups, both capacity numbers), so approving
  one intake is a statement about that intake alone, a deferral note written about one is a
  falsehood attached to the other, and a warning is reversible by the operator where a decision is
  not. The approval queue reaches every method and is where to decide them.

- **Deferral is a triage state now, with a reason attached.** Every decision — approve, defer and
  cancel alike — can carry a **note for the record**, stored in a new `decisionnote` column on the
  durable application record and shown to whoever opens the application next. It is the opposite
  of *Message to the applicant* in every respect that matters: it is never mailed, never rendered
  on any applicant-facing page, and exists so that "waiting for a place" and "waiting for
  something to be checked" — the two things deferral actually means here — survive past the person
  who decided.

  Free text rather than a coded vocabulary, which was a decision and not a default: the two
  scenarios are a real distinction but a thin one to freeze into a schema, and a coded reason
  offered as a queue filter would silently under-report — measured, the queue's row set and the
  record's diverge in both directions. A filterable column can be added later beside a note that
  already exists.

  The note travels everywhere the rest of the decision does: the queue, the review page, the
  participants-page bulk decisions, the applications report (a column and a text filter), the
  privacy export **to both subjects**, and a backup and restore. Writing it empty CLEARS it, so a
  re-queued application cannot inherit the reason of a decision that was superseded.

- **The queue says when the applicant limit is reached, and how many of the applications holding
  it are deferred.** That state can legitimately show an EMPTY queue — a deferred row is freed by
  nothing — so a course could refuse every new applicant with nothing on any screen able to
  explain it. The review page's capacity panel gained the same number beside places and
  applicants.

### Changed

- **The participants-page menu has one entry per course, not one per enrolment method.**
  `user/index.php` loops over the course's enrolment instances and asks each plugin for its bulk
  operations once per instance, with a url carrying only the plugin name and the operation — so a
  course with three apply methods offered three byte-identical "Course enrol confirmation" groups.
  It reproduces in stock core with `enrol_self` and no third-party plugin at all, so the real fix
  belongs upstream; this is what can be done from here.

- **A site-disabled plugin offers no bulk menu.** Core's two sides disagreed and the plugin
  inherited it: the menu is built from the *include-disabled* plugin list while the dispatch
  resolves through the enabled-only one and throws `errorwithbulkoperation`. The entries were
  offered and then refused. This is deliberately the opposite of what the per-row action icon
  does — that one leads to a queue that still works.

- **The participants-page bulk counter names the enrolment.** "Applications left unchanged" is
  read as *nothing happened*, which stopped being true the moment a deferral could write a note to
  a row whose enrolment does not move. It now says "Applications whose enrolment did not change".

- **A decision reports what it actually decided.** Every decision method silently skips a row it
  will not act on — one no longer awaiting a decision, one in a course the operator may not decide
  in, one whose enrolment has gone — and the page printed "The selected enrolment applications
  have been updated" regardless. It now counts what moved, says so when nothing did, and names how
  many were left alone.

- **Deferring an application already deferred does something.** The lookup demanded a *suspended*
  enrolment, so a second deferral found no row at all: it changed nothing, reported success, and —
  more to the point — made the REASON on a deferred application impossible to correct, which is
  the state this plugin's model spends the longest in. It now admits deferred rows exactly as
  approval and cancellation already did.

- **The waiting-list wording is deferral wording.** No key was renamed: status 2 is still status 2
  and the referent has not changed, so by this repository's own rule the strings are re-worded in
  place. "On the waiting list" reads "Deferred" wherever it appeared.

- **The review page is rebuilt.** It decides one application, and it now shows what deciding one
  needs: who the applicant is, what they wrote, what they submitted, where the application lands
  and what else they have applied for here — with the three decisions in a bar that stays on
  screen instead of scrolling away below the form.

  **It also belongs to a course now.** It never called `$PAGE->set_course()`, so `$COURSE` stayed
  the *site* course and every navigation node was built from it: eight secondary-navigation links
  all pointing at course id 1, one of them the front page's own settings, on a page deciding
  another course's application. Every review page was also titled "Enrol Confirm", so every tab and
  every bookmark along a walk was indistinguishable; the title now names the applicant and the
  course, and the breadcrumbs name the queue it came from.

  **The applicant's e-mail address now respects `showuseridentity`**, like every other identifying
  field. It used to have a row of its own and be printed unconditionally, while the panel directly
  beside it withheld identity fields from the same reader — one panel hiding what the other showed.
  On a site that does not name it, the address no longer appears here; the profile link beside the
  name is the route to it for a reader entitled to see it.

  **Cancelling asks first.** It is the only one of the three decisions that destroys something —
  it unenrols, taking the applicant's comment with it — and it looked exactly like Defer, which is
  fully reversible. It is now styled apart and pushed to the far side of the bar, and it asks
  before acting. Button order alone could not have fixed this: Confirm was the form's first submit
  and therefore its default, so Enter on either chooser approved the enrolment, and whichever
  button comes first inherits that. Only the review page asks; the queue's bulk decision is
  unchanged.

  **The panels are gated separately, and each on the right thing.** Earlier applications to the
  same course need `enrol/apply:viewreports`, deliberately narrower than the capability that opens
  the page. The method's own limits and enrolment counts need the capability in the **course** —
  so a mentor, who reaches this page through the applicant's user context and holds nothing in the
  course, is shown the course but not its numbers, exactly as they are already shown neither the
  group nor the role chooser. Each is worded by the report's own formatter rather than the record's stored status,
  because a record says "approved" for ever while the enrolment it names may since have been
  suspended or removed by a route this plugin never sees.

### Removed

- **The *Enrol info* page is gone.** `enrol/apply/info.php` listed the comments submitted with
  the applications awaiting a decision. Measured against the approval queue, it was a strict
  subset of it in every dimension that matters: the same rows, built from the same predicate
  helper; the same capability, so nobody could reach one and not the other; and three columns the
  queue already had. Its only inbound link was one action icon on the enrolment methods page, and
  no test asserted that icon existed. The one thing it rendered that nothing else did — the
  instance's own wording above the comment column — now appears on the approval queue and the
  review page instead, which is where the comments are actually read.

  The `submitted_info` string is retired through `lang/en/deprecated.txt` and, as core's
  deprecation contract requires, its definition stays in both packs.

- **The `notification` string is retired**, the same way and for the same reason. It was the one
  wording every applicant got about their own application, on all three surfaces and in all three
  states; the three states now have three strings of their own. Its definition stays in both packs
  as the deprecation contract requires.

### Fixed

- **Applicants were told about somebody else's problem, in three places.** The enrolment page's
  panel, the acknowledgement page and the application form's own refusal all branched on nothing
  but *does a row exist*, so a deferred applicant read that their application was waiting for a
  decision somebody had already taken, and an applicant approved onto an enrolment that is not
  active read the same. Worse, the enrolment page and the form both asked `allow_apply()` FIRST —
  so the moment a method stopped accepting applications, everybody who had already applied was
  shown "Enrolment is disabled or inactive", a message about a state that has nothing to do with
  them. All three now read the applicant's own row first, and describe the state it is really in:
  waiting for a decision, deferred, approved and enrolled, or approved onto an enrolment that
  grants no access. That last pair is a pair on purpose — the acknowledgement page's gate asks for
  an application and nothing more, so a fully enrolled participant who keeps the link opens it
  legitimately and must not be told their enrolment is broken.

- **Correcting the reason on a deferred application no longer re-mails the applicant, nor
  re-attributes the decision.** Admitting deferred rows is what makes the correction possible, and
  it is what made both of these possible with it: everything the first deferral did ran again,
  including the "your application was deferred" notification and the stamp naming who decided.
  A deferral that does not move the enrolment now leaves the original decider and date alone and
  notifies nobody — unless the decider typed a message for the applicant, which is sent, because
  a message written into a box that exists to reach somebody must not be silently dropped.

- **A decision on an application older than the durable record was stored nowhere and mailed
  nowhere.** `record_outcome_message()` loops over the rows it finds and, with none, writes
  nothing and says nothing — so an applicant enrolled before that table existed, or through any
  route that does not write one, could be sent a message that vanished in silence with the status
  looking perfectly correct. The three decision methods now reconstruct the record first, from the
  enrolment and the application comment, keeping the application's own date.

- **The applicant notifications had no subject and no body on a stock site.** All six settings
  ship as the empty string and e-mail is on by default for every provider; measured on the
  development site, 14 of 14 applicant-facing notifications ever sent had an empty subject and 10
  of 14 an empty body, while all 34 sent to managers had both — because that one is built from the
  plugin's own template rather than from an empty admin setting. There is now shipped wording
  behind each, applied at read time, because a default declared in `settings.php` can never reach
  an existing site: `admin_apply_default_settings()` runs only from `install_core()` and skips any
  setting already stored. An administrator's own wording is untouched, and the subject and the
  body fall back independently.

  Not fixed here, and recorded rather than half-done: every applicant notification is still
  composed in the DECIDER's language, the shipped defaults included.

- **The approval queue disclosed more than the participants page beside it.** It printed every
  applicant's e-mail address unconditionally, consulting neither `showuseridentity` nor
  `hiddenuserfields`. On a site whose `showuseridentity` does not name `email` — and whose
  `hiddenuserfields` lists it, which is how the development site is configured — core's own
  participants page shows no e-mail column at all while the queue printed the address, to the same
  reader, about the same people. The queue now shows exactly the identity fields core would show, resolved by core's own
  helper, so the two screens cannot answer differently. On a default site, where
  `showuseridentity` is `email`, nothing visible changes.

  Which fields are offered depends on the scope. The per-method queue asks about its course and the
  site-wide queue about the system context. The **mentee** queue is offered none: it spans courses
  in a single statement, so no one context can judge it, and a per-row mask would be unsound for a
  column that can be sorted — a reader could recover a value they may not see by sorting on it.

  Worth knowing when reading the result: both teacher archetypes hold
  `moodle/course:viewhiddenuserfields` by default, so on a stock site `hiddenuserfields` does not
  narrow what a teacher sees here. It bites a custom role holding `moodle/site:viewuseridentity`
  without that override.

- **The A–Z filter is gone, and so is the bar.** Filtering by first letter is not wanted here, and
  the two halves had to go together. Switching the bar off had never removed the filter: it reads
  its stored preference and never consults whether the bar is in use, and it is appended to both
  the count and the data query. Measured against the real queue, a stored letter took it from three
  rows to zero with nothing on the page able to explain it — and the preference lives in the
  session, so it survived page loads. Removing only the filter would have been just as wrong the
  other way, leaving a control that does nothing when clicked.

- **Two strings were listed as deprecated while their definitions had been deleted**, which fails
  core's own `core\string_manager_standard_test::test_validate_deprecated_strings_files` on both
  supported branches. Moodle's deprecation contract keeps the definition and warns at
  `debugdeveloper` when it is used; deleting it means every deprecated string in the file fails
  the assertion. `maxenrolled` and `maxenrolled_help` are restored. Nothing in this plugin's own
  CI could see it: `moodle-plugin-ci` runs the plugin's testsuite, and that test is core's.

- **The *Custom label* setting could be showing a leftover notification recipient list.** Upstream
  made `customtext2` the notification recipient list in June 2016 while still reading the custom
  label from the same column, and the February 2022 fix that moved the list to `customtext3`
  retro-edited the upgrade step that had written it — so a site already past that savepoint never
  re-ran the step and kept the value. On such a site the applicant's comment box is headed
  `$@ALL@$`. An upgrade step now clears exactly that literal, and the reader falls back to the
  shipped wording for it as well, because a restore can bring one back: `customtext2` is the one
  custom field `restore_instance()` does not sanitise.

  Only that literal is cleared. The same column could also hold a comma-separated list of user
  ids, and that shape is deliberately left alone — it cannot be told apart from a label somebody
  genuinely typed. The cleanup is one-way; the recipient list itself has lived in `customtext3`
  since 2022, so nothing that is still read is lost.

- **The *Custom label* now does something visible, and says when it does not.** Its wording heads
  the comment column on the approval queue and the label on the review page, so the question a
  teacher asks and the answers they read carry the same words. The field is hidden unless
  *Commentary field* is on — it labels a box that otherwise does not exist — and it has a help
  text saying so. Its dead default is gone: it never once pre-filled, and reviving it would have
  frozen the creating teacher's own language into the database.

  Each of the three places the wording is read needs a different escaping, and nothing in any
  pipeline can see which: two render raw markup and one renders through a Mustache double stash.
  One helper now owns the switch, and three mutation gates hold it.

- **Two English strings said the wrong thing.** *Enrol date* is the date the **application** was
  submitted, which the Brazilian pack has always said correctly; it is now *Application date*. And
  the queue's help text promised grey rows while the stylesheet has drawn a grey left bar since
  the queue was restyled.

### Changed

- **The cohort refusal no longer names the cohort.** When a non-member is refused by the
  `customint5` restriction, `allow_apply()` used to return "Only members of cohort 'X' can apply
  for enrolment", with X interpolated. That string is not confined to the page: `enrol_page_hook()`
  renders it to any authenticated non-member, and it also travels through `get_enrol_info()` into
  the `status` field of `core_enrol_get_course_enrolment_methods`. On a platform whose cohorts are
  named after the corporation they belong to, the cohort name is itself the sensitive fact — it
  tells a stranger which force a course belongs to. The refusal now says only that enrolment is
  restricted to a specific cohort, which is the part an applicant can act on. Note that core's
  `enrol_self` still names the cohort in the same situation; closing that would mean forking a core
  plugin, and has deliberately not been done.

### Added

- **Places: a second, separate number.** The enrolment method now carries two limits that answer
  two different questions. *Maximum applicants* is how many applications it will accept — when
  that is reached, nobody else may apply. *Places* is how many applicants may be **approved** at
  one time.

  The gap between them is the point. Approval here is discretionary, so not every applicant is
  approved, and a method can sensibly accept thirty applications for ten places. Until now there
  was one number trying to be both.

  **Reaching the places number does not block an approval.** The manager is told and decides —
  which is the premise the whole plugin is built on. The warning appears on the approval queue,
  including when that queue is *empty*, which is exactly when somebody most needs to know why
  nothing is arriving.

  Both numbers ignore enrolments whose period has ended, for the same reason the applicant limit
  already did. Places default to 0, meaning no limit, on every existing enrolment method: the
  feature is opt-in and nothing changes until somebody sets a number.

  Applicants are not shown either number. They are told that applications are open or closed,
  and nothing more. Showing how many places remain would be honest about the places and
  misleading about the odds, because what actually decides an applicant's chances is how many
  other applications are pending — the number the site is least willing to publish.

### Changed

- **"Max enrolled users" is now "Maximum applicants", which is what it always counted.** The
  label said *enrolled*, the help text said *apply*, and the code counted applications — the
  label and the help had contradicted each other since the feature was written, and the help was
  the one telling the truth. The setting also moves out of the *Profile fields requested* section
  of the instance form, where it had been sitting by accident: nothing closed that section, so
  everything after it inherited the wrong heading — and when a method requested no profile
  fields the heading was never opened and the same setting appeared somewhere else entirely.

  Sites that translated the old label will see the shipped English until they translate the new
  one. That is deliberate: the string's *meaning* changed, so a site that customised the old,
  wrong label would otherwise keep it — now beside a second number it no longer distinguishes
  itself from.

### Fixed

- **A course whose places expired stopped accepting applications for ever.** The limit on how
  many people may apply counted every enrolment the method had ever made, including those whose
  enrolment period had already run out. Nothing frees those: the plugin ships *Action on
  enrolment expiry* set to *Keep*, under which Moodle deliberately changes nothing when a period
  ends, so the row stays and goes on occupying a place indefinitely.

  A course with a limit of 100 could therefore admit 100 people in its first year, watch all of
  them expire, and in its second year refuse everybody — with an **empty** approval queue, and
  no screen anywhere able to say why. The limit now counts only enrolments that still hold a
  place. An enrolment that has not started yet does still hold one, because that person is going
  to turn up.

  The number this plugin shows will now differ from the *Users* column on Moodle's own
  *Enrolment methods* page, which counts every row regardless. That divergence is deliberate and
  is the lesser of two evils.

- **Deferring an application to the waiting list clears any expiry it was carrying.** An
  application that had been approved and then deferred kept its old end date, and that state was
  a dead end: Moodle's expiry sweep skips it because the enrolment is not active, and the
  approval queue hides it because it has expired. It waited for a decision that no screen could
  offer and no sweep could take. Sites carrying such rows already have them repaired on upgrade.

- **An application that is refused now says so, instead of showing an access error.** The
  method that writes an application could refuse for four reasons, and reported all four as a
  bare `false` that the form discarded — every outcome was sent to the acknowledgement page.
  For a refusal that page found no enrolment row of its own to show, so it refused in turn,
  and the applicant read *"Invalid access detected"*. The realistic way to reach it was losing
  a race for the last place: two people apply, one gets it, the other is told nothing useful.

  The refusal now carries its reason. The applicant goes back to the course enrolment page,
  where the other enrolment methods are, and is told why — the course is full, applications are
  closed, the enrolment window has passed, or enrolment is restricted. One code path serves both
  the pop-up form and the plain page.

  Note the outcome that is deliberately *not* a refusal: submitting twice, whether by a double
  click or two tabs. There is an application, so the acknowledgement page is telling the truth,
  and it still appears. That distinction is the reason the write door now reports three outcomes
  rather than two — the previous `false` fused "already there" with "refused", which is why
  nothing could route them differently.

- **"The maximum number of users allowed (30) has already been reached" no longer states a
  number that is not the maximum.** The message was handed the current count rather than the
  configured limit, so the two differed whenever they could differ at all. It also published a
  ceiling that an applicant cannot act on and that says how contested a course is. The message
  now says only that no more applications are being accepted.

- **A refused application no longer leaves a profile-update offer behind.** The offer to save
  what was just typed was stashed in the session whatever the write door did, so a refusal left
  an offer attached to an application that does not exist.

- **The rules deciding who may apply are now enforced where the application is written, not
  only where it is offered.** `allow_apply()` — which settles whether the enrolment method is
  accepting applications at all, whether the enrolment window is open, and whether the
  applicant belongs to the cohort the method is restricted to — was consulted by the course
  enrolment page and by the application form, and by nothing else. The method that actually
  creates the application never asked it anything. Any other route into that method wrote the
  enrolment regardless, so the restrictions were a property of those two screens rather than
  of the plugin, and anything added later — a scheduled task, a web service, an import — would
  have walked past all of them without a word.

  The check runs inside the lock the write already takes, alongside the duplicate and
  places-cap checks that were always there, so the decision and the write cannot be separated.

  It is worth being exact about how much of a race this closes, because it is less than it
  first appears. Both ways of reaching the form re-run its access check on the *submit*
  request itself, immediately before the write, so an applicant who is removed from the cohort
  while filling the form in was already refused — and refused better, with a message naming
  the reason, rather than by the write door. What is genuinely new is every route that is not
  the form at all, which is the case this entry is about.

  Nothing changes on the ordinary path: an applicant who is not eligible is still refused by
  the form first, with the same message, on the same screen.

- **`allow_apply()` now accepts the applicant it is judging.** It read the current user from
  the session, which is correct for the two screens that call it — both ask "may *I* apply?" —
  and wrong for the write path, which is handed a user id and may one day be reached for
  somebody other than the operator. Passing no second argument keeps the previous behaviour
  exactly, so callers outside this plugin are unaffected; the cohort clause is the only rule
  that reads a person rather than the enrolment method.

### Added

- **An application can now be opened for a decision straight from the course participants
  page.** A row awaiting one carries a new icon in the enrolment status column, which opens that
  application's own review page — who applied, what they wrote, what they submitted, and the three
  decisions. Reaching it used to mean leaving the participants list, opening the plugin's queue and
  finding the same person again. It sits alongside *Edit enrolment* and *Unenrol* for anyone who
  has those, which are separate permissions from the one this icon needs.

  The icon appears only where there is something to decide: an approved enrolment does not carry
  it, and neither does one that was approved and has since lapsed. That second case is worth
  knowing on a site whose *Action on enrolment expiry* is set to suspend, because Moodle then
  shows the lapsed enrolment as *Suspended* on this very page, which is also how a fresh
  application looks. On the default setting, which changes nothing when an enrolment expires,
  Moodle shows it as *Not current* and it was never mistakable for an application.

  The icon is also the only thing on a deferred applicant's row that says a decision is still
  owed. Moodle paints a waiting-list enrolment with a green *Active* badge, and that is not a bug
  to report: the waiting-list state is a third value this plugin stores in a field Moodle defines
  two values for, so Moodle renders what it knows. It cannot be corrected from this plugin.

  It is offered to whoever may decide applications in the course, which is the same reading the
  bulk menu on this page takes. A mentor's permission is over a person rather than over a
  course, so it is the plugin's own queue that serves them, exactly as before. Taking a decision
  returns you to the list of applications you can open, not to the participants page.

- **Applications can now be decided from the course participants page.** Confirming, deferring
  and cancelling used to be possible only on the plugin's own queue, so a teacher already
  looking at the participants list had to leave it and find the applicants again. The three
  decisions now appear in the participants page's own *With selected users...* menu, under
  *Course enrol confirmation*, and ask for confirmation before acting.

  A bulk decision takes exactly the same route as the queue's. The applicant is notified, the
  chosen groups are joined, the chosen role is assigned and the applications trail is stamped,
  all once and not twice — a bulk approval and a queue approval leave the same state behind.
  Confirming also offers the group and role choosers; deferring and cancelling take only the
  message. Selected users who are not waiting for a decision are left alone and counted, so the
  result says how many applications were decided, how many of the people selected had no
  application awaiting one, and how many applications it did not change.

  "Waiting for a decision" means the same thing on both screens, expiry included. An enrolment
  that was approved and has since lapsed reads as suspended to Moodle, so it sits on the
  participants page looking like an applicant; the plugin's own queue has always excluded it, and
  a bulk decision excludes it too rather than cancelling somebody's finished enrolment or
  re-approving it in the name of whoever happened to tick the box.

  Two limits worth knowing, both of them Moodle's rather than this plugin's. The menu needs
  JavaScript, because the control that opens it is disabled until a row is ticked. And where a
  course offers more than one enrolment-upon-approval method, the bulk decision reaches the
  applications of the first one only; Moodle offers the menu no way to say which method was
  meant. The plugin's own queue reaches all of them.

- **One application can now be reviewed on a page of its own, by anybody who may decide it.**
  The single-application link showed the whole approval queue narrowed to one row — bulk
  checkboxes, select-all and all — and offered neither the group chooser nor the role chooser,
  so the one screen dedicated to a single decision was the one screen that could not take it.
  It is now a page: who applied, for which course, when, what they wrote, and the same three
  controls the queue offers, with a button per decision.

  It also stopped being a page only a mentor could open. It required the deciding permission in
  the applicant's own profile, which a course teacher does not hold there, so a teacher
  following the link got an error where a mentor got the page. The permission it asks for is
  now the one every decision asks for, which means a site administrator, a teacher of the
  course, and a mentor of the applicant all reach it — and nobody else.

  A mentor sees the application and can decide it, but is not offered the group and role
  choosers: those list what is in the course, and a mentor's permission is over a person, not
  over a course. The enrolment method's own groups and role still apply to whatever they
  decide.

  Two rough edges went with it. Deciding from that page used to send you back to it, where the
  application you had just decided was no longer listed; it now returns you to whichever list
  of applications you can actually open. And a link to an application whose enrolment had since
  been removed used to produce a database error page, while one that had merely been decided
  produced an empty list with no explanation; both now say what happened and offer the way
  back.

- **The review page now shows the details the applicant submitted with their application.**
  Reviewing an application meant reading the comment and nothing else — whatever profile details
  the enrolment method asked for went into the notification e-mail and were then unreachable from
  the page where the decision is actually taken.

  What is shown is the record of what the applicant typed, frozen at the moment they submitted
  it, with the labels they saw at the time. Where their profile has since moved on, the row says
  what it holds today as well; where it has not, it says nothing, so the note means something
  when it appears.

  It follows the same rule the applications report already applies to the same stored record: a
  reader without permission to see user identity fields in that course gets only the name fields
  **of this panel**, and the withheld rows are withheld whether or not the applicant filled them
  in — a marker that showed up only where there was data would answer the question it was
  hiding. The rest of the page is unchanged, so the applicant's e-mail address still appears in
  its own row as it always has; the masking governs the submitted details, not the page. One
  consequence is worth knowing: a **mentor** holds nothing in the course, so the panel gives them
  the name fields only, even where their own mentor role would let them see more elsewhere.

  The panel does not read the applicant's live profile at all. An earlier draft showed what each
  field holds today beside what was submitted, and that turned out to be a way to read arbitrary
  columns of the user record — the field names come from the stored application, which a course
  restore can carry in from another site.

- **The review page now walks the queue.** Reviewing one application was a dead end: the only
  route to the next one was back to the list and down it again. Previous and next links now sit
  above the decision, and each one names the applicant it leads to rather than pointing an arrow
  at them.

  Which queue is walked follows whoever is looking, and it is worked out from what they may
  open rather than from anything in the link. Someone who can open a course's approval queue —
  its teachers, and an administrator looking at that course — walks that course's applications.
  Someone granted the permission across the whole site, but who cannot get into the course
  itself, walks **every** application on the site, in every course. A mentor walks the
  applications of the people they mentor, across every course those people applied to. Those are
  the same three levels that decide who may take a decision at all, so every application the
  links can reach is one the reader may decide — and if none of the three fits the application
  being looked at, there are no links rather than the wrong ones.

  The walk follows the queue's own order — oldest application first, and a stable order within a
  group submitted in the same second — and not any order the queue has been re-sorted into. Nor
  does it follow the alphabetical filter above the list. So the walk can disagree with the list
  on screen, which is exactly why each link names its destination: whoever is reading can see
  where "next" goes before they follow it.

  Where a decision sends the operator is now the same question, answered once, so the two can no
  longer disagree about which list is theirs. The links are also always links within the list the
  application itself belongs to: a mentor looking at an application none of the people they mentor
  made is offered no navigation, rather than a "next" in somebody else's course with no way back.

### Changed

- **For site-local customisations only:** `enrol_apply_manage_table`'s constructor lost its
  second parameter, which restricted the queue to a single application and could no longer be
  reached — the single-application view became a page of its own. The signature is now
  `__construct($enrolid, $mentees)`. A surviving call of the old three-argument shape does not
  error: PHP discards the extra argument and the old third value lands in `$mentees`, which
  yields an empty queue that looks exactly like having no applications waiting.

### Fixed

- **A restored course keeps the groups and the role a decision recorded.** The applications
  trail stores which groups an approved applicant was put into and which role they were given,
  and a backup carried neither: restoring a course produced records that said a decision had
  been taken and showed nothing about what it was. Both now travel, translated to the groups
  and roles of the course they land in rather than copied as the numbers they had in the
  course they came from. A group that did not come across — one belonging to a different
  course, say — is dropped rather than pointed at whatever that number means in the
  destination, and a role the restoring user may not assign falls back to the role configured
  on the enrolment method, exactly as an application decided without a role choice does.

  This matters more since the previous entry: those two details are now part of what somebody
  gets when they ask for their own data, so a restored course would have shown them a decision
  with the groups and role silently missing.

- **A subject access request now includes the decision taken on the application.** The plugin's
  privacy declaration has always listed the message a decider wrote to the applicant, the groups
  the applicant was put into and the role they were given — but the export itself carried none of
  the three, so anyone reading their own data was told those details were held and then not shown
  them. They are now exported, to the applicant and to whoever decided alike: the applicant is
  entitled to a record of what was decided about them, and the decider to a record of what they
  decided. The applicant's own comment and submitted details remain theirs alone, as before.

  Groups and roles are exported by name rather than by the internal numbers the record stores,
  and a group or role deleted since the decision is simply left out rather than reported as a
  number that means nothing to the reader.

- **Approving a restored application could fail with a programming error instead of enrolling
  anybody.** The record of a decision stores the groups the decider picked, and a course restore
  copies that list in from wherever the backup was made. Where the list survived the copy but
  named no group this site has — every id in it belonging to a course that was not restored with
  it, say — approving the application raised an error rather than falling back to the groups
  configured on the enrolment method. It now falls back, which is what happens when no groups
  were picked at all.

- **A decision could be applied and then reported as an error.** Where an operator was sent
  after deciding was worked out from whether they could get into the course, rather than from
  whether they could open its approval queue. Two kinds of operator fell in that gap: a mentor
  who is also enrolled in the course as something else, and a teacher whose own enrolment has
  been suspended or has expired — both keep the permission to decide, and neither can open the
  queue. Their decision was taken and applied, and they were then shown a permission error or
  bounced to the course's enrolment page, which reads exactly like the decision having failed.
  Both now go where they can actually get to; an operator who can open no queue at all is sent
  to their own home page rather than to one that will refuse them.

- **Two applications submitted in the same second no longer trade places.** Moodle records an
  application's date to the second, so a cohort admitted by one script — or simply a busy
  minute — leaves several applications sharing a timestamp, and the queue was ordered by that
  date alone. A database is free to return tied rows in any order and need not make the same
  choice twice, so on a queue long enough to page, one application could appear on two pages
  while another appeared on none. Both listings now order by something unique as a last resort,
  whichever heading the operator sorts by.

- **Approving an application a second time is now recorded as a second decision.** If an approved
  participant was suspended from the participants page and then approved again, the applications
  trail went on naming the first person to approve them and the date they did it — while the
  applicant was told about the second approval, correctly. The record contradicted a message the
  plugin itself had sent. It now names whoever decided last.

  The protection that caused this is still in place and is still right: merely touching an
  already-decided enrolment does not re-attribute the decision to whoever touched it. Only a
  genuine change of enrolment counts as a new decision.

- **A decision no longer inherits the groups and the message of the one before it.** Approving a
  re-queued application with the group chooser and the message box left alone silently re-used
  whatever had been chosen and typed for the earlier decision — re-joining groups nobody had
  picked this time, and re-sending a message nobody had written for it. Leaving either control
  alone now means what it looks like it means. Whitespace on its own is still not a message.

- **A renamed role no longer reaches the approval queue's role chooser unescaped.** Moodle spells
  a role's name two different ways — a role that has been given a name of its own comes back
  escaped, while the eight roles a site ships with come back as plain language strings that have
  never been escaped — and the chooser was written as though only the first kind existed. A site
  that had put an `&` into one of those language strings would have seen it rendered as markup.

- **An approved applicant no longer loses their role when the course is restored or copied.**
  The role assignment is tagged with this plugin as its component, and Moodle hands any such
  assignment back to the plugin that owns it on restore — down a path that has no fallback and
  logs no warning. This plugin was not listening, so a restored applicant came back with a live
  enrolment and no role at all: still in the course, silently stripped of everything the role
  allowed, and showing "No roles" on the participants page. Measured on 5.1 and 5.2 with three
  controls in the same restore, all of which survived. Assignments made before the tagging was
  introduced were never affected.

- **A group name or a course name carrying an `&` or a `<` is no longer escaped twice.** The
  group chooser on the applications queue and the course name in the "new application"
  notification both went through `format_string()`, whose escape flag defaults to on, and were
  then output through a Mustache double stash, which escapes again. A group named `R&D < Team`
  reached the reader as the literal text `R&amp;D &lt; Team`. Both now hand the plain spelling
  to the template, which is the only one of the two spellings a double stash wants.

- **An enrolment method that asks for nothing no longer opens an empty window.** Where the method
  requests no profile fields, no comment and carries no introduction, the application form had
  nothing in it at all — the applicant saw a blank window with a Save button and no indication of
  what saving would do. It now says what submitting will do, and names the course.

- **A restored application record holding a structured value no longer breaks the page that
  reads it.** The frozen snapshot is JSON that another site wrote and a restore copies in
  verbatim, so a field value could be an array or a nested object rather than a string. Casting
  one to text emitted a PHP warning and rendered the literal word `Array` as though the
  applicant had typed it. Such a field is now skipped, and the entry is dropped whole rather
  than repaired — an entry whose key is unusable cannot be matched against the list of fields a
  reader is allowed to see, so it must not be rendered at all.

- **A course copy that keeps roles no longer copies the application data of users it was
  meant to leave out.** Core backs up only the enrolments of users holding a kept role, but the
  copy sets the site's `users` backup setting to 1 whenever roles are kept and user data is
  wanted — so this plugin, which read that setting alone, carried every applicant's comment and
  profile snapshot, including those of the people the copy exists to exclude.

  The excluded applicants' durable records did not merely sit in the archive: they were
  **inserted into the copied course's database**, under live user ids, for people with no
  enrolment in that course at all. Their pending comments were dropped, because those are keyed
  on the user-enrolment mapping, but the durable records are keyed on the user mapping — and a
  kept-roles copy puts every course-context role holder into the backup's user list, so that
  mapping resolves.

### Added

- **The applications report now says what actually happened to each application.** Two new
  columns: *Enrolment now*, which is the live state of the enrolment the application created, and
  *Outcome*, which combines that with the recorded decision. Before this, an applicant who was
  approved and one who was approved and later unenrolled were the same row on screen, and an
  application whose enrolment was removed while still pending read "Pending" for ever even though
  nobody could ever decide it.

  The eight outcomes it distinguishes: awaiting a decision; never decided and no longer enrolled;
  approved and enrolled; approved then suspended (which is what puts it back in the approval
  queue); approved then expired; approved then unenrolled; on the waiting list; cancelled.

  Nothing about the recorded decision changed — this reads data the plugin already stored. A
  record restored from a backup that could not identify the enrolment reads "Unknown" rather than
  claiming the person was removed. *Outcome* is deliberately not sortable and has no filter, because
  it is worked out per row rather than in the database; sort or filter on *Status* or *Enrolment
  now* instead.

### Changed

- **The applications queue now uses Moodle's own bulk-selection machinery.** The row checkboxes,
  the "Select all" header checkbox and the bulk action are one `core/checkbox-toggleall` group
  instead of markup this plugin invented, and the action itself has moved into a core sticky
  footer, so it stays reachable at the bottom of the window however long the queue is. Nothing
  about the queue's behaviour changes: the same checkboxes, the same labels, the same actions.

  **The action is now greyed out until you select somebody.** Core's module only re-enables such
  a control — it never sets the initial state, which is why every core page hardcodes the
  disabled attribute in its markup. This plugin does not, deliberately: its queue works without
  JavaScript, and an attribute that only JavaScript can clear would take that away to buy an
  affordance only JavaScript users see. It is switched off from the plugin's own module instead,
  so with JavaScript you get the affordance and without it you get the working queue. Moodle
  itself parks a sticky footer just off the bottom of the window and slides it up with
  JavaScript, so the plugin's stylesheet brings it into view for a browser that has none —
  without that, moving the bar there would have hidden the only button on the page from exactly
  the people the enabled control was left enabled for.

  One small loss: the "Select all" checkbox no longer shows a partial state when some but not all
  rows are ticked. Core's own machinery has no such state, and keeping the plugin's version of it
  would mean keeping code no test in this repository can execute.

### Added

- **A decider can choose which role an approved applicant is given**, on the enrolment
  applications queue, instead of the role being fixed on the enrolment method. Choosing nothing
  keeps the method's own role, so nothing changes for a site that does not use it. Only roles you
  may assign in that course are offered, and a role posted by any other means is refused and the
  method's own role used instead.

  **The role is now assigned when an application is approved, not when it is submitted.** That is
  what the setting has always said — "Role assigned to a user when their enrolment application is
  approved" — and it is a real behaviour change, not only a tidier one. Until now a pending
  applicant held the role while they waited, which meant they satisfied `has_capability()` in the
  course and were returned by `get_users_by_capability()`: anything asking those questions without
  also checking the enrolment treated somebody who had merely applied as a participant. A pending
  applicant now holds no role at all, and their Roles cell on the participants page is empty until
  they are approved.

  **One transitional wart, stated rather than hidden.** An application already in the queue when
  you upgrade keeps the role it was given on submission. There is deliberately no upgrade step to
  strip it: those assignments carry no marker saying this plugin made them, so removing them in
  bulk would also remove the same role from anyone who holds it from another source. Approving
  such an application with a *different* role therefore leaves the person holding both, and the
  older one has to be removed by hand from the participants page. Approving it without choosing a
  role — which is the default — behaves exactly as before.

  The new assignment is tagged with this plugin as its component, which the old one was not, so
  core removes it again when the enrolment ends or expires. Roles remain unprotected, so a teacher
  can still change one by hand on the participants page.

- **A decider can choose which groups an approved applicant joins**, on the enrolment
  applications queue, instead of the groups being fixed on the enrolment method. Choosing
  nothing keeps the method's own list, so nothing changes for a site that does not use it. A
  group belonging to another course is refused, and the choice is kept on the application's
  durable record.
- **A decider can write a message to the applicant**, on the enrolment applications queue, and it
  travels with whichever decision they take — approval, deferral or cancellation. It appears in
  the notification the applicant receives, below the standard wording, and is kept on the
  application's durable record.
  Leave the box empty and nothing changes.
- **A site-wide report source for enrolment applications**, so an administrator can build custom
  reports across every course from Site administration → Reports → Report builder. It reuses the
  same data as the course report and adds a course filter and a course name column, which the
  course report deliberately does not offer — a course-scoped report carrying a course filter
  would let a manager page sideways into a course they were never given.

  **The profile details an applicant submitted are withheld here unless the reader holds
  `moodle/user:viewalldetails`**, and are withheld by removing the column rather than blanking
  it, so it cannot be added, filtered or sorted either. The course report can ask that question
  of the course; a custom report has no course and no per-request permission check of this
  plugin's at all — access to it is governed by Moodle's own report capabilities and by the
  report's audience. Be aware of what that means in practice: a report can be shared with an
  audience wider than its creator, and a **scheduled** report is rendered once with the
  creator's permissions and mailed to every recipient, so the file they receive carries the
  creator's answer rather than their own.

  This surface is switched off with the site's `Enable custom reports` setting. The course
  report is not — it keeps working with custom reports disabled, which is why both exist and
  why neither is redundant.
- **A report of a course's enrolment applications**, at Course → Participants → Enrolment
  methods (the report icon) and on the course settings navigation. Built on Moodle's Report
  Builder, so it brings per-user filters, sorting, paging and a CSV or Excel download: who
  applied, when, their comment, the profile details they submitted, the outcome, who decided
  it and when. It covers every application the course has recorded, not just the queue, and
  it is scoped to the course rather than to one enrolment method — where a course has more
  than one Course enrol confirmation method, the report offers a filter to narrow by it.
- A capability of its own for that report, `enrol/apply:viewreports`, granted to managers and
  **not** to editing teachers. The capabilities around it — configuring a method, deciding an
  application, managing enrolments — all default to editing teacher, which is right for those
  and wrong here:
  the report carries the profile details of every applicant the course has ever had, long
  after their enrolment has gone. It is declared `RISK_PERSONAL`. A reader who does not hold
  `moodle/site:viewuseridentity` in the course sees the applicant's name and nothing more —
  the identity fields are absent rather than blank, because a filter or a sort on a blanked
  column would give the value back.
- Every application now leaves a durable record — the comment, the profile details entered,
  the decision, who took it and when — in a new `enrol_apply_submission` table. It survives
  approval, deferral, cancellation and unenrolment, travels in a course backup that includes
  users, and is reachable by both subject access and erasure requests in **two** roles: the
  applicant, and whoever decided the application. The two roles are treated differently and
  deliberately so — an applicant's export carries their own comment and profile details and
  an erasure deletes their record whole, while a decider's export carries the decision without
  the applicant's words and an erasure only removes the decider's name.
- A retention period for those records, `Keep application records for`, 30 days by default,
  applied by a new daily scheduled task. Zero keeps them forever. The sweep takes decided and
  abandoned records alike, but spares one whose application is still awaiting a decision —
  nothing expires a pending application, so age alone does not make it finished. It is chunked,
  time budgeted, and skips a record it cannot delete rather than abandoning the run.
- Deleting a course now strips its records of everything personal — both user ids zeroed, the
  comment and the profile snapshot emptied — keeping only the dates and the outcome. This runs
  before the course context is destroyed, because afterwards no privacy request could reach the
  rows at all.

### Changed

- **Deleting an enrolment method no longer deletes the record of the applications made to
  it.** It still removes the pending comments and the group mappings, which are configuration.
  Removing an enrolment method is a change to the course's setup; the record of who applied and
  what was decided is not part of that setup. An erasure request, a course deletion or the
  retention period are what end it.
- The approval queue and the read-only comment listing read the comment from the durable
  record, falling back to the pending row. A participant suspended from core's participants
  page reappears in the queue, and used to do so with an empty comment because the pending row
  is deleted on approval.

### Fixed

- Restoring a course with enrolment methods excluded wrote this plugin's group mappings against
  the restored course's **manual** enrolment instance. Core wires a plugin's restore handlers to
  every enrolment method in the archive, and that restore maps every old instance id onto the
  manual one, so `get_new_parentid('enrol')` returned a valid id belonging to somebody else. The
  rows it produced were owned by nothing and cleaned up by nothing.
- The privacy export wrote every application in a course to the same path, so a course carrying
  two enrolment-upon-approval methods exported the first and then replaced it with the second.
  The subject received half their data with nothing to say so. Each application now exports to
  its own path, which also covers the case of one person applying, being cancelled and
  applying again.
- `classes/hook_callbacks.php` and `CLAUDE.md` both stated that the out-of-band approval
  observer does not notify the applicant. It does, through `complete_approval()`.

- After submitting an application, an applicant can be offered the chance to save the details
  they entered to their own profile. It is off unless a site administrator allows it **and**
  the enrolment method opts in, the applicant is always asked first, and only the fields they
  are actually allowed to edit are ever written. The offer lists exactly what would change,
  before and after, and shows no button at all when nothing would.
- When profile writing is not allowed, the same page instead names the details missing from
  the applicant's profile and links to their profile page, writing nothing.

- The application form now opens in a modal from the course enrolment page, or on a page of
  its own for a browser with no JavaScript. Both transports render the same
  `\core_form\dynamic_form`, so the two routes cannot drift apart, and an acknowledgement
  page confirms the submission instead of dropping the applicant back where they started.
- Each field the applicant is asked to check carries a confirmation. Up to three editable
  fields get one checkbox each; above that they share a single confirmation, because a
  checkbox per field turns into a wall of ticking at the size of the default field set.

- Courses choose which profile fields an application asks for, at two levels. An
  administrator sets the site-wide pool in a new `Profile fields courses may ask for`
  setting; a teacher picks from that pool for each enrolment method, and may mark any
  field required. The picked set is intersected with the pool on every read, so narrowing
  the pool narrows every existing method at once.

- `tests/local/bootstrap_compat_test.php`, which fails when the plugin reintroduces a
  Bootstrap 4 class name, ships a background utility without an explicit text colour,
  hardcodes a colour outside a `var()` fallback, declares a custom property in core's
  `--mds-` namespace, or drops a table's row-header column. None of these are visible to
  any other gate: phpcs reads PHP, the mustache lint reads structure and stylelint reads
  CSS, and none of them knows what a class name resolves to or what colour it renders.
- Applications can be restricted to the members of one cohort, through a per-instance
  `Only cohort members` setting. A course restored into another site keeps the restriction
  as a live refusal rather than silently dropping it: the cohort id is replaced by a
  sentinel that `allow_apply()` reads as "restricted, and unresolvable here".
- An application window, `Applications open` / `Applications close`, stored in the
  `enrolstartdate` and `enrolenddate` columns core already carries in its backup. It is
  separate from the enrolment duration, which decides how long an approved enrolment
  lasts. The idea comes from the `enrol_gapply` plugin, whose own window check sits in
  `enrol_page_hook()`; here it sits in `allow_apply()`, the method every caller routes
  through.
- Moodle 5.1 and 5.2 support, declared through `$plugin->supported = [501, 502]`, with
  one moodle-an-hochschulen CI job per supported branch.
- A full privacy provider (metadata, request and userlist). The plugin stores the comment
  a user submits with an application, so the previous `null_provider` declaration was
  incorrect and would have failed the core privacy compliance test.
- A `sync_enrolments` scheduled task. The `expiredaction` setting previously had no
  effect at all: it was driven by `enrol_plugin::cron()`, which core no longer calls.
- Site level settings for `maxenrolled` and `opt_commentaryzone`. Both were already read
  as instance defaults but had never been defined, so new instances silently received null.
- PHPUnit coverage of the application state machine (including the capability gates) and
  of the privacy provider, plus a Behat smoke test of apply, approve and cancel.
- `CLAUDE.md`, `CHANGELOG.md`, `.gitattributes`, `.gitignore`, `.moodle-plugin-ci.yml`
  and a pull request template.

### Changed

- The course enrolment page shows one short card per apply method instead of rendering the
  whole form inline. Two apply methods on one page previously emitted two copies of every
  profile element, so every element id was duplicated — a WCAG 1.3.1 and 4.1.1 defect that
  is now gone.
- Submitting an application is serialised per instance and user, so two tabs cannot both
  create one. The unique key behind the comment table used to turn that race into a database
  error rather than a message anybody could act on.

- The bulk action bar no longer writes Bootstrap 4 class names beside their Bootstrap 5
  spellings. `mr-2` and `custom-select` do resolve on 5.1 and 5.2, but only through
  `theme/boost/scss/moodle/bs4-compat.scss`, which wraps them in `@include
  deprecated-styles()` and which Moodle 6.0 removes; the Bootstrap 5 spelling alone is
  correct on every supported branch.
- The waiting-list row marker reads the theme's own colour token instead of a literal
  `grey`. Both supported branches ship dark mode, where a light literal paints a light bar
  inside a dark page.
- Group assignment now happens when an application is **approved**, not when it is
  submitted. Applicants no longer appear in course groups while still pending.
- Group memberships are created with `enrol_apply` as their component, so core removes
  them again with the enrolment (`unenrol_user()` in `lib/enrollib.php` only cleans up
  memberships that carry the owning component).
- The application queue and the notification e-mail are rendered from Mustache templates
  instead of concatenated HTML.
- The bulk action bar has a real submit button, so deciding on applications no longer
  requires JavaScript. The AMD module is now a jQuery-free ES module handling only the
  select-all checkbox.
- Instance updates go through `enrol_plugin::update_instance()`, which fires the
  `enrol_instance_updated` event that the previous direct `update_record()` skipped.
- `check_privileges()` is now `can_manage_application()`, returns a real boolean, and
  resolves contexts with `IGNORE_MISSING` instead of assuming they exist.
- Language packs are alphabetically ordered with the mandatory file docblock;
  `lang/en` and `lang/pt_br` are complete and in lockstep.
- The mentee lookup behind the site-wide queue now enumerates actual mentor role
  assignments (`role_assignments` at `CONTEXT_USER`, the enumeration core uses in
  `blocks/mentees/block_mentees.php`) instead of scanning every cohort peer. Besides
  removing an unbounded per-request scan, this makes the listing agree with the
  authorisation: a mentor now sees exactly the applications `can_manage_application()`
  lets them decide, including mentees who share no cohort with them.
- `$plugin->requires` moved from `2011080100` to the Moodle 5.1 release.

### Fixed

- An approved applicant's group membership is no longer silently lost when the course is
  restored. Memberships are stamped with this plugin as their component so that core's
  `unenrol_user()` can clean them up, and core routes any component starting with `enrol_` to
  `enrol_plugin::restore_group_member()` — whose base implementation is empty. Unlike the
  generic branch beside it, that path has no fallback and logs no warning, so the membership
  simply disappeared. The base implementation is empty on purpose, because the plugins core
  had in mind re-derive their memberships from a cohort or a linked course; this one cannot,
  because the membership follows a one-off approval decision that nothing re-runs.

- The approver's notification now shows **what the applicant typed**. The custom profile
  fields were previously read back out of the database, so an approver reviewing an
  application saw whatever was already on the account rather than the answers in front of
  them — and because the standard fields did come from the form, the two halves of the same
  message could disagree. Values are also no longer put through `format_string()`, which
  runs `strip_tags()` and silently deleted everything after a bare `<`.
- The application queue no longer prints an arbitrary profile field value with no
  visibility check of any kind. The `profileoption` setting that drove it is removed.

- The application queue and the submitted-comments listing now name the cell that
  identifies each row, so a screen reader announces every other cell against the
  applicant's name rather than reading a row of bare values.
- **A previously approved user reappeared in the approval queue once their enrolment
  expired.** With the expiry action set to "suspend", `process_expirations()` re-suspends
  an expired active enrolment, and the queue selected purely on `status != active`. The
  queue and the comments listing now also require the enrolment period not to have run
  out; a pending or deferred application always carries `timeend = 0`, so only a
  once-approved row can be excluded by that.
- **An application approved from core's "Edit enrolment" screen left inconsistent data.**
  `enrol/editenrolment.php` requires only `enrol/apply:manage` and drives
  `update_user_enrol()` directly, so the applicant became active while still carrying an
  application row and without the groups the instance grants. A
  `\core_enrol\hook\before_user_enrolment_updated` observer now reconciles that,
  whichever route the approval took. It deliberately does not notify the applicant: the
  manager on core's screen is given no reason to expect a message.
- **A pending application could be deleted before anyone reviewed it.** Applications were
  stamped with `timeend = now + enrolperiod` at submission, and the
  `ENROL_EXT_REMOVED_UNENROL` branch of `enrol_plugin::process_expirations()` selects on
  `timeend > 0 AND timeend < now` with no status filter. With the expiry action set to
  "unenrol", any application older than the enrolment period was unenrolled rather than
  decided. The period is now stamped on approval only, where it belongs.
- Unenrolling a user through any core path (participants page, user deletion, course
  deletion) left the application comment behind, orphaned and invisible to the privacy
  provider. `unenrol_user()` now removes it first.
- The site-wide application queue was registered under `$hassiteconfig`, hiding it from
  managers who hold `enrol/apply:manageapplications` but not `moodle/site:config`.
- The comments table sorted on `applydate`, a column it never declared; `flexible_table`
  discards an unknown sort column silently, so the paged query ran with no `ORDER BY`
  at all and rows could repeat or vanish across pages.
- A cross-site course restore carried the notification recipient list over as raw user
  ids, which point at different people on the target site. It now degrades to "nobody".
- `style.css` renamed to `styles.css`, the name Moodle loads automatically, replacing the
  manual `$PAGE->requires->css()` calls.
- Typos: the string key `mailtoteacher_suject` is now `mailtoteacher_subject` (renamed in
  every language pack before the plugin reaches AMOS), and "Group assignement" is spelled
  correctly. The application confirmation string no longer embeds `<b>` and `<br/>`.
- **Cross-site request forgery on the application queue.** `manage.php` accepted
  `formaction` and `userenrolments[]` without a session key, and `optional_param()` reads
  GET as readily as POST, so a crafted link followed by a manager confirmed, deferred or
  cancelled arbitrary applications. State changes now require `require_sesskey()`.
- **Cross-site scripting in the application queue.** The course column interpolated the
  course full name straight into an HTML string. It is now escaped and linked through
  `moodle_url`.
- **Cross-site scripting in the notification e-mail.** Applicant names, profile values and
  the submitted comment were concatenated into HTML unescaped.
- SQL built by string interpolation in `manage.php` and `manage_table.php` (the mentee
  list, the user enrolment lookup and the profile field id) is now fully parameterised.
- `manage.php` read `$useradm` on two of its three branches without ever assigning it,
  and printed `$user->fisrtname`, a property that does not exist.
- `info.php` passed an undefined `$instance` to the renderer, which then dereferenced it
  for the comment column heading and fatally errored on the site-wide view.
- Notifications to course-based recipients were built and then never sent: the
  `message_send()` call was missing from that loop.
- The renderer read `icq`, `skype`, `aim`, `yahoo` and `msn` from the submitted profile.
  Those fields were removed from the Moodle user table in 4.0, so every notification
  raised five undefined-property warnings.
- `get_enroller()` used `$lasternoller` and `$lasternollerinstanceid` without declaring
  them, which PHP 8.2 reports as deprecated dynamic property creation.
- `renderer::info_form()` loaded an AMD module, `enrol_apply/info`, that has never existed.
- **Backup and restore never ran at all.** The two plugin classes sat in `backup/`, but
  core looks for them in `backup/moodle2/` (`backup_structure_step.class.php`), so they
  were never loaded — which is why nobody had noticed that the backup declared
  `enrol_apply_applicationinfo` as its source while listing the columns of the `enrol`
  table and filtering on an `enrol` column that table does not have, and the restore
  inserted `enrolid` and `courseid` into a table with neither. The classes have moved to
  `backup/moodle2/`, the code they contain has been rewritten, and `tests/backup_test.php`
  now performs a real backup and restore so this cannot rot unnoticed again.
- Backup and restore now carry the configured group mappings, with proper id remapping,
  and the comments submitted with applications when the backup includes users. A restored
  course already carried its pending and waiting-list applications regardless, because
  core restores the user_enrolments rows with their status; only the comments were lost.
- `restore_instance()` overwrote `customint1`, the "show standard profile fields" flag,
  with a remapped role id, and `backup_annotate_custom_fields()` annotated the same field
  as a role.
- `delete_instance()` now removes the plugin's own rows; deleting an instance previously
  orphaned every `enrol_apply_applicationinfo` and `enrol_apply_groups` row.
- Five `db/upgrade.php` steps ended without `upgrade_plugin_savepoint()`, which the
  savepoints CI gate rejects and which makes a failed upgrade restart from the wrong place.
- The Bootstrap 2 class `alert-error`, dead since Moodle moved to Bootstrap 4, produced
  unstyled error boxes. Messages now go through `$OUTPUT->notification()`.
- Application dates were rendered with `date()`, ignoring the user's timezone and
  language; they now use `userdate()`.
- The `newenrols` setting was labelled with the `status` strings.
- Selection checkboxes had no label, so screen readers announced nothing.
- `enrol_apply_groups` carried the placeholder table comment left by the XMLDB editor.

### Removed

- `apply_form.php`. Its work is done by `classes/form/application_form.php`, which renders
  only the fields the instance asks for rather than calling `useredit_shared_definition()`
  and `profile_definition()` wholesale.

- `show_standard_user_profile`, `show_extra_user_profile` and `profileoption`. The first
  two were all-or-nothing switches replaced by the per-field picker; existing instances are
  migrated, and an instance that collected custom fields keeps collecting them because the
  upgrade widens the site pool to match what the site was already doing.

- The `ca`, `de`, `en_us`, `es`, `fr`, `it`, `ja` and `zh_cn` language packs. They were
  between 12 and 45 keys against 101 in English, unmaintained since 2016, and translation
  for a plugin published on moodle.org belongs in AMOS rather than in the repository.
  Sites on those languages fall back to English, which is what the missing keys already
  did. `lang/en` and `lang/pt_br` remain, in lockstep.

### Security

- The profile write recomputes what it may write from the instance and the user rather than
  trusting the keys it was given. Core offers no protection here at all: `user_update_user()`
  consults no capability and no field lock, and `profile_save_data()` performs no
  authorisation check whatsoever — it writes whatever is on the object it is handed.
- A cross-site restore switches the per-instance opt-in off unconditionally, not merely when
  the restore reports itself as cross-site. `backup_is_samesite()` falls back to comparing a
  wwwroot string taken from the archive itself, so that report is forgeable, and what is being
  switched off writes to the user table.

- See the CSRF, XSS and SQL interpolation entries above. Sites running any earlier
  version of this plugin should treat the CSRF fix as the reason to upgrade.
