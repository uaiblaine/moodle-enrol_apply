# Claude instructions for `enrol_apply`

This file is auto-loaded as context whenever Claude works in this plugin's directory
tree. **Fleet-wide standards live in `~/dev/CLAUDE.md`** (coding style, CI gates,
lang-string rules, the `mdl` environment, git rules) — do not repeat them here. This
file keeps only what is true for this plugin.

Plugin context: a Moodle **enrol** plugin ("Course enrol confirmation") that inserts an
approval step into course enrolment. A user applies, optionally leaving a comment and
filling in profile fields; the enrolment is created **suspended**; a manager then
confirms, defers to a waiting list, or cancels it. Its personal-data tables are
`enrol_apply_applicationinfo` (the per-application comment, keyed by
`user_enrolments.id`), `enrol_apply_submission` (the durable record of each application, which
outlives its enrolment) and `enrol_apply_answer` (what that application submitted, one frozen row
per value, owned by the record); `enrol_apply_groups` (groups an approved applicant joins) and
`enrol_apply_fieldcond` (when a question is shown), `enrol_apply_offer` (groups an applicant may
choose) and `enrol_apply_options` (per-method options with no `{enrol}` column left) are configuration. It leans on core's enrolment expiry machinery for everything time based. Supports
Moodle **5.3.1 and later only** (`$plugin->requires = 2026100501`,
`$plugin->supported = [503, 503]`; owner, 2026-11-23). Development happens on
`MOODLE_503_STABLE`, the default branch; `frozen/moodle-501-502` keeps version 2026112109, the last
for 5.1 and 5.2, and nothing is back-ported to it. CI is the moodle-an-hochschulen reusable
workflow, one job per supported branch in `.github/workflows/ci.yml` (the 5.3 job alone, full PHP
x DB matrix) — **update those jobs when `supported` changes**. This repo mounts at `enrol/apply` on
the m503 and m503b stacks and the mini cluster (see `~/dev/moodle-dev/plugins.conf`).

## Agent orchestration budget (fleet rule, repeated here on purpose)

Section 6 of `~/dev/CLAUDE.md` (`moodle-dev/CLAUDE.fleet.md`) is the authority and says why.
This short copy reaches sessions that do not load that file: cloud sessions and checkouts
outside `~/dev`. Every subagent gets the model and effort of its role from its agent
definition, and none runs on the session model.

| Role | model | effort | agent |
|---|---|---|---|
| Mechanical sweeps, greps, renames, counts, log reading | `haiku` | `medium` | `fleet-sweeper` |
| Checklists against evidence (handoff counts, spec lines against a sweep log, lang lockstep) | `haiku` | `high` | `fleet-checker` |
| Readers, measurers, graders | `sonnet` | `medium` | `fleet-reader` |
| Refuters and verifiers of a blocking finding | `sonnet` | `high` | `fleet-verifier` |
| Well-scoped implementation (established cause, settled design, written recipe) | `sonnet` | `medium` | `fleet-fixer` |
| Non-trivial implementation (open design, several files, long tasks) | `opus` | `medium`, `high` for tier 3 | `fleet-implementer` |
| Consolidators, critics, estimators, ADR and documentation drafters | `opus` | `medium` | `fleet-synthesist` |

- Launch the `Agent` tool with `subagent_type: "fleet-*"`; the definition carries the role's
  model and effort (`mdl claude-setup` installs them). Where they are not installed, pass
  `model` and `effort`. Aliases only; never `fable`; raise an implementer to `high` for a tier-3
  change (SQL, upgrade steps, privacy, web services, authentication, capabilities, file serving),
  to `xhigh` only for a long-horizon task whose prompt says why; never `xhigh`/`max` on Sonnet or
  Haiku.
- No long command inside a subagent: `mdl ci --matrix`, `mdl mutate` and Behat run from the
  main session in a background Bash command; a subagent runs the fast gate its prompt names and
  reports the command with its counts.
- Workflows only on the user's opt-in, every `agent()` with `agentType: 'fleet-*'`, under 10
  agents. Advisor off by default.
- Check once, in proportion: the tests of what you changed once, the tier's gate once on the
  final head, no benchmark or re-run of a passing test unless asked. Checks a rule requires
  (refusal tests, mutation sweep) stay, and a tier-3 change or a bug that is hard to reproduce
  gets as much checking as it needs.
- Do what was asked; list other work worth doing at the end and leave it alone. The same defect
  at a sibling is part of the fix.
- Think independently: another agent's finding or objection is a claim to check against the
  source, not an order, and only the owner authorises a commit, a push or a merge.

## Origin

This is a fork of [emeneo/moodle-enrol_apply](https://github.com/emeneo/moodle-enrol_apply).
Up to commit `867e248` the fork was byte-identical to upstream; everything after that is
ours. Upstream had accumulated several half-applied merges, and a good part of the work
here was finishing or removing them — when something looks arbitrary, check the upstream
history before assuming it was deliberate.

## Commands

```sh
mdl ci moodle-enrol_apply                # one CI leg, while iterating
mdl ci moodle-enrol_apply --matrix       # every leg GitHub runs, before any push
mdl phpunit m503 enrol_apply             # targeted tests
mdl behat m503 @enrol_apply              # Behat smoke tests
mdl grunt m503 enrol/apply               # rebuild amd/build and js/esm/build (commit with src)
mdl ci moodle-enrol_apply --only jest    # the React views' tests (js/esm/tests)
mdl purge m503                           # after template or renderer changes

mdl mutate moodle-enrol_apply mutations/gates.conf --dry-run   # patterns only, seconds
mdl mutate moodle-enrol_apply mutations/gates.conf             # the mutation sweep
```

**`mutations/gates.conf` pairs about 160 guards with the test each one must redden**, and it is
the executable form of a claim this repository makes constantly in prose. Add a mutation in
the same change as the guard it protects; a guard whose mutation reddens nothing is held by
no test, whatever its comment says. `mutations/README.md` has the rules, including the two
that have already cost time: perl interpolates `$variables` on BOTH sides of `s///` so a
pattern naming `$manager` matches nothing, and `lib.php` carries the same
`has_capability(...)` line twice, distinguished only by the `return` that follows it.

## Code layout

```
lib.php                      enrol_apply_plugin: the whole state machine
classes/form/application_form.php  what the applicant fills in, in a modal or on apply.php
apply.php / applied.php      the no-JavaScript transport and the acknowledgement
profile.php                  the opt-in profile write the acknowledgement page offers
edit.php / edit_form.php     per-course instance configuration
manage.php                      the approval queue, its bulk actions and the one-application review page
classes/table/applications.php  the queue's table, a core_table\dynamic one
classes/local/queue.php      "awaiting a decision", the review lookup, the scopes and the previous/next walk
classes/local/queueengine.php  the queue read headlessly (one method's, or id 0: the site-wide or mentee one), for classes/external/queue_*.php
classes/bulk/                the participants page's three bulk decisions
report.php, classes/reportbuilder/  the course report and a custom-report datasource, both over the durable record
classes/output/report_view.php, js/esm/src/report/  the course report's React view (5.3), its shell and its client
classes/local/dimensionskit/, js/esm/src/dimensionskit/  the filter bar: a generated copy, never edited here
classes/output/queue_view.php, js/esm/src/queue/  the grid view of the method, site-wide and mentee queues (their page; view=table for the table), its shell and its client
renderer.php                 page rendering plus the notification e-mail body
templates/                   manage, manage_actions, queue_capacity, queue_chip, queue_filters, review
                             (left column: review_summary, review_rules, review_history,
                             review_evidence, review_outcome; right: review_applicant),
                             review_actions, decision_controls (the queue's),
                             application_navigation, application_notification, profile_offer,
                             profile_missing
amd/src/group_chooser.js     the applicant's searchable group list over the plain select (modal and apply.php)
amd/src/review.js            keeps the review page's outcome sentence in step with the ticks, and
                             opens the earlier applications in a core/modal
classes/hook_callbacks.php   judges core's Edit enrolment on an application; the approval it allows is completed by observers.php
classes/local/applicantstate.php  what an applicant is told about their OWN application
classes/local/applications.php  mentee lookup shared by the queue
classes/local/capacity.php   the two capacity numbers, and how many deferrals hold one
classes/local/submission.php the durable application record: constants, writes, reads
classes/local/keyattempts.php  the wrong-key throttle and its per-applicant request lock
classes/local/groupvisibility.php  whether a reader may be told a group's name (core's visibility rule)
classes/local/groupfilter.php  the queue's group filter: the values each reader is offered, what each selects
classes/local/groupoffer.php  the groups a method offers its applicants, read joined on the method's course
classes/local/groupchoice.php  the applicant's chosen group: what they may choose, judged by the form and again by the write door
classes/local/instanceoptions.php  per-method options (enrol_apply_options), read strictly, no row = defaults
classes/local/profilelink.php  whether user/view.php would open an applicant's profile for this reader
classes/observers.php        course_deleted, orphan cleanup for the plugin-disabled case; completes an Edit enrolment approval
classes/privacy/provider.php full provider: three personal-data tables, two personal-data roles
classes/local/reportpersistents.php  which report builder persistents are the plugin's; their deletions (D146)
classes/task/                sync_enrolments, send_expiry_notifications, purge_submissions (scheduled);
                             notify_approval, notify_decision (deferral, cancellation), notify_application
                             (adhoc: every message of the plugin)
backup/                      group mappings, comments and the durable trail, see below
```

## Architecture gotchas

- **A reader's stored filters of the course report are this plugin's personal data, and a report
  persistent is the plugin's by its SOURCE, never by its component** (Design System D146). Core
  writes them to `reportbuilder_user_filter` under the report's persistent and its own provider
  covers custom reports only, so the provider declares, finds, exports and deletes them in the
  reader's user context; `observers::user_deleted()` deletes them with the account,
  `delete_instance()` with the method, `observers::course_deleted()` sweeps the plugin's reports
  whose context is gone, and `db/uninstall.php` deletes every report persistent (core's
  `before_delete()` takes what hangs on it) and the three preferences. All of them go through
  `\enrol_apply\local\reportpersistents`: core's `core_reportbuilder_retrieve_system_report` and
  `_can_view_system_report` create a persistent of `course_applications` for any component, area
  and item a client sends, before `can_view()`, so a cut by `component = 'enrol_apply'` misses the
  plugin's report built under another component and takes another plugin's report built under this
  one. A new system report class goes into `reportpersistents::SOURCES` (a scanning test holds it).
  The upgrade to 2026112501 clears what earlier versions left (`delete_orphans()`,
  `delete_deleted_users_filters()`). Gates `SF1`-`SF25`.

- **`user_enrolments.status` carries a third value.** `ENROL_APPLY_USER_WAIT = 2` means
  "on the waiting list". Core only knows 0 (active) and 1 (suspended) but tests
  `status != ENROL_USER_ACTIVE` everywhere, so the extra value is inert to core and
  visible only to this plugin. Any query filtering applications must use
  `status != ENROL_USER_ACTIVE`, never `status = ENROL_USER_SUSPENDED`, or deferred
  applications vanish from the queue.

  **Known and accepted:** a pending application is a suspended enrolment to core, so core's own user
  search (`core_enrol_search_users`, `core_enrol_get_enrolled_users` without `onlyactive`, the
  participants page with its status filter) lists pending applicants by name to anybody who may view
  the course's participants. The plugin has no hook there; the README says so.

- **An applicant is told about their OWN row first, on all three surfaces, by one describer.**
  `\enrol_apply\local\applicantstate` exists because the enrolment page's panel, `applied.php`
  and `application_form::check_access_for_dynamic_submission()` each branched on nothing but *does
  a row exist* and so read the PENDING wording to everybody — a deferred applicant was told a
  decision nobody had taken was still pending, and so was somebody approved onto an enrolment that
  grants no access.

  **Four states, not three, and ACCESS is a parameter rather than something read off the row.**
  An ACTIVE row can grant access or grant none, and only the second may say the enrolment is not
  active: `applied.php`'s gate asks for an application and nothing more, so a fully enrolled
  participant who keeps the link opens it legitimately, and a describer that read ACTIVE as
  "approved with no access" told a working participant their enrolment was broken and sent them to
  bother their teacher. The row alone cannot tell the two apart — core pairs the status with the
  enrolment's window AND the enrol instance's own status — so each caller passes what it knows,
  which is `is_enrolled(..., onlyactive: true)` for all three. The enrolment page asks too, although
  core's `enrol/index.php` redirects an actively enrolled user before its panel is shown.
  A row that is not active reads as pending or deferred only while `queue::is_awaiting_decision()`
  agrees (the queue is the authority for "awaiting"): a lapsed one - status 1 with a past timeend,
  what a suspending expiredaction leaves, or a status 2 waiting-list row a restore or a hand edit
  gave an end date - reads as not active, so every caller must select `timeend` with `status`.
  Deferred follows the same rule rather than the status alone: `capacity::deferred()` and the
  queue drop a lapsed waiting-list row, so the applicant is not told they are still on the list.

  A group key refines two of the four, and only while the durable record still says what the key
  did: APPROVED reads as an admission while the applicant is still the recorded decider (a later
  decision by a person restamps it), and PENDING says what a valid key ran into. The body then
  names the key group, so the form's refusal passes `message_param()` beside `message_key()`.

  Two more consequences worth keeping. **The applicant's own row must be tested BEFORE
  `allow_apply()`, on the form as well as on the page**, or a method that stops accepting
  applications tells everybody who already applied "Enrolment is disabled or inactive" — a message
  about somebody else's problem. And the form's refusal takes `message_key()` rather than
  `describe()`, because `moodle_exception` wants an identifier: that is the one place the
  state-to-wording mapping is allowed to be read as a key, and it is still a `match` over literals
  rather than a computed id.

- **The decision methods reconstruct a missing record before they write to it.**
  `record_outcome_message()` and `record_decision_note()` both loop over the rows they find and
  write nothing when there are none, in silence — so a decision on an application older than
  `enrol_apply_submission`, or made through any route that never wrote one, stored the operator's
  message nowhere and mailed it nowhere while the status looked perfectly correct.
  `submission::ensure()` closes that. It reconstructs only what a pending application can honestly
  claim: the comment from `enrol_apply_applicationinfo`, the enrolment's OWN `timecreated` (not
  this moment — `prior_applications()` orders by it and the retention sweep filters on it), no
  answer rows, and `STATUS_PENDING` whatever the enrolment is doing, because the caller stamps
  the real decision immediately afterwards.

- **Correcting a deferral's reason is not a second decision, and `wait_enrolment()` has to know
  the difference.** Admitting already-deferred rows is what lets the reason be edited at all, and
  it is what makes everything the first deferral did run a second time. Two guards keep it
  honest, both keyed on one `$moved` read BEFORE the update (afterwards every row is deferred,
  whether it arrived just now or last month): `decide()` is passed `$moved` rather than `true`, so
  its own guard leaves the ORIGINAL decider and date alone; and the applicant is notified only
  when the enrolment moved **or** the decider typed a message for them. The second half is not
  symmetry — a message written into a box whose whole purpose is to reach somebody must not be
  silently dropped. Gates `BI` and `BJ`.

- **`decisionnote` is the decider's, `outcomemessage` is the applicant's, and nothing may blur
  them.** The note is never mailed and appears on no applicant-facing page; it is read by the
  review page, the report and the privacy export. Both writers CLEAR on empty, which is not
  tidiness: without it a re-queued application — which core's "Edit enrolment" screen produces —
  is decided a second time carrying the first decision's reason with nothing on screen to say so.
  (An `expiredaction` of *suspend* re-queues nothing: it leaves a past `timeend`, which the queue
  and the decision lookup both exclude.) For the same reason the review page SHOWS the stored
  note but never pre-fills the box with it.

- **The notification wording falls back at READ time, in `notify_applicant()`.** All six settings
  ship empty and a `settings.php` default cannot reach an existing site:
  `admin_apply_default_settings(NULL, true)` runs only from `install_core()` and skips any setting
  whose `get_setting()` is not null. The subject and the body fall back independently, and they
  want **opposite spellings** of the course name — the body is HTML and goes through
  `update_mail_content()`, which escapes what it substitutes; the subject is not HTML and is
  escaped again by the message sink, so it takes the plain spelling.

