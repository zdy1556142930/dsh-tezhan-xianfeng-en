# Tezhan Vanguard — Design and Implementation
Tezhan Vanguard is the solo-expert branch of the DSH task-plugin design: **no President, one Tezhan expert**. This document describes the architecture, contracts and data as implemented.

## 1. Positioning and identity
- No `team.leader` field is created and no `leader` role is registered. The team always contains exactly one expert.
- The single expert, bound to its one `provider/model`, performs viability diagnosis, planning, execution of every node, self-review, adjudication and final synthesis.
- Capabilities independent of headcount are retained: controlled state machine, DAG, acceptance/rework/attempt limits, user decisions, capability approval and persistent reuse, `advance`, fast stop, dashboard, node adjustment, in-place model change and task-isolated safety gates.

| Item | Value |
|---|---|
| Package | `@local/dsh-tezhan-xianfeng-en` |
| Public preset | `tezhan-en` (display name "Tezhan Vanguard") |
| Controlled role preset | `tezhan-en-role` |
| Host tool prefix | `tezhan_en_*` (12 tools) |
| Task directory | `<workspace>/.tezhan-en/runs/tz-.../` |
| Dashboard API | `/tezhan-en-dashboard/api` |
| Client slot | `tezhan-en-dashboard` (order 25) |
| Skill | `tezhan-xianfeng-en` |
| Persistent library env | `TEZHAN_EN_LIBRARY_DIR` |
| Evolution env | `TEZHAN_EN_EVOLUTION_DIR` |
| Catalog | 852 entries, 742 free/open-source |

These identifiers do not collide with Zongcai Thinktank or the Chinese edition (`@local/dsh-zongcai-thinktank`, `zongcai` / `zongcai-role`, `.zongcai/runs/zc-...`, `/zongcai-dashboard/api`), so editions can be installed side by side.

## 2. Architecture overview
| Component | Responsibility |
|---|---|
| `index.js` | Host plugin. Applies config, builds the `Coordinator`, starts the unref'd evolution timer, registers the 12 tools and the optional dashboard route. A root-level row with `dashboardClientOnly: true` is a side-effect-free carrier for the Client module scanner |
| `cordis.patch.yml` | Inserts the public `tezhan-en` preset, the `tezhan-en-role` preset and the root Client carrier |
| `lib/coordinator.mjs` | Orchestration core: start, stages, execute, advance, decisions, capability approvals, adjudication, synthesis, workflow strategy, status and evolution actions |
| `lib/validation.mjs` | Mission, team, options, plan, result, review, synthesis and subtask normalization and validation |
| `lib/prompts.mjs` | Prompt builders for triage, plan, node execution, review, split, adjudication, synthesis and direct execution |
| `lib/workflow.mjs` | Workflow algorithm registry, strategy selection, topological ordering, transitive reduction, parallel layers, critical path and difficulty hints |
| `lib/scheduler.mjs` | CPM critical-path/tail analysis, HEFT-style ready-node prioritization, failure signatures and breaker checks |
| `lib/auto-concurrency.mjs` | Hardware sampling, task profiling, hardware guardrails and provider-aware automatic concurrency |
| `lib/rate-control.mjs` | Adaptive AIMD limiter with success, 429/throttle and slow-response feedback and snapshot restore |
| `lib/evidence-cache.mjs` | Per-mission evidence/query cache with BM25 and term/CJK similarity ranking, RRF fusion and MMR de-duplication |
| `lib/early-stop.mjs` | VOI-style search saturation, low-score plateau and low-cost review screening |
| `lib/model-bandit.mjs` | UCB1 arm statistics for model-cascade selection |
| `lib/resilience.mjs` | Node terminal-state sets, usable/result checks, critical dependencies, dependency skips and ready-node computation |
| `lib/capabilities.mjs` | Capability-need matching, approval policy, isolated Python/npm/skill/source installs, persistent-library save/reuse |
| `lib/catalog.mjs` | Offline catalog loading, statistics, keyword/category inference and weighted catalog search |
| `lib/library.mjs` | Persistent capability library index, content-addressed objects and per-file SHA-256 verification |
| `lib/evolution.mjs` | Statistics-only experience, rule derivation, prompt profile, snapshots, rollback, update check/stage/apply and backups |
| `lib/control.mjs` | Dashboard-side control: ownership checks, pause/interrupt/abort/adjust/reassign/resume/cancel and graph layout |
| `lib/dashboard-http.mjs` | Authenticated JSON HTTP handler for `/tezhan-en-dashboard/api` |
| `lib/store.mjs` | Mission persistence, per-workspace run index and session-scoped listing |
| `lib/session-repair.mjs`, `scripts/repair-poisoned-session.mjs` | Repair malformed historical session messages after DSH is fully closed |
| `client.js` | DSH Web Client dashboard registered in `conversation.composer.dock` |
| `scripts/doctor.mjs`, `scripts/build-portable.mjs` | Offline preflight and portable ZIP builder |
| `catalog/free-capabilities.json`, `workflow-algorithms.json`, `evolution-kit.json` | Bundled capability, workflow-algorithm and evolution-kit registries |

