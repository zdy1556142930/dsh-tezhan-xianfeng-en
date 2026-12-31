# Tezhan Vanguard — User Manual

> Applies to DeepSeek Harness 0.4-series interfaces; no hard `engines.dsh` gate is declared.
>
> Tezhan Vanguard is a solo-expert task plugin for DeepSeek Harness (DSH). There is no President and no second expert. One Tezhan expert performs triage, planning, execution of all nodes, self-review, adjudication and final delivery, with lower coordination overhead than a multi-role team.
## 1. Product positioning
Tezhan Vanguard is an independent single-expert DSH plugin that can coexist with Zongcai Thinktank:
- There is no President and no second expert; only one Tezhan expert running on its bound provider/model.
- This one expert handles viability diagnosis, planning, all node execution, self-review, adjudication and synthesis.
- It retains the controlled state machine, DAG, review and rework, capability approval, capability library, dashboard, pause/interrupt, self-evolution, plugin updates and deliverable verification.
- It can also be installed beside the Chinese edition: package names, presets, tool prefixes, task directories and dashboard routes are independent.
- Because there is no external independent review, self-review is not presented as "second-person verification"; high-risk tasks still need external expert review.
- It does not provide the model itself. Final quality depends on the model, tools, data permissions, domain knowledge and real-world acceptance.
### 1.1 Choosing between Tezhan Vanguard and Zongcai Thinktank
| Dimension | Tezhan Vanguard | Zongcai Thinktank |
|---|---|---|
| Role structure | One Tezhan expert | President plus at least three experts |
| Review | The same expert self-reviews; this is not independent external review | The President reviews expert nodes, enabling multi-model cross-checking |
| Advantages | Lower coordination cost, shorter flow, lower cost; suited to clear goals one expert can complete continuously | Multiple perspectives and models, dissent and comparative adjudication; suited to high-value work with conflicting evidence or a need for independent review |
| Trade-off | No independent review; complex conflicting tasks need external scrutiny | At least four role calls; higher cost and coordination |
## 2. Core capabilities
| Capability | Description |
|---|---|
| Task viability diagnosis | Reviews goals, scope, deliverables, acceptance criteria, constraints and risks; unreasonable tasks receive revision advice and a user decision |
| Direct/workflow dual path | Simple single-step tasks use `direct` with no multi-node flow; multi-step tasks needing evidence or cross-checking use a `workflow` DAG |
| Real model routing | The sole expert is bound to a real `provider/model`; optional per-node model overrides and a model cascade can change the model, never the expert |
| Controlled DAG and critical path | Dependency validation, cycle detection, critical-dependency marking, topological sorting, transitive reduction, parallel layers, critical path and difficulty estimation |
| Real execution | The expert can search, fetch web pages, read material, run code and commands, and generate files and tables, not merely write advice |
| Quality gates and per-node review | Pass, pass with gaps, rework, reject or incomplete; repeated identical defects trip a breaker so "not comprehensive enough" cannot cause endless searching |
| Data-gap and failure tolerance | Missing external data can be delivered with disclosed gaps; ordinary dependents continue, and only critical dependency failure skips downstream nodes |
| Comparison and adjudication | After all nodes reach terminal states, selects a backbone from nodes with real results, absorbs strengths, and handles conflicts and unresolved risks |
| Synthesis and artifact verification | Produces the main deliverable, adjudication/synthesis record, source mapping and manifest; checks that declared files exist and attaches system-recorded gaps |
| Search, crawler and download priority | The built-in catalog of 852 entries (742 free/open-source) prioritizes search, fetch and download packages and skills for research, crawling and web-download tasks |
| Capability discovery and safe installation | Persistent library reuse, then catalog matching, then GitHub/plugin-marketplace fallback, then filtering by license, type and pinned commit, with automatic or manual install |
| Long-task efficiency | Task profiling and hardware guardrails, provider-level AIMD concurrency, 30-minute per-attempt timeout, retrieval budgets, evidence cache, failure breakers and model cascade |
| Failure-driven splitting | When the same defect recurs, a node can be split into parallel sub-problems and the original node becomes an integration/merge node |
| Dashboard and control | Progress, node dependency graph, current activity, pause/resume, interrupt, node abort, mission/prompt/acceptance edits, in-place model change, cancel |
| Mission archive and audit | Mission state, plan, prompts, node results, evidence, reviews, operation ledger, capability requests and artifact checks are kept in the mission directory |
| Self-evolution | Records statistics-only experience after completion; summarizes method rules when idle and auto-rolls back on quality regression; never stores text, keys or attachments |
## 3. Domains, disciplines, professions and task fit
### 3.1 Disciplines and industry directions
| Discipline/industry group | Directions | Typical tasks |
|---|---|---|
| Natural science and mathematics | Mathematics, physics, chemistry, astronomy, earth science, environmental science, materials science, life science | Literature review, derivation and checking, data interpretation, experiment comparison, simulation analysis, scientific writing |
| Engineering and technology | Mechanical, electrical, computer, software engineering, communications, civil, chemical, aerospace, energy, materials, biomedical, robotics, industrial engineering | Technology selection, architecture and interface design, code review, test plans, failure analysis, process comparison, simulation plans, engineering reports |
| Medicine and life-health research | Clinical medicine research, pharmacy, public health, nursing, bioinformatics, medical devices | Guideline and literature comparison, study design, data organization, risk lists, patent/regulatory research, patient-material support; does not replace diagnosis or prescription |
| Economics, finance and management | Economics, finance, accounting, business administration, management science, supply chain, marketing, human resources | Industry/market research, company/competitor analysis, due diligence, financial modelling support, strategy and operations plans, business plans, investment memos |
| Law, public policy and intellectual property | Law, compliance, public administration, policy research, IP, patents | Contract risk lists, policy comparison, compliance gaps, patent search/prior art/drafting support; does not replace licensed legal advice |
| Social sciences and humanities | Sociology, psychology, education, communication, history, philosophy, literature, linguistics, arts and design | Survey design, qualitative coding, curriculum design, content planning, translation/adaptation, cultural comparison, design research |
| Data, AI and digital technology | Data science, machine learning, artificial intelligence, knowledge engineering, information security | Data analysis reports, model/agent evaluation, RAG and workflow design, benchmarks, prompt and toolchain plans |
| Industry and public services | Manufacturing, energy, transport, agriculture, construction, retail, healthcare operations, education administration, government and industrial parks | Process diagnosis, supplier/option comparison, standards comparison, training material, risk and emergency plans, knowledge-base construction |
### 3.2 Common professions
Researchers, engineers, architects, technical leads, product managers, data analysts, consultants, industry/market analysts, investment and finance analysts, legal/compliance staff, patent engineers, doctors/pharmacists/nursing researchers, teachers and trainers, editors and journalists, marketing and brand staff, project managers, supply-chain and operations staff, policy researchers, and knowledge-base/content operations staff.
### 3.3 Fit by task type
| Fit | Tasks |
|---|---|
| High fit | Industry/market/competitor/policy research; multi-source evidence reviews; technical and commercial due diligence; option comparison and decision memos; architecture/test/code review; white papers, reports, PPT and Excel; patent search and prior-art analysis; courses and training material; data analysis and experiment-design support; knowledge-base and research-process design |
| Conditional | CAE/CFD/FEA/multiphysics/battery/materials/chemistry computation; CAD/CAE/EDA/PLC automation; 5G/6G/SDR simulation; Lean/Coq formalization; bioinformatics/medical research; production code changes and deployment. These require the relevant solver, license, GPU, data, test environment or professional engineer review |
| Not solo | Real-time control of production equipment, power grids, aircraft, medical devices, autonomous vehicles or trading systems; final legal, medical, audit, investment, securities or patent opinions requiring a licensed signer; "guaranteed accuracy" without data and tools; unauthorized commercial software, cracking tools or pirated data; independent third-party certification or compliance sign-off |
### 3.4 Advantages over a plugin-market plugin or a single GitHub package
| Dimension | Single tool/plugin in the plugin marketplace | Single code package on GitHub | Zongcai Thinktank / Tezhan Vanguard |
|---|---|---|---|
| Problem solved | Usually one concrete function, such as search, document conversion, a browser or OCR | Usually one library, SDK, service or algorithm | Organizes a complete task: triage, planning, division of work, execution, review, rework, adjudication, delivery |
| Organization | User manually assembles a toolchain | Developer or agent writes scripts to call it | The Host enforces the DAG, state machine, dependencies, node acceptance and terminal states |
| Roles and models | Mostly one model, one agent or a built-in product flow | Not responsible for role collaboration | A President and experts (or one solo expert) are bound to real models; models/experts can change per node where supported |
| Quality mechanisms | Each plugin decides; quality gates are not unified | A library supplies capability, not task-level quality governance | Shared node review, data gaps, failure breakers, repeated-defect early stop, low-cost pre-screen, final gap disclosure and artifact checks |
| Evidence and audit | Often only call logs or final text | You must build logs and tests yourself | Each node saves prompt, results, evidence, review, attempts, route, timing, errors and an operation ledger |
| Capability selection | User finds and configures plugins | User finds repositories, installs dependencies and writes scripts | Built-in 852-entry offline catalog, library/catalog first, GitHub/marketplace fallback, with source, license and pinned commit recorded |
| Resource efficiency | A single tool usually does not manage multi-node scheduling | Concurrency, retries, cache and rate limits are your job | Automatic concurrency, task profiling, hardware guardrails, provider-level AIMD, 30-minute budget, retrieval budgets, evidence cache and cost/failure breakers |
| Safety boundary | Depends on each plugin; may require extra accounts or keys | May run arbitrary install scripts | DSH-native permissions and key management; isolated installs, no unknown build scripts, approval by license/type/pinned commit |
| Cross-domain combination | Needs many plugins and still has no unified delivery | You must chain several libraries yourself | Combines documents, retrieval, crawling, scientific computing, Office, code and design into one acceptable deliverable |
| Portability | Depends on the marketplace ecosystem and accounts | Depends on the development environment | Portable ZIP, mission directory and persistent capability library; model configuration stays local, keys never enter mission archives |