- **Every notice is queued, and its task decides again whether there is anything to tell.**
  `apply()` queues `notify_application`, `wait_enrolment()` and `cancel_enrolment()` queue
  `notify_decision` and `complete_approval()` queues `notify_approval`: a message per decider or per
  applicant was sent inside the submission locks or the decision loop. A task holds ids and reads the
  rest from the durable record, stays silent when the application was decided, withdrawn or erased
  meanwhile, and composes each message under `in_language_of()` its reader (a task's own language is
  the site's), dates in the reader's time zone. A test that reads a notice runs the task first
  (`tests/fixtures/sends_notices.php`; it leaves the administrator logged in). Gates `NQ1`-`NQ7`.
  A new application is fanned out: the first `notify_application` queues one per recipient, so a notice
  that fails is retried alone. The two decision tasks carry `message_digest()`, because core takes a
  running task for an equal one just queued: a corrected message has a task of its own, and a task whose
  digest is no longer the record's stays silent. An empty box over an application already deferred
  corrects the note and leaves the message, which may not have been sent. Gates `NM1`-`NM6`.

- **An application is decided under its own lock (`enrol_apply_decision`), on the row read once the
  lock is held.** `pending_one_at_a_time()` is the one loop of the three decision methods; an
  application another request is deciding is skipped and not counted. Core's own pages take no such
  lock, and `update_user_enrol()` returns in silence when the row is gone, so `activate()` and
  `wait_enrolment()` read the enrolment again before giving or recording anything, and `activate()`
  returns whether it did. Gates `QL1`-`QL5`. The busy ones are `get_busy_enrolment_ids()`, told apart by
  `decision::outcome()` and the bulk operations; after one lock did not come the object waits for no
  other, so a batch with the lock store down waits once (`NM7`-`NM10`).

- **`?userenrol=` is a page, not a narrower queue, and it is tested before `id=` for that
  reason.** It used to render the queue's table filtered to one row, bulk bar and all,
  and it required the capability in the applicant's own USER context and nowhere else — which
  made it a mentor's page by accident. Measured on both branches: a teacher holding
  `enrol/apply:manageapplications` in the course an application was made to fails that check, so
  opening one application threw at them. The gate is now
  `\enrol_apply\local\queue::require_review_access()`, which applies the plugin's own
  `can_view_application()`: `can_manage_application()` — the same predicate every decision
  applies to every row — plus the holders of `enrol/apply:viewapplications` in scope (S5). So the
  people who may look at an application are the deciders plus the viewers the same group
  narrowing admits, and only the first get a decision form: `review_form()` asks
  `can_manage_application()` again, and every decision method asks it per row, so a viewer's
  forged post decides nothing. Nothing new is disclosed: the same reader already sees every one
  of those applications, with the same fields, on the queue. A viewer has no mentor level.

  `require_login($course)` is deliberately still not called on that path. A mentor holds no
  course access at all, which is the whole point of that delegation level.

  **The review form posts the queue's own contract** — `formaction`, a non-empty
  `userenrolments[]`, `sesskey` — so `manage.php`'s handler needs no branch of its own and every
  guard it applies to a queue decision applies here unchanged. Keep that contract if either
  surface is rebuilt.

  **A decision made there does not redirect back to it.** Two of the three decisions leave that
  url reviewing an application which is no longer awaiting one, so landing on "nothing to
  decide" having just decided it reads as a failure. Deferring is the exception and is sent to
  the same place anyway, because one decision landing somewhere else than the other two would
  be stranger than all three landing on the queue.

  **Which queue is chosen by `queue::scope()`, and it answers TWO questions that must never
  disagree** — where a decision sends the operator back to, and which applications the
  previous/next links walk. It is derived from what the operator may open, never from the
  request: `manage.php` tests `userenrol` before `id`, so on the review path `$id` is read into
  a variable and then never authorised and never used. A walk built on it would let a request
  parameter choose which applications are enumerated, and the plan for this navigation said to
  carry the scope exactly that way, on the belief that `manage.php` had already authorised it.

  The three scopes are `can_manage_application()`'s three levels, tried in a different order
  (that method asks system, course, user): the instance queue when the operator may open it, the
  site-wide queue for a system grant, the mentees otherwise — which is what makes every
  application the walk can reach one the operator may decide, **by construction rather than by a
  per-candidate check**. `mod_book`'s skip-the-candidates-that-fail loop is therefore
  deliberately absent; a test per scope holds the property instead.

  **The access test is `can_access_course($course, null, 'enrol/apply:manageapplications', true)`
  and all four arguments are load bearing.** Two separate defects lived here, and the second one
  hid behind a confident sentence about the first.

  Dropping the CAPABILITY: with the bare `can_access_course($course)` that stood here first, a
  mentor enrolled in the course as anything at all satisfied it, was redirected to
  `manage.php?id=` after deciding, and was refused by its `require_capability()` — the decision
  taken and applied, reported as an exception.

  Dropping `$onlyactive`: the three-argument form was then documented as "the pair
  `manage.php?id=` itself demands". **It is not.** `can_access_course()` defaults `$onlyactive`
  to false and reaches `is_enrolled()` with it, so a **suspended or expired** enrolment counts as
  access, while `require_login($course)` refuses both. Measured on 5.1 and 5.2 over five
  operators — active teacher, suspended teacher, expired teacher, category manager, unenrolled
  category teacher — the four-argument form agrees with `require_login()` on every one; the
  three-argument form disagrees on the suspended and the expired one, who kept the capability,
  decided, and were bounced to `/enrol/index.php`. A role assignment survives a suspension, so that
  operator kept the capability; **since the sweep of 2026-11-25 they decide and view nothing either**:
  `can_manage_application()`'s course branch and `can_view_application()`'s viewer branch refuse a
  reader enrolled in the course without access who does not otherwise view it
  (`groupscope::lapsed()`: `is_enrolled(..., false)`, not `is_enrolled(..., true)`, not
  `is_viewing()`), because `manage.php?userenrol=` and core's bulk route call no
  `require_login($course)`, while the report, the notifications and the other doors already refused
  them. Somebody enrolled nowhere (a category role) is not lapsed and keeps deciding; the system and
  mentor levels are untouched. Gates `LP1`-`LP5`, `tests/lapsed_decider_test.php`. `queue::scope()`
  is unchanged: it still sends that operator to no queue.

  **A page or service of a course asks `groupscope::require_in_course()`, never a bare
  `require_capability()` behind `require_login($course)` or `validate_context()`**: a course that
  grants guest access (an enabled guest method with no password) admits a reader whose enrolment
  lapsed as a temporary guest, and the bare read then passes on the course role the enrolment left
  behind. `manage.php?id=` raises `required_capability_exception` itself when the resolver refuses
  (`$listing->allowed`), with no second read. Gates `GA1`-`GA4`. **`can_access_course()` handed a
  capability has the same hole** (it reads the capability bare, then admits through guest access), so
  where no page asked `require_login($course)` the question is `groupscope::enters_with()`: the course
  report's `may_view()` (core's report builder services and `download.php` ask it), the history's link
  to the report and the queue `queue::scope()` returns to. `tests/every_door_test.php` holds that no
  other call hands `can_access_course()` a capability. Gates `GA5`, `XA20`, `XA21`, `HR1`.

  **On every path that does not pass `require_login($course)`, a course capability is read through
  `groupscope::holds_in_course()`**, which is `has_capability()` minus a course-level grant the
  reader's lapsed enrolment left behind (a system-level holder keeps theirs, `system_exempt()`). The
  first version applied the lapse to the two branches alone, and a lapsed teacher who also mentored
  the applicant, admitted by the mentor level, still used the course role downstream: the review page
  sat in the course, offered the role and group choosers, named the groups, showed the history, the
  other enrolments, the capacity and the identity fields, and `confirm_enrolment()` honoured their
  choice. The helper is read by the two branches, `require_review_access()`'s page context,
  `reviewable_in_course()`, `confirm_enrolment()`'s `choosedecision`, the review renderer
  (`decision_controls_context()`, `reads_course_groups()`, `history_context()`,
  `enrolments_context()`, `capacity_context()`, `identity_context()`), the snapshot masking
  (`visible_keys()`'s identity gate), the notices (`group_name_for()`, which the admission's naming now
  goes through too), `groupseats::overfilled_named_to()`, the bulk menu and `process()`, and the
  fields handler's `can_view()`. Behind `require_login($course)` it answers as `has_capability()` for a
  reader admitted by enrolment, so shared code may call it. Gates `LP6`-`LP25`.

  **Nothing reads a course capability bare any more, and `tests/every_door_test.php` says so**
  (`test_every_capability_read_of_a_course_goes_through_the_helper`): every `has_capability()`,
  `has_any_capability()`, `has_all_capabilities()` and `require_capability()` outside the tests is a
  call of the helper or one of the bare reads its `BARE_READS` declares with a reason (the system or a
  user context, the helper's own two, and the two reads whose DIRECTION a lapsed holder must not change:
  `allow_unenrol_user()` narrows holders, `hook_callbacks::refuses_approval()` judges them). The
  earlier version left the reads "behind a helper-gated read" bare, and that argument fails for the
  very reader the helper is for: the exemption is per capability, so a reader holding capability A
  in the system context passes A's gate and then read B through the lapsed course role
  (`moodle/course:viewhiddengroups` in `groupvisibility`, the hidden-field and all-details halves of
  `visible_keys()`, the panel's decider). Core's helpers that read the course themselves are fed the
  plugin's rule too: `groupscope::judging_context()` (the system context for a lapsed reader) for
  `get_identity_fields()` and `get_assignable_roles()`, and `choosable_groups()` keeps only what
  `groupvisibility::visible_ids()` shows of `groups_get_all_groups()`. Gates `GV7`, `GV8`, `CG1`,
  `VK1`, `VK2`, `RD1`, `RJ1`, `RJ2`.
  `test_a_mentor_enrolled_in_the_course_still_walks_their_mentees` and
  `test_a_teacher_whose_own_enrolment_is_suspended_opens_no_queue` pin the two halves.

  **The scope must CONTAIN the application it was derived for**, which is a second property and
  not the same one. `neighbours()` compares the anchor's `(timecreated, ue.id)` against the scoped
  set, so anchored outside it the page offers insertion-point neighbours — a "next" in another
  course, and no link back to the application on screen. The mentee branch used to be taken
  whenever the operator mentored *anybody*, so `scope()` now takes the application and tests
  membership. The first two branches contain it by construction.

  **An operator can legitimately be able to open NO queue**, and that case is reachable rather
  than defensive. The plainest route is the capability held at a course context through a category
  role by somebody not enrolled — **on a visible course**; hiding it is one sufficient condition
  among several, not the mechanism, and an earlier version of this bullet said it was. A teacher
  whose own enrolment is suspended lands here too, and so does a mentor looking at an application
  none of their mentees made. They are sent to `destination::home_page_url()`, because both queues
  would refuse them. `neighbour()`'s empty-mentee early return is that branch's other half:
  `get_in_or_equal()` throws on an empty array, and
  `test_an_application_outside_the_mentees_gives_no_walk_at_all` is what holds it.

  **The group and role choosers are gated on the COURSE capability, which is stricter than the
  page.** A mentor reaches the page through the applicant's user context and holds nothing in
  the course, and `groups_get_all_groups()` applies no capability check of its own — unlike
  `get_assignable_roles()`, which self-gates and would have come back empty for them anyway. So
  without that gate the page listed every group name in a course the reader cannot open. The
  instance's own groups and role still apply to their decision. **Choosing is
  `enrol/apply:choosedecision` (S5), checked in the course on top of that gate**: a course decider
  without it reads `approval_summary_context()` instead — the groups
  `enrol_apply_plugin::default_approval_groups()` returns (the approval's own fallback, so the
  summary and the approval cannot disagree) and the instance's role — and `confirm_enrolment()`
  records an EMPTY choice for them per application, whatever is posted. Empty rather than
  skipped: a re-queued application keeps its earlier approval's `decidedgroups`/`decidedrole`,
  and skipping would let that choice be applied again by somebody who may not choose. Gates
  `SC32`-`SC37`.

  **A choice covers only the groups its decider may choose, and the method's other groups are
  kept on top of it.** `confirm_enrolment()` adds `default_approval_groups()` minus
  `choosable_groups()` to a NON-EMPTY allowlisted choice, so a moderator narrowed by separate
  groups (or a reader who cannot see a hidden group) neither adds nor removes a group they cannot
  choose; for a decider who may choose every group the set is empty. An empty choice stays empty,
  so it still means "the method's defaults, whole" (`chosen_groups()` reads it as null). The review
  page ticks the choosable part of the route, names the kept groups after the ticked ones in its
  sentence (`enrol_apply/review` does the same from `outcome-kept`), and says under the cards that
  they stay. Gates `KG1`-`KG5`, `RP7`; `tests/behat/review_moderator.feature` holds the script.

- **The review page's profile snapshot is read frozen, and NOTHING IN THE SNAPSHOT PANEL reads the live
  profile.** It comes from `submission::read_snapshot()` and never from `diff::compute()`, which
  re-resolves the field set from the LIVE instance and re-classifies it against the current user
  — so a field the teacher has since stopped asking for silently vanishes from a record of what
  was submitted. The snapshot's own stored labels are used for the same reason.

  **The live read is a security boundary, and the first version of this panel got it wrong.** It
  showed "what the profile says now" beside each row by handing the stored key to
  `fields::current_value()`. That key comes out of `enrol_apply_answer`, whose rows
  `restore_enrol_apply_plugin` writes **verbatim from a foreign archive** (or from the JSON
  envelope an archive older than that table carries), and `current_value()`
  dereferences whatever `{user}` column an `s_` key names with no allowlist — the `DENY` list
  that keeps `s_password`, `s_secret`, `s_email` and `s_idnumber` out of this plugin governs the
  WRITE path only. Measured on m502 with a crafted envelope: the panel rendered the applicant's
  **password hash**. The `c_<id>` branch reads `{user_info_data}` directly, past every
  `PROFILE_VISIBLE_*` gate core applies on its own profile page. And the masking above does not
  help: `visible_keys()` returns `ALL_FIELDS` whenever the reader holds
  `moodle/user:viewalldetails` and nothing is excepted (it excepts the identity columns
  `showuseridentity` does not name, `hiddenuserfields` without the override and hidden custom
  fields), so for a teacher or manager on a permissive site the key filter is skipped entirely and
  nothing has been "judged visible" at all — which is exactly what the comment justifying the read
  claimed. A test whose tile must show an identity column (department, institution, ...) has to
  name it in `showuseridentity` first. The Report Builder surface never reads the live profile
  either; that is now true of both doors onto this record.

  Masking is `reportbuilder\local\formatters\submission::visible_keys(context_course::instance(...))`,
  the report's own rule, so the two surfaces cannot disagree. **It costs a mentor the identity
  fields** — they hold nothing in the course — which is the stricter reading of a real question
  rather than an obviously right answer. Withheld rows are dropped whether or not they hold a
  value: a marker appearing only where there is data is a presence oracle. The masking governs
  the PANEL, not the page: the applicant's card beside it DOES read the live profile, through
  `\core_user\fields::get_identity_fields()` and `for_identity()->get_sql()`, for the fields the
  site named and this reader may see (the e-mail address included; see "One identity rule"
  below). That read is gated by core's own helper and never takes a stored snapshot key, which is
  the distinction: what was fixed was handing an archive-controlled key to a live column with no
  allowlist, not the idea of reading a profile at all. The tiles' "required" flag is the same
  distinction from the other side: it is read live, from the instance's CURRENT definitions keyed
  by the stored key (`renderer::required_keys()`: the profile fields' per-instance flag, each
  question's configdata), because it is metadata and never dereferences a value. Gates
  `RQ1`-`RQ3`.

  **Field keys are `s_<column>` and `c_<id>`, not `standard:<column>`.** Build them with
  `fields::standard_key()`. A hand-written prefix fails two ways at once and neither is loud:
  the masking list matches nothing, so under a restricted reader **the row silently vanishes**,
  and under an `ALL_FIELDS` reader it renders while any live lookup for that key returns nothing.
  An earlier version of this bullet said "the row still renders" of both, which is wrong in the
  reassuring direction.

- **The previous/next walk is SQL, one `LIMIT 1` per direction, and it is pinned in order and in
  set.** `queue::neighbours()` runs the queue's own predicate plus the scope clauses with a
  strict comparison against `(timecreated, ue.id)` — the unique final key #33 put on the
  listing's ORDER BY, needed here for the same reason and needed *more*: without it "later than
  this timestamp" cannot move within a tied group at all, and `enrol_user()` stamps whole
  seconds, so a cohort admitted by one script is one tied group. Measured on the live 5.2 site,
  three pending applications already share a timestamp and the walk steps through all three.

  **`:t` twice is `duplicateparaminsql`.** The comparison needs the timestamp in two places, so
  it binds two NAMES to one value; `fix_sql_params()` counts occurrences.

  **The walk does NOT honour the operator's own sort, and that is a decision.** It stays pinned to
  `(timecreated, ue.id)` whatever heading was clicked. That sort lives in
  `$SESSION->flextable['enrol_apply_manage_table']`, **not** in a user preference (that key is
  `\enrol_apply\table\applications::UNIQUEID`, kept verbatim through the move to that class so no
  operator's stored sort was discarded): `flexible_table::$persistent` defaults to false on both
  branches and this table never calls `is_persistent(true)`. Honouring it would make the page
  depend on session state it does not render, so a bookmarked or emailed review link would change
  its neighbours because of a heading clicked days earlier — invisible, which is the failure mode
  this repo treats as the defect. Not honouring it fails visibly instead, because each link names
  the applicant it leads to. There is no initials filter to honour: the table overrides
  `get_sql_where()` and `initialbars()` (see "The queue has no initials filter" below).

  **Test the walk against the LISTING, not against a hand-written expectation.**
  `test_the_walk_visits_exactly_what_the_queue_lists_and_in_its_order` walks from one row to both
  ends and compares with the queue table's own rows. Sharing code between the two
  would only make them agree on whatever that code said; this asserts the behaviour, so a scope
  clause, a join or an order that drifts on either side reddens it.

- **Copying core markup copies its class names, not their meaning.** The navigation is shaped on
  `mod_book`'s, and `btn-previous`/`btn-next` are defined **nowhere in core** — only in
  `mod/book/styles.css` under `.path-mod-book` (measured: zero occurrences in Boost's compiled
  sheet). On another page they style nothing while reading as though they carried mod_book's
  behaviour, so they are deliberately not used here. What they carry *there* is the one rule that
  matters: **a right-to-left flip for the chevrons, which core does not apply to any icon but
  `fa-question`.** `core_rtlcss` mirrors the layout, so "previous" correctly moves to the right
  edge in an RTL language while its arrow keeps pointing left — the arrow ends up meaning the
  opposite of the link. This plugin's `styles.css` carries that rule on its own wrapper class.
  Nothing here renders CSS, so it is verified by reading the cascade, like the sticky-footer
  polyfill, and says so.

- **`renderer_base::render()` resolves a `templatable` from its CLASS NAME**, so a
  `render_<class>()` method on the plugin renderer is not what makes the template render.
  Measured: renaming `render_application_navigation()` under the whole suite reddened **nothing**
  — `plugin_renderer_base::render()` finds no method, falls through to `$this->output->render()`,
  and core guesses `enrol_apply/application_navigation` from the namespace and class. The method
  was deleted rather than kept with a corrected comment: its only claim was one no test here
  could hold. What IS load bearing is the class-name-to-template-name coupling — renaming the
  template errors both rendering tests, which is the mutation that replaced the one that held
  nothing.

- **TWO capacity numbers, both in `\enrol_apply\local\capacity`, and confusing them is the
  standing hazard.** `applicant_limit`/`applicants`/`applications_closed` read `customint3` and
  count **every** non-expired row — pending, deferred and approved — because each of those people
  is in the pipeline. `places`/`places_taken`/`places_full` read `customint4` and count **ACTIVE**
  rows only. The gap between them is overbooking, which is the point: approval is discretionary,
  so a method sensibly accepts thirty applications for ten places.

  The two counts are written out separately, with their own full parameter arrays, on purpose. A
  single method taking a status flag is how they get composed — and `fix_sql_params()` tolerates
  surplus named parameters, so a half-refactor sharing one array between them runs clean and
  reddens nothing. `capacity::states()`, the batched `state()` the queues that span courses read, is
  the same two predicates again, each grouped by the method in a statement of its own: change
  `places_taken()` or `applicants()` and it changes with them (gates `QW14`, `QW15`).

  **`places_full()` blocks nothing.** It is advisory by decision: the manager is warned and
  decides, because a hard block would contradict the plugin's premise and would have to be
  reproduced on three routes, the per-row icon having no channel to explain a refusal at all. So
  `places_taken()` above `places()` is an ordinary state, not corruption — a restore or a lowered
  setting produces it directly, and the class must report it rather than clamp.

  **The warning is emitted where somebody is standing, never from `complete_approval()`**, which
  runs TWICE for a queue approval while `\core\notification::add()` does not deduplicate: a batch
  of ten would warn twenty times. It lives in
  `manage.php` before the redirect, and on the queue itself — the latter rendered **outside** the
  decision form and gated on nothing about the rows, because an instance at its applicant limit
  has an EMPTY queue, which is exactly when the manager needs to be told why.

  **A deferred row counts against the applicant cap for ever, and the remedy is DATA rather than
  the predicate.** `applicants()` has no status clause, `wait_enrolment()` writes `timeend = 0` so
  no arm of `process_expirations()` reaches the row, and `get_unenrolself_link()` demands
  `ENROL_USER_ACTIVE` so the applicant cannot withdraw. `capacity::deferred()` makes the number
  visible — on the review page's capacity panel and in the queue's applications-closed notice —
  and cancelling those rows is what frees the room. **Excluding them from `applicants()` is
  forbidden**: it changes what `is_full()` ANSWERS for the three plugins that reach it through
  `is_callable()`, and gate `AC` proves only that the method still delegates.

  `deferred()` needs a `require_once` of this plugin's `lib.php` inside the method, because
  `ENROL_APPLY_USER_WAIT` lives there and `classes/local/` is autoloaded while `lib.php` is not.
  Without it the method is a **fatal on first call**, not a wrong answer. Inside the method rather
  than at file scope, which is where the report formatter and the bulk operation already put the
  identical line: a require at file scope would drag in the `MOODLE_INTERNAL` guard the file
  correctly does without.

  **`enrol_apply_plugin::is_full()` keeps its name and fronts the APPLICANT question.** Renaming
  it breaks `local_dimensions`, `local_unlistedcourses` and a site theme
  silently, since `is_callable()` would simply start returning false and each would fall back to
  its own unfiltered count.

  **The lang key changed but the config key did not.** `maxenrolled` → `maxapplicants` with a
  `lang/en/deprecated.txt` entry, because the string's *meaning* changed and a site that
  customised the old wrong label would otherwise keep it. `enrol_apply/maxenrolled` stays: a
  config key is data, and renaming it silently resets every site's configured limit.

- **Neither number is the queue predicate.** This is the most damaging confusion available in this plugin, so read it before
  touching either. `queue::awaiting_decision_where()` is `status != active AND not expired`: it
  answers *which applications still need deciding*. Capacity asks *which enrolments still hold a
  place*, and an approved, **active** learner holds one — exactly what the queue's status clause
  throws away. Borrowing that predicate, or indexing into the array it returns to lift the
  `timeend` half out, makes the cap exceedable by the number of approvals.

  And it fails **silently**: `fix_sql_params()` tolerates surplus named parameters
  (`lib/dml/moodle_database.php`, "there might be more params than needed"), so a half-refactor
  that passes the whole parameter array with only one clause runs clean and reddens nothing.
  `test_every_state_of_an_application_holds_a_place` is what catches it — the pending and
  waiting-list rows in that test pass either way, and only the ACTIVE one tells the two apart.

  It is also **not** core's access predicate. `enrol_get_all_users_courses()` and friends pair
  the expiry test with `timestart < :now`, and copying that half would free the place of somebody
  enrolled with a future start date. The line is *"will this row ever grant access again?"* —
  expired: no; not started yet: yes.

  **Why it excludes expired rows at all** is the ratchet: the plugin ships
  `expiredaction = ENROL_EXT_REMOVED_KEEP`, whose arm of `process_expirations()` is literally
  `// ENROL_EXT_REMOVED_KEEP means no changes.`, so an expired row survives for ever. Counted, it
  closed a course's applications permanently with an empty queue and nothing able to explain it.
  The cost is a deliberate divergence from core's own unfiltered `Users` column
  (`enrol/instances.php`) and from `enrol_self`'s cap — documented rather than hidden, because a
  teacher comparing the two screens will notice.

  **`applicant_limit()` and `places()` must stay `> 0`, not `!== 0`.** The instance form and the
  two site defaults refuse a negative (gates `F3C`–`F3F`), but `restore_instance()` passes an
  archived value through, and a negative would otherwise mean "permanently full" rather than
  "uncapped". Gate `Z`.

  **Three plugins outside this repo consumed the old inline count** — `local_dimensions`,
  `local_unlistedcourses` and a site theme — and all three now delegate here
  through `is_callable([$plugin, 'is_full'])`, keeping the unfiltered count as the fallback
  because that is what an older `enrol_apply` build genuinely means. Their own tests seat
  occupants with `timeend = 0`, so they stayed green through the divergence and nothing in any
  pipeline reported it. If this predicate changes again, they change with it.

- **Deferring clears the expiry, and the literal `0` is load bearing twice.**
  `update_user_enrol()` gates each date on `isset()`, so `null` means "leave it alone" and there
  is no other spelling. A row reaching `wait_enrolment()` can still carry a FUTURE `timeend` —
  core's "Edit enrolment" screen can suspend an enrolment part way through its period, and a
  restore copies an archived one — and deferred with it, the row is stranded once that date
  passes: core's SUSPEND arms filter `status = active`, which it fails, the UNENROL arm deletes
  it, and the queue excludes it by that same `timeend`, so no listing offers it. A PAST `timeend`
  no longer reaches the method at all: the decision lookup refuses it (see "The decision methods
  read the QUEUE's predicate" below). Gate `AA`.

  It must be the **integer** `0`: core's `communication/classes/hook_listener.php` compares
  `timeend !== 0`, and `'0' !== 0` is true, so a string would drop the applicant out of the
  course communication room on any site running that subsystem.

  `wait_enrolment()` also sets `$userenrolment->timeend = 0` in memory, because the row was read
  before the update and `update_mail_content()` substitutes `{timeend}` for every message type —
  without it the wait mail announces the date that was just cleared. Both live templates are
  empty, so that one is a trap rather than a live defect, and `AB` in `gates.conf` holds it.

- **One SQL definition of "awaiting a decision", in `queue::awaiting_decision_where()`** — read
  by the approval queue's listing, the review lookup, the previous/next walk,
  `queue::other_applications()`, the retention sweep and the decision methods' own lookup,
  `get_pending_user_enrolment()`. It used to be written out in each of them, which is how the
  participants-page bulk decisions came to act on rows the queue excludes: two copies of a
  filter that is also a correctness boundary drift, and the one that drifted was the newer.
  Deleting the `timeend` half of it now reddens a test of the queue AND a test of the review
  lookup, which is the property the extraction buys.

  There is exactly one deliberate second expression of the rule and it is not SQL:
  `queue::is_awaiting_decision()` applies it to `{user_enrolments}` rows that are already loaded
  where no query of this plugin's can run — the selection core's participants page gives a bulk
  decision, the one row behind each of that page's action icons, and the live enrolment the
  report's outcome column describes from a display callback. It sits next to the SQL rather than
  in `classes/bulk/`, where it used to live, because a second reader would otherwise have made it
  a second copy. Keep those two in step by hand; there is no third.

- **A stale review link is the ordinary case, not the edge one.** An application is decided
  exactly once and the url that reviewed it outlives the decision. `queue::application()`
  returns null for a decided application, a deleted enrolment and an id that never existed
  alike, and the page says one thing for all three — verified live on 5.2, where the two
  reachable cases render byte-identical pages. Before this, a deleted enrolment raised a raw
  `dml_missing_record_exception` and a decided one rendered an empty queue with no explanation
  at all.

  **Be careful what that merge is claimed to buy, because an earlier draft of this bullet
  claimed too much and three reviewers then argued the claim was fine.** It does NOT make the
  page silent about whether an id names a live application. Measured on 5.2 as a logged-in user
  with no claim on the course: `?userenrol=<nothing there>` renders the "no application" page
  with HTTP 200, while `?userenrol=<a pending one>` is refused by `require_review_access()` and
  comes back 500. So the page still answers "is user enrolment N a pending application?" — as
  every Moodle page that refuses by capability answers the same question about its own object,
  and the refusal names neither the applicant nor the course. What the merge buys is that
  nobody, entitled or not, can tell a decided application from a deleted one.

- **Authorisation is per row, not per page.** `manage.php` decides which scope you may
  open; `can_manage_application()` in `lib.php` re-checks every single user enrolment
  before acting on it. Three delegation levels are accepted — system, course, and the
  applicant's own **user context**, which is what lets a mentor approve for the users
  they mentor. Keep the per-row check even when the page-level check looks sufficient:
  the bulk form posts a list of arbitrary ids. **Nobody decides their own application**, at any
  level, except a site administrator: `queue::is_own_application()` is the one definition,
  `can_manage_application()` refuses it first (so every decision method, the bulk path and the
  edit-enrolment hook inherit it), the queue's table draws no selection box on that row and labels
  it, the review page says why it offers no form, and the bulk form counts it with the rows outside
  the reader's groups. A key admission is the applicant's own activation and is not a decision:
  see `approvalwrite::own()` below. Gates `XA17`-`XA19`.

- **Separate groups narrow the COURSE grant, in one helper, and nothing else.**
  `\enrol_apply\local\groupscope` is core's participants-page rule: `SEPARATEGROUPS` without
  `moodle/site:accessallgroups` in the course narrows a decider to the applications whose newest
  record's `keygroupid` is one of their groups (`member_groups()`, core's visibility clause for an
  explicit reader); keyless ones reach only who sees every group. A system-level grant and the
  mentor level are never narrowed, so `can_manage_application()` (which takes the user enrolment
  id for that reason) applies it to its course branch alone. Every reader goes through it: the
  listing and `scope_total()` (`scope_where()`), `queue::listing_scope()`'s `groups` (derived from
  the course and `$USER`, never from the request, the AJAX refresh included), `queue::scope()`
  (instance branch only when the application is in the decider's groups, so the anchor stays in
  the walk), `neighbour()`, `require_review_access()`'s page context, the choosers and the
  `confirm_enrolment()` allowlist (`choosable_groups()`), the notice (judged per recipient) and
  the icon. The bulk menu inherits the per-row check. `hook_callbacks::refuses_approval()` throws
  from `before_user_enrolment_updated` before `update_user_enrol()` writes (core catches nothing
  there), judging only holders of `enrol/apply:manage`, by `can_manage_application()` itself: a
  script runs as the admin or nobody, and the plugin's own `activate()` is not judged at all. `allow_unenrol_user()` closes core's unenrol route (screen,
  participants icon, AJAX) the same way: false for a pending application outside the groups of a
  holder of `enrol/apply:unenrol`; active enrolments stay core's. `groupscope::where()` and `application_group()` must agree on
  "newest record"; `test_the_sql_and_the_per_row_check_agree` holds it. Nothing is memoised:
  PHPUnit resets id sequences, so a static would leak answers between tests. Gates `SC1`-`SC31`.

  **The system exemption reads the capability being exercised** (`narrowed_to()`'s third
  argument: `DECIDE`, `VIEW`, `REPORT`), so a site-wide viewer is not a site-wide decider. It is
  `groupscope::system_exempt()`, which also withholds it from the current user while they have
  switched role in the course: core judges a switched user by that role in the course alone, and a
  site administrator is exempt at system level whatever they switched to. A switched site
  administrator also skips the mentor level in `can_manage_application()`, which they would pass
  as an administrator because the applicant's user context is outside the switch; that half is
  this plugin's preview rule, not core's, and a mentor who is not an administrator keeps the grant
  of their own role there, as in core. The site-wide queues (`listing_scope()` and `scope()` with
  no instance) span courses and so are not narrowed by a switch made in one of them: a switched
  administrator lists that course's rows there and is refused them row by row (gates
  `SW1`-`SW6`). The
  queue picks it with `reader_capability()` (deciding where the reader may decide in the course,
  viewing otherwise) in `listing_scope()`, `scope()` and `require_review_access()` alike, so a
  decider narrowed in the course who also views site-wide lists their groups on the instance queue
  and walks the rest on the site-wide one, read-only. `listing_scope()` carries `candecide`: false
  for a viewer, whose table drops the selection column and whose page drops the form, the controls
  and the sticky footer (S5). The course report narrows a narrowed `viewreports` holder with
  `record_where()` (S8): key group OR a group the approval joined, matched as
  `','||COALESCE(joinedgroups, decidedgroups, '')||','` LIKE `'%,id,%'` (one placeholder per group,
  so 1 never matches 11), judged per record rather than per newest record because every record is
  a report row. `joinedgroups` (V5) is what the memberships stamped with the method are after
  `complete_approval()`, read back rather than taken from one pass's `groups_add_member()` so the
  two passes agree; NULL is "not known", and only there is the decider's choice read. The report's
  group filter (`reportbuilder/local/filters/group.php`) is `record_where()` for one offered group,
  so the two cannot disagree. Gates `JG1`-`JG22`. The custom-report datasource is
  deliberately not narrowed (audiences govern it). Gates `SC38`-`SC52`. **Known and accepted:** that
  datasource shows the applicant's comment and the decision note to a custom report's audience with
  no per-course check; the report's author chooses the audience, as for every core datasource.

  **The queue's group column and filter (V2) read the same "newest record" and add to the scope,
  never replace it.** The column joins the newest record's key group (the NOT EXISTS shape of
  `where()`) and judges visibility for the whole page in `groupvisibility::visible_ids()`, which
  must stay clause for clause with `visible_to()` (`test_the_batch_agrees_with_the_single_answer`).
  The filter (`\enrol_apply\local\groupfilter`) is an extra AND after `scope_where()`, and its
  value is cleaned against `offered()` for this reader before it reaches SQL: a narrowed reader is
  offered their own groups only, never `none` or `mine`. `none` is "no newest record naming a group
  that exists", so a deleted group's application lands there and every row is reached by exactly
  one value. **The visible-groups default lives in `request_filters()`, not in the table**: the
  table never defaults, so an AJAX refresh sends what the control holds, and `group=all` is the
  explicit every-group that the base url, the chip's remove link and clear-all write wherever a
  default exists (a url without `group=` would bring it back). **The previous/next walk is not
  narrowed by the group filter**, like every other operator filter: the review url carries only
  `userenrol`, and the walk is the scope, which is all the filter can narrow. The deferred tile is
  `scope_deferred()`, over `scope_where()`, so it agrees with "awaiting decision" beside it.
  Gates `QG1`-`QG27`.