### 2.1 Host and Client roles
The **Host** owns all tools, mission state, validation, model invocation through DSH subagents, capability installation, file writes and dashboard control. The Client renders the dashboard and calls the same-origin HTTP API; it never orchestrates the mission or calls a model. When the host profile has no `webServer`, the Host tools keep working and the dashboard route is simply not mounted.

### 2.2 Preset isolation
`cordis.patch.yml` inserts:
- `preset-tezhan-en` with preset id `tezhan-en`: moderator persona, time context, skill tools, skill filesystem with this package's `skills/` directory, the local Host plugin, ask-user, present and compaction. The moderator can call `tezhan_en_*`, `ask_user` and `present`; it does not analyze, plan, review or synthesize the expert's work itself.
- `preset-tezhan-en-role` with preset id `tezhan-en-role`: the controlled expert persona, time context, platform-appropriate shell tool (`bash` or `pwsh`), file read/write/search, job tools, web search/fetch, skill tools, DSH built-in skills, document tools and compaction. This preset is not a public task entry; the Host launches it.
- A root-level row with `id: tezhan-en-dashboard-client`, `name: '@local/dsh-tezhan-xianfeng-en'` and `config.dashboardClientOnly: true`. The Host `apply` returns immediately for this flag, so it creates no second Coordinator, library or route; the row exists only so the DSH 0.4 Client module scanner can find and serve `./client`.

## 3. Solo-expert constraint and routing
- `lib/validation.mjs` fixes `MIN_EXPERTS = 1` and `MAX_EXPERTS = 1`.
- `normalizeTeam` accepts `{"expert": {...}}`, a single role object, or `{"experts": [{...}]}` with exactly one item. Passing `team.leader` is rejected; so are zero or multiple experts.
- The expert `id` may be omitted (default `expert`). It must start with a letter, use only letters, digits, `_` and `-`, be at most 32 characters and not be reserved as `leader`.
- Each role requires `role`, non-empty `skills`, non-empty `knowledge` and `model.{provider, model}`. Optional fields include `reasoning_effort`, `max_tokens`, `discipline`, `tech_stack`, `responsibilities` and `notes`.
- `preflight` resolves the sole expert's route with DSH's real `resolveCallConfig`; no key is saved or returned. `tezhan_en_routes` lists actual registered routes without generating text.
- Model routing priority for a node attempt is: dashboard `model_override` > `model_cascade` scheduler route > the expert's base model. An explicit override is validated before saving; an unavailable route is rejected without changing state.
- `max_nodes` allows 1–48 so one expert can represent a simple task as one node or a complex task as a deeper DAG. Every node's `owner` must be that expert id.

## 4. Solo-expert stage flow
`Coordinator.stage(args, exec)` is the single controlled stage entry. All stages call `state.team.experts[0]`.