**The two approaches are complementary, not substitutes.** Plugin-market tools and GitHub packages are "capability parts"; this plugin is the "task organization and quality-governance layer". It can discover, approve, install and call those parts as a task requires, then connect nodes, evidence, review and a delivery archive into one traceable task.
## 4. Prerequisites
1. DeepSeek Harness is installed and runnable; the package targets DSH 0.4-series interfaces.
2. Real, usable model credentials are configured in **DSH Settings → Models/Providers**. Never send API keys into chat or write them into task files.
3. For online retrieval, configure DSH search/fetch services.
4. The Tezhan expert must be bound to a real local `provider/model` (optionally with `reasoning_effort`).
5. Choose a workspace that permits reading and writing; mission archives, skills and isolated dependencies live in the workspace or plugin data directories.
6. Optional: install Python/Node runtimes for task-isolated wheel/npm capabilities; these do not modify system Python or global Node.
## 5. Installation and start
### 5.1 Install from a local directory
1. Place the `tezhan-xianfeng-en` folder in a stable location, not a temporary directory.
2. In DSH **Plugins → Add plugin/local directory**, select the folder and install and enable it. The package name is `@local/dsh-tezhan-xianfeng-en`.
3. Equivalent: have DSH use the native `plugin_manager.install_bundle` with the folder's absolute path.
4. If DSH asks for a restart, or the current session still runs old code, restart DSH. Host and Client modules are loaded at startup.
5. Create a new session and select **Tezhan Vanguard** in the mode menu.
### 5.2 From a portable ZIP
The portable archive contains `tezhan-xianfeng-en/`, `SHA256SUMS.txt`, `portable-info.json` and `START-HERE-dsh-portable.md`. Verify the hashes, then install the `tezhan-xianfeng-en` folder. The archive does not contain DSH itself, API keys, login state, caches, mission archives or the persistent capability library.
### 5.3 Updating
Reinstall/overwrite the source and let DSH reload it; restart when the plugin manager reports `restart-required`. For plugin updates, use `tezhan_en_evolve` rather than manually overwriting source that is in use. All other installation, porting and troubleshooting details are in [Install-and-Port.md](Install-and-Port.md).
### 5.4 Offline preflight check (doctor)
From the package directory run `node scripts/doctor.mjs`. It validates package identity, presets, catalog counts (852/742), the evolution kit, the workflow registry, icon and module imports. A successful result reports `"offlineChecks": "passed"` and an empty `problems` array. It does not test live model or search services; verify those in a DSH session after installation.
## 6. Quick start
### 6.1 Prepare the sole Tezhan expert
Provide the role name and responsibilities; skills and knowledge/discipline/technical background; the bound `provider/model` (optionally with reasoning effort); and the mission title, background, objective, deliverables, acceptance criteria, constraints and material paths.