- **"The application's group" is the key's group or the chosen one, never both (G5, C-D4).**
  `groupscope::application_group()` (per row) and `application_group_sql()` (SQL) read the newest
  record's `keygroupid` when its `keyoutcome` is not none, else its `chosengroupid`; every bullet
  below that says "the newest record's key group" means this now, for the listing, the filters,
  the walk, the per-row check, the report's narrowing and the notice recipients. A test fixture
  that files an applicant under a group by `keygroupid` alone (no outcome) files them under no group.
  `submission::chosen_group_of()` answers null beside any key route, so the chip and the approval
  agree with the routing. The review page's "Already in this course" panel is gated on core's
  `moodle/course:enrolreview` and, for a narrowed reader, shows of this plugin's methods only what
  `record_where()` shows them.

- **Two narrowing rules came with the moderator recruitment method (G3, `docs/design/applicant-group-choice.md`
  C-D20, C-D28), and both live in `groupscope` alone.** A membership stamped `enrol_apply` narrows a
  decider only when the role assignment the same instance (itemid) gave them is of a deciding role
  (`\enrol_apply\local\decidingrole`, the role's capability as core resolves it in the course,
  overrides and prohibits included): a student-and-moderator decides only for the groups they
  moderate. And a method whose "Who decides" is all groups (`instanceoptions` deciders) is seen by
  no narrowed reader: `decided_by_groups_where()` is the SQL half, `decided_by_all_groups()` the
  per-row half, applied in `where()`, `record_where()`, `allows()`, `allows_group()` and
  `choosable_groups()`. **The filters use `group_where()` / `record_group_where()`, the group-only
  predicates**, so a reader who sees every group still filters such a method's rows by group:
  never swap one for the other. The lock beside them is `allow_apply()`'s: a learner method refuses
  whoever holds an application or an active enrolment through a deciding method of the course,
  and `submit_application()` takes `enrol_apply_course` on `<courseid>_<userid>` after the method's
  lock, in that order.

- **The mentee path is Moodle's mentor pattern, not groups.** With no `id` and no
  `userenrol`, the queue falls back to the users the current user holds a role assignment
  over *in those users' own contexts* — the same enumeration core uses in
  `blocks/mentees/block_mentees.php`. It has nothing to do with course groups, and the
  separate-groups narrowing (bullet above) never applies to it. That branch deliberately skips the
  system-level `require_capability` when it finds mentees; the table is then filtered to
  exactly those user ids. Do not "simplify" the skip away without also re-scoping the
  table, or you turn a mentor view into a site-wide one.
  The listing and the authorisation must stay in agreement: `can_manage_application()`
  authorises on the user-context capability, so the listing enumerates the same thing.
  The earlier cohort-based enumeration broke that agreement in both directions — it
  scanned every cohort peer on each request, and it hid mentees who shared no cohort even
  though the mentor could approve them by id.
  A mentor, like any system-level decider without `moodle/site:config`, reaches that queue by its
  url only: core includes an enrol plugin's `settings.php` for site administrators alone
  (`core\plugininfo\enrol::load_settings()`), so the Site administration node never exists for
  them (`tests/settings_test.php`, gates `F3A`/`F3B`).

- **Group membership follows approval, not application**, and is written with
  `groups_add_member($groupid, $userid, 'enrol_apply', $instance->id)`. The component
  argument is what lets core's `unenrol_user()` clean the membership up again
  (`lib/enrollib.php`, the block that deletes `groups_members` rows by component and
  itemid). Dropping it leaves memberships behind whenever the user has another
  enrolment in the course.