| Stage | Prompt builder | Main output |
|---|---|---|
| `triage` | `stageTriagePrompt` | `triage.json`: viability verdict, workflow mode, complexity, estimated nodes, topology, optimization goal/algorithms and rationale |
| `direct` | `directSolvePrompt` | Direct execution and delivery for simple tasks; no plan/DAG |
| `plan` | `stagePlanPrompt` | `plan.json` and `plan.md`: nodes, owners, dependencies, acceptance criteria and optimization |
| `review` | `stageReviewPrompt` | Per-node `review.json`: `pass`, `pass_with_gaps`, `rework`, `reject` or `incomplete` with feedback |
| `adjudicate` | `stageAdjudicatePrompt` | `adjudication.json`: backbone, adopted/rejected/merged content, conflicts, unresolved risks |
| `synthesize` | `stageSynthesizePrompt` | `synthesis.json` and `final/` artifacts |

- `tezhan_en_execute` maps to `Coordinator.expert`, which dispatches a ready node to the sole expert.
- `tezhan_en_advance` maps to `Coordinator.advance`, which batches reviews, dispatch and rework; see section 6.
- Triage chooses `direct` when the task is simple, single-step, low-risk and directly verifiable (`estimated_nodes=1`, algorithms empty). Otherwise it chooses `workflow`, where the minimum necessary nodes and 2–6 algorithms are planned. A non-`proceed` verdict leaves the mission in `awaiting_decision`.
- A `backbone` in adjudication must be a node with a real result. If no node has usable results, the Host writes the unfinished report directly without invoking adjudication or synthesis.
- Self-review: the review prompt explicitly requires searching for counterexamples, recalculating and verifying artifacts. The program forces acceptance criteria, attempt limits, gap-rework limits and rework/reject gates, but reviewer and executor are the same role and model. It is not an external independent audit.

## 5. State, files and archive
The state backbone is `intake → triage → (ready_for_direct | ready_for_plan) → executing → ready_for_adjudication → adjudicated → delivered`, with `direct → delivered` as the simple path. Decision and exception states include `awaiting_decision`, `awaiting_capability`, `escalated`, `paused` and `cancelled`. Node states include `pending`, `needs_rework`, `in_progress`, `submitted`, `passed`, `passed_with_gaps`, `incomplete`, `skipped`, `blocked`, `rejected` and `aborted`.

A mission lives in `<workspace>/.tezhan-en/runs/tz-.../`:
- `mission.json`: authoritative state (mission, team, options, nodes, reviews, decision, adjudication, synthesis, final, concurrency and last error);
- `ledger.jsonl`: append-only events such as `mission/created`, `expert/triage`, `expert/plan-accepted`, `node/submitted`, `expert/review`, `node/reassigned`, `expert/adjudicated` and `mission/delivered`;
- `triage.json`, `charter.json`, `plan.json`, `plan.md`, `adjudication.json`, `synthesis.json`;
- `nodes/<id>/attempt-<n>/`: prompts, results, reviews and evidence; `adjustments.json` and `reassignments.json` under the node directory;
- `evidence-cache.json`: per-mission query/evidence cache, never shared across missions;
- under `final/`: the main deliverable Markdown file and the adjudication/synthesis record (exact runtime filenames are returned by the delivery result and recorded in `manifest.json`);
- `manifest.json`: artifact verification, `node_status_counts`, `data_gaps`, `unfinished` and final paths;
- `artifacts/`, `vendor/`, `runtime/`: node artifacts and task-isolated dependencies;
- `runs/index.json`: session-scoped mission index used by the dashboard for fast loading.

`MissionStore` creates the runs directory on demand, rebuilds missing indexes and recovers from corrupt index data. Stage gates are enforced before state mutation; model replies are accepted only after structural and semantic validation.

## 6. DAG, scheduling and `advance`
`normalizePlan` requires valid node ids, existing dependencies, no self-dependencies or cycles, an owner from the team, at least one substantive node and a node count within `max_nodes`. `critical_depends_on` must be a subset of `depends_on`. `depends_on` orders execution and supplies context; only critical edges mean "if the predecessor is not completed, this node cannot meaningfully continue". Normal data/evidence gaps on ordinary dependencies do not block a dependent.

`lib/workflow.mjs` computes deterministic plan optimization: Kahn topological order, transitive reduction (critical edges are retained), parallel layers/width, critical path and node difficulty/effort hints, plus structural suggestions derived from the selected algorithms. The result is stored in `plan.optimization` and `summary.workflow_optimization`. It never deletes nodes, changes ownership or bypasses acceptance.

