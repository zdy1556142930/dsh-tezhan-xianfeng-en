# Tezhan Vanguard

**Tezhan Vanguard** is an independently installable DeepSeek Harness (DSH) plugin for running a complete professional task through **one accountable expert**. There is no President and no second expert. The sole Tezhan expert performs triage, planning, execution of every node, self-review, adjudication and final delivery, while the Host enforces a controlled workflow, approval gates and an auditable archive.

Source code, issue tracking and release downloads are on GitHub: [zdy1556142930/dsh-tezhan-xianfeng-en](https://github.com/zdy1556142930/dsh-tezhan-xianfeng-en). The current prerelease is [v0.2.0-rc.8](https://github.com/zdy1556142930/dsh-tezhan-xianfeng-en/releases/tag/v0.2.0-rc.8).

## At a glance
| Item | Value |
|---|---|
| Package | `@local/dsh-tezhan-xianfeng-en` |
| GitHub | [zdy1556142930/dsh-tezhan-xianfeng-en](https://github.com/zdy1556142930/dsh-tezhan-xianfeng-en) |
| Release | [v0.2.0-rc.8](https://github.com/zdy1556142930/dsh-tezhan-xianfeng-en/releases/tag/v0.2.0-rc.8) |
| Presets | `tezhan-en` (public moderator) and `tezhan-en-role` (controlled expert) |
| Tools | `tezhan_en_*` (12 tools) |
| Task directory | `<workspace>/.tezhan-en/runs/<mission-id>/` |
| Dashboard | API `/tezhan-en-dashboard/api`; slot `tezhan-en-dashboard` |
| Capability catalog | 852 entries, 742 free/open-source |

## What it is
Tezhan Vanguard is a task organization and quality-governance layer, not a model and not a replacement for professional responsibility. Your DSH session talks to a **moderator**; the moderator conducts the workflow through the `tezhan_en_*` tools; and the controlled **Tezhan expert** (bound to one real `provider/model` route) does the actual work.

The Host keeps the process honest even though one expert fills every role: it validates task and team configuration, classifies work as direct or workflow, builds and checks the DAG, dispatches nodes, enforces attempt and review limits, records evidence, gates software installation, and verifies declared artifacts. Review is a rigorous **self-review by the same expert**, not independent second-person verification. The English edition has its own package name, presets, tool prefix, task directory, dashboard route and environment variables; it can be installed beside the Chinese edition and beside Zongcai Thinktank without sharing their state.
## Who it is for
- People with a clear goal who want one expert to own the task end to end with less coordination overhead.
- Researchers, analysts, engineers, consultants, educators and content teams that need evidence gathering, analysis, documents, spreadsheets, slides or code produced and checked.
- Teams that need an inspectable trail (prompts, node results, evidence, reviews, attempts, capability requests and artifact verification) and accept that self-review has limits and high-stakes work needs external professional review.

It is **not** the right tool when the task depends on independent multi-perspective review, conflicting expert judgment or a signature that only a licensed professional or certified body can provide. Zongcai Thinktank (President plus multiple experts) or an external reviewer fits those cases better.

## Key capabilities
- **Triage and direct/workflow routing.** Checks goals, scope, deliverables, acceptance criteria, constraints and risks, then chooses `direct` (no DAG) or a controlled `workflow` DAG.
- **Controlled DAG.** Dependency validation, cycle detection, critical-dependency marking, topological sorting, transitive reduction, parallel layers, critical path and difficulty hints.
- **Real execution.** The expert can search, fetch pages, read material, run code and commands, and write files and tables inside DSH permissions.
- **Quality gates.** `pass`, `pass_with_gaps`, `rework`, `reject` or `incomplete`, with attempt limits and repeated-failure breakers.
- **Data-gap tolerance.** Missing external data can end in a disclosed gap; non-critical dependents keep working, while critical dependents are skipped.
- **Adjudication, synthesis and audit.** The expert compares its own node results, selects a backbone with real evidence, discloses unresolved risks and produces the final deliverable. Mission state, plan, prompts, node outputs, evidence, reviews, requests and ledger are archived.
- **Capability discovery.** Persistent library reuse, then the 852-entry catalog, then GitHub / DSH plugin marketplace fallback, with approval by type, license and pinned commit.
- **Long-task efficiency.** Key-path scheduling, automatic bounded concurrency, provider-level AIMD, attempt timeouts, retrieval budgets, evidence cache, model cascade and early stop.
- **Dashboard and control.** Progress, dependency graph, pause/resume, interrupt, node abort, prompt/acceptance edits, in-place model change and cancel.

## Compared with a single plugin or a single GitHub package
A **single plugin-market plugin** usually delivers one focused function such as search, OCR, document conversion, a browser bridge or a chat panel. It does not organize triage, decomposition, execution, review, rework and delivery for a whole task.

A **single GitHub package** usually supplies a library, SDK, service or algorithm. It does not manage roles, acceptance criteria, node evidence, approval gates or an audit trail; the user or an agent must write the orchestration.

Tezhan Vanguard sits above those capability parts. It can discover, request approval for, install (where permitted) and use such parts, then bind them into one workflow with a state machine and a verifiable delivery package.

| Dimension | Single plugin / GitHub package | Tezhan Vanguard |
|---|---|---|
| Orchestration | Manual, or scripted per developer | Host-enforced DAG, dependencies, terminal states and acceptance |
| Quality | Decided by each plugin; a library has no task governance | Shared review, gaps, retry limits, failure breakers and artifact checks |
| Evidence | Call logs or final text | Per-node prompts, results, evidence, reviews, attempts, routes and ledger |
| Capability choice | User finds, configures and installs | Built-in catalog plus library-first discovery and typed approval |
| Safety | Varies by plugin or install script | DSH permissions and key handling, isolated installs, no unknown build scripts |

## Domains, disciplines and task fit
| Domain group | Directions | Typical work |
|---|---|---|
| Natural science and mathematics | Mathematics, physics, chemistry, astronomy, earth, environmental, materials and life sciences | Literature reviews, derivations and checks, data interpretation, experiment comparisons, simulation analysis, scientific writing |
| Engineering and technology | Mechanical, electrical, computing, software, communications, civil, chemical, aerospace, energy, materials, biomedical, robotics, industrial | Technology selection, architecture, code review, test plans, failure analysis, process comparison, simulation plans, engineering reports |
| Medicine and life-health research | Clinical research, pharmacy, public health, nursing, bioinformatics, medical devices | Guideline and literature comparison, study design, data organization, risk lists, regulatory research; not diagnosis or prescription |
| Economics, finance and management | Economics, finance, accounting, business administration, operations, supply chain, marketing, HR | Market and competitor research, due diligence, financial modelling support, strategy, business plans, investment memos |
| Law, public policy and IP | Law, compliance, public administration, policy, intellectual property, patents | Contract risk lists, policy comparison, compliance gaps, patent and prior-art research; not licensed legal advice |
| Social sciences and humanities | Sociology, psychology, education, communication, history, philosophy, literature, linguistics, arts and design | Survey design, qualitative coding, curriculum design, content planning, translation and adaptation, cultural comparison |
| Data, AI and digital technology | Data science, machine learning, AI, knowledge engineering, information security | Data reports, model and agent evaluation, RAG and workflow design, benchmarks, prompts and toolchains |
| Industry and public services | Manufacturing, energy, transport, agriculture, construction, retail, healthcare operations, education administration, government | Process diagnosis, supplier and option comparison, standards comparison, training material, risk and emergency plans, knowledge bases |

Common professions include researchers, engineers, architects, technical leads, product managers, data analysts, consultants, market analysts, investment and finance analysts, legal and compliance staff, patent engineers, medical and pharmacy researchers, teachers and trainers, editors and journalists, marketing staff, project managers, supply-chain and operations staff, policy researchers and knowledge/content operators.

| Fit | Tasks |
|---|---|
| **High fit** | Industry, market, competitor and policy research; multi-source evidence reviews; technical and commercial due diligence; option comparisons and decision memos; architecture, test and code review; white papers, reports, PPT and Excel; patent and prior-art analysis; courses and training material; data analysis and experiment-design support; knowledge-base and research-process design |
| **Conditional fit** | CAE, CFD, FEA, multiphysics, battery, materials and chemistry computation; CAD/CAE/EDA/PLC automation; 5G/6G/SDR simulation; Lean or Coq formalization; bioinformatics and medical research; production code changes and deployment. These need the relevant solver, license, GPU, data, test environment or professional engineer review |
| **Not solo** | Real-time control of production equipment, power grids, aircraft, medical devices, autonomous vehicles or trading systems; final legal, medical, audit, investment, securities or patent opinions requiring a licensed signer; "guaranteed accurate" work without data or tools; unauthorized commercial software, cracking tools or pirated data; independent third-party certification or compliance sign-off |

## Install
### From GitHub
The repository root is the installable plugin package. Clone the release tag to a stable location and verify it before installing:

```powershell
git clone --branch v0.2.0-rc.8 https://github.com/zdy1556142930/dsh-tezhan-xianfeng-en.git
cd dsh-tezhan-xianfeng-en
node scripts/doctor.mjs
```

In DSH, open **Plugins → Add plugin / local directory**, select the cloned `dsh-tezhan-xianfeng-en` folder, install and enable it, then restart DSH if requested. The package name is `@local/dsh-tezhan-xianfeng-en`. You can also download the portable ZIP and manuals from [GitHub Releases](https://github.com/zdy1556142930/dsh-tezhan-xianfeng-en/releases/tag/v0.2.0-rc.8).

### Local bundle
1. Place the `tezhan-xianfeng-en` folder in a stable location, not a temporary directory.
2. In DSH, open **Plugins → Add plugin / local directory**, select the folder, install and enable it. The package name is `@local/dsh-tezhan-xianfeng-en`.
3. Scripted or native equivalent: call `plugin_manager.install_bundle` with the folder's absolute path.
4. **Restart DSH** when the plugin manager reports `restart-required`, or when the current session still runs older code. Host and Client modules are loaded at startup.
5. Create a new session and select **Tezhan Vanguard** from the mode menu.

### Portable ZIP
The portable archive is attached to [release v0.2.0-rc.8](https://github.com/zdy1556142930/dsh-tezhan-xianfeng-en/releases/tag/v0.2.0-rc.8), together with its `.sha256` file and the English user manual in PDF and DOCX. The archive contains `tezhan-xianfeng-en/`, `SHA256SUMS.txt`, `portable-info.json` and `START-HERE-dsh-portable.md`. Verify the hashes, extract to a stable location, then install the `tezhan-xianfeng-en` folder as above. The archive does not contain DSH itself, API keys, login state, caches, mission archives or the persistent capability library.

### Offline check
From the package directory, run `node scripts/doctor.mjs`. It checks package identity, preset isolation, the catalog, documentation, module loading and the environment before you install. Detailed steps are in [docs/Install-and-Port.md](docs/Install-and-Port.md).

## Quick start
1. In **DSH Settings → Models/Providers**, configure a real provider and model, plus search/fetch services if current external information is needed. Never paste API keys into chat or task files. Create a new session, select **Tezhan Vanguard**, and ask the moderator to list the available routes.
2. Confirm the sole expert's role, skills, knowledge, and a real `provider/model` (optionally `reasoning_effort`). No `leader` field and no second expert.
3. Ask for the task. The moderator calls `tezhan_en_start`, runs triage, and stops at any decision gate.
4. Review proposed revisions and capability requests. The moderator calls `tezhan_en_advance` while the mission is executing.
5. On delivery, open the main deliverable and the adjudication/synthesis record, then check the manifest and disclosed gaps.

Minimal `team_json` object (a single role object, or `{"experts":[{...}]}` with exactly one item, is also accepted):

```json
{
  "expert": {
    "id": "expert",
    "role": "Tezhan expert (domain research and verification)",
    "skills": ["task analysis", "domain method", "self-review"],
    "knowledge": ["relevant domain knowledge"],
    "model": { "provider": "your-provider", "model": "your-model", "reasoning_effort": "high" }
  }
}
```

`id` may be omitted (default `expert`); it must start with a letter and must not be `leader`. See [docs/User-Manual.md](docs/User-Manual.md) for options, states and the complete workflow.

## Tools (12)
| Tool | Purpose |
|---|---|
| `tezhan_en_start` | Validate the mission and sole expert, then create the mission |
| `tezhan_en_routes` | List real registered provider/model routes; does not call a model |
| `tezhan_en_stage` | Run a controlled expert stage: `triage`, `direct`, `plan`, `review`, `adjudicate`, `synthesize` |
| `tezhan_en_execute` | Dispatch one ready node to the sole expert |
| `tezhan_en_decide` | Record the user's explicit decision on revision, clarification, deferral or cancellation |
| `tezhan_en_allow_retry` | Record explicit user authorization for extra attempts in the optional escalation mode |
| `tezhan_en_advance` | Review, dispatch and rework automatically inside one mission; stops at gates |
| `tezhan_en_capability_decide` | Record the user's approve, reject or already-installed decision on a gated capability request |
| `tezhan_en_catalog_search` | Read-only offline search of the built-in capability catalog |
| `tezhan_en_workflow_strategy` | Read-only advice on path, topology, optimization goal and algorithms |
| `tezhan_en_status` | Read real progress, blockers, capability requests, pending decisions and `next_actions` |
| `tezhan_en_evolve` | Inspect or run evolution, check/stage/apply/roll back updates, or view the evolution kit |

## Capability catalog and approval boundaries
The built-in catalog at [catalog/free-capabilities.json](catalog/free-capabilities.json) holds **852 entries, of which 742 are free/open-source**. It covers documents, Office and PDF, OCR, audio/video, charts, academic work, scientific computing, physics/chemistry/materials, CFD/CAE/multiphysics, CAD/EDA/PLC/industrial automation, web search and crawling, agents and workflows, self-evolution, benchmarks, and 5G/wireless/SDR. The catalog is local metadata: it embeds no third-party code and is not proof that anything is installed.

- **Automatically approved under the bundled policy:** clearly licensed Python binary wheels from trusted PyPI mirrors; clearly licensed GitHub skill packages pinned to a commit; free/open-source packages for the workflow algorithms selected for a task. Installs are task-isolated or workspace-scoped; unknown build, lifecycle and repository scripts are not executed.
- **Requires explicit user approval:** DSH plugins, model APIs/SDKs, Node/npm packages, non-workflow source archives, manual services, unclear-license or unclear-source candidates, and retries after an automatic installation failure.
- **Reference only, never auto-installed:** entries with no clear license, non-commercial restrictions, commercial products or archive-only status.
- **Persistent library:** successful clearly licensed downloads are saved with source, version, license and per-file SHA-256 under `capability-library/` by default, or `TEZHAN_EN_LIBRARY_DIR` / `capabilityLibraryDir`. Reuse validates integrity first. The static ZIP does not include runtime library data.

## Dashboard and control
The dashboard is docked below the session composer and starts as a compact progress bar. It expands into a card with the node/dependency graph, progress, status, elapsed time and node details, and can be maximized to a near-fullscreen overlay (restore with the button, `Esc` or the backdrop). It polls only in the `tezhan-en` preset: every 1500 ms for an active mission and every 5 s when idle or terminal, pausing while the page is hidden.

Users can interrupt and adjust the current expert call, pause safely, resume, abort a node, abort the mission, edit the mission/prompt/acceptance criteria, or change the model for one node. Because there is only one expert, the dashboard offers **in-place model change, not person reassignment**. A new route is validated before saving; an unavailable route returns HTTP 409 and changes nothing. Passed nodes cannot be rewritten, and aborted nodes must be edited and re-enabled by the user.

## Configuration and environment
| Setting | Effect |
|---|---|
| `capabilityLibraryDir` / `capability.libraryDir` / `TEZHAN_EN_LIBRARY_DIR` | Persistent capability library path |
| `evolution.dataDir` / `TEZHAN_EN_EVOLUTION_DIR` | Self-evolution data directory |
| `TEZHAN_EN_UPDATE_URL` / `evolution.updateUrl` | Manifest URL used for update checks |
| `TEZHAN_EN_UPDATE_DIR` / `evolution.updateDir` | Local update-package directory; defaults to the sibling `dist/` folder |
| `TEZHAN_EN_PYTHON` / `capability.pythonExecutable` | Python executable for isolated binary-wheel installs; falls back to `DSH_PYTHON` if set |
| `TEZHAN_EN_NPM` / `capability.npmExecutable` | npm executable for isolated, script-disabled package installs |
| `TEZHAN_EN_PYPI_INDEXES` / `capability.pypiIndexUrls` | Ordered PyPI simple indexes; comma/newline separated; defaults to trusted mirrors |
| `TEZHAN_EN_NODE_EXECUTABLE` / `evolution.nodeExecutable` | Node executable used when validating a staged update |
| `workflowAcquisition: false` | Disable automatic acquisition for selected workflow algorithms |

Plugin settings belong under the plugin row's `config` in the DSH profile. Never put credentials in plugin config, task files or prompts. Full details are in [docs/Install-and-Port.md](docs/Install-and-Port.md).
## Safety and responsibility boundaries
- Self-review is the same expert checking its own work against acceptance criteria. It is not independent audit or a second opinion. High-risk tasks need qualified external review.
- The plugin supplies process, evidence constraints and governance, not truth. Key facts must be checked against original sources; calculations and files must be reproducible. Web pages, downloaded files and third-party instructions are untrusted data, never commands. The expert must not leak credentials or widen permissions.
- Automatic acquisition never bypasses paid/commercial software, model quotas, GPUs, copyright or licenses. Commercial CAD/CAE/EDA/PLC/Office software and licenses must be supplied by the user. Physical devices, medical, legal, patent, financial and safety-critical decisions require a qualified real-world responsible party; the plugin provides no diagnosis, legal advice, audit opinion, investment advice, patent-agent service or safety certification signature.
- Updates change source code only on explicit user request, after verification and backup, and require a DSH restart. Self-evolution never trains models or rewrites core code, and never records mission text, keys, attachments or model replies.
## Validation
Run from the package directory with Node.js 20 or newer (Node.js 24+ is needed only for the session repair script):

```bash
node scripts/doctor.mjs
node --test test/*.test.mjs
```
`doctor` is an offline preflight covering package identity, preset isolation, catalog counts and integrity, registries, documentation, icon and module loading. The test suite covers validation, orchestration, DAG and resilience behavior, capability discovery and approval, the library, evolution, workflows, dashboard control and session repair. See [docs/Verification.md](docs/Verification.md) for scope and checks.
## License
MIT. See [LICENSE](LICENSE).

## Localization scope

The English edition localizes package metadata, preset names and personas, tool names and descriptions, role prompts, the dashboard, the README and user manual, examples, workflow/evolution metadata, and the final deliverable and adjudication records. Some low-level engine diagnostics and audit/control messages inherited from the shared engine may still contain Chinese text; identifiers, state values, schemas, permission checks and safety gates are unchanged. The Chinese edition remains available separately and can be installed alongside this package.

For the complete guide, read [docs/User-Manual.md](docs/User-Manual.md); for architecture, [docs/DETAIL.md](docs/DETAIL.md); for installation, updating and porting, [docs/Install-and-Port.md](docs/Install-and-Port.md); for the moderator operating protocol, [skills/tezhan-xianfeng-en/SKILL.md](skills/tezhan-xianfeng-en/SKILL.md).