- **The ROLE follows approval too, and it is stamped even though `roles_protected()` is false.**
  `apply()` enrols with no role; `complete_approval()` assigns one, reading the decider's choice
  off the durable record and falling back to `$instance->roleid`. Three things about that pairing
  were measured on both branches and none of them is obvious:

  **The stamp is what makes core clean up.** `unenrol_user()` unassigns by component and itemid
  unconditionally, and `process_expirations()` has the same line ("remove all roles that belong
  to this instance and user"). Only `process_expirations()` guesses — `unenrol_user()` never
  reads `$instance->roleid` at all, and a bare assignment survives it for a different reason:
  the blanket sweep runs only when this was the user's last enrolment in the course. Where core
  does guess, it guesses `$instance->roleid` —
  and once a decider can choose a *different* role that guess is wrong by construction. Measured
  on m502, with an unrelated manual enrolment in the same course so this was not the applicant's
  last one: a Teacher chosen against an instance defaulting to Student **survived** the sweep
  under `expiredaction` of both unenrol and suspendnoroles when the assignment was bare, and was
  removed correctly under both when it was stamped.

  **`roles_protected()` staying false is what keeps it removable by hand**, and the reason
  recorded in the slice I handoff for not stamping — "Moodle's UI refuses to remove a role
  assignment owned by a component" — is **false for this plugin**. The refusal in
  `user/classes/output/user_roles_editable.php` (byte-identical on 5.1 and 5.2) is gated on the
  owning plugin's `roles_protected()`, so with it false the participants page removes a stamped
  `enrol_apply` assignment like any other. The one screen that does not is
  `admin/roles/assign.php`, which by design touches only `component = ''` rows.

  **`role_assign()` is idempotent on the whole tuple, component and itemid included.** Two passes
  computing the same role produce one row, which is what makes `complete_approval()` running
  twice safe. Two passes computing *different* roles produce two, which is why the role is read
  off the record rather than passed as an argument — and unlike the groups, nothing afterwards
  can tell which of the two this plugin meant.

  **`role_assign(0, ...)` throws**; it does not quietly do nothing. An instance can carry
  `roleid = 0` — the column is nullable with a default of 0, and a restore writes 0 whenever the
  archived role maps to nothing the restoring user may assign — so `assign_decided_role()` skips
  explicitly. Until this change `enrol_user()`'s own `if ($roleid)` was what swallowed it.

  **The stamp also has to be restored, and forgetting that lost the role in silence.** Core hands
  any `{role_assignments}` row whose component starts with `enrol_` to
  `enrol_plugin::restore_role_assignment()` (`restore_stepslib.php:2370`, in
  `restore_ras_and_caps_structure_step::process_assignment()`, the same line on both branches),
  whose base implementation is empty. That branch has **no fallback and writes no
  backup log line** — the generic-component branch beside it does both — so between the commit
  that stamped the assignment and the one that added the override, every restore and every course
  copy gave the applicant an ACTIVE enrolment and no role. Measured on 5.1 and 5.2 with three
  controls in one restore: a bare manual assignment, a bare assignment of the pre-stamp shape and
  an `enrol_self` one all survived, and only the apply row vanished. This is the identical
  mechanism `restore_group_member()` already documents for memberships; the role half was simply
  missed. `enrol_flatfile` is the precedent for the pairing — it stamps, its `roles_protected()`
  is false, and it overrides.

  **`role_assign()` performs no assignability check at all**, so the `get_assignable_roles()`
  allowlist in `confirm_enrolment()` is the only thing between a posted `roleid` and a role
  assignment. Compare with `array_key_exists`, never `in_array`: the values are localised names.
  The *fallback* is deliberately not allowlisted — it is what every application has been given
  since the plugin was written, and filtering it would silently stop an instance configured with
  a role its teacher may not assign from granting anything.

- **`confirm_enrolment()` is not the only way an application becomes active.** Core's
  participants page offers "Edit enrolment", which posts to `enrol/editenrolment.php`;
  that page requires only `enrol/apply:manage` and drives
  `enrol_plugin::update_user_enrol()` directly, so it knows nothing about groups or the
  application row. Two halves, around core's write, keep it the plugin's:

  **The hook judges, and writes nothing.** `hook_callbacks::before_user_enrolment_updated()` reads
  the row as it stands BEFORE the update (core writes after the hook; the hook carries the new
  values) and acts when it is what the queue lists (`queue::is_awaiting_decision()`), or an expired
  one still carrying its applicationinfo row. Not the applicationinfo row alone: an approval deletes
  it, so an approved-then-suspended enrolment, which the queue lists again, would pass unjudged.
  ANY change to such a row is a decision (activating approves it; a past `timeend` drops it from the
  queue and feeds core's expiry sweep), so a holder of `enrol/apply:manage` must pass
  `can_manage_application()`; the dates of an active enrolment stay core's. On a move to active it
  only records the id in `\enrol_apply\local\approvalwrite` (`expect()`). Gates `SC14`-`SC16`,
  `XA10`-`XA13`.

  **The observer completes, after the write.** `observers::user_enrolment_updated()` (core triggers
  the event right after `update_record()`) takes the expectation, re-reads the row and runs
  `complete_approval()` only if it is active. So a failed write, or a listener after this plugin's
  that throws (no transaction anywhere on that path), leaves no role, no group and no decision.
  The hook drops any earlier entry for the enrolment first (`forget()`): an entry no observer
  consumed, from a write that threw or from a test's event sink, must not complete a later date
  edit of the same, now active, enrolment. Gates `XA15`, `XA16`, `EV15`-`EV17`. An event sink (`redirectEvents()`) silences observers, so a
  test of this route under a sink sees no approval at all; read the log store instead
  (`decision_events_test::enable_the_log()`).

  Put any new post-approval side effect in `complete_approval()`, never inline in
  `confirm_enrolment()`, or the two paths drift. `complete_approval()` queues
  `\enrol_apply\task\notify_approval` (`lib.php`), which is reached from both routes; queueing is
  deduplicated on classname, component and custom data, so the two callers cannot produce two
  messages.

- **Two routes into ACTIVE share `activate()`: a decider's `confirm_enrolment()` and a group
  key's admission (`apply_or_admit()`).** Each makes its own authorisation decision and records
  what was decided before calling it; anything that must follow an activation goes in
  `complete_approval()`, never in one caller. `activate()` writes inside `approvalwrite::own()`,
  which the hook reads as "already decided" and judges nobody: that, and never "the actor is the
  applicant", is what lets a key admit an applicant holding `enrol/apply:manage` in the course,
  whom `can_manage_application()` refuses as a self-decision (gates `XA13`, `XA14`). The key is resolved inside `submit_application()`'s
  lock from the database, never from what the form concluded, and resolved again once
  `lock_admission()` holds its locks (which can take seconds); the group page takes none of them, so
  that second read narrows the gap to the write without closing it (gate `SR4`). A ticked
  `withoutkey` wins over
  a posted key (the no-JavaScript transport posts both). Places and seats are checked and the
  admission written under `lock_admission()` (the method, then each group ascending; a method with an
  applicant limit has `submit_application()` take the method's lock first, after the submit and course locks,
  and `lock_admission()` then skips it: the lock is not reentrant, and the cap counts every applicant, which no
  per-user lock orders; under the locks `apply_or_admit()` reads the method again and re-tests the mode and
  `allow_apply()`), because the
  submission lock is per applicant and two key holders racing for one seat both got it without
  them (measured, K0.5 in `docs/design/group-enrolment-key.md`); no PHPUnit gate can hold that, so
  keep both checks inside the locks.

  **The option lives in `customchar1`** (`''` off, `'any'` any course group's key beside the
  review, `'required'` key only, `'review'` key only and every application reviewed, room left
  for a listed subset) because `customint1`/`customint2`
  carry legacy meanings `db/upgradelib.php` still reads. It is off by default and per instance on
  purpose: keys left on groups by an old `enrol_self` setup are inert until a teacher opts in, and
  switching it on silently would turn each of them into an approval bypass. Both it and
  `customchar2` (the key-only managers' notice, `'1'` on) are read strictly, because a restore
  carries them verbatim: an unknown value reads as off. The key itself is never stored here; it
  is core's `{groups}.enrolmentkey`. The form trims what was typed with `trim()`, which strips
  exactly what `passwordunmask` refuses on the group page, so no storable key changes; the
  resolver then compares exactly. `admit()` is one transaction: the record claims an admission
  nobody was told about, so a failed activation must not leave it behind.

  **On a key-only instance every route a valid key cannot finish is a refusal written before
  anything else**: no key, a wrong key, no place, a full group or a lock not obtained returns
  `application_result::refused()` from `apply_or_admit()` with no enrolment, no record and no
  message, and `withoutkey` means nothing there. Gates `KO1`-`KO17`, `KO19`.

  **Three predicates, because "key only" means two things.** `groupkey::mandatory()` (`'required'`
  or `'review'`): without a valid key nothing is submitted, so the card, the two-step form, the
  key block and the door's keyless refusals read it. `groupkey::admits()` (`'any'` or
  `'required'`): a valid key enrols at once, so the admission path reads it.
  `groupkey::required()` (`'required'` alone): nothing ever waits, so only the wording that says
  nobody reviews (details, comment label, the empty-queue sentence, `customchar2`) reads it.
  Picking the wrong one is silent: `'review'` either admits without a decision or tells the
  applicant nobody will read the application. On `'review'` a valid key goes to
  `apply_for_review()`, which refuses on no place or a full group as key-only mode does, takes no
  admission lock (a pending row takes no place and no seat), and records `KEY_FOR_REVIEW`; an
  approval with no recorded group choice then joins the key's group too (`add_instance_groups()`),
  where every other key outcome keeps the instance's list alone. Gates `RV1`-`RV27`.

  **The wrong-key count is read and written under a per-applicant lock held for the whole
  request.** `keyattempts::locked()` takes `enrol_apply_keyattempts` on `<courseid>_<userid>` (keys are course-wide) at
  its first call and keeps it to the end of the request (`release_all()`, a shutdown function), so
  parallel sessions of one account cannot each read a count under the limit; a static registry,
  not the factory, makes later calls of the same request reuse it, because core's factories differ
  on re-entry in one process. A lock not obtained in time reads as locked (fail closed), and
  `record_failure()` then writes nothing. Tests that drive the form call `release_all()` between
  simulated requests and in `tearDown()`, and `tests/fixtures/fake_lock_factory.php` stands in for
  another request holding the lock. Gates `KA4`-`KA8`, `XA3`. **An accepted key gives no tries
  back** (sweep of 2026-11-25): the count only rises inside its window and expires with it. When an
  admission or a key-for-review application cleared it, a holder of one valid key could guess four
  times, be admitted, unenrol through `unenrolself.php`, apply again and guess four more, so the
  limit never bound; `keyattempts::clear()` is gone (gates `TK1`, `TK2`; `KW11`, `RV10` and `XA4`
  retired). **Known and accepted:** the throttle is per account, so many accounts get five tries
  each; a site that fears that keeps keys long. `submission()` reads a
  submission only when the marker equals 1, as formslib does (`XA1`); a posted `withoutkey` gets its
  checkbox for a valid key too (`XA2`).

  **Every group name shown to anybody but the applicant who typed its key goes through
  `groupvisibility::visible_to()`**, which mirrors `groups_get_all_groups()`'s visibility clause for
  an explicit reader (a notice is judged per recipient, not for `$USER`): the review chip, the
  managers' notice, `groupkey::summary()` on the instance form, the seats warning after an approval
  (`groupseats::overfilled_named_to()`, fed only the ids `decision::confirmed_ids()` reports and judged by
  `groupscope::allows_group()`) and the report's `keygroup` column,
  which selects the group's visibility for it and is not sortable. Stock archetypes holding the
  plugin's capabilities all hold `moodle/course:viewhiddengroups`, so its tests use a custom role.
  Gates `GV1`-`GV6`, `GK10`, `GK11`, `KS20`-`KS28`.

- **The key-only form comes in two steps, and the step is derived from the posted key on every
  request, never from a posted step marker.** `application_form::key_step()` builds step 2 only
  for a key that resolves now, with a place and its seats free and no throttle lock; anything else
  is step 1, so no request validates a resolving key against a form missing its required fields.
  Three things about the mechanics were measured (Q0 in `docs/design/group-key-only.md`) and are
  easy to undo:

  **Continue is a no-submit button registered on BOTH steps.** The post that carries a resolving
  key builds step 2; registered on step 1 only, that post reads as a real submission and step 2
  arrives with every required field in error. The modal needs the registration too:
  `core_form/modalform` treats only `input[type=submit][data-no-submit]` as no-submit, and a plain
  submit button inside the form is submitted without its own name.

  **Continue never validates, and the try is counted in `is_validated()`.** Core skips validation
  on a no-submit post, so the key's message is set in `definition_after_data()` and the wrong key
  is counted in the `is_validated()` override, which runs once per request. Counting in
  `definition_after_data()` would cost two tries: on Continue the web service builds the form a
  second time to render it. The override does not read `no_submit_button_pressed()`, whose answer
  formslib caches in a function `static` for the whole process. That same cache is why the tests
  pressing Continue call `settle_the_no_submit_cache()` first, or one of them would fix it at true
  for every later submission in the PHPUnit run.

  **The key is read from the submission only** (`posted_key()`: the web service's form data or
  `$_POST`, and only with this form's `_qf__` marker), never through `optional_param()`, which also
  reads the query string. A link could otherwise build step 2, and so tell a valid key from a wrong
  one, with no submission and no try spent. Gate `KQ4`. In the modal, `amd/src/enrol_page.js`
  hides the footer's submit on step 1 and, on step 2, labels it with the form's own
  `data-enrol-apply-submit` ("Enrol me" where `groupkey::admits()`, "Submit application" in
  `'review'`; the script knows no mode), both read from the form on every `core/modal:bodyRendered`;
  only `tests/behat/key_only.feature` and `key_review.feature` hold that.

- **`enrol_plugin::cron()` is dead.** Core declares it empty and nothing calls it. The
  `expiredaction` setting only works because `classes/task/sync_enrolments.php` calls
  `process_expirations()` on a schedule. If expiry stops working, look at the task, not
  at `lib.php`.

- **Never put a `timeend` on a pending application.** `apply()` enrols with
  `timestart = 0, timeend = 0` on purpose; `confirm_enrolment()` stamps the real period on
  approval. The reason is not tidiness: the `ENROL_EXT_REMOVED_UNENROL` branch of
  `enrol_plugin::process_expirations()` (`lib/enrollib.php`) selects on
  `timeend > 0 AND timeend < now` **with no status filter**, so a pending or waiting-list
  row carrying an expiry gets unenrolled instead of decided. This only became reachable
  once `sync_enrolments` started running, which is why upstream never saw it.
  `tests/lib_test.php::test_pending_application_is_not_reachable_by_the_expiry_sweep`
  pins it.

- **A capability declared at one context level is checked at another.**
  `enrol/apply:manageapplications` is declared `CONTEXT_COURSE` in `db/access.php` but is
  also evaluated against the applicant's user context for the mentor path. That works at
  runtime, but the capability does not appear on the user-context permission screens, so
  the delegation has to be configured through a role whose context levels include user.
  Resolving this properly means either a second capability declared at `CONTEXT_USER` or
  dropping the mentor path; it is an open product decision, not an oversight.

- **Do not cache the mentee list in MUC.** The candidate set is now bounded by actual
  mentor role assignments, so the per-candidate `has_capability()` is cheap and the
  remaining cost is one indexed query per request. Caching it would trade that for a
  correctness problem with no clean invalidation point: the answer depends on role
  assignments, role capabilities and context overrides, and a stale entry keeps a revoked
  mentor approving. `has_capability()` is deliberately kept instead of joining
  `role_capabilities`, because only it honours overrides, prohibits and the admin bypass.

- **The backup classes live in `backup/moodle2/`, not `backup/`.** Core resolves them as
  `<plugin>/backup/moodle2/backup_<type>_<name>_plugin.class.php`
  (`backup/util/plan/backup_structure_step.class.php`). Upstream had them one directory
  up, so they were silently never loaded: no error, no warning, just an `enrolments.xml`
  with no plugin element in it. If plugin data stops appearing in a backup, check the
  path before reading the code.

- **A restored course carries a live approval queue — with comments only if the backup
  had users.** Core restores every `user_enrolments` row through
  `restore_user_enrolment()`, and this plugin passes `$data->status` straight through, so
  `ENROL_USER_SUSPENDED` and `ENROL_APPLY_USER_WAIT` rows come back pending whatever the
  plugin does. The comments are keyed by `user_enrolments.id`, for which core registers no
  mapping, so `restore_user_enrolment()` registers one (`enrol_apply_userenrolment`) that
  `restore_enrol_apply_plugin` then resolves. That works because core writes
  `<user_enrolments>` into the enrol element before `add_plugin_structure()` appends the
  plugin's own data; if that order ever changes, `get_mappingid()` returns false and the
  comment is skipped rather than mis-attached. `tests/backup_test.php` pins the whole
  round trip — and note it needs `MODE_SAMESITE` plus an explicit unzip, because
  `MODE_IMPORT` produces no `enrolments.xml` at all; its one `backup_course()` helper does both.

- **The notification e-mail must not hardcode profile fields.** `icq`, `skype`, `aim`,
  `yahoo` and `msn` were removed from the user table in Moodle 4.0 and reading them cost
  five warnings per notification. The body is built from `fields::submitted_values()`, which
  walks the instance's resolved field set (`fields::resolve()`) and skips anything the form did
  not submit or left empty.

- **The queue's selection is core's `checkbox_toggleall`, and two things about it are not
  obvious.** The header checkbox, every row checkbox and the bulk action share the one group
  named by `\enrol_apply\table\applications::TOGGLE_GROUP`. Targets are matched by PREFIX and the action
  element by an EXACT string, so a mismatch disables nothing and reports nothing — which is why
  `tests/renderer_test.php` asserts the group literal in all three places rather than reading the
  constant.

  **Core never sets the action control's initial state.** `checkbox-toggleall`'s `init()` binds
  two delegated click handlers and nothing else, so a control is live until the first click;
  every core caller closes that by hardcoding `disabled` in the server markup. This plugin does
  not, and `amd/src/manage.js` does it on init instead — the queue is operable without
  JavaScript, and an attribute only JavaScript can clear would remove a working path to buy an
  affordance only JavaScript users see. **That holds only because `styles.css` polyfills the
  footer's visibility.** Core parks a sticky footer at `bottom: calc(<height> * -1)` and slides
  it in by adding `hasstickyfooter` from `theme_boost/sticky-footer.js`, so moving the bar there
  without that rule would paint the queue's only submit control off screen for exactly the
  operator the enabled control was left enabled for. The rule is gated on
  `body:not(.jsenabled)`, which core writes from
  `lib/classes/output/requirements/page_requirements_manager.php`. Nothing in this repository
  renders CSS, so that pair is verified by reading the cascade and not by a test.

  The module has grown since: it counts the selection, narrows the queue as the operator types,
  and after every AJAX refresh redraws what lives outside the refreshed table region (the chips,
  clear-all, the count line and the "Showing" line, which `manage.mustache` keeps in the markup,
  hidden, so there is a node to fill) and strips flexible_table's paging parameters from the
  address bar. It does not call `core_table/dynamic`'s `init()`:
  `flexible_table::get_dynamic_table_html_end()` already requires it for every dynamic table.
  Two things to keep. Core has no `indeterminate` handling anywhere, so the header checkbox has
  no tri-state. And `core/pubsub` has named exports and no default, so
  `import PubSub from 'core/pubsub'` compiles to `_pubsub.default`, which is `undefined`: the
  first subscription to `core/checkbox-toggleall:checkboxToggled` shipped that way past phpcs,
  eslint and grunt, and Behat shows it only as a timeout waiting for JavaScript. The module
  imports `{subscribe}` by name. Nothing but Behat executes this plugin's JavaScript, so anything
  in that module has to be either observable from Behat or not written.

  **The sticky footer is NOT relocated in the DOM**, unlike `core/modal`. Its position is CSS,
  so it is rendered inside `<form id="enrol_apply_manage_form">` and its controls post normally;
  core does the same in `grade/templates/edit_tree.mustache`. Only the ACTION belongs in it — the
  bar is a fixed 80px box whose `.sticky-footer-content` carries `overflow: hidden`, so the
  message textarea and the two choosers stay in the page body. And `sticky_footer::add_classes()` builds
  its concatenation and then assigns over it, so it replaces rather than appends: pass every
  class through the constructor.

- **The participants page offers the same three decisions in bulk, and core gates that route with
  nothing at all.** `user/action_redir.php` contains no `require_login()` and no
  `require_capability()` anywhere in its bulk branch — byte-identical on 5.1 and 5.2, its only
  gates being `confirm_sesskey()` and a check that the plugin is enabled site wide. So
  `get_bulk_operations()` returning an empty array is what *refuses* an operator, not merely what
  hides the menu: core looks the chosen operation up in exactly that array and throws
  `errorwithbulkoperation` when it is absent. The capability is checked at the course context,
  which is deliberately stricter than `can_manage_application()` — a mentor holding it only in an
  applicant's user context is offered nothing here, and `manage.php` is what serves that scope.

  **`process()` re-checks it, and that second check is not the unreachable-guard pattern.** It is
  the gate for any driver other than core's, because the method is public and
  `enrol_bulk_enrolment_operation` declares it abstract with no gate in front of it.
  `test_process_refuses_an_operator_without_the_capability` holds it by calling `process()`
  directly, which is the only way to reach it.

  **The bulk path adds no per-ROW authorisation of its own, and that is the point rather than an
  omission.** It inherits `can_manage_application()` from inside `confirm_enrolment()`,
  `wait_enrolment()` and `cancel_enrolment()` — which is the whole argument for delegating.
  Measured on both branches: through core's dispatch a per-row check could not refuse anything
  anyway, because the menu gate tests the same capability at the same course context that
  `can_manage_application()` reaches second, and the manager is built for that one course. What
  the inherited check does protect is a selection reaching *beyond* the course — and that shape is
  NOT what a forged post produces, which an earlier draft of this paragraph claimed. Core builds
  the manager with the instance filter and `get_users_enrolments()` selects on `ue.enrolid`, so a
  posted id belonging to another course simply does not come back; core warns per dropped user and
  redirects when nothing is left. The cross-course shape reaches `process()` only from a caller
  other than core's driver — which is exactly the standing the second capability check already has,
  and exactly what `test_an_application_in_another_course_is_not_decided` builds, by composing two
  managers by hand.
  The slice plan's `test_bulk_confirm_re_authorises_every_posted_id` was specified against the
  belief that the bulk path needed a check of its own. Written that way it would pass by doing
  nothing.

- **The same page also carries a per-row decision icon, and `get_user_enrolment_actions()` is the
  one extension point here with no precedent for the OVERRIDE.** Measured on 5.1 and 5.2: no enrol
  plugin in core overrides it, and the base implementation is byte-identical on both branches. That
  is a claim about overrides only — **eight** core enrol plugins ship a
  `test_get_user_enrolment_actions()`, so the TEST has ample precedent and
  `enrol/manual/tests/lib_test.php:493` is the shape this plugin's follows. An earlier draft of
  this bullet said "no precedent at all", and the test file repeated it as "core has no PHPUnit
  coverage of this extension point" — written in a session that had already read one of the eight.

  **The link carries no `data-action`, and the reason first written down was false.** It said
  `user/amd/src/status_field.js` claims "exactly three action names" — `editenrolment`, `unenrol`,
  `showdetails` — so any other value is inert. **Two** modules claim names in this markup, because
  the participants table is a `core_table\dynamic` table inside
  `[data-region="core_table/dynamic"]`: `core_table/dynamic` adds a document-level click handler
  matching `a[data-action="hide"]`, `a[data-action="show"]` and `[data-action="showcount"]`
  anywhere inside that region (`lib/table/amd/src/local/dynamic/selectors.js:31-48`, identical on
  both branches). Six values would be hijacked, not three - all three of the second list are
  dispatched with `e.preventDefault()`, `showcount` included - from two lists that can grow
  independently. Carrying none is what makes it an ordinary link. The override appends to
  `parent::get_user_enrolment_actions()`, and `test_the_icon_is_added_to_cores_own_actions` keeps a
  future edit from silently taking core's Edit and Unenrol away from every apply row — note that
  what core builds those from is `allow_manage()` and **`allow_unenrol_user()`**, the latter only
  delegating to this plugin's `allow_unenrol()`.

  **It points at `manage.php?userenrol=` because the icon decides ONE application and `?id=` opens
  the whole queue**, and `docs/design/audit-trail-analysis.md` instructs the opposite because it
  predates the review page's gate. That document says the icon "must point at
  `manage.php?id=<enrolid>` and **not** `?userenrol=`", true of the user-context-only gate a course
  teacher fails and not of `queue::require_review_access()`. What is **not** a reason, though it
  was written down as one, is that an `id=` link "would have to pick an instance": `$ue` carries
  `enrolid`, so it could always have named the right one.

  **Two gates, and the capability one is deliberately not `can_manage_application()`.** It is read
  in the course, exactly as `get_bulk_operations()` reads it, so the icon and the bulk menu answer
  the same question on the same page and a mentor is offered neither; `manage.php` with no
  parameter is what serves that scope. Only `test_a_mentor_is_offered_no_icon_in_the_course` holds
  that — measured, every other test in the file stays green when the gate is widened to
  `can_manage_application()`, because none of the others creates a user-context assignment.

  The status gate is `queue::is_awaiting_decision()`, and its second clause bites only under a
  **non-default** `expiredaction`: the plugin ships `ENROL_EXT_REMOVED_KEEP`, under which
  `process_expirations()` changes nothing and a lapsed enrolment stays ACTIVE, excluded by the
  first clause and rendered by core as "Not current" rather than "Suspended". It also does one
  thing core's column cannot: core pre-sets "Active" and switches on 0 and 1 with no default arm,
  so a waiting-list row gets a green Active badge. **That value is this plugin's own** —
  `ENROL_APPLY_USER_WAIT = 2` extends a column core defines two values for — so it is a collision
  this plugin created, not a defect to report upstream; it is simply not fixable from here.

  **What the icon deliberately does not check is whether the plugin is enabled site wide.** Core's
  own Edit and Unenrol icons render on a disabled plugin's rows here (the manager resolves plugins
  through `get_enrolment_plugins(false)`) and `manage.php` has no enabled check either, so a check
  on the icon alone would hide the way in to a queue that still works.

  **The bulk menu differs, and an earlier version of this sentence named the wrong file for why.**
  It is not that core builds the menu from the enabled-only list — `user/index.php:250` passes
  `false`, meaning *include disabled*, exactly as the icon's manager does. The asymmetry is that
  `action_redir.php:189` resolves the DISPATCH through `get_enrolment_plugins()` with its default
  of enabled-only and throws `errorwithbulkoperation`. So a disabled plugin's menu entries are
  offered and then refuse to work, which is why `get_bulk_operations()` gates on
  `enrol_is_enabled()` and the icon does not: one leads to a queue that still works, the other
  leads to an exception page.

  **`enrol/locallib.php`'s `get_users_for_display()` is dead code** — measured, zero callers on
  either branch — so `user/classes/table/participants.php` is the only live caller of this method
  (`:355` on 5.2, `:347` on 5.1 — do not carry one branch's line number under a claim measured on
  both), and the participants page is the icon's only surface.

  One accessibility limitation is core's and cannot be fixed from here:
  `user/templates/status_field.mustache` hardcodes `role="button"` on every enrol action anchor.
  Core's three really are JS-driven buttons; this one is a genuine navigation link, so it is
  announced as a button and Space does not activate it.

- **Never copy either core precedent's bulk edit operation.** `enrol_manual` and `enrol_self` ship
  the same SQL character for character: a raw `$DB->execute()` UPDATE of `{user_enrolments}` with
  `\core\event\user_enrolment_updated` built by hand. Neither calls `update_user_enrol()`, so
  `\core_enrol\hook\before_user_enrolment_updated` is never dispatched — and that hook is the
  entire out-of-band approval route (see `classes/hook_callbacks.php`). A bulk approval written
  that way flips the status to active and silently skips the role, the group memberships, the
  durable record and the applicant's notification. Every operation in `classes/bulk/` delegates
  instead, and `test_a_bulk_confirmation_runs_the_plugins_own_approval` is what holds it: replacing
  the delegation with a `set_field()` reddens it on the queued task and on the component-stamped
  membership. The delete half of both precedents is safe to copy — it goes through
  `allow_unenrol_user()` and `unenrol_user()`.

- **The decision methods read the QUEUE's predicate, and the half that is easy to miss is
  `timeend`.** The queue pairs `ue.status != :active` with `(ue.timeend = 0 OR ue.timeend
  > :now)`, and only the second clause keeps an expired enrolment out: under an `expiredaction`
  of *suspend*, `process_expirations()` re-suspends an enrolment whose period ran out, so
  somebody approved and enrolled long ago comes back looking exactly like a fresh application.
  That exclusion used to live only in the LISTINGS, so the participants page — a second listing,
  which core owns — and any crafted post reached rows the queue keeps away: a lapsed approval
  could be cancelled (unenrolled), approved again, or deferred back into the queue with its expiry
  cleared. `get_pending_user_enrolment()`, the lookup all three decision methods share, now
  applies `queue::awaiting_decision_where()` and joins `{enrol}` on `e.enrol = 'apply'`, so a
  lapsed approval and another method's enrolment are skipped like any row the operator may not
  act on; the second used to reach the `MUST_EXIST` instance lookup and abort a batch half way.
  Gates `F1B` and `F1A`. The bulk operations' own `awaiting_decision()` filter stays, but only to
  sort rows into the counts below.

- **Counts are taken by re-reading, never by predicting, and there are three of them rather than
  one.** The three decision methods skip a row they will not act on and skip it silently, so the
  only truthful report is of the rows whose state actually moved. One bucket would have to carry
  three unrelated reasons under a sentence naming a single one — "not awaiting a decision" is false
  of an application refused by `can_manage_application()`, and false again of one whose enrolment
  did not move because it was already in the state being asked for. Each counter is computed from
  the set its string describes and nothing else.

  **The queue counts too, and it counts something narrower.** Each decision method RETURNS how
  many of the given applications it reached — found, authorised and written to — and `manage.php`
  reports the rest as left alone. Before that it printed "The selected enrolment applications have
  been updated" for a post that had changed nothing at all. Note that `wait_enrolment()` no longer
  skips an application already deferred: its lookup is `get_pending_user_enrolment()`, the same one
  approval and cancellation use, which is what lets a decider correct the REASON on a deferred
  application (gate `BF`).

- **The bulk form's group chooser and the "outside your groups" count (V4).** The chooser is an
  `autocomplete` (multiple) named `groups`, fed by `local\groupfacts::for_course()` (the same read
  the queue's chooser and the review page use, choosable groups narrowed for a narrowed decider,
  natural order) and `groupfacts::option_text()` (RP-D21), escaped once with `s()` because the
  element renders options through a triple stash. An empty multiple autocomplete posts nothing and
  the operation still passes `groups => []`, which `confirm_enrolment()` reads as an empty choice
  (its gate is `array_key_exists`, so keep passing the key). `decision_operation::outside_groups_count()`
  asks `can_manage_application()` of every awaiting row, the predicate the decision methods apply,
  so the form's notice and the report's `bulkunchanged` counter agree
  (`operations_test::test_the_outside_groups_count_is_what_the_decision_skips`). A moderator in
  separate groups rarely reaches this form (core lists them only members of their own groups, and
  an applicant joins a group on approval): the README sends them to the queue (V-D12).

- **Core's own bulk form cannot be reused, and the one line worth copying from it is invisible.**
  `enrol_bulk_enrolment_change_form` indexes an options array whose only keys are `-1`, `0` and `1`
  by the row's own status with no `isset()` guard (`enrol/bulkchange_forms.php:57-61` and `:84`),
  so every `ENROL_APPLY_USER_WAIT` row raises "Undefined array key 2"; and its labels come out of
  the `enrol_manual` language pack. What must still be copied is the hidden `bulkuser[]` input per
  row. The selected ids reach core from the participants table's checkbox NAMES — `user<id>`,
  scraped with `preg_match('/^user(\d+)$/')` over the whole POST — and those exist only on the
  FIRST post; on the second the ids survive purely because the form re-emits them
  (`enrol/bulkchange_forms.php:81`, read back at `user/action_redir.php:67`). A form that omits
  them submits cleanly and then redirects the operator back with "No users selected", as though
  they had ticked nothing. `test_the_confirmation_form_carries_the_selection_forward` reads them
  back through `optional_param_array()` rather than asserting on the markup alone.

- **A form-based operation that returns false fails silently.** `user/action_redir.php` has no
  `else` on the form branch: a false return falls through and redisplays the form with no message
  at all. Only the form-less branch throws. So a refusal has to push its own
  `\core\notification::error()` — which is also why all three operations return a form rather
  than acting immediately, a bulk cancellation being an unenrolment.

- **A bulk decision reaches ONE apply instance per course, and the case core does NOT warn about
  is the reachable one.** `action_redir.php` picks the FIRST `{enrol}` row of the plugin in the
  course (`enrol_get_instances($courseid, false)`, `break` on the first match — so a **disabled**
  instance sorting first captures the whole dispatch) and filters the manager to it, while the menu
  url carries only the plugin name. There is nowhere to say which instance was meant, and
  `user/index.php` asks for the operations once per instance with identical urls — so the menu
  used to carry one byte-identical optgroup per instance. **`get_bulk_operations()` now memoises
  per plugin object**, keyed on `empty($manager->get_enrolment_filter())`, so the participants
  page gets one group per course while the two FILTERED callers — the dispatch itself and
  `enrol/renderer.php` — are never suppressed. The duplication reproduces in stock core with
  `enrol_self`, so the real fix belongs in `user/index.php`; this is what can be done from here.

  An earlier version of this paragraph said "applicants of the second are dropped by core with a
  per-user warning", full stop, and that sentence argues the next reader out of the only silent
  case. It is true when the selected people are DIFFERENT: `get_users_enrolments()` returns no row
  for somebody with no enrolment on the filtered instance, and core reports the difference. For
  **one person holding an application on each of two instances** it is false — they come back
  carrying the filtered instance's row, `$removed` is empty, core warns nothing and the plugin
  reports a clean success. Measured. And that case is the reachable one, because two applications
  in one course are supported on purpose: two apply instances are two intakes.

  `queue::other_applications()` (narrowed to the operator's groups by `groupscope::where()`, so it never
  counts an application of a group they cannot see) is what closes it, and it WARNS rather than deciding — twice, on
  the confirmation form before anything is written and in the report after. Deciding the others is
  the intuitive fix and is wrong on its own terms: the decision carries per-instance data (the role
  fallback, the groups, both caps), so approving one intake is a statement about that intake alone,
  a deferral note written about one is a falsehood attached to the other, and a warning is
  reversible by the operator where a decision is not.

  None of this is a reason to forbid a second instance — the plugin supports them on purpose, and
  `enrol_gapply` gets exactly that wrong. The queue reaches all of them.

- **The bulk menu needs JavaScript, which is the opposite of the queue's own bar.** Core ships the
  "With selected users..." select `disabled` in the server markup and only `core/checkbox-toggleall`
  clears it. In a non-JavaScript Behat run `I set the field ... to ...` does not throw — Mink sets
  the value regardless — but `Form::getValues()` omits a disabled field, so `formaction` is never
  posted and the step passes while nothing happens. Every core scenario driving this menu is
  `@javascript`, and so is this plugin's.

- **The report reads the LIVE enrolment as well as the record, and the two answer different
  questions.** The durable record holds the last decision this plugin's own state machine took;
  the participants page, course reset, user deletion and the expiry sweep all change an enrolment
  without touching it. `submission::decide()` is reached from exactly four call sites
  (`complete_approval()`, `wait_enrolment()`, `cancel_enrolment()` and the key admission's
  `admit()`, which records the applicant as the decider) and nothing else writes a status;
  `tests/every_door_test.php` enumerates them from the tree, so a fifth fails until it is declared. So the entity LEFT joins `{user_enrolments}` on `userenrolmentid` and derives an
  `outcome` column from the pair.

  **The fix for "the report says Pending after an unenrolment" was read-side on purpose.** A
  write-side one would have to avoid breaking `test_a_submission_row_survives_unenrolment`, which
  pins that a record deliberately outlives its enrolment, and avoid overwriting
  `cancel_enrolment()`'s CANCELLED, which is stamped *before* the unenrol. Neither risk exists
  when nothing new is written. Full analysis in `docs/design/audit-trail-analysis.md`.

  **`userenrolmentid = 0` is not "no longer enrolled".** A restore writes 0 when it cannot map the
  enrolment, and 0 finds nothing in the join for the same reason a deleted row does. The formatter
  checks it FIRST; reporting the two alike would be a fresh falsehood of the kind the column
  exists to remove.

  **The suspended case is split on `timeend` because the halves mean opposite things.** A manual
  suspension carries no period (or one still running) and the queue's predicate puts that row
  back in the approval queue; an expiry does not. One word for both would file half of them in
  the wrong place. The split is `queue::is_awaiting_decision()` itself, not a copy of its rule,
  so an end equal to now and a negative one a restore can carry read as expired exactly where
  the queue excludes them (gate `F4A`).

  **`outcome` is not sortable and has no filter, and that is load bearing** — it is a display
  callback, and filtering and sorting are SQL that never reach one. The sortable primitives are
  `status` and `enrolment`, which stay in the entity (and so in custom reports) although the
  course report shows only the outcome since R1; their filters stay on the course report. The same
  precondition is what makes the snapshot column's masking sound. The same holds for the new
  `decided` and `group` cells (R1), which name groups and so are unsortable where they name one and
  offer no aggregation.

  **`ENROL_APPLY_USER_WAIT` needs a `require_once` from an autoloaded class.** It is defined in
  the plugin's `lib.php`, which is not autoloaded, and the formatter is the first `classes/` file
  to need it. It is deliberately not substituted with `submission::STATUS_WAITING`, which also
  happens to be 2: one is the enrolment's status and the other the record's, equal by coincidence
  rather than contract.

- **The course report is read headlessly through the report itself, never beside it (R3).**
  `\enrol_apply\local\reportengine` builds `headless_table` (core's `system_report_table`, plus the
  report instance it built and `narrow()`), so the base conditions, the stored filters and the masking
  are the page's; it appends only the scope (`open_sql()`, which `is_open()` must mirror) and the name
  search (the report's own `user:fullname` filter field SQL). The summary reads that table's FROM and
  WHERE, so `decided + open + withoutperson + ended` is the rows' total. "Open" also asks that somebody
  can still decide (`queue::awaiting_decision_exists()`): an application whose applicant was unenrolled
  or whose period ran out is `ended`, listed under "All" alone, and its wait is NULL in the entity (gates
  `EN1`-`EN6`); a test that seeds an undecided record gives it an enrolment
  (`tests/fixtures/seeds_enrolments.php`). The columns are a server fact: the
  report reads `reportpreference` in `initialise()` and intersects it with `column_catalogue()`, and
  `active_keys()` maps catalogue keys to column identifiers, which are the same on every instance
  (each instance generates its own aliases, so never carry an alias across). No preference means the
  R1 default set. Gates `HD1`-`HD23`.
  **A page is read in two statements** (`headless_table::query_db()`, R6): the page's ids and the
  total over the table's SQL, which leaves the database only the sort keys to compute, then those rows
  whole, put back in the ids' order. Core's single statement computes every column (the group and
  answer subqueries) for every row before the page. The ids end in the record's id
  (`page_order()`). Gates `PG1`-`PG5`.

- **The course report's React view is a client of R3, never a second report (R4).** `report.php`
  renders `\enrol_apply\output\report_view` (template `report_view`) unless `view=table` asks for
  core's system report (`report_view::wanted()`, gate `RX2`). The committed `js/esm` tree is the one
  5.3's `grunt esm` builds (a `.dev.js` beside each output, `js/esm/src/swizzle.json`, every
  entry `prohibited` because the page mounts the bundle, which inlines them). The props carry
  configuration and strings only; every row comes through `enrol_apply_report_rows` and the band
  through `enrol_apply_report_summary`, each call a request of its own (`fetchOne`, never a batch:
  core keeps one report instance per request), a column change re-reads the rows only after the
  preference write resolves, and filters are core's store (`core_reportbuilder_set_filters`, which
  replaces the whole set, so `js/esm/src/report/filters.ts` rewrites every stored value). The
  noscript holds core's rendering without its filter form (`set_filter_form_default(false)`: its
  script would look for a form a scripting browser never builds from a noscript). Build:
  `js/esm/bundle.json` names `src/views.tsx`, the one entry, which mounts the view its `mount` prop
  names (the report when it names none); the parts a second view shares are
  `js/esm/src/datareport/`; core's task writes the per-file outputs,
  then the fleet's bundle step writes `js/esm/build/bundle.js` and its manifest, which
  `tests/bundle_test.php` checks against the sources. Behat waits on `pending.ts`'s holds.
  **The grid fills its frame**: the last column's `col` states no width and takes what the others leave
  (`min-width: 100%` with `table-layout: fixed`), its handle stays inside the edge, and the line under
  the grid speaks of scrolling only while `useSideways()` measures an overflow. Gates `GW1`, `GW2`; the
  rest is Jest's (`js/esm/tests/datareport/Grid.test.tsx`).
  **The filter bar is a generated copy of the family's kit** (`local_dimensionskit`, which nothing here
  depends on): `js/esm/src/dimensionskit/`, `classes/local/dimensionskit/`, the marked block that ends
  `styles.css` and the `kit_` strings, all written by `mdl kit sync` and never edited here
  (`tests/dimensionskit_copy_test.php`). A change is made in the kit, with its test, then synced; the
  reasons are `moodle-dev/docs/designs/shared-filter-bar.md`. The two `Bar.tsx` are what is this plugin's:
  they turn the report's and the queue's answers into the bar's props and read what it hands back as one
  change at a time (`datareport/barprops.ts`), because each view writes a filter its own way. A facet's
  chip says what is asked now, but never a value the server refused; a view with a body of its own ("By
  course") is a choice of the View menu whose value the shared rows never receive. Icons and words arrive
  in the props (`assets::export()`), so `lib.php`'s icon map returns the kit's keys too. Jest:
  `js/esm/tests/report/Bar.test.tsx`, `js/esm/tests/queue/Bar.test.tsx`.
  **The panel's counts are faceted, and one definition carries the scope and the search.** Each
  facet's options are counted over the table's FROM and `headless_table::where_without()` (core's
  `init_sql()` rebuilt: base condition, every other filter, the appended conditions), so a count is
  what choosing that option lists (`report_facets_test` chooses each one); the facets are read
  once per distinct WHERE (`reportengine::facet_tallies()`: every facet with no value of its own in
  force shares one read of DISTINCT record ids and values, a facet whose filter is applied is read
  apart) and tallied in PHP, the group facet by a whole id counting once per record, as
  `record_group_where()` selects (a join per offered group cost 430 ms on MariaDB at 300 groups; a
  read per facet cost 47 ms each under a name search).
  `reportengine::conditions()` is the scope and the search for both the headless table and the report's
  own base conditions when its parameters carry them, which is how core's `download.php` writes the
  rows in view; its parameter names are core-generated (`database::generate_param_name()`, the
  fullname field's own are not), or `add_base_condition_sql()` throws. Gates `FC1`-`FC10`, `DL1`, `DL2`, `PR1`, `RT1`, `RT2`.

- **The approval queue is read headlessly through its own table, never beside it.**
  `\enrol_apply\local\queueengine` builds `applications::for_scope()` for the scope
  `queue::listing_scope()` gives (the method, awaiting a decision, the separate-groups narrowing,
  derived from the course and `$USER`), never from the request: the id names the method, or with 0
  the wide queue, and nothing else. It reads that table's SELECT, FROM and WHERE (`where_without()` for a facet's count, which
  leaves out only that facet's own filter) and fills cells through the table's `prepare_rows()` and
  helpers; it writes no query of its own over what the queue lists. So a scope clause, filter or join
  goes into the table and reaches the engine by construction; one added to the engine alone is a
  second queue. The record join is the newest record of the user enrolment (the NOT EXISTS shape of
  `groupscope::where()`); `named_where()`, the engine's `tally()` and the review page's `queue::application()` read the same
  newest record (the last with the same NOT EXISTS join), and the first two the waited threshold with
  the same strict comparison, so keep them in step. Computed per
  request and never cached: what a reader may see depends on capabilities, groups and live
  enrolments.

  **Masking is the catalogue.** A column exists only in `queueengine::catalogue()`, whose answer
  columns come from `questions()` masked by the table's `visible_keys()` (the course report's rule,
  `formatter::shows()`), and the engine reads no cell, sort or filter for a key outside it. Request
  filters go through the table's filterset and are cleaned per reader by `set_filterset()`; names the
  filterset does not declare and `NOT_FILTERS` are dropped first, because core's filterset throws on
  them. The earlier-applications column, the `appliedbefore` filter and its facet exist only where
  `counts_history()` holds (`enrol/apply:viewreports` in the course). `enrol_apply_queue_grid`
  (`queuepreference`) stores catalogue keys only, cleaned for shape by `reportpreference::clean()`,
  and is intersected with the reader's catalogue on every request, so a forged or stale key adds
  nothing. `applications::selectable()` is the one predicate behind the table's checkbox and the
  engine's flag (never for a viewer, never the reader's own application).

  **Id 0 is the wide queue, and its reader is `listing_scope(0)`'s, never the request's.** A site-wide
  decider, a mentor or a site-wide viewer, in that order (`scope_kind()`: `site` or `mentees`); an
  editing teacher of one course is refused. Its catalogue is `wide_catalogue()`, the table's own
  columns for the scope: the course and its method (sortable by the course's name, then the method's
  stored name and id, the table's `get_sort_columns()` order too, gate `QW20`), the group and the
  answers as one `details` cell only where the table draws them (`has_group_column()`,
  `has_details_column()`: never for a mentor), the generic comment heading, no answer column and no
  earlier applications. A row's `details` is the table's `details_html()`, masked in the row's own
  course; its course and method come from the row (`method_facts()`), with `full` from
  `capacity::states()` (read in chunks of `BATCH` ids, a protected seam, `QW24`) and `queueurl` only where `offers_course_filters()` holds (a site-wide reader;
  `QW7`, `QW8`). The `course`, `category`, `method` and `grouped` filters are the table's clauses,
  applied only where `coursefilter::offered()` holds (`QW10`); a method must be an apply instance
  (`coursefilter::clean_method()`, `QW9`); `grouped` is `groupfilter::where()`'s `none` and its
  complement, the group column's definition, and it (with its facet) is offered only where
  `applications::offers_grouped_filter()` holds: a site-wide reader with `moodle/course:viewhiddengroups`
  in the system context, since the filter would otherwise select on a group the row's cell withholds
  (`QW23`); anybody else's posted value is ignored and no tally dimension is read. A filter value that is
  the complement of another is written positively from the same subquery, never as `NOT (NOT EXISTS ...)`
  (`groupfilter::where_named_group()`): PostgreSQL cannot plan that as a semi-join, and the "yes" count cost
  160 to 770 ms with JIT on (`QW27`). Their facets are site-wide only: the course and category
  ones capped at `FACET_LIMIT` with an `omitted` count (`QW11`), a category counted over its subtree
  (`subtree_counts()`, the two halves of `coursefilter::where()`), the method one only once a course
  holding two methods' applications is chosen. The wide grid is `enrol_apply_queue_grid_wide`
  (`queuepreference::NAME_WIDE`, SQ-D11), declared and exported beside the method queues'. Tests:
  `tests/local/wide_queue_test.php`; gates `QW1`-`QW27`.

  **What the services refuse.** `queue_rows`, `queue_summary` and `set_queue_preference` all run
  `queueengine::locate()` (a non-zero id that names no apply method, a negative one included, is
  refused; 0 gives no method and the system context, by its level, `QW1`, `QW2`), `validate_context()`
  and the guest check; `set_queue_preference` then asks `queueengine::require_listing()` itself
  (`listing_scope()` asked as `manage.php` asks it; QE6), while the two read services rely on the
  engine, which refuses the reader: `rows()` asks `require_listing()` before it builds the table
  (QE20, and for 0 QW3), `summary()` and `catalogue()` at their first line (QE21, QE22, QW4, QW5). The
  order a caller sees is the same: unknown method, context, guest, listing. None decides: decisions stay the POST to `manage.php`. The summary's places and applications
  held are the method's; its queue figures are the reader's scope before any filter
  (`scope_figures()` over `scope_where()`); open or closed is `capacity::state()`, which the page's
  panel reads too. With id 0 it is `wide_summary()`: the same four queue figures, and for a site-wide
  reader only (`sitefigures`, `QW16`) the courses and methods holding an application
  (`scope_methods()`, over `scope_where()`) and those at their limit (`capacity::states()`' own
  `placesfull` and `limitreached`, which `state()` carries too). One return structure: a method's
  answer is today's plus four neutral fields. Tests: `tests/local/queueengine_test.php`
  (`test_the_rows_are_the_tables_rows_for_every_reader_and_request` compares the engine's rows with
  the table's, in set and order, for a decider, a narrowed moderator and a viewer over every scope and
  filter; `test_each_facet_count_is_what_choosing_it_lists`), `tests/external/queue_services_test.php`
  (the doors), `tests/table/applications_test.php` (the two-record row). Gates `QE1`-`QE23`, `QE4` and `QE5` retired.

  **The site-wide queue's "By course" view (W4, SQ-D9) is a fourth reader of the same table, never a query
  of its own.** `queueengine::methods()` (service `enrol_apply_queue_methods`, which takes no method id)
  asks `require_listing(0)` first and then refuses any listing `coursefilter::offered()` does not hold, so
  a mentor, whom the wide queue answers, is refused with the same exception as a teacher: the view would
  tell them a method's applications beyond their mentees' and its capacity. It builds the table as `rows()`
  does for 0 and makes ONE grouped read over its FROM and `where_without([])` (`method_tallies()`), so a
  clause added to the table reaches the view by construction and each method's count is what `rows()`
  lists under `method=<id>`; deferred is `ue.status = ENROL_APPLY_USER_WAIT` inside that WHERE. The page is
  cut from that read in PHP; only the page's methods then reach `capacity::states()` (through the
  `page_states()` seam) and `decidingrole::methods_decide()` (one read per course of the page), so a page
  costs no read per method. Sorts `awaiting` (default, descending), `oldest`, `course`, each ending in the
  method id; a key outside them is the default in the default's direction. The shell offers it where
  `queue_view::offers_methods()` holds (the table's `scope_kind()` is `site`) and reads it from the
  address as `show=methods` (`initial()`, the site-wide queue only), never from `view`; `return_url()`
  never carries it. Tests: `tests/local/methods_view_test.php`, the doors in
  `tests/external/queue_services_test.php`, the shell in `tests/output/site_queue_view_test.php`. Gates
  `QM1`-`QM8`.

  **Capacity facts follow the course's visibility to the reader (security read of W4).** The capacity of a
  method (places, places taken, applicant limit, applications held, the closing date, "full") is shown on
  `manage.php?id=`, behind `require_login($course)`, which refuses a hidden course to a reader without
  `moodle/course:viewhiddencourses`; the wide readers must not hand it out by another route. ONE predicate,
  `queueengine::shows_capacity()` (visible, or the capability in the course's context), is asked by all three:
  `rows()` (`method.full` false), `wide_summary()` (`methodsfull` counts the methods it admits, asked per
  method's course whatever the reader holds in the system context, so a course-level prohibit wins; the
  hidden courses' contexts are preloaded in one read, gate `QM11`) and `methods()` (neutral
  capacity fields and `capacityknown` false, no capacity read for the method). The course's name and the
  applications stay listed, as the table lists them. A test needs a CUSTOM role without
  `moodle/course:viewhiddencourses`: stock archetypes that view applications hold it. Gate `QM9`; `QM10` holds
  that the view asks `capacity::states()` for the places taken of a method without places too (its third
  argument; `state()` and the default do not change). The view preloads the course contexts of the page's rows
  after the page is cut, never of the whole result.

- **Every queue's page is the grid view, a client of the headless queue (CQ-D5, W3, W5).** `manage.php`
  renders `\enrol_apply\output\queue_view` (template `queue_view`) wherever
  `queue_view::wanted($listing, $view)` holds, asked of the listing `queue::listing_scope()` resolved,
  never of the request: a method's queue, the site-wide queue (a site-wide decider or viewer) and the
  mentee queue (a mentor), and no `view=table` in the address. **A refused listing never takes the grid,
  by the predicate's own `$listing->allowed` condition** (gate `QT1`), not by its mentee list being
  empty: `manage.php` refuses that reader before asking, and the predicate does not lean on it (its
  capability sequence for a mentor, which skips the system-level `require_capability`, is untouched
  by W5). `view=table` is the escape hatch, open to
  anyone, and without JavaScript the page is the same table inside the shell's noscript
  (`manage_form()`, with its decision form); the table's page links "Grid view" (drawn where its address
  carries `view=table`), the grid "Table view". The shell's props carry configuration and strings only
  (mount `queue` in `js/esm/src/views.tsx`; `enrolid` 0 and `kind` `site` on the site-wide queue, `mentees` on a mentor's, no
  report link there: the report belongs to a course); rows and tiles come from
  `enrol_apply_queue_rows` and `enrol_apply_queue_summary`. `$listingurl` in `manage.php` is where a
  listing lives: `$manageurl` for the grid (no view parameter), the same plus `view=table` for the
  table of a listing that has a grid, whose form posts there and whose filter form carries `view` as a
  hidden field (a GET submit replaces the query string), and the table's own sort and paging anchors carry it
  too (`guess_base_url()`, gate `QA1`; `url_params()` never does: the chips and `return_url()` read it); every listing has a grid now. The header of a queue that spans courses names the site (`$SITE->fullname`), a method's its course. **Filters live in the address,
  never in a preference** (CQ-D6): `status` (the scope), `search`, `group`, the identity tokens,
  `appliedfrom`, `appliedto` are the names `manage.php` reads for the table, and `queue_view::initial()`
  reads them from manage.php's own cleaning (`request_filters()`, so the group default applies); the
  facets (`named`, `waited`, `appliedbefore`), `sort`, `dir`, `page` and `perpage` are the view's own.
  On the site-wide queue `course` and `category` are manage.php's (`request_filters()`), and the view's
  own facets are `waited`, `method` and `grouped` (`queue_view::WIDE_FACETS`), each cleaned to the
  table's vocabulary in `initial()` (`wide_facet()`); choosing another course releases `method` in the
  client. `js/esm/src/queue/address.ts` writes them back with `replaceState` (the search, the first paint) or
  `pushState` (everything else) and keeps the shell's "Table view" link in step; a released group
  filter writes `group=all` where the group filter has a default, as the table's chip does. Only the
  columns and widths are the reader's (`enrol_apply_queue_grid`), and a column change re-reads the rows
  only after the write resolves. Cells documented as HTML are inserted as HTML; the name, the identity
  values and the tags are text; so are the course's and the method's names of the "Course · method"
  cell, which the client draws from the row's `course` and `method` (the service sends no cell for it).
  The tags' tones mirror `applications::TAG_TONES` by hand. Gates `QV3`, `QS1`-`QS8` (`QV1`, `QV2`
  retired into `QS2`, `QS3`; `QS2` retired by W5, `QT1` holds the refusal); `tests/behat/queue_view.feature`,
  `site_queue_view.feature` and `mentee_queue_view.feature` drive the
  client.

  **A decision from the grid is the table's form, posted (CQ-D4). There is no decision web service,
  and there must never be one.** The client (`js/esm/src/queue/decide.ts`) builds a
  `<form method="post">` with the table form's own fields - `sesskey`, `formaction`, one
  `userenrolments[]` per selected row, `outcomemessage`, `decisionnote`, and for an approval offered
  the choosers `groups[]` and `roleid` - and submits it to its own address, so `manage.php` requires
  the sesskey and a POST, reads the fields through `decision::posted()` (the one reader of the queue's
  contract, the table's, the grid's and the review page's alike) and runs `decision::apply()` with every
  per-row guard it has; nothing the client selected or offered is trusted. The redirect is
  `queue_view::return_url()`: the scope, search and table filters as manage.php cleaned them, the
  facets as the queue's own table applied them (`url_params()`), the sort only when the reader's
  catalogue offers it as sortable, the page size from its vocabulary, defaults left out; never an echo
  of the request. What the sheet offers comes from `renderer::queue_decision_controls()`, the same call
  the table form makes (`decision_controls_context()` behind `can_decide()`), mapped to plain text by
  `queue_view::decision()`: no props at all for a viewer, the groups and role choosers only where the
  table form offers them (`enrol/apply:choosedecision`), the approval summary otherwise, and the places
  notice from the same capacity calls; the three decisions are `renderer::queue_actions()`, the table
  footer's labels and order (Confirm, Defer, then the destructive Cancel last).
  `tests/local/decision_post_test.php` holds that the grid's field set writes exactly what the table's
  writes, and that a forged post naming the reader's own application or one outside a narrowed
  moderator's groups decides neither. Gates `QV4`-`QV9`.

  **Across methods, the site-wide grid posts what the site-wide table's sheet posts, and offers no
  chooser (SQ-D10).** `queue_view::decision()` asks `queue_decision_controls($table, null)`, as
  `manage_form()` does there: the three actions and the sesskey, no group or role chooser, no summary,
  no places notice (each row says "Full"); nothing for a site-wide viewer. A selection whose rows (by
  the `method.id` the rows service gave them) span methods gets one sheet section per method and one
  note; `decide.ts` then posts `outcomemessage` empty, one `outcomemessages[<enrolid>]` per method, and
  never `groups[]` or `roleid`, exactly as `amd/src/manage.js`'s `commit()`; `decision::groups()` reads
  the method of each row from the database, so a key naming a method outside the selection reaches
  nobody. A selection of one method is the method queue's sheet without choosers. A forged group or role
  on such a post is read by `decision::posted()` and allowlisted per row by `confirm_enrolment()`,
  exactly as for the table's post: the grid adds no rule and removes none. Each section links to its
  method's queue, the one place groups and a role are chosen. `tests/local/wide_decision_post_test.php`
  holds the four (equal writes, the viewer, the stray key, the forged chooser).

  **The mentee grid shows what the mentee table shows, and every withheld thing is withheld by the server
  (SQ-D13, W5).** One code path serves the site-wide and the mentee queues, so the difference must never
  live in a client branch: the client draws what it is given and falls on the reduced side wherever a part
  branches on what the answer holds. Where each thing is withheld: identity values, the `details` and
  `group` columns, the site facets, `full`, `queueurl` and the course's address (`applications::links_course()`,
  asked by the table's own cell too: `QW28`, `QA2`) in the rows service (`queueengine`: the scope's
  `identitycontext` null, `has_details_column()`, `has_group_column()`, `coursefilter::offered()`,
  `offers_course_filters()`; tests `wide_queue_test`); the site figures in the summary (`sitefigures`,
  `QW16`); the "By course" view in the props (`offers_methods()`, `QM7`) and in its service (`QM1`); the
  report link in the props (`instance !== null`, `QT5`); the chooser in the props (`decision()` asks the
  table form's call with no instance). The address a mentor's page reads is the mentee table's:
  `queue_view::initial()` takes the listing and reads by `applications::kind_of()` (`MENTEE_FACETS`, no
  `show`: `QT2`, `QT3`), and the course and category never reach it (`request_filters()` reads them where
  `coursefilter::offered()` holds, `QT4`); `return_url(0, ...)` reads the reader's own listing the same
  way. A mentor's sheet over several methods has a section per method without the link to the method's
  queue or the sentence about choosing there, because their rows carry no `queueurl`. A mentor's post
  decides only their mentees' rows: `can_manage_application()` per row, the mentee's user context
  (`wide_decision_post_test`: a forged id of a non-mentee decides nothing). The review page a mentor
  opens from that grid names the course in its breadcrumb without linking it or its category
  (`queue::add_review_crumbs()`, see "The review page belongs to a COURSE"). Tests:
  `tests/output/mentee_queue_view_test.php`, `tests/behat/mentee_queue_view.feature`.

  **The selection belongs to the page on screen.** A box only on a row the rows service marks
  `selectable` (`applications::selectable()`: never for a viewer, never the reader's own application),
  only when the props offer a decision and the rows say `candecide`; the page's box selects the
  selectable rows of the page and nothing else. `QueueView` clears the selection whenever it asks for
  another set of rows (page, page size, scope, filter, search, sort, the history's back and forward)
  and keeps, on any other re-read, only ids the new answer still marks selectable, so no row out of
  sight stays selected; the dock's count says "on this page" for that reason, and "in N enrolment
  methods" when the selection spans more than one. The boxes sit in real
  `<label>`s with visually hidden text, which is what Behat's `"checkbox"` locator needs. The dock is
  drawn only while something is selected (`Rows`' `dock`), and the sheet is the view's own modal in
  Bootstrap's markup (`modal-content` and `modal-title`, which Moodle's `"dialogue"` locator reads):
  focus moves to its title and wraps, Escape, Back and the close button close it, and a press outside
  does too unless a field holds text or a non-default choice, and the focus goes back to the dock button that opened it. Its commit button is the confirmation, worded as
  the table's sheet ("Cancel 2"); the queue asks nothing beyond it (see "Cancelling asks" below).

- **Both listings order by a unique key as a last resort, and the injection point is the only
  one that works.** Every column either table offers can tie — `applydate` is `ue.timecreated`,
  which `enrol_user()` writes as whole Unix seconds, so a cohort admitted by one script shares a
  value, and on the live 5.2 site three pending applications already do. With no unique key the
  database may return a tied group in any order and need not repeat its choice, and each page of
  a paged table is a separately planned statement: measured on PostgreSQL 17 over a tied 100-row
  set, 11 rows appeared on two pages and 11 on none, and a unique final key gave exactly 100.

  Core's own fallback cannot cover it. `set_sorting_preferences()` appends `sort_default_column`
  when it is missing, and here that column IS `applydate` — so clicking any other heading gives
  two keys that both tie, and clicking `applydate` appends nothing.

  Override **`get_sort_columns()`**, which is what `tool_policy`, `mod_quiz` and `mod_assign` all
  do. Not `construct_order_by()`: it is static and reached through `self::`, which is early
  bound, so an override of it is never called — silently. Not `get_sql_sort()` either: appending
  to its string puts a raw fragment after core's per-driver NULL ordering. And not
  `gradereport_history`'s shape, which appends its key only when the sort is exactly the default
  one, so every other heading loses it.

  **Test the ORDER BY, never the row order.** A tie only reorders when the database chooses to,
  and at fixture size it usually does not — the five live rows page cleanly today while three of
  them share a timestamp. A row-order test passes with the tiebreaker deleted, which is how this
  survived. Note also that the emitted fragment is driver-dependent: PostgreSQL gives
  `ue.id ASC NULLS FIRST`, MariaDB gives `ue.id ASC`, so match by prefix.

- **`table_sql` writes to the output buffer.** The renderer captures it with
  `ob_start()` so it can be handed to a Mustache template as a triple stash, like the other
  fragments the renderer pre-renders (the capacity panel, the filters, the sticky footer,
  `format_text()` output).

- **Submitting the application form never writes the profile; only the applicant's own opt-in
  does.** The submitted values travel into the approver's notification and the durable snapshot,
  nothing more. A profile write needs both switches — the site's `allowprofilewrite`, off by
  default and with no restore surface, and the instance's `customint8`, which every restore
  zeroes (gate `F5A`) — and then writes only what the applicant accepts on `applied.php`:
  `offer::stash()` keeps the changes at submission, and `profile.php` hands them to
  `profilewriter::write()` (`user_update_user()` plus each custom field type's own
  `edit_save_data()`). Keep it opt-in: an
  enrolment form that rewrote user records unasked would be a privacy question of its own. The
  guards that write path needs are under "Nothing below the form honours a field lock".

- **Which fields are asked for is decided at two levels, and read as an intersection.** An
  administrator sets the site pool in `enrol_apply/allowedfields`; a teacher picks from it
  per instance, stored as a JSON envelope in `customtext4`. `\enrol_apply\local\fields::resolve()`
  recomputes the pool on every read and keeps only the picked keys that survive it. That is
  not defensive style: `customtext4` is carried verbatim by core's backup, so anyone who can
  restore a course chooses what arrives. `restore_instance()` rewrites it through `resolve()`
  before `add_instance()`, but the recompute on every read is the barrier, because the pool can
  change after the restore. The deny list is stripped in `pool()`
  (`test_pool_drops_a_denied_key`) and deliberately not re-checked in `resolve()` — a second
  check there is unreachable, and an unreachable guard no test can hold reads as protection
  while proving nothing.

- **The notification carries what the form delivered, and is not put through
  `format_string()`.** Both halves come from the submitted data. `format_string()` runs
  `strip_tags()`, which deletes everything from a bare `<` onwards, so a second strip is lossy
  for anything that reaches it. The notification template escapes every value through a double
  stash instead, which is lossless and correct.

  **Two things this entry used to say that are false, and both travelled into slice 7 before
  they were caught.** It is *not* true that "an applicant typing `A<B and R&D` would have the
  approver read `A`": every editable field on the form is `PARAM_TEXT` and formslib cleans the
  submission through `clean_param()` before `get_data()`, so the tail is gone at submission —
  measured, `clean_param('A<B and R&D', PARAM_TEXT)` is `'A'`. The value that really can hold
  a bare `<` comes from a **restore**, which writes the answer rows and `comment` verbatim out
  of a foreign archive. And a **report column does not have to satisfy `PARAM_TEXT`**: a Report
  Builder cell is raw HTML, where escaping is safe and lossless, and stripping there is a
  defect rather than a deliberate cost. Only a web service return genuinely has to strip.

- **The review page belongs to a COURSE, and `$PAGE->set_course()` is what says so.** Without it
  `$COURSE` stays the site course and the page renders the front page's own secondary navigation -
  measured, eight nodes all pointing at course id 1, including the front page's settings, on a page
  deciding another course's application. Three mechanics, and the order is load bearing: call it
  **after** `set_context()`, because it sets the page context to the course only when none is set
  and would otherwise silently replace the applicant's USER context on the mentor path; it applies
  **no access check at all**, which is exactly what makes it safe for a mentor who may decide the
  application without being able to enter the course; and it does not reliably produce a breadcrumb,
  so the crumbs are built by hand. **When it does, it links the course and its category**
  ("Courses / category / course"), which refuse a reader who may not open the course: seen in the
  browser for a mentor. `queue::add_review_crumbs()` therefore drops core's automatic crumbs
  (`navbar::ignore_active()`, which keeps the home crumb) and names the course as text where the
  four-argument `can_access_course()` refuses the reader, as the mentee queue names a course without a
  link (`applications::links_course()`); a reader who may open the course keeps core's crumbs. The
  plugin's own crumbs (the queue, the applicant) follow either way. Gates `BC1`, `BC2`.
  Every other page the plugin registers in the navigation (the queue, the report, the site-wide queue)
  goes through `queue::add_page_crumb()`, which adds nothing where core's active node is that page:
  its own crumb would name the page twice. Gates `BC4`-`BC6`.

- **One identity rule serves the whole review page**, and the e-mail address is inside it. It used
  to have a row of its own, printed unconditionally, while the snapshot panel beside it masked
  identity fields from the same reader - one panel hiding what the other showed. Both now resolve
  through the course context, so a site that does not name `email` in `showuseridentity` does not
  see it here either. That is the owner's decision (2026-08-31) and it is a real behaviour change:
  the profile link is the route to contact details for a reader entitled to them. Gate `AR`.

  **The earlier applications are gated on `enrol/apply:viewreports`, not on the capability that
  opens the page.** What somebody applied for and what was decided is the disclosure the report
  exists to control, and an editing teacher holding only `manageapplications` is not granted it by
  archetype. A reader without it gets no line, no button and no list rather than an empty one - a
  heading that appears only when there IS history is itself a disclosure. Each record shows only
  what a course-report column shows the same reader, through the report's own formatters: the
  outcome (worded from the record AND the live enrolment, never the record's bare status: a record
  says APPROVED for ever while the enrolment it names may since have been suspended or removed by
  a route this plugin never sees), the dates, the decider, the key group and the joined groups
  (`key_group()`/`joined_groups()`, so core's group visibility applies) and the decision note.
  **Never `outcomemessage`**: the report does not show it, so `queue::prior_applications()` does
  not select it. The list is a server-rendered region (`review_history`) that `amd/src/review.js`
  copies into a core/modal; without JavaScript it is shown in place. Gates `AQ`, `SC56`,
  `HM1`-`HM3`.

- **The applicant's profile is linked only where `user/view.php` would open it**
  (`\enrol_apply\local\profilelink`): the review page's "View full profile" on the applicant's
  card and the queue's name cell.
  Core refuses many readers this plugin admits, and the reachable one is the commonest: a
  moderator narrowed by separate groups, because a pending applicant is in no group yet and
  `can_view_profile()` hides a user who shares no group with the reader. The helper takes
  `view.php`'s branches in its order (own profile, the "parent" branch a mentor holding
  `moodle/user:viewdetails` in the applicant's context takes, the four-argument
  `can_access_course()` for `require_login($course)` (the three-argument form admits a suspended
  or expired reader, as the review-page bullet above measured), then core's rule,
  `\core\user::can_view_profile()`). The queue judges a page per course in
  `viewable_ids()`, which asks core's `is_enrolled()` for the page at once and must stay step for
  step with the single answer
  (`test_the_batch_agrees_with_the_single_answer`): per row, core's rule is three statements, and
  `test_the_answers_of_a_whole_page_are_read_in_one_query` counts them. Gates `PL1`-`PL21`.

- **Cancelling asks, and button order could never have been the fix.** Confirm was the form's
  first submit and therefore its default, so Enter on either chooser approved the enrolment -
  and whichever button comes first inherits that, so no ordering makes both safe. `manage.php`
  intercepts `formaction === 'cancel'` without a `confirmed` flag, and
  `enrol_apply_renderer::cancel_confirmation()` asks: its confirm answer re-emits the whole POST
  contract, `formaction` included, and Keep posts back only the typed message and note. Both are
  POST forms, so the decider's private note never lands in a url, a server log or a Referer
  (gate `F2A`). **Only on the review page:** the queue posts the same action for a whole
  selection and has always applied it directly, and intercepting there would break the scenario
  that proves the queue works without JavaScript.

- **The review page's navigation wrapper is gated on `hasnav`, not on the neighbours.** A queue of
  one is exactly when a reader most needs the link back, and the old flag hid the whole landmark
  precisely then. The fourth `scope()` branch - an operator who may open no queue, which is
  reachable rather than defensive - passes null and gets no link, because one pointing at a queue
  that would refuse them is worse than none. Gate `AS`.

- **The queue's identifying fields are core's decision, and the mentee scope gets none.**
  `\enrol_apply\local\identity` is the only reader; it delegates to
  `\core_user\fields::get_identity_fields()` and `for_identity()->get_sql()`, so the queue and the
  participants page beside it cannot answer differently. Before it, the queue printed the e-mail
  address unconditionally — measured on m502, whose `showuseridentity` does not name `email` while
  its `hiddenuserfields` does list it: the participants page showed no e-mail column and the queue
  showed the address. State it that way round rather than by quoting the site's field list, which
  is dev configuration and moves.

  **Which context judges it is the whole design.** `?id=` asks about its course; the site-wide
  queue asks about the system context, which is right for an operator holding the capability there
  and fails closed for anybody else. The **mentee** queue passes null and is offered nothing: it
  spans courses in one statement, so no single context is right, and a per-row mask is unsound for
  a sortable column — a reader could recover a hidden value by sorting on it. Gate `AO`.

  **Three things not to defend against twice, all measured in core.** `get_identity_fields()`
  already drops a custom profile field that no longer exists, already drops a standard field named
  in `$CFG->hiddenuserfields` unless the reader holds the override, and already returns `[]`
  without `moodle/site:viewuseridentity`. So the INNER join `get_sql()` emits on
  `{user_info_field}` cannot empty the queue through this path — it could only do that if the field
  list came from somewhere other than that helper.

  **Two things that DO need care.** `get_sql()` must be asked for named parameters or
  `fix_sql_params()` throws `mixedtypesqlparam` — and the placeholders exist only for CUSTOM
  profile fields, so a fixture naming standard fields alone passes against the bug. And
  `flexible_table` writes a cell's value into the markup **with no escaping**, so the `s()` around
  each identity value in `col_fullname()` — they are the second line of the applicant's cell, not
  columns of their own — is this plugin's own XSS boundary, as core's participants table has its
  own. Gate `AM`.

  **Both teacher archetypes hold `moodle/course:viewhiddenuserfields`**, so on a stock site
  `hiddenuserfields` never narrows what a teacher sees here; it bites a custom role holding
  `moodle/site:viewuseridentity` without that override. A test using a stock teacher to prove the
  hidden-field rule asserts the opposite of what it looks like it asserts.

- **The queue has no initials filter, and hiding the bar was never the same as removing it.**
  `get_sql_where()` reads `prefs['i_first']`/`['i_last']` and never consults `use_initials`, and
  `table_sql::query_db()` appends the result to both the count and the data query — so `out(50,
  false)` hides the control and leaves the filter running. Measured: a stored `i_first = 'Z'` took
  a three-row queue to zero with no bar on the page. The preference lives in
  `$SESSION->flextable`, not in a user preference, so it survives page loads invisibly. The
  override returning `['', []]` is the complete kill for the FILTER; emptying
  `$userfullnamecolumns` also works and silently costs the fullname column its sub-sort links.
  Gate `AN`.

  **The bar is a second override, and both are needed.** `initialbars()` is forced to false so the
  control is not drawn — with `use_initials` false, `get_initial_first()` returns null and
  `print_initials_bar()`'s condition fails on all three terms. It is an override and not a call
  because the argument is not the caller's to make: `capture_table()` passes true to `out()`, and
  core's dynamic-table service passes true unconditionally. Killing only the filter leaves an A-Z
  bar that silently does nothing when clicked, which is worse than either end state. Gate `AP`.

- **The instance's comment wording has ONE reader, `\enrol_apply\local\commentlabel`, and its
  three sinks disagree about escaping.** `customtext2` heads the applicant's comment box, the
  queue's comment column and the review page's comment label. Two of those render raw and want the
  **escaped** spelling — the queue header goes through `flexible_table::print_headers()` →
  `html_writer::tag()`, which concatenates its content without escaping it, and a moodleform
  element label is a triple stash in `element-template.mustache`. The third, `review.mustache`'s
  `{{commentlabel}}`, is a **double stash** and wants the **plain** spelling; the escaped one shows
  the reader the entities. That is why `custom()` takes an `$escape` flag rather than deciding for
  everybody, exactly as core's `field_controller::get_formatted_name()` does.

  **Only the `?id=` queue may carry it.** The site-wide and mentee scopes span instances, each free
  to word the question differently, so a single heading there would be true of some rows and false
  of others. The table falls back to the generic heading whenever its scope carries no instance.

  **The value can be a leftover recipient list.** Upstream stored the notification recipients in
  this column until 2016 and the 2022 fix retro-edited the step that wrote them, so a site past
  that savepoint kept `$@ALL@$` as its "label". `db/upgrade.php` clears the stored ones;
  `custom()` also falls back for it, because `restore_instance()` does **not** sanitise
  `customtext2` and an archive can bring one back. Only that literal is recognised — the
  comma-separated user-id list the column could also hold is indistinguishable from a real label.

  Nothing in any pipeline can see which stash a value lands in, so gates `AJ`, `AK` and `AL` are
  what hold this.

- **A name this plugin renders itself needs `'escape' => false`, and there is nothing in the
  pipeline that will tell you.** `format_string()`'s escape flag defaults to **true**, so the
  bare call returns the *escaped* spelling; every double stash in this plugin's own templates
  then escapes it a second time. Measured on 5.1 and 5.2: a group named `R&D < Team` reached
  the reader as the literal text `R&amp;D &lt; Team`. Two calls had it — the group chooser in
  `renderer.php` and the course name in the "new application" notification, whose template
  docblock had claimed since it was written that "every label and value arrives in its PLAIN
  spelling". `tests/renderer_test.php` pins both, and each of the two mutations reddens exactly
  one of its tests.

  **The opposite calls in this plugin are correct and must not be "fixed" to match.**
  `edit_form.php:76` and `:327` feed moodleform selects, the queue's comment heading feeds
  `print_headers()`'s `html_writer::tag()`, and every `$PAGE->set_heading(format_string(...))`
  feeds a triple stash — all four sinks render raw and want the escaped spelling. The rule is the
  sink, never the helper.

  **A role name has no single spelling, and the sentence that used to stand here said it had
  one.** It claimed `get_assignable_roles()` always returns `format_string()` output, so the
  escaped spelling was "all core will give you" and a **triple** stash was therefore correct.
  Half of that is true. `role_get_name()` runs `format_string()` only when `role.name` is
  non-empty; when it is empty the name comes from a bare `get_string()` — `defaultcoursestudent`
  and its siblings — that has never been escaped at all (`lib/accesslib.php:4575-4594`, the same
  on both branches). **Every one of the eight roles a stock site ships has an empty `role.name`**
  — measured on m502, where `manager`, `editingteacher`, `student` and the rest all return `[]`
  while the site's own custom role returns `R&amp;D coordinator`. So the list handed to the
  chooser mixes the two spellings, and no single stash is right for all of it.

  The renderer therefore normalises: it puts every name through
  `format_string($name, true, ['context' => $coursecontext])` before the template sees it. That
  is a no-op on the already-escaped half — `format_string()` is idempotent, because the ampersand
  rule skips an existing entity, measured — and escapes the other half, after which the triple
  stash is correct for every member, exactly as core's own `element-select.mustache` is. It is
  still the one place in this plugin's templates where a NAME goes through a triple stash (every
  other one carries markup the renderer built); what changed is that the renderer now earns it
  instead of assuming it.

- **`allow_apply()` guards BOTH doors, and until recently it guarded only the offer.** It is
  the whole eligibility predicate — instance status, `customint6`, the enrolment window, and the
  `customint5` cohort restriction with its `-1` unresolved sentinel — and its only callers were
  `enrol_page_hook()` and the form's `check_access_for_dynamic_submission()`. Both are
  presentation. `submit_application()`, which is what actually writes the enrolment, checked the
  lock, the duplicate and the `customint3` cap and nothing else, so every one of those
  restrictions was a property of two screens rather than of the plugin. Any other caller — a
  task, a web service, an import — walked past all of them.

  It is now re-checked **inside the existing lock**, first thing, next to the duplicate and cap
  checks that were always there. The comparison is `!== true` because the return is
  `bool|string` and anything that is not exactly `true` must fail closed — the cohort refusal is
  generic today, but the signature still permits detail. Keep it generic: it is rendered to any
  authenticated non-member, and on the production platform a cohort's name says which security
  force a course is for (`test_allow_apply_admits_only_cohort_members` asserts the name is absent).

  **Do not repeat the claim that this closes the form's race; it mostly does not.** Both
  transports re-run `check_access_for_dynamic_submission()` on the SUBMIT request, immediately
  before the write — `apply.php:63` calls it on every request including the POST, and core builds
  the modal's form with `$isajaxsubmission = true`, whose `dynamic_form::__construct()` runs the
  same check before `core_form\external\dynamic_form::execute()` reaches
  `process_dynamic_submission()`. So an applicant removed from the cohort while filling the form
  in is already refused there, and refused *better*: the form throws `cantenrol`, which names a
  reason. What is left for this guard is the intra-request gap between that check and the write,
  and — the real point — every caller that is not the form.

  **The second argument is load bearing and is the half a reviewer skips.** `allow_apply()` read
  `$USER` internally, which is right for the two screens (both ask "may *I* apply?") and wrong
  for a write path handed an explicit `$userid`. With the bare one-argument call, a caller
  enrolling somebody else has the cohort clause evaluated against **the operator** — so an
  admin who happens to be a cohort member admits an applicant who is not. The parameter is
  optional and defaults to the current user, because callers **outside this repository** reach
  this method through `is_callable()` and pass one argument, and all of them document it as
  resolving for `$USER`. `mutations/gates.conf` carries both halves: `Q` deletes the guard, `R`
  keeps it and drops the user id, and only the cohort test can see `R` — which is why that test
  puts the operator inside the cohort and the applicant outside it.

  **The refusal is reported through `\enrol_apply\local\application_result`, and the reason it
  has THREE states rather than a bool is the whole point.** The old `bool` fused "an application
  was already there" with "this was refused", which need opposite treatment — so
  `process_dynamic_submission()` could not route them and discarded the value, sending every
  outcome to `applied.php`. That page is itself gated on a `{user_enrolments}` row for the
  instance, so a refusal, having written none, was turned into a bare `invalidaccess`. The
  realistic way in was losing the race for the last place under `customint3`.

  Now: `created` and `already_applied` go to `applied.php` as before; `refused` pushes
  `\core\notification::error()` and returns `/enrol/index.php`. One branch serves **both**
  transports because the notification is session-carried — `apply.php` `redirect()`s to the url
  and the modal assigns it to `window.location`. Keep `already_applied` on the acknowledgement:
  the ordinary double submission reaches it, the applicant really does have an application, and
  routing it to an error would break the commonest path to buy nothing.

  **`refused()` throws on an empty reason rather than falling back to a generic string**, because
  a fallback would reinstate the unexplained refusal while hiding the caller that produced it.
  The lock branch reports `already_applied`, which is what a failed acquisition has always been
  taken to mean here — calling it a refusal would tell the applicant to try again at the moment
  it worked.

  **Testing this needs `tests/fixtures/testable_application_form.php`, and the reason is a trap.**
  `get_data()` returns **null** on a unit-built `dynamic_form`: the `_qf__` marker is absent, and
  supplying it drives the form into `require_sesskey()` and dies in `sessionlib`. Null is harmless
  for the routing, so the routing tests could use a plain form — but it silently empties the
  profile-update offer, because `diff::compute()` over no data finds no changes and
  `offer::stash()` returns before writing. So "a refused application stashes nothing" **passes
  against a build that stashes unconditionally**. The fixture overrides `get_data()` so the stash
  can actually happen, and `test_a_created_application_does_stash_a_profile_offer` is the control
  that proves it does.

  One thing that null also reveals: the *created* path hands `$data` straight to
  `submission::create()`, which is typed, so null `TypeError`s there. Production never sees it —
  `apply.php` calls this only inside `else if ($form->get_data())` and the web service only after
  `is_validated()` — but a test using a plain form on the success path will hit it.

- **One form class, two transports, and only one of them runs core's guards.**
  `\enrol_apply\form\application_form` is a `\core_form\dynamic_form`. The modal reaches it
  through core's `core_form_dynamic_form` web service; `apply.php` renders the same class on a
  page for a browser with no JavaScript. `dynamic_form::__construct()` runs
  `validate_context()` and `check_access_for_dynamic_submission()` **only when the AJAX web
  service built it**, so `apply.php` asks the same rule itself, `require_may_apply()`, and before
  `set_course()`: a refusal is printed on that page, which would otherwise show the course's name and
  blocks to somebody who may not enter it (gate `RP1`). A guard the second transport cannot reach is not a guard.

  Two things about that page transport bite hard and silently. A `dynamic_form` adds **no
  action buttons** — the modal supplies its own Save — so rendered on a page it produces a form
  nobody can submit; `apply.php` passes `showbuttons` to ask for them. And the instance id must
  **not** be passed as the form's `$ajaxformdata` argument:
  `moodleform::_process_submission()` treats a non-empty `$ajaxformdata` as the entire
  submission, so the `_qf__` marker is never seen and the form silently never submits, with no
  error anywhere.

- **The form is built from the instance id alone.** The course is derived from it. Requiring a
  course id alongside makes every real entry point throw `invalidenrolinstance`, because the
  card's button links to `apply.php?instance=N` and nothing else — while any hand-built url
  carrying both ids works perfectly, which is exactly how it survives both unit tests and
  manual checking. `test_the_form_builds_from_the_instance_id_alone` pins it.

- **The log-in-as guard here is deliberately stricter than core's.** `enrol/index.php` refuses
  a log-in-as session only when `$USER->loginascontext->contextlevel == CONTEXT_COURSE`, so an
  administrator who used "Log in as" from a profile page walks straight past it. Submitting an
  application in somebody else's name is impersonation whichever screen it started from, so
  `check_access_for_dynamic_submission()` refuses every log-in-as session.

- **Confirmation scales with the field count.** At or below
  `application_form::CONFIRM_EACH_UP_TO` (3) editable fields, each gets its own "is up to date"
  checkbox; above that they share one. Only *editable* fields count — a locked field is
  read-only and never confirmed — and with nothing filled in there is nothing to confirm in
  either mode. The error under an unticked one says what to do (`confirmfieldrequired`,
  `confirmalldetailsrequired`), never the checkbox's own text again; a required question has one
  message for the browser and the server (`answers::required_message()`).
- **Every Behat step of this plugin names the application** (apply, applied, applicant,
  application) outside its quoted values: two plugins of one site that define the same step make
  Behat refuse every scenario of the default suite, and no single-plugin CI sees it.
  `tests/local/behat_steps_test.php` holds it, and that no line of a feature answers to a core step too.

- **Nothing below the form honours a field lock.** `user_update_user()` consults no capability
  and no `field_lock_*` setting; `profile_save_data()` performs no authorisation check of any
  kind and writes whatever is on the object. Core's only defence against a forged post is
  `setConstant()` winning in `exportValues()`, and this plugin does not render a locked field
  as an input at all, so there is no constant to win. `\enrol_apply\local\profilewriter`
  therefore recomputes the writable set from the instance and the user and never trusts the
  keys it was handed — that recomputation *is* the guard, and deleting it reddens six tests.
  **The user is read again from the database, never taken from the caller**: `profile.php` hands
  over the session's `$USER`, which core refreshes only on `user/edit.php`, so an
  `unlockedifempty` field the write had just filled read as empty and could be overwritten again
  in the same session (gate `XA40`; the write copies what it wrote back into `$USER`, `XA41`). A
  user whose auth plugin names an `edit_profile_url()` has every field locked in
  `fields::classify()`, custom ones included, because core's profile page redirects them before
  editing anything; the write needs no check of its own, since it writes only what `classify()`
  calls editable (`XA42`/`XA43`; the stand-in auth plugin goes through core's DI).

- **An enrolment form may add to a profile but never empty it.** Core's own boundary would
  erase: `profile_field_base::edit_save_data()` ignores a value only when the property is
  ABSENT, so an empty string is written straight through. Blanking somebody's stored details
  as a side effect of applying for a course is not something an applicant asked for.

- **The completeness gate must not read through `profile_user_record()`.** Its
  `$onlyinuserobject` parameter defaults to true and
  `profile_field_textarea::is_user_object_data()` returns false, so a textarea custom field is
  simply absent from what it returns — it reads as permanently empty, and the applicant is
  told to fill in a field they already filled in, forever, with no way to satisfy the gate.
  `enrol_gapply` has exactly that defect. Read each field with `fields::current_display()`.

- **A custom profile field is its TYPE's, on every surface; never read or write its column as
  text.** `\enrol_apply\local\customfield` is the one door: the form draws it with
  `edit_field_add()`, fills it with `edit_load_user_data()` and asks `edit_validate_field()`; the
  snapshot, the notification, the locked rows, the offer and the completeness check use
  `customfield::display()`; the write is the type's `edit_save_data()`, after
  `customfield::errors()` asks `edit_validate_field()` again, because an offer accepted on
  `profile.php` is written long after the form validated it and core keeps no unique index on
  `{user_info_data}` (gates `SR1`-`SR3`). The column holds the
  type's own shape (`profilefield_brasilufmunicipio`: JSON, plus a stored `"1"` for "nothing
  chosen"), so a plugin-side `trim($data) !== ''` or string compare is wrong for it. Three things
  bite. **A type may read its extra elements with `optional_param()`** rather than from the value
  it is handed, and neither the modal (one `formdata` string) nor `profile.php` (instance and
  sesskey only) puts them in the request, so `customfield::with_request()` does, and puts the
  request back; the offer therefore carries every element of a change under `values`, never the
  display text. Those extra elements come from the POSTED values
  (`application_form::with_posted_extras()`), not from `get_data()`: `MoodleQuickForm_select`
  exports nothing for a select with no options on the server, which is what the municipality
  select is until its JavaScript fills it. **"Required" is handed to the type before construction** (`profile_field_menu`
  builds its "Choose..." option in its constructor), and the type attaches its own rule, so a
  required error is never put on a hidden element. **`text` and `social` are shown verbatim**,
  not through `display_data()`, whose `format_string()` strips from a bare `<`. The fixture is
  `tests/fixtures/municipality_field.php`; ci.yml and `mdl ci` install that plugin, and its tests
  skip without it. Gates `PF1`-`PF16`.

- **`enrol_apply_submission` is the one table nothing deletes on the way past.** Everything
  else the plugin owns is destroyed exactly when it becomes interesting: the
  `enrol_apply_applicationinfo` row goes on approval, on cancellation and in `unenrol_user()`,
  and the `user_enrolments` row goes with the enrolment. So the durable record is keyed by
  `courseid` + `userid`, with `enrolid` and `userenrolmentid` as references that are allowed to
  dangle. Deleting the user does pseudonymise it: the `user_deleted` observer calls
  `submission::pseudonymise_user()` (applicant records: userid 0, blank texts, no answers; records
  they decided: `decidedby` 0 only), because `delete_user()` calls no privacy provider; gates
  `XA90`-`XA95`. Two consequences a reader keeps rediscovering:

  **`delete_instance()` no longer deletes it**, which inverts what that method used to do to
  the plugin's data as a whole. It stays responsible for `enrol_apply_applicationinfo` and
  `enrol_apply_groups`. `test_delete_instance_keeps_the_submission_rows` pins it, with those
  two tables as the controls.

  **The natural key is deliberately NOT unique**, though the slice plan specified
  `UNIQUE (courseid, userid)`. Course deletion pseudonymises by zeroing `userid`, so a deleted
  course with two applicants gives two rows with the same pair — measured, not reasoned: with
  the key in place PostgreSQL says `duplicate key value violates unique constraint`. Cancelling
  and re-applying is a second, independent collision. And a third: uniqueness is enforced per
  enrolment METHOD, not per course. The lock in `submit_application()` is keyed on the instance
  id and the user, and the guard behind it is a `{user_enrolments}` lookup by `enrolid`, so a
  course carrying two apply instances — which the plugin supports on purpose — lets one user
  hold two pending rows sharing `courseid` and `userid`. Measured: both `submit_application()`
  calls succeed (they now return `application_result::created()`). Note that `mdl phpunit-init`
  alone does **not** rebuild an existing table, so a mutation of `install.xml` runs against the
  old schema and reads as harmless — drop the test database first
  (`admin/tool/phpunit/cli/util.php --drop`) and confirm the index really changed before
  believing the result.

- **Only the two user columns carry a foreign key, and that is what core's privacy test
  reads.** `core_privacy\privacy\provider_test::test_table_coverage` decides a table holds
  personal data by looking for a column literally named `userid`, or a single-field
  `<KEY TYPE="foreign">` to `user.id`. Nothing else — indexes are never inspected. So `decidedby`
  is invisible without its key: measured, the failure message goes from
  `enrol_apply_submission (userid)` to `enrol_apply_submission (userid, decidedby)` once the key
  is added. `courseid`, `enrolid` and `userenrolmentid` get plain indexes instead, because the
  row outlives all three on purpose and a foreign key would document an integrity claim the
  design breaks by construction.

  Two traps around this. An `<INDEX>` and a `<KEY>` over the same field set is a real defect:
  `install.xml` loads it silently but `xmldb_table::addKey()` throws the moment the matching
  `db/upgrade.php` step builds the object. And **this test does not run in the plugin's CI** —
  moodle-plugin-ci resolves to `--testsuite enrol_apply_testsuite`, which is this repo's
  `tests/` directory only. Invoke it deliberately:

  ```sh
  docker exec m503-webserver-1 php /var/www/html/vendor/bin/phpunit --no-coverage \
    --filter test_table_coverage --testsuite core_privacy_testsuite
  ```

- **Pseudonymise from `\core_course\hook\before_course_deleted`, never from the
  `course_deleted` event.** `delete_course()` (`lib/moodlelib.php`) dispatches the hook, then
  empties the course, then calls `context_helper::delete_instance(CONTEXT_COURSE, ...)`, and only
  then triggers the event. Every privacy provider query is wrapped in a JOIN against `{context}`
  by `contextlist::add_from_sql()`, so a row still carrying a real `userid` after that point is
  personal data no subject access request can reach and no erasure request can delete — silently.
  Core also swallows an observer exception with nothing but a `debugging()` call.

  **Both routes leave the row looking identical**, because both complete inside
  `delete_course()`. So every straightforward test passes with the call moved to the observer.
  `test_the_pseudonymisation_runs_from_the_hook_and_not_from_the_event` is what tells them apart:
  it silences the hook with `redirectHook()` and asserts the row is then NOT pseudonymised.

- **The `course_deleted` observer sweeps orphans, not the trail.** Hook callbacks are loaded
  from every plugin directory on disk with no enabled check, so the pseudonymisation above runs
  whatever the plugin's state — which means the observer is not the safety net for that. The gap
  it does close is different: `enrol_course_delete()` (`lib/enrollib.php`) resolves its plugin
  objects from `enrol_get_plugins(true)`, so a **disabled** plugin's `delete_instance()` never
  runs, yet core deletes the `enrol` and `user_enrolments` rows anyway and leaves the two tables
  that key off them pointing at nothing. The observer deletes rows whose parent is gone, rather
  than rows of one course, because by then there is no `enrol` row left to join a courseid to.

- **The retention setting stores SECONDS despite being called `retentiondays`.**
  `admin_setting_configduration` always does, whatever unit the administrator picks in the
  dropdown. `\enrol_apply\local\submission::retention_seconds()` is its only reader for that
  reason, and `test_the_retention_setting_is_read_as_seconds` pins it.

- **The backup's `users` gate cannot be tested through a restore.** With users excluded there is
  no user mapping either, so the restore drops the record whatever the backup did — a
  restore-based test passes with the gate deleted. The gate exists to keep personal data out of
  the archive *file*, so the test reads `course/enrolments.xml` directly
  (`test_the_audit_trail_is_only_written_to_the_archive_with_users`).

  That test pins only the `users` axis, and `users` is not the whole gate — the kept-roles half
  of core's predicate is the next bullet, pinned separately by
  `test_a_kept_roles_copy_carries_only_the_kept_users_data` and
  `test_an_excluded_applicant_does_not_reach_the_copied_course`.

  `anonymize` is a third axis, read in the same place: when on, `$users` is forced off, so none of
  the three personal sources is defined (core drops `user_info_data` and blanks `users.xml`, and
  cannot scrub the comment or the answers). Pinned on the archive file by
  `test_an_anonymised_backup_carries_no_personal_data`.

- **"Are users included?" is not the users setting.** Core gates its own `<user_enrolments>` on
  `empty($keptroles) && $users`, with a second branch for a course copy that keeps roles
  (`backup/moodle2/backup_stepslib.php`, identical on 5.1 and 5.2). The async copy task sets the
  `users` setting to `1` whenever roles are kept **and** user data is wanted, so reading that
  setting alone disagrees with core in both directions: with kept roles and user data it writes
  personal data for users core excluded, and with kept roles and no user data it writes nothing
  while core still writes those enrolments. Reproduce core's whole predicate; do not narrow it.

  **Nest the role check inside the users gate; do not put it beside one.** Core writes its own
  kept-role `<enrolment>` rows even with user data off, and matching that is wrong here. With
  user data off, core forces the restore's users setting off and its enrolments setting to
  `ENROL_NEVER`, so no apply instance and no user enrolment reaches the destination — core
  re-enrols the kept-role users through the manual plugin afterwards instead. Anything this
  plugin wrote in that cell would be a comment and a profile snapshot in an archive with
  nowhere to go, which is the exposure the gate exists to prevent.

  **Both halves of the role predicate matter.** `ra.roleid IN (kept)` is the obvious one;
  `ra.contextid = <course context>` is the one no fixture pins by accident, because the data
  generator assigns every role at the course context. Somebody who is a student here and a
  teacher elsewhere holds the kept role but not *here*, and core writes no enrolment for them —
  a fixture with a role held in a second course is what keeps that half honest.

  Use `EXISTS` rather than core's `INNER JOIN {role_assignments}`: a user holding two of the
  kept roles matches the join twice and the same row is written to the archive twice.

  **The leak reached the destination database, not only the archive — and believing otherwise
  argues you out of the test that catches it.** `enrol_apply_applicationinfo` is keyed on the
  `enrol_apply_userenrolment` mapping, which misses for an excluded user, so those rows really
  are dropped on restore. `enrol_apply_submission` is keyed on the USER mapping, and a
  kept-roles copy annotates every course-context role assignment into users.xml
  (`backup_roles_structure_step`, ungated by kept roles), so that mapping resolves and the row
  inserts. Drive `copy_helper::create_copy()` and its adhoc task and assert on the copied
  course's rows.

  Testing it needs `MODE_COPY`: `backup_controller::set_kept_roles()` throws
  `cannot_set_keep_roles_wrong_mode` in any other mode, which is why `copy_enrolments_xml()`
  passes it to `backup_course()` while every other backup in `tests/backup_test.php` is
  `MODE_SAMESITE`.

- **Core wires a plugin's restore handlers to every `<enrol>` element, not just its own.** A
  restore with `enrolments` set to "never" maps every old enrol id onto the course's **manual**
  instance, so `get_new_parentid('enrol')` returns a valid id belonging to another enrolment
  method. Measured before the guard existed: an `enrol_apply_groups` row was written against a
  manual instance, which nothing owns and nothing ever cleans up. `get_apply_instanceid()` in
  `restore_enrol_apply_plugin` is the one check both handlers go through.

- **On restore, a record whose applicant cannot be mapped is dropped, not zeroed.** An ownerless
  profile snapshot is not an audit trail, it is loose personal data. A missing *decider* is only
  zeroed, because the record is still the applicant's and still means what it says.

- **The snapshot is rows in `enrol_apply_answer`, and a second table is a second place for a
  deletion to miss.** It replaced the JSON column `userinfodata` (D18 in
  `docs/design/custom-application-fields.md`), so privacy, pseudonymisation, retention and backup
  each handle one copy. Every path that deletes records deletes their answers FIRST, through
  `submission::delete_answers()` (a condition on the record table: the rows carry no user, course
  or date of their own) or `submission::delete()`; the daily `purge_submissions` sweeps any row
  whose record is gone anyway, whatever the retention. A decider's erasure never touches them. `submission::write_answers()`
  is the one writer — submission, the 2026101300 upgrade and the restore of an old archive's
  envelope all go through it — and `answer_record()` is the one check, which a restored
  `<answer>` row takes too. Core's `test_table_coverage` cannot see the table (no `userid`, no key
  to `user.id`), so the provider declares it by hand.

  **The restore finds a row's record through `get_new_parentid()`, which returns the LATEST id
  mapped under that name**, not the parent of this row. A record the restore skips (its applicant
  unmapped, or already in the course) must therefore still call `set_mapping()` — to 0 — or its
  answers attach to whichever applicant was restored before it. Gate `CF5K`.

  **A restored answer's key is translated, because readers act on the id in it.**
  `restored_answer_key()` maps an `a_<id>` key to the restored question (every restore gives the
  instance's questions new ids, even on the same site, and the report's per-question columns look
  answers up by key), keeps an unmapped one only on the same site (a shared question, as
  `restored_field_id()` says), and drops a `c_<id>` key from another site: the masking judges it
  against the visibility of whatever profile field has that id HERE, and the archive does not say
  which field it was. `s_` keys travel only for a column a snapshot can hold
  (`fields::is_snapshot_standard_key()`); any other shape is dropped, and `formatter::shows()` hides a key
  that is not `s_`, `c_` or `a_`. The old envelope goes through the same rule. Gates `SR5`-`SR8`.
  A restored record keeps `userenrolmentid` only when that row is the applicant's in the restored instance,
  is skipped for a status outside `submission::STATUSES`, and carries no decided role or groups while
  pending. The restored field configuration is NOT re-validated with `config_form_validation()`: the core
  generator's default `configdata` (displaysize 0) fails the text type's own validator, and the validators
  index keys without guarding them. Gates `XA60`-`XA79`.

  **The custom report's snapshot column aggregates the rows in SQL** (`submission::aggregate_sql()`,
  `sql_group_concat()` with two control characters as separators, which `answer_record()` keeps
  out of the data); the queue reads its page's answers in ONE batch query after the rows
  (`applications::query_db()`). MySQL truncates `GROUP_CONCAT` at `group_concat_max_len` (1024
  bytes by default; MariaDB 1M) and `parse_aggregate()` drops a row cut in half.

- **The two privacy roles are erased and exported differently, and neither is symmetric.** A
  record belongs to its APPLICANT: it carries that person's comment and, in its answer rows, their
  profile snapshot. So a
  decider's subject access export gets the decision — status, dates, which method — and never
  the applicant's words, and an erasure request from a decider only zeroes `decidedby` rather
  than deleting the row. Deleting it would destroy a third party's data under a request that
  third party never made. An applicant's own erasure does delete the row whole. Deleting the
  user account (no privacy request) pseudonymises the same way: `submission::pseudonymise_user()`.

- **The export path needs a per-record discriminator, not a per-instance one.** The state
  machine deliberately produces more than one record per course and user — cancelling and
  re-applying is the ordinary route — so a path keyed on the enrolment method silently exports
  the newest record over all the others. That is the same defect this slice fixed for
  `enrol_apply_applicationinfo`, arriving again by a different route. The row id is what keys it.

- **The retention sweep spares a record whose application is still in the queue.** Nothing ever
  expires a pending application (`apply()` enrols with `timeend = 0` precisely so
  `process_expirations()` cannot reach it), so age alone does not make one finished. Its record
  holds the profile snapshot the review page shows, which no other table keeps: the decision
  methods would rebuild a missing record through `submission::ensure()`, but without the
  snapshot, and an approval from core's "Edit enrolment" screen, which never reaches `ensure()`,
  would be recorded nowhere. Once the application leaves the queue, by any route, the age still
  counts from `timecreated`: a decision does not restart the clock, so an application that
  waited longer than the retention period loses its record at the next run after it is decided.
  That is deliberate (see `purge()`), and `test_a_record_is_swept_once_its_application_is_decided`
  and gate `F4H` hold it.

- **The restore de-duplication cannot be keyed on `enrolid`.** `restore_instance()` ends in
  `add_instance()`, so every restore creates a brand-new enrol row and no existing record can
  carry the id the restore just made — the check would be dead code that always inserts. Key it
  on `courseid` + `userid` + `timecreated`, and note that only a restore into an EXISTING course
  can reach it at all, which is what `test_restoring_the_same_course_twice_does_not_double_the_trail`
  sets up.

- **An upgrade step's DDL guard does not make its DML idempotent.** `upgrade_plugin_savepoint()`
  runs after the whole step, so a failure part way through a backfill loop leaves the rows
  already written committed and the stored version unchanged — and re-running the upgrade, which
  is the standard recovery, re-enters the step with `table_exists()` now true. The backfill needs
  its own per-row existence check. Measured on the live m502 database: two extra runs of the
  2026082300 step change nothing.

- **A node serves new code before the upgrade has run, and core blocks no page for a pending
  plugin upgrade** (only a core upgrade redirects). Measured on the mini cluster with the G2 code
  deployed and the step pending: `delete_instance()` stopped on `Class "enrol_apply\local\groupoffer"
  not found` (core's class map is rebuilt by the upgrade's purge, not by the deploy), and every
  course deletion failed, because `tool_recyclebin` backs the course up first and the backup read
  `enrol_apply_options`. So every path that existed before a schema change asks
  `enrol_apply_plugin::options_schema_ready()` (the stored plugin version, shared by every node
  through the config cache and changed by the upgrade itself) before touching the new tables or
  classes: `delete_instance()`, the `course_deleted` sweep, the backup structure, the restore
  handlers and `group_route_fields()`, and the two classes check it on every entry point.
  `ENROL_APPLY_OPTIONS_SCHEMA` is pinned to the step that creates the tables by
  `instanceoptions_test::test_the_schema_version_is_the_step_that_creates_the_table`. Cron is safe
  on its own: it refuses to run while an upgrade is pending. A later schema change needs the same
  gate, with its own constant: `ENROL_APPLY_FIRST_RESPONSE_SCHEMA` and `first_response_schema_ready()`
  guard `timefirstdecided` in `decide()`, the backup, the restore and the report entity (gates
  `FD4`, `FD6`, `FD7`, `FD14`), pinned by `first_decision_test`. Gates `LB2`-`LB4`, `OB1`, `BK1`, `RS4`, `RS5`; `delete_instance()`'s
  own gate has none, because under PHPUnit the classes' gates cover it: what it stops, the fatal of a
  node whose class map predates the deploy, is reproduced on the mini cluster only.

- **A backfill's predicate must be the queue's predicate, timeend clause included.** "Not
  active" is strictly weaker: `process_expirations()` re-suspends an ACTIVE enrolment whose
  period ran out, so somebody approved long ago reads as `status != active` and would be
  backfilled as an application nobody ever decided. A false audit row is the one thing this
  table must never hold.

- **Do not add a `<> 0` filter to the privacy user lists.** `decidedby` is 0 on every undecided
  application and `userid` is 0 on every pseudonymised one, so the filter looks necessary — but
  `userlist::add_from_sql()` wraps the query in `JOIN {user} u ON u.id = target.<field>` and no
  user has id 0. The filter would be unreachable, so no test could hold it. What matters is the
  API: `add_userids()` does no such filtering.

- **`decide()`'s same-status skip is a guard, and it needed a narrow exception rather than
  deletion.** The skip stops a later no-op touch of an already-decided enrolment re-attributing
  the decision to whoever did the touching — `test_a_recorded_decision_is_not_restamped` pins
  exactly that. But it was also swallowing genuine second decisions: approve, suspend from the
  participants page, approve again, and the record never leaves `STATUS_APPROVED`, so the trail
  kept naming the first decider while `complete_approval()` queued a second notification and the
  applicant was told. The record denied a decision the plugin itself had announced.

  What separates the two cases is knowledge the CALLER has and the record does not.
  `confirm_enrolment()` only ever processes rows `get_pending_user_enrolment()` returned, which
  admits only this plugin's applications still awaiting a decision; the observer completes only an
  application the hook saw become active. Both know the enrolment genuinely moved, so `complete_approval()`,
  which both reach, passes `true`, as `cancel_enrolment()` does; `wait_enrolment()` passes
  `$moved` (see "Correcting a deferral's reason"). A bare `decide()` call knows nothing and keeps
  the conservative default, which is why the pinned test still passes unchanged — it is the
  control that the exception is narrow.

  The double pass is safe: both run in one request with one `$USER`, so the second restamps the
  same decider milliseconds later.

- **The decision's own writers must be able to CLEAR, not only to set.** `record_decided_groups()`
  and `record_outcome_message()` both returned early on an empty value, so no path could clear a
  stored one and a re-queued application silently inherited the previous decision's groups and
  message. `record_decided_role()` never had the defect. The message writer trims rather than
  testing for blankness, which keeps the two properties apart: whitespace alone is still not a
  message, and an empty decision still clears an earlier one. `confirm_enrolment()`'s gate is
  `array_key_exists('groups', ...)` and not `!empty(...)` for the same reason — a caller with
  nothing to say about the groups omits the key, which is what the out-of-band route does.

  Not setting is not enough there: core's "Edit enrolment" has no box, so before it completes an
  approval the plugin did not write itself, the observer calls `submission::forget_earlier_decision()`.
  The message and the note go; the role and the groups stay on the record only while the applicant still
  holds them in the course, by any route (owner, 2026-12). Gates `FE1`-`FE7`. A choice of groups
  none of which is still held is stored as `submission::NO_GROUPS`: `chosen_groups()` reads it as an
  empty array, join none, where the empty string is no choice and joins the method's own (`NM11`-`NM13`).

- **A decision's own data must be written BEFORE the enrolment is mutated, and never through
  `submission::decide()`.** `complete_approval()` runs **twice** for a queue approval:
  `enrol_plugin::update_user_enrol()` triggers `user_enrolment_updated` once it has written the
  row, inside the call, so `observers::user_enrolment_updated()` reaches `complete_approval()`
  first — and that call carries no operator input, because the event has none. That first pass
  acts on whatever the record says — the role it assigns, the groups it joins — so the decider's
  choices must already be recorded when `update_user_enrol()` is called; handed to the second pass
  (`activate()`'s own) as arguments, they would arrive after the first had acted on the instance's
  defaults. Nor can they ride on `decide()`: approval
  passes it `true`, but its same-status skip still applies to a re-deferral, which passes
  `$moved`, and would drop them in silence there. The outcome message is recorded by its own
  writer before the status changes, and the notification reads it back off the record rather than
  being handed it — which is also what lets the approval notification work at all, since that one
  is sent from an adhoc task long after any argument would have gone out of scope. The groups
  and the role both follow that shape now, and the ROLE is the one where the naive version is
  worst — worse than the groups, which is not what the earlier note here predicted. Two group
  lists **union**, so a group the approver deselected is joined anyway; but a membership at least
  carries a component and an itemid, so it is attributable and removable. Two different roles also both get assigned,
  and a role assignment records nothing about which pass wrote it — measured, two rows, both
  looking exactly like something a human did. The dates are the exception and need no record:
  `activate()` hands them to `update_user_enrol()` itself, so the row core writes already holds the
  one answer both passes see.

## Known limits

- A site-wide decider whose own enrolment in the course has lapsed is offered only the roles
  assignable in the system context (`groupscope::judging_context()`), so the method's default role
  applies to what they decide.
- For the same reader the identity fields are judged by core with `moodle/user:viewhiddendetails`
  in the system context, while the snapshot masking reads `moodle/course:viewhiddenuserfields`, so
  the two can differ when `showuseridentity` and `hiddenuserfields` overlap.
- `profilelink::viewable()` leaves the decision to core's `can_view_profile()`, where
  `viewable_ids()` reads through the helper; the batch is the stricter of the two.

## The phpcs trap that keeps costing a CI round

`PSR12.Classes.OpeningBraceSpace` rejects a blank line between `class X {` and the first
member. It reads as normal spacing and it has already been reintroduced three times in
this repo, each time in a file written after the previous sweep. Before pushing:

```sh
rg -U -n 'class [^\n]*\{\n\n' --glob '*.php' .
```

Expect no matches. `phpcbf` fixes it too, but the grep is faster than a CI round.

## Testing notes

- **Test metadata lives in PHP attributes, not doc-comments, and the fleet's exception does not
  apply here.** `~/dev/CLAUDE.md` keeps `@covers` docblocks alive for plugins that still support
  Moodle 4.5, because moodle-cs on the 4.05 leg cannot see attributes and reports
  `moodle.PHPUnit.TestCaseCovers.Missing` for every method in the file. This plugin declares
  `$plugin->supported = [503, 503]` and `ci.yml` has no 4.05 job, so `#[CoversClass(...)]` is
  the correct form. PHPUnit 11.5.55 raises one test-runner deprecation per file carrying
  `@covers` in a docblock; the suite is at zero and a restored docblock puts them back.
- `tests/lib_test.php` drives the state machine directly against the plugin object. Note
  that `enrol_apply` must be added to `enrol_plugins_enabled` in `setUp()`, otherwise
  `enrol_get_plugin('apply')` works but nothing core-side treats the instance as live.
- Removing the `can_manage_application()` call from `confirm_enrolment()` must turn
  `test_confirm_enrolment_requires_the_capability` and
  `test_confirm_enrolment_is_scoped_to_the_course` red, and
  `operations_test::test_an_application_in_another_course_is_not_decided` with them, because the
  bulk path inherits that check. This one has no line in `gates.conf`.
- `enrol_page_hook()` only renders the card: the form is `application_form`, submitted through
  `apply.php` or the modal and tested in `tests/form/application_form_test.php`. `lib_test`
  renders the card through its `enrol_panel()` helper.
- `lib_test.php`'s `create_application()` bypasses `apply()` — it calls `enrol_user()` and
  inserts the applicationinfo row by hand — so it leaves **no** `enrol_apply_submission` row.
  Anything about the durable record must go through `apply_for()`, which invokes the real
  `apply()` through reflection and returns the messages it sent (a message sink cannot be
  nested). A test that quietly uses the wrong helper asserts on a table that is empty.
- **An unexpected `debugging()` does not fail the suite.** `advanced_testcase` re-emits it at
  teardown as `E_USER_NOTICE`, and Moodle's `phpunit.xml.dist` sets `failOnDeprecation` and
  `failOnWarning` but not `failOnNotice` (5.1 and 5.2 alike), so a core deprecation notice passes
  the PHPUnit gate. Read the notices in the output: a fixture profile field whose shortname another
  plugin had already used on the shared test site duplicated every queue row through
  `\core_user\fields::get_sql()`, and surfaced only as a notice about a duplicate
  `userenrolmentid`.
- **A PHP error inside a restore step leaves that restore's temporary tables behind**
  (`backup_ids_temp`), and every later restore in the same PHPUnit process then fails on them.
  When several `backup_test` tests fail together, read the first.
- **Page scripts and JavaScript are held by Behat alone.** `mdl mutate` runs PHPUnit, so
  `manage.php`'s filter reading and url threading, `report.php`'s call to `scope_to_method()`
  and everything in `amd/src/` have no gate, and `gates.conf` says so where each would be. The
  status filter's `status=` trap (read as `PARAM_INT`, the "any status" option's empty value
  became `ENROL_USER_ACTIVE`) was visible only to a scenario pressing the button: hand-built test
  urls never carry `status=`.
- `tests/local/bootstrap_compat_test.php` strips comments from each file before it scans
  (`markup_lines()`), so a comment naming a Bootstrap 4 class does not fail it here; its one blind
  spot is a JavaScript regex literal holding a comment marker.

## MDL Shield reviews

Pull request reviews by MDL Shield are **manual only**. Comment `!mdlshield review` (what is
new since the last review) or `!mdlshield review full` (the whole pull request) on a pull
request; the commands work for the repository owner and the `trusted_users` of
`.mdlshield/config.yml`, and a forced command ignores the filters and a draft's silence.
Nothing runs on its own because `include.branches` names a branch no pull request targets
(a non-empty include list is a requirement; an empty one was measured NOT to stop automatic
reviews).

- **A review is a counted resource, so ask for one on purpose.** The monthly quota is shared by every
  repository, and only a completed review uses one. The owner posts the command; a session never
  does without being told to for that pull request. Keep a pull request at or under **3,000 effective
  changed lines** (additions plus deletions after `exclude.paths`; the limit is MDL Shield's own
  and 12,000 is the hard one, forced reviews included): `mdl mdlshield size <repo-dir>` estimates it.
  One `review full` per pull request, after the local matrix is green. The rule and its reasons are
  in the fleet CLAUDE.md (section 4, "MDL Shield review budget").

- `.mdlshield/config.yml` and `.mdlshield/context.md` are read **from the default branch
  only** (`MOODLE_503_STABLE`), so a pull request cannot change the rules that judge it, and the pull
  request that first adds them is judged by the website settings instead. Both are
  `export-ignore`d and never reach the release zip. The file overrides the website for each
  key it names; an invalid file stops reviews for the repository until it is fixed, and an
  unknown key only raises a warning on the summary comment.
- **One Moodle version per repository.** There is no per-branch mapping, so the file pins
  `moodle.versions: ["5.3"]`, the one core the plugin supports.
- `fail_on.severity` is `high`: the check fails on an open finding at or above it. Code
  quality findings never block, only security findings do.
- The context file is project knowledge that **influences** the reviewer and is not a
  filter. Keep it in step with the code it states: capabilities, the web service list and
  the facts it calls deliberate. The website's own review context is replaced entirely by
  this file, not merged.
- On the website the repository still needs *Enable pull request reviews* and a granted
  preview access; the file cannot do either.

## When in doubt

Follow the patterns in existing files. The codebase is internally consistent — if a new
file feels like it matches no existing shape, re-examine the approach.