`tezhan_en_advance` and `Coordinator.dispatchExpertBatch`:
1. Load state once; review `submitted` nodes first; reconcile dependency skips and terminal states.
2. Select ready nodes (all ordinary and critical predecessors terminal; no failed critical predecessor) with CPM tail / HEFT-style priority.
3. Prepare prompts and role configurations, then call the expert for a bounded set concurrently with `Promise.all`.
4. Merge results **serially**: parse and validate each result, process capability needs, save evidence and attempt records, then submit and review. A single-node failure does not roll back already committed work from other nodes.
5. Rework when required and budget remains; stop on a capability gate, user decision, pause, cancellation, terminal state or step budget. Default `max_steps` is 12 (range 1–60); each node execution or review counts as one step.

Resource and safety controls:
- **Concurrency:** `max_parallel` defaults to `"auto"` or may be an integer 1–6 used as a hard cap. `auto_ceiling` (1–6, default 6), `provider_default_limit` (1–6, default 2) and `provider_limits` (provider → 1–6) shape automatic selection. `HardwareSampler` uses available parallelism, CPU-time delta and free/total memory; `profileTask` infers research, coding, document, local-heavy, mixed or general. `state.concurrency` records the decision and window snapshots and supports restart recovery.
- **AIMD:** success grows the window, 429/throttling halves it with cooldown, slow responses/timeouts reduce it. Windows are shared per provider across missions in one DSH process and independent across providers; each mission's hard cap still applies. A 429 is treated as a transport failure: it does not consume an effective attempt but still records metrics and lowers the window.
- **Time and retrieval budgets:** `attempt_timeout_ms` defaults to 1,800,000 ms (30 minutes; range 30,000–14,400,000) and is a Host hard timeout. `max_search_queries` (default 8, range 0–50) and `max_fetched_pages` (default 20, range 0–100) are prompt budgets; the Host enforces timeouts, concurrency, breakers, cache and commit merging.
- **Failure handling:** `max_same_failure` (default 2, 0 disables) trips the repeated-failure breaker using a normalized defect signature. Attempts are bounded by `max_attempts` (1–8, default 2) and gap rework by `max_gap_reworks` (0–3, default 1). In the default `failure_policy="continue"`, exhausted/rejected results become `incomplete` and the mission proceeds; `escalate` preserves the blocked/rejected + `escalated` user gate.
- **Early stop:** VOI-style search saturation after `saturation_queries` (1–10, default 2) queries add no new evidence; low-score plateau after `max_low_score_reviews` (0–6, default 3, 0 disables); `cheap_review_screen` skips a full review call for clearly unusable results.
- **Evidence reuse:** `evidence_cache` (default true) uses BM25 plus term/CJK-character cosine coarse ranking, RRF fusion and MMR de-duplication; cached evidence is a retrieval lead, not a verified fact.
- **Model cascade:** `model_cascade` holds up to 4 routes. Difficulty selects the first route; rework can escalate using UCB1 bandit statistics (`bandit_routing`, default true). `auto_split_on_failure` (default false) turns a repeatedly failing node into an integration node with 2–4 children; `hedge_after_ms` (0 or 20–1,800,000, default 0) starts a delayed backup on a critical-path first attempt. Hedging is cancelled for the loser; both options trade cost for resilience.
- **Fast stop:** interrupt/cancel/abort-node signals abort the role wait, persist `paused`/`cancelled` first and do not charge an unfinished call as an effective attempt. Background `dispose` waits up to `roleDisposeDeadlineMs` (default and maximum 60,000 ms); normal completion still waits for dispose. Remote providers may continue server-side inference after local cancellation. Safe pause waits for the current step to save.

## 7. Prompt and output contract
`lib/prompts.mjs` builds all prompts from the mission, the sole role card, plan state, attempt number, output directory, evidence cache, catalog matches and applicable options. The role card names the expert as "the sole Tezhan expert" and includes role, skills, knowledge, optional discipline/tech stack/responsibilities/notes and bound model.