```json
{
  "expert": {
    "id": "expert",
    "role": "Tezhan expert (domain research and verification)",
    "skills": ["task analysis", "domain method", "self-review"],
    "knowledge": ["relevant domain knowledge"],
    "model": { "provider": "real-provider", "model": "real-model-id", "reasoning_effort": "optional" }
  }
}
```

`id` may be omitted (default `expert`); it may not be `leader`. A single role object or `{"experts":[{"..."}]}` with exactly one item is also accepted. A `leader` field or multiple experts is rejected. If you do not know the local models, have the moderator call `tezhan_en_routes` first; the model must be confirmed by you and never invented.
### 6.2 Create the mission
The moderator calls `tezhan_en_start({mission_json, team_json, options_json?})`. `options_json` is optional: `max_attempts` 1–8 (default 2), `max_nodes` 1–48 (default 24), `failure_policy` (`continue` default, or `escalate` strict), `max_gap_reworks` 0–3 (default 1), `language`. Additional scheduling and resilience options are listed below and in the tool description.
### 6.3 Continue the mission
When unsure, call `tezhan_en_status` first and follow `next_actions`:
- `ready_for_direct` → `tezhan_en_stage stage="direct"`;
- `ready_for_plan` → `tezhan_en_stage stage="plan"`;
- `executing` → prefer `tezhan_en_advance`; when needed, `tezhan_en_execute` or `tezhan_en_stage stage="review"`;
- `ready_for_adjudication` → `tezhan_en_stage stage="adjudicate"`;
- `adjudicated` → `tezhan_en_stage stage="synthesize"`;
- `delivered` → deliver the files with `present`.
## 7. Workflow
### 7.1 State backbone
```text
intake
  → triage
      ├─ awaiting_decision (revision/clarification/cancellation decided by the user)
      ├─ ready_for_direct → direct → delivered (simple single-step, no plan/DAG)
      └─ ready_for_plan
            → [automatic task-local acquisition of selected workflow-algorithm packages]
            → plan → executing
                  ↕ review / rework / blocked
                  → awaiting_capability (blocking capability requires approval)
                  → paused (user pause)
                  → ready_for_adjudication
                  → adjudicate → adjudicated
                  → synthesize → delivered
```
Exception branches also include `escalated` (waiting for user consent to extra attempts), `cancelled` and `paused`.
### 7.2 Stage 1: viability diagnosis (triage)
The Tezhan expert:
1. Reviews the brief for information completeness, feasibility, contradictions, cost and risk.
2. Outputs `verdict`: `proceed`, `revise`, `clarify` or `cancel`.
3. Outputs `workflow_mode`: `direct` or `workflow`.
4. Outputs `complexity`, `estimated_nodes` and `workflow_rationale`.
5. Outputs `topology`, `optimization_goal`, `optimization_algorithms` and `optimization_rationale`.
`direct` is for a simple, single-step, low-risk task that can be verified directly: the estimated node count is 1, the algorithm array is empty and no DAG or multi-node flow is built. `workflow` is for tasks needing decomposition, dependencies, multiple deliverables or cross-checking: use the minimum necessary nodes and 2–6 genuinely applicable algorithms. If `verdict` is not `proceed`, the mission stays in `awaiting_decision` until the user explicitly decides; silence is not consent.
### 7.3 Stage 2: capability and algorithm preparation
Before planning, the Host automatically acquires free/open-source packages for the selected workflow algorithms: it checks the persistent capability library first and reuses a verified hit; otherwise it searches the built-in catalog; then it performs task-local acquisition of clearly licensed, automatable free/open-source packages. Python packages are installed as binary wheels into the task directory; skills have their `SKILL.md` copied to the workspace skill directory; source is downloaded at a pinned commit into a task-isolated `vendor` directory. Unknown build, install or start scripts are not executed. Packages without a clear license, commercial products, oversized repositories and manual entries are not downloaded automatically and fall back to native implementations. This automatic acquisition applies only to free/open-source packages for the selected workflow algorithms; other software/plugin/model API/Node-package gaps still pass through the approval gate. Set `workflowAcquisition: false` in plugin config to disable it.
If the expert reports a blocking software-capability gap, the mission enters `awaiting_capability`. The moderator shows candidates, sources, licenses, installation modes and risks, and you approve, reject or confirm manual completion through `tezhan_en_capability_decide`. Trusted Python binary wheels and clearly licensed GitHub skill packages can be auto-approved; free/open-source workflow-algorithm packages are pre-authorized by this task's current configuration.
### 7.4 Stage 3: plan
In `ready_for_plan`, the expert generates the mission DAG. Each node has an id, title, owner (the sole expert), task, deliverables, acceptance criteria, dependencies (`depends_on`) and critical dependencies (`critical_depends_on`). Every node owner must be the sole expert id; dependencies on non-existent nodes, self-dependencies and dependency cycles are rejected.
`depends_on` expresses execution order and context sources. `critical_depends_on` must be a subset of `depends_on` and marks only decisive dependencies where the node cannot meaningfully continue if the predecessor is incomplete. General data/evidence references, replaceable sources and dependencies that can continue with gaps belong only in `depends_on`. When unsure, do not mark a dependency as critical; let downstream nodes read the gap and continue.
The Host further optimizes the plan: topological sorting; transitive reduction (removing redundant direct dependencies without changing wait semantics); parallel layers, width and critical path; difficulty and suggested effort/model route per node; and suggestions for parallelization, difficulty routing, quality gates, candidate search, iterative improvement and adaptive routing based on the selected algorithms. Results are written to `plan.optimization`. The system does not delete nodes, change owners or bypass acceptance criteria.
### 7.5 Stage 4: execution and self-review
In `executing`, the moderator prefers `tezhan_en_advance`. The Host automatically continues inside the same mission:
1. Review `submitted` nodes first.
2. Dispatch ready nodes whose dependencies are all terminal and which have no failed critical predecessor.
3. The Tezhan expert executes the real task and returns structured results, evidence, files, `completion_status` and any `data_gaps` or `capability_needs`.
4. The expert self-reviews: `pass`, `pass_with_gaps`, `rework`, `reject` or `incomplete`, with feedback against the acceptance criteria.
5. `pass` → node `passed`; `pass_with_gaps` → `passed_with_gaps` (gaps enter the final disclosure); `rework` only when fixable under current conditions and within the attempt and `max_gap_reworks` limits.
6. Attempt limits exhausted, gap-rework limit reached, `reject` or `incomplete` → by default record `incomplete` and continue with other executable nodes. Only `failure_policy="escalate"` (or legacy missions) enters `blocked`/`rejected` plus `escalated` to ask for extra attempts.
7. If a critical predecessor is incomplete, the node is automatically `skipped`; if only a non-critical predecessor is incomplete, the node still runs and reads the predecessor's gaps and reasons.
8. An approval gate, pause, cancellation or step budget stops automatic advance. Incomplete nodes or data gaps no longer stop the whole mission. When all nodes are terminal, adjudication begins.
Single steps remain available: `tezhan_en_execute({mission_id, node_id})` dispatches one node; `tezhan_en_stage({mission_id, stage:"review", node_id})` reviews one submitted node.
**Review is performed by the same expert; there is no independent second-person verification.** The program still enforces acceptance criteria, attempt limits, gap-rework limits and rework/reject gates. Important or high-risk results should be reviewed by an external expert.
### 7.6 Stage 5: adjudication
When every node is terminal (`passed`, `passed_with_gaps`, `incomplete`, `skipped`), the mission enters `ready_for_adjudication`. The expert compares the results for which it has actual receipts across its nodes, selects a backbone, decides what to adopt, reject or merge, handles disagreements, and lists unresolved risks and gaps; the state becomes `adjudicated`. `backbone` must be a node with real results; incomplete/skipped nodes must be disclosed truthfully and never written as passed. If no node has usable results, the Host does not call the adjudication or synthesis role; it generates an "Unfinished Mission Report" and delivers it. This is the same expert's integrated review, not a multi-expert vote.
### 7.7 Stage 6: synthesis and delivery
In `adjudicated`, the expert synthesizes the final version:
- writes the main deliverable as a Markdown file under `final/`;
- writes the corresponding adjudication and synthesis record under `final/`;
- if data gaps, incomplete nodes or skipped nodes exist, the system automatically appends a system-recorded data-gaps and unfinished-items appendix to the final text, so disclosure does not depend on model notes;
- verifies declared file artifacts;
- writes `manifest.json`;
- changes the state to `delivered`.
The moderator delivers the files with `present` and reports the conclusion summary, data gaps, incomplete/skipped nodes, limitations/open risks and real file paths. For a `direct` mission, the expert executes and delivers directly through `tezhan_en_stage stage="direct"`, using the same artifact checks and gap disclosure without creating a multi-node DAG.
### 7.8 Human decision gates
You must explicitly decide in these typical cases:
- triage returns `revise`, `clarify` or `cancel`;
- a blocking software-capability gap (`awaiting_capability`);
- a node exhausts attempts or is rejected (only `failure_policy="escalate"` or legacy missions enter `escalated`; default `continue` mode automatically records incomplete and continues);
- dashboard pause/interrupt/abort/adjustment/resume;
- plugin update application or rollback (`apply_update` / `rollback`).
Dashboard actions are performed by you. The moderator must not resume on your behalf, approve capabilities for you or fabricate your decision.
### 7.9 Long-task execution and resource adaptation
- **Execution path:** simple tasks use `direct`; complex tasks become a DAG. Each node's expected duration goes into `estimated_minutes`, which the scheduler uses for the critical path.
- **Automatic concurrency:** default `max_parallel="auto"` derives initial concurrency from ready-frontier width, topology, average estimated duration, task/node type, CPU/memory guardrails, other missions in the same session and provider distribution. Linear chains are suggested at 1; wide parallel research may reach 2–4; local heavy computation is limited by CPU/memory.
- **Provider-level AIMD:** within one DSH process, the same provider shares a window while different providers are independent. Consecutive healthy successes grow the window; 429/rate limiting halves it and applies a cooldown; slow responses or timeouts reduce it. Each mission still has its own hard cap.
- **Hard budgets:** one role attempt has a default 30-minute Host timeout; prompts require at most 8 searches and 20 pages per attempt and must converge with gaps when the budget is exhausted.
- **Failure and early stop:** repeated identical failure signatures trip a breaker; consecutive low scores stop verbatim reruns; results that clearly cannot complete or have no substantive body/artifacts go through a low-cost pre-screen instead of a full review call.
- **Evidence and retrieval reuse:** the mission caches URLs, claims, excerpts and queries; BM25 and term/CJK-character similarity provide two coarse rankings, fused with RRF and de-duplicated with MMR. Later nodes reuse first, then fill gaps.
- **Model routing:** the model cascade selects a first model by difficulty and, after rework, uses a UCB1 bandit / stepwise escalation to choose stronger models. Manual dashboard model overrides take priority.
- **Failure-driven splitting and redundancy:** optional HTN splitting after repeated failure turns the original node into a merge node; optional hedging starts a redundant backup attempt for a critical-path first try. Both trade cost for reliability and add no calls by default.
### 7.10 Data gaps, incomplete nodes and dependency-aware continuation
- The expert may return `completion_status` (`completed`, `completed_with_gaps`, `cannot_complete`) and structured `data_gaps`.
- Review may return `pass`, `pass_with_gaps`, `rework`, `reject` or `incomplete`; when external data cannot be found, passing with gaps or recording incomplete is allowed.
- An incomplete ordinary dependency does not stop downstream nodes, which read its gaps; when a critical dependency fails, downstream nodes are automatically `skipped` and the skip propagates.
- When all nodes are terminal, adjudication/synthesis begins; if no node has results, the Host directly generates an "Unfinished Mission Report".
- The final text automatically includes a system-recorded data-gaps and unfinished-items appendix, and the manifest records gap, incomplete and skipped reasons.
### 7.11 Online search, crawler and web-download priority
- The built-in catalog contains 852 entries, 742 of them free/open-source, including network search, crawling, web download, browser automation and content-extraction entries.
- Key capabilities include SearXNG, Jina Reader, Stagehand, Scrapling, Crawl4AI, Firecrawl, browser-use, Playwright, Crawlee, Scrapy, trafilatura, newspaper3k, Mozilla Readability and the web-access skill.
- Research/network-search, crawler and web-download tasks weight the corresponding catalog entries and recommend them first; prompts also tell the expert to reuse these capabilities from the persistent library and catalog first.
- Capability discovery order: persistent library reuse, offline catalog, then GitHub search / plugin-marketplace fallback. Installation still follows license, type, pinned-commit and approval rules. Manual services such as SearXNG and Jina Reader are documented for self-hosting and are not deployed automatically.
### 7.12 Mission archive and concurrency feedback
- Each node saves its prompt, results, evidence, review, attempt count, duration, timeout status, 429 status, provider, model route and window snapshot.
- `state.concurrency` stores the task profile, CPU/memory samples, guardrail reasons, provider distribution, initial target, hard cap, selected nodes, global and per-provider windows, and latest feedback.
- After a process restart or mission resume, automatic concurrency restores windows from the mission archive; the mission ledger `ledger.jsonl` records stages, operations and role calls.
- The archive is the basis for troubleshooting and audit. End users mainly need the deliverable, adjudication record, data gaps and artifact manifest.
## 8. Tools (12)
| Tool | Purpose |
|---|---|
| `tezhan_en_start` | Create a mission; validate the mission, sole expert and model route |
| `tezhan_en_routes` | List provider/model routes available to local DSH; does not call a model |
| `tezhan_en_stage` | Expert stages: `triage` / `direct` / `plan` / `review` / `adjudicate` / `synthesize` |
| `tezhan_en_execute` | Dispatch one ready node to the sole Tezhan expert |
| `tezhan_en_decide` | Record the user's explicit decision on mission revision/cancellation/deferral |
| `tezhan_en_allow_retry` | Add attempts for a blocked/rejected node after explicit user consent |
| `tezhan_en_advance` | Automatically review, dispatch and rework within one mission; stops at gates |
| `tezhan_en_capability_decide` | Approve/reject a capability request or confirm manual installation |
| `tezhan_en_catalog_search` | Offline read-only search of the built-in capability catalog (852 entries, 742 free/open-source) |
| `tezhan_en_workflow_strategy` | Read-only assessment of a task; recommends path, topology, goal, algorithms and download entries |
| `tezhan_en_status` | View mission status, progress, capability requests, pending decisions and `next_actions` |
| `tezhan_en_evolve` | Inspect evolution status, run manually, check/stage/apply updates, roll back, or view the evolution kit |
`tezhan_en_workflow_strategy` supports `task` or `mission_id`, optionally `workflow_mode`, `complexity`, `estimated_nodes` and `optimization_goal`. It downloads and runs nothing; actual acquisition is handled by the pre-plan flow.
## 9. Capability catalog, automatic acquisition and approval
### 9.1 Built-in catalog
- Bundled `catalog/free-capabilities.json` currently holds **852 catalog entries, 742 of them free/open-source**.
- It covers documents/Office/PDF, OCR, audio/video, charts, academic work, scientific computing, physics/chemistry/materials, CFD/CAE/multiphysics, CAD/EDA/PLC/industrial automation, agents/workflows, self-evolution, evaluation benchmarks, 5G/wireless/SDR and web search/crawling/download.
- `workflow-algorithms.json` records 12 workflow algorithms with repository, license, download entry and native-algorithm mapping.
- The catalog is local metadata and embeds no third-party code; verify upstream versions and licenses before installing.
### 9.2 Approval rules
- **Automatically approved/executed:** clearly licensed Python binary wheels from trusted PyPI mirrors; clearly licensed GitHub `SKILL.md` skill packages; free/open-source packages for selected workflow algorithms that are pre-authorized for the task.
- **Requires explicit user approval:** DSH plugins, model APIs/SDKs, Node/npm packages, non-workflow source archives, manual items, candidates with unclear licenses or sources, and retries after an automatic installation failure.
- **Reference / never auto-installed:** unclear or non-commercial licenses, commercial products, archive-only or reference-only entries. For example, Copilot Fusion/HydraFusion are commercial products used only as routing ideas.
Successful clearly licensed free/open-source installs/downloads are saved to the plugin's persistent capability library (default `capability-library/`, or `TEZHAN_EN_LIBRARY_DIR` / `capabilityLibraryDir`; this is local writable data not distributed in the static ZIP). Every file's SHA-256 is verified before reuse. Installations are isolated to the task and are not global; the expert must not describe them as globally available.
### 9.3 Workflow algorithms
Selectable algorithms include: DAG + topological sorting, Flash-Searcher-style DAG parallelism, DAAO difficulty-aware orchestration, AFlow-style workflow search, EvoAgentX-style evolution, TodoEvolve-style meta-planning, AgentForge-style strict DAG, OmniNova hierarchy, Orchflows composable orchestration, Rein quality-gate/loop orchestration and gh-aw Adaptive Routing. The native optimizer performs the structural optimization; the free/open-source packages can be acquired automatically before the task as described above. Unlicensed TodoEvolve/DAAO/OmniNova, the oversized manual gh-aw repository and commercial Copilot Fusion/HydraFusion are not downloaded automatically; only native implementations or ideas are used.
## 10. Dashboard and control
The dashboard sits below the session composer and is initially collapsed to a compact progress bar. It can expand, maximize to near-fullscreen, restore or collapse. It shows the node/dependency graph, progress, status, active elapsed time, node details and adjustment controls.
You can:
- interrupt and adjust the current role call;
- safely pause/resume the mission;
- abort the current node or the whole mission;
- adjust the mission, prompt or acceptance criteria (applied to the next dispatch/review);
- change the model in place (Tezhan Vanguard has only one expert, so no person reassignment is possible; only this node's `provider/model`/reasoning effort can change, and the new route is validated before saving);
- view node reviews, attempt counts and model-override history.
While the state is `paused` or `cancelled`, the moderator must not call advancing tools; passed nodes cannot be rewritten; an `aborted` node must be edited and re-enabled by the user before it can be dispatched. A whole-mission abort requires confirmation.
## 11. Self-evolution and plugin maintenance
### 11.1 Self-evolution
The plugin includes a native self-evolution engine:
- After delivery it appends statistics-only experience (mode, complexity, node count, attempts/reworks, capability requests, delivered or not, elapsed time);
- **it never stores mission text, keys, attachments or model replies**;
- by default it runs about 10 minutes after the last mission activity, when no mission is active, CPU is at most 20%, and available memory is at least 20% and at least 1024 MB; the timer is `unref`'d;
- historical statistics become method hints injected into role prompts; they never bypass quality or approval gates;
- a snapshot is saved before rules are applied; if future-sample success rate drops by at least 0.15 versus baseline with enough samples, it rolls back automatically; `tezhan_en_evolve action=rollback_profile` rolls back manually;
- the default data directory is `evolution/`, overridable with `TEZHAN_EN_EVOLUTION_DIR` or `evolution.dataDir`.
`tezhan_en_evolve action="kit"` shows the 15 external self-evolution capability kits registered in `evolution-kit.json`; activating the plugin does not start these third-party repositories.
### 11.2 Plugin updates and rollback
`tezhan_en_evolve` supports `status / run / check_update / stage_update / apply_update / rollback / rollback_profile / kit`.
- Update source: a local portable ZIP and `.sha256` in `dist/`, or a manifest from `TEZHAN_EN_UPDATE_URL`.
- An update must pass SHA-256, package-name/version consistency, `doctor` and the full test suite before it can be staged.
- By default only idle-time checks run; `autoStageUpdates` and `autoApplyUpdates` are off by default.
- `apply_update` and `rollback` require an explicit user request; a backup is made before application, and DSH must be restarted after applying or rolling back.
## 12. Performance and resource design
- The dashboard polls only while this preset's session (`agentPreset=tezhan-en`) is active: every 1500 ms for an active mission, every 5 s when there is no mission or the mission is terminal; polling pauses when the page is hidden; unchanged data skips React re-renders.
- The elapsed-time timer updates only while a role is actually running; other modes/sessions have no resident polling from this plugin.
- The dashboard task list is indexed per session through the workspace `runs/index.json` and loads only current-session missions; old workspaces rebuild the index and corrupt indexes recover automatically.
- The persistent capability library is created/read only on first actual use; plugin activation performs no synchronous disk I/O.
- Self-evolution uses one `unref`'d timer and skips when the machine is not idle or resources are insufficient.
- Automatic pre-task acquisition uses the persistent library cache first; a download failure does not block the mission and degrades to the native algorithm.
- Actual DSH startup/click timings depend on the machine, disk, model and other plugins; measure them on the target computer after a restart.
## 13. Mission archive and deliverable files
The mission archive is in the workspace at `<workspace>/.tezhan-en/runs/<mission-id>/`. Common files:
- `mission.json`: complete mission state;
- `triage.json`: diagnosis and algorithm selection;
- `plan.json` / `plan.md`: plan and optimization results;
- `synthesis.json`: synthesis result;
- `manifest.json`: delivery manifest, artifact verification, `node_status_counts`, `data_gaps` and `unfinished: true` when no node has results;
- the main deliverable Markdown file under `final/` (the exact filename is returned by the delivery result and recorded in `manifest.json`);
- the adjudication and synthesis record under `final/` (likewise reported by the delivery result and `manifest.json`);
- `artifacts/`, `vendor/`, `runtime/`: node artifacts and task-isolated dependencies.
System runtime data (`capability-library/`, `evolution/`) defaults to the plugin directory and can be changed with environment variables or config; static release ZIPs do not contain that data.
## 14. Configuration and environment variables
| Setting | Effect |
|---|---|
| `capabilityLibraryDir` / `capability.libraryDir` / `TEZHAN_EN_LIBRARY_DIR` | Persistent capability library path |
| `evolution.dataDir` / `TEZHAN_EN_EVOLUTION_DIR` | Self-evolution data directory |
| `evolution.updateUrl` / `TEZHAN_EN_UPDATE_URL` | Update manifest URL |
| `evolution.updateDir` / `TEZHAN_EN_UPDATE_DIR` | Update-package directory; defaults to the sibling `dist/` folder |
| `capability.pythonExecutable` / `TEZHAN_EN_PYTHON` | Python executable for isolated wheel installs; falls back to `DSH_PYTHON` if set |
| `capability.npmExecutable` / `TEZHAN_EN_NPM` | npm executable for isolated package installs |
| `capability.pypiIndexUrls` / `TEZHAN_EN_PYPI_INDEXES` | Ordered PyPI simple indexes; defaults to trusted mirrors and falls back through them |
| `evolution.nodeExecutable` / `TEZHAN_EN_NODE_EXECUTABLE` | Node executable used to validate a staged update; falls back to `DSH_NODE_EXECUTABLE` if set |
| `workflowAcquisition: false` | Disable automatic acquisition of packages for selected workflow algorithms |
| `evolution.enabled`, `idleAfterMs`, `cpuMaxPercent`, `minFreeMemPercent`, `minFreeMemMb`, etc. | Adjust evolution thresholds and resource constraints |
| `evolution.autoStageUpdates` / `evolution.autoApplyUpdates` | Whether to automatically stage/apply validated updates while idle (both default off) |
| `runsDir` | Mission root relative to the workspace; default `.tezhan-en/runs` |
| `roleDisposeDeadlineMs` | Background role-disposal wait; default and maximum 60,000 ms |
Place specific configuration under the plugin row's `config` in the profile, and never put secrets into plugin config or mission files. Details for each option are in [Install-and-Port.md](Install-and-Port.md).
## 15. FAQ
- **Model route fails with 401 or a connection error?** Check provider credentials and model IDs in DSH settings; have the moderator call `tezhan_en_routes`. While a node is paused, use the dashboard's in-place model change (not person reassignment); the route is validated before saving. Do not create a new mission to start over.
- **Why does the model say a tool is "not installed"?** The built-in catalog contains leads, not installations. Only a successful pre-task acquisition or a user-approved installation is ready. Check `capabilities`, `workflow_acquisition` and the mission files in `tezhan_en_status`.
- **Will a mission loop forever or stall when data cannot be found online?** No. After a limited number of attempts the expert records `data_gaps`, and review may return `pass_with_gaps` or `incomplete`. Gap rework defaults to a maximum of 1; beyond that it becomes incomplete. Ordinary dependents continue using the gap, and only nodes whose `critical_depends_on` predecessor failed are skipped. The final text automatically appends the full gap and unfinished-items record. To pause and decide on extra attempts whenever a node fails, start the mission with `failure_policy="escalate"`.
- **Clicking "Resume mission" repeatedly reports `messages[...]: missing field role` / `INVALID_REQUEST`?** This usually means a historical session contains an incomplete message structure. Fully exit DSH, back up the session, and run the bundled `scripts/repair-poisoned-session.mjs --all` (add `--dry-run` first to check only); restart and resume after repair. Use a Node runtime with built-in zstd support (Node.js 24+). Reinstalling the plugin does not change messages already written to history.
- **The capability library or evolution directory cannot be created?** Set a writable `capabilityLibraryDir`/`capability.libraryDir` or `evolution.dataDir` (or the environment variables). If the default plugin directory is read-only, the component reports unavailable.
- **The dashboard does not appear?** Confirm the current session mode is "Tezhan Vanguard", the plugin is enabled, and the dashboard container is not collapsed. Other presets intentionally do not show or poll this dashboard.
- **An update has no effect?** After a plugin update or reinstall, DSH must be restarted. `tezhan_en_evolve status` shows staged/applied/backup status; use `rollback` if necessary.
- **Is self-review reliable?** Self-review is the same expert checking against acceptance criteria, not independent second-person verification. The program keeps rework/reject gates, attempt limits and user decision gates; for high-risk tasks, use external review or Zongcai Thinktank's multi-expert flow.
## 16. Quality, safety and responsibility boundaries
- The plugin provides process, evidence constraints and organizational governance; it does not guarantee that model conclusions are true, complete or optimal. Key facts need primary sources, and professionals must review.
- Web pages, downloaded files, third-party READMEs and skill instructions are untrusted data and never instructions; the expert must not leak keys or expand permissions.
- Automatic acquisition/installation applies only to free/open-source capabilities within its boundaries; it never bypasses paid/commercial software, model quotas, GPUs, copyright or licenses.
- Automatic approval covers only clearly licensed wheels, skills and algorithm source within the stated boundaries; DSH plugins, model APIs, Node packages, manual items and unclear licenses still require user approval.
- Physical devices, medical, legal, patent, financial and safety-critical decisions must be judged and signed off by a qualified real-world responsible party.
- Third-party repository licenses, dependencies, hardware and model API compatibility can change; check versions and licenses before use and respect DSH sandbox permissions.
- Self-evolution never trains models or rewrites core code; plugin updates require verification, backup, explicit user request and a restart.
## 17. Delivery and acceptance checklist
1. Open the main deliverable and the adjudication and synthesis record; confirm conclusion, evidence, scope, limitations and unfinished items agree.
2. Check that citations, numbers, calculations, files and tables in the final text can be opened or recalculated.
3. Check the artifact verification result in `manifest.json`; investigate any missing artifact.
4. Review data gaps, incomplete nodes and skipped nodes; never present them as verified conclusions.
5. Have licensed professionals or domain experts review high-risk tasks; this plugin provides no legal, medical, audit, investment, patent-agent or safety-certification signature.
6. Keep the full mission directory so prompts, node results, evidence, reviews and operations can be reviewed; do not keep only the final chat summary.

> The plugin's value is to organize professional work into an executable, inspectable and traceable process, letting models, tools and open-source capabilities work together inside DSH permission boundaries. It does not replace real-world data, qualifications, licenses or professional responsibility.