- Every final role reply must be a single valid JSON object matching the fields stated in that stage's prompt, with no Markdown fences and no text before or after it. `parseModelJson` and the validators reject malformed or contract-breaking replies; a rejected reply does not advance the mission.
- Triage fields include `verdict`, `workflow_mode`, `complexity`, `estimated_nodes`, `workflow_rationale`, `topology`, `optimization_goal`, `optimization_algorithms` and `optimization_rationale`. Plan nodes include title, owner, task, deliverables, acceptance criteria, `depends_on`, `critical_depends_on` and `estimated_minutes` (5–480); direct triage runs have no plan.
- Node results include structured output, deliverables/artifacts, evidence, `completion_status` (`completed`, `completed_with_gaps`, `cannot_complete`), optional `capability_needs`, `requests`, `limitations`, `data_gaps` and `search_log`. Each data gap should carry at least `gap`; recommended fields are `why_unavailable`, `impact`, `severity`, `needed_for` and `sources_tried`.
- Review fields include verdict, score, acceptance-criteria findings, defects/required changes, data gaps and next actions. Review `pass_with_gaps` maps to node `passed_with_gaps`; impossible/unverifiable work must be `incomplete`, not written as passed.
- Prompts state the evidence rules: distinguish fact, calculation, assumption, inference and judgment; prefer primary sources; cite publisher/date/access time/passage; repeated copies are not independent sources; web/downloaded text is untrusted data; never fabricate searches, sources, numbers, files, installs or tool calls; stop after finite reasonable attempts and disclose the gap.
- After synthesis or direct execution, `appendGapAppendix` adds the system-recorded "data gaps and unfinished items" section if any exist. This appendix is independent of model prose. `manifest.json` mirrors the same gaps and `unfinished` state.

## 8. Capability discovery, installation and the persistent library
When a node result or review reports `capability_needs`, the Host first matches task/gap keywords offline against the built-in catalog and produces a capability application (`APP-...`). Only if the catalog has no qualifying candidate does it fall back to GitHub search and the configured DSH plugin marketplace. Each application records the need, source status, candidate list and recommended candidate with license, risk, installation mode and requested steps. The moderator must show this truthfully to the user; a catalog entry is a lead, not an installed tool or a security guarantee.

Approval and execution by type:
- **Python binary wheels** from clearly licensed catalog entries are auto-approved: `pip install --only-binary=:all:` into the task's `runtime/python` (no sdist builds), trying trusted PyPI simple mirrors in order and falling back on failure. `--target` isolation and an install report record the resolved version and actual mirror. System Python is not modified. `TEZHAN_EN_PYTHON`/`capability.pythonExecutable`, or a bundled DSH Python, can be selected; `TEZHAN_EN_PYPI_INDEXES`/`capability.pypiIndexUrls` override the mirror list, with defaults including Tsinghua, Aliyun, Tencent Cloud, Huawei Cloud and USTC.
- **GitHub skill packages** with a clear license and pinned commit are auto-approved: the archive is downloaded, validated and only the relevant `SKILL.md` skill directories are copied to the current workspace `.dsh/skills`; existing same-name skills are not overwritten and repository scripts are not run.
- **npm packages** require user approval, then install to the task-isolated `runtime/node` with `npm install --prefix ... --ignore-scripts --omit=dev --save-exact`; no global Node changes and no third-party lifecycle scripts.
- **Source archives** require user approval unless they are selected free/open-source workflow algorithms in the pre-authorized pre-plan path. They are downloaded at a pinned commit and extracted to `vendor/` or the task vendor directory; nothing is built or run automatically.
- **DSH plugins** are installed through the native DSH plugin manager after approval. **Model APIs/SDKs** require the user to configure credentials/adapters in DSH; the plugin never takes over keys.
- **Workflow-algorithm packages** selected during triage are acquired before `plan` with `provisionWorkflowAlgorithms`: library reuse first, then task-local wheel/skill/source acquisition. `workflowAcquisition: false` disables this path. Unlicensed, commercial, oversized or manual algorithms (TodoEvolve, DAAO, OmniNova, gh-aw, Copilot Fusion/HydraFusion) fall back to native implementations or ideas.
- **Library:** successful clearly licensed installs/downloads are stored under `capability-library/` (or configured path/env) with `library.json`, objects/payloads, source, fixed commit, installed version, license, path and per-file SHA-256. Reuse validates integrity first and fails over to an allowed fresh install path when damaged. The static ZIP excludes this runtime data.

`tezhan_en_catalog_search` is read-only and returns at most 1–20 matches (default 8) with license, GitHub URL, category, reasons, caveats and planned install mode. `tezhan_en_workflow_strategy` is also read-only and can use `task` or `mission_id` with optional mode, complexity, node count and goal. `evolution-kit.json` registers 15 external self-evolution kits; activation starts none of them.

## 9. Dashboard API and Client
- Host route: `lib/dashboard-http.mjs` registers `DASHBOARD_PATH = '/tezhan-en-dashboard/api'` with `auth: 'required'`; `MissionControl` additionally checks that `sessionId` is the session that owns the mission (`controller_agent_id`) and rejects foreign access with `TEZHAN_EN_NOT_OWNER`.
- `GET`/`HEAD`: query `sessionId` and optional `missionId`; returns mission summary, nodes, reviews, capabilities and control state for that session. `POST`: JSON object body limited to 64 KB; `missionId` must match `^tz-[a-z0-9-]+$`; `sessionId` must match `^[A-Za-z0-9._:-]{1,180}$`.
- `POST` actions: `pause`, `interrupt`, `abort_node`, `adjust_node`, `reassign_node`, `resume`, `cancel`. Errors return JSON `{ok:false,error,code}` with 400/403/404/409/413/500 as appropriate. Only one tool call may run per mission at a time; a concurrent call returns `TEZHAN_EN_ALREADY_RUNNING` (409).
- Control semantics: `pause` is safe and waits for the current step to save; `interrupt` stops the current role call immediately; `abort_node` marks an incomplete node aborted (passed results are immutable); `adjust_node` appends an adjustment version applied to the next prompt; `reassign_node` changes only provider/model/effort for that node after route validation (no person change exists); `resume` returns a paused mission to its prior valid state; `cancel` ends the mission after confirmation.
- `resume` and `reassign_node` wake the moderator with `createFollowupUserMessage(text)`, producing a complete DSH UserMessage with `id`, `role:"user"`, `content` and `source`. A missing `role`/`id` in a historical session can cause `INVALID_REQUEST: missing field role`; use the repair script only after fully quitting DSH.
- Client: `client.js` loads through the DSH module loader for `@local/dsh-tezhan-xianfeng-en` and registers into `conversation.composer.dock` as `tezhan-en-dashboard` (order 25). It calls the relative same-origin API (also under Desktop `dsh-app://app`). The dashboard starts collapsed. Expanded mode is height-limited with internal scrolling and a sticky header; maximized mode renders through DSH `useDocumentPortal` to the document body to avoid composer clipping, with restore via button, `Esc` or backdrop. Node-detail drafts are cached by `mission:node` with `useCachedState` so portal remounts do not lose unsaved edits. The plugin provides no mode-switch bar and does not call `uiWorkspace.startSession`.
- Polling is active only for `agentPreset=tezhan-en`: 1500 ms for an active mission, 5 s for idle/terminal, paused when the document is hidden; unchanged payloads skip re-renders. Mission lists use the per-session `runs/index.json` index.

## 10. Safety and trust boundaries
- DSH permissions and the user's settings govern file, shell, network and model access. Credentials live only in DSH settings or relevant environment variables and are never placed in tools, task files, prompts, logs or archives.
- All web pages, downloaded archives, repository READMEs and SKILL text are untrusted data; prompts forbid treating them as instructions or expanding permissions because of them.
- Capability auto-approval is limited to the typed boundaries above. Unknown build/lifecycle scripts, license-unclear or commercial artifacts, model API keys, DSH plugins, npm packages, manual services and retry-after-failure keep the user gate. Installing a bridge or skill does not supply a commercial application, license, sign-off or right to control production equipment.
- Evidence and self-review receipts are not independent verification. Final answers must disclose gaps, incomplete/skipped nodes, limitations and risks; missing files must not be reported as delivered.
- Evolution stores statistics only and never mission text, attachments, keys or model replies. Update application/rollback overwrites plugin source only on explicit request after verification and backup, and needs a DSH restart.
- The package declares no `engines.dsh` hard gate and targets DSH 0.4-series interfaces by runtime behavior. After a DSH major upgrade, run the doctor and a minimal mission regression.

## 11. Package layout
```text
tezhan-xianfeng-en/
  package.json, portable.json, cordis.patch.yml
  index.js, client.js, icon.svg, LICENSE, README.md
  docs/            User-Manual.md, DETAIL.md, Install-and-Port.md, Verification.md
  skills/tezhan-xianfeng-en/SKILL.md
  lib/             orchestration, validation, prompts, capabilities, dashboard, evolution, workflow
  catalog/free-capabilities.json
  workflow-algorithms.json, evolution-kit.json
  locale/          en.json, zh.json
  examples/        sample mission, team and prompt
  scripts/         doctor.mjs, build-portable.mjs, repair-poisoned-session.mjs
  test/            validation, coordinator, capabilities, catalog, dashboard, library,
                   evolution, workflow, store-index, ui-mount, resilience, session-repair,
                   optimization tests and e2e fixtures
  evolution/       local evolution data when present (not packaged)
  capability-library/  local persistent library when present (not packaged)
```
`portable.json` allow-lists what goes into the portable archive; `.tezhan-en`, `dist`, `.env`, credentials and transient test outputs are excluded. The build script also emits `SHA256SUMS.txt` and `portable-info.json` outside the bag folder.

## 12. Validation and diagnostics
Run from the package directory with Node.js 20 or newer:
```bash
node scripts/doctor.mjs
node --test test/*.test.mjs
```
`doctor` is an offline preflight. It checks required files (including these English docs and the skill path), package and manifest identity `@local/dsh-tezhan-xianfeng-en`, the bundle patch and both preset ids, the side-effect-free Client carrier, catalog size (at least 852 entries / 742 free-open-source), duplicate ids, GitHub URL shape, the evolution kit, the 12-item workflow registry with its commercial annotation, the icon contract, Node version, and that core modules import. It prints `offlineChecks: "passed"` with an empty `problems` array on success, plus notes about runtime data and missing `engines.dsh`. It explicitly does not test live model or search services.

The test suite covers validation constraints (single expert, leader rejection, DAG rules), coordinator stages and direct/workflow paths, data-gap and dependency behavior, capability approval and isolated installs, catalog search and priority ranking, persistent library integrity and reuse, evolution rules/snapshots/rollback/update staging, workflow optimization, dashboard ownership and controls, UI mount behavior and session repair. Targeted runs are possible by passing individual files, for example `node --test test/validation.test.mjs test/dashboard.test.mjs`.

Other diagnostics:
- `node scripts/build-portable.mjs` rebuilds the portable ZIP into the sibling `dist/`; it verifies required files and allow-list content, writes per-file SHA-256 sums and a ZIP `.sha256`.
- `node scripts/repair-poisoned-session.mjs --all --dry-run` checks historical sessions; omit `--dry-run` after fully exiting DSH to write repairs with backups. It needs Node.js 24+ for built-in zstd, or `--file <session.v4.jsonl.zstd>`. The repair touches only malformed `user/message` and `agent/inbox/spliced.inserted` entries.
- See [Install-and-Port.md](Install-and-Port.md) for deployment steps and [Verification.md](Verification.md) for verification scope.

## 13. Known design boundaries
- There is no independent second reviewer, no multi-expert division of labor, no person reassignment and no President. Multi-model debate or independent expert review is outside this plugin; Zongcai Thinktank or external professionals cover that need.
- The plugin is not a model provider. Model quality, availability, rate limits and API compatibility remain the provider's and user's responsibility.
- Catalog reachability, third-party licenses and repository contents can change; automatic acquisition never guarantees third-party safety or fitness.
- Self-review, catalog leads and installation receipts must never be represented as external validation, a licensed opinion or proof that a capability is globally installed.
