# Verification Overview
This page describes **what is verified, how to run the checks and what a healthy package looks like**. It is a scope and procedure guide, not a history log. Verification has three layers: an offline doctor, the automated test suite, and runtime checks in a real DSH session. No automated check can prove model quality, third-party safety or the truth of a mission result.

## 1. Offline doctor
Run from the package directory:
```bash
node scripts/doctor.mjs
```
The doctor needs Node.js 20 or newer and performs no network or model calls. It checks:
- **Required content:** `package.json`, `cordis.patch.yml`, `index.js`, `client.js`, `portable.json`, `README.md`, the four English docs (`User-Manual.md`, `DETAIL.md`, `Install-and-Port.md`, `Verification.md`), the skill at `skills/tezhan-xianfeng-en/SKILL.md`, both locale files, the icon, the capability catalog, `evolution-kit.json` and `workflow-algorithms.json`.
- **Package identity:** name `@local/dsh-tezhan-xianfeng-en`, agreement between `package.json` and `portable.json`, the bundle patch declaration, web Client module and `./client` export.
- **Preset and carrier isolation:** both `tezhan-en` and `tezhan-en-role` are declared in the bundle patch; the patch mounts this English package; the root-level Client carrier with `dashboardClientOnly: true` exists; obsolete preset ids are absent.
- **Catalog integrity:** at least 852 entries, at least 742 flagged free/open-source, unique ids and well-formed GitHub URLs. (The actual bundled counts can be higher; the doctor enforces the integrity floor.)
- **Registries:** the evolution kit includes the expected external repositories (at least 14, including SkillOpt-Sleep) with repo/url/role fields; the workflow registry has at least 12 entries including its commercial-product annotation.
- **Icon contract:** a self-contained 36×36 SVG with no script or foreignObject.
- **Runtime environment:** Node.js major version is at least 20; core modules import successfully; runtime data or credential candidates in the package directory are reported as notes.
- **No hard engine gate:** a missing `engines.dsh` is reported as a note, not a failure. Compatibility with the actual DSH runtime is checked by loading the plugin and running a small mission.

Healthy output includes `"offlineChecks": "passed"`, `"problems": []`, and notes such as the catalog counts, evolution-kit count and workflow-algorithm count. Exit code 1 means at least one problem was found.

## 2. Automated tests
Run the full suite from the package directory:
```bash
node --test test/*.test.mjs
```
Individual files can be run directly, for example:
```bash
node --test test/validation.test.mjs test/coordinator.test.mjs
```
No test counts are asserted here because they vary with the test inventory; interpret the runner's pass/fail result and any failure details. The suite's scope is:

| Test file | Scope |
|---|---|
| `validation.test.mjs` | Mission/team/options/plan/result/review normalization; the one-expert rule; rejection of `leader` and multiple experts; dependency, owner and acceptance constraints; direct/workflow options |
| `coordinator.test.mjs` | Start, triage, plan, execution, self-review, adjudication and synthesis; the same model serving all controlled stages; rework and attempt limits; direct execution; gap tolerance and dependency-aware continuation |
| `capabilities.test.mjs` | Capability requests; catalog match and fallback sources; approval policy; pinned-commit skill installs; isolated wheel/npm/source behavior; failure handling |
| `catalog.test.mjs` | Catalog size and entry fields; search ranking; web/search/crawler/download priority; license and kind classification; workflow-algorithm metadata |
| `library.test.mjs` | Persistent capability storage, index, per-file checksums, integrity verification and verified reuse |
| `evolution.test.mjs` | Statistics-only experiences, rule derivation, prompt profile, snapshots, rollback thresholds, update verification and backup/restore |
| `workflow.test.mjs` | Strategy selection, topology handling, transitive reduction, parallel layers, critical path and difficulty hints |
| `optimization.test.mjs` | CPM/HEFT scheduling, bounded parallel dispatch, attempt timeout, failure breakers and signatures, evidence cache, model cascade/bandit, early stop, AIMD and concurrency profiles/guardrails/restore |
| `dashboard.test.mjs` | Ownership, pause/interrupt/abort/adjust/reassign/resume/cancel, follow-up message shape, event records and graph layout |
| `ui-mount.test.mjs` | Package/preset mounting, root Client carrier and dashboard registration contract |
| `resilience.test.mjs` | Terminal node sets, gap results, critical dependencies, skip propagation and ready-node rules |
| `session-repair.test.mjs` | Repair of malformed historical user messages and inbox entries with backups and preserved unrelated events |
| `store-index.test.mjs` | Per-workspace run index, session-scoped listing, rebuild and recovery |

The tests use local mocks and temporary directories; they do not require live model or search credentials. A failing test is a real failure to investigate, not a result to bypass.

## 3. Portable archive integrity
A portable archive built by `node scripts/build-portable.mjs` includes:
- `tezhan-xianfeng-en/` — the capability bundle with code, docs, skills, catalog, examples, scripts, tests and license;
- `SHA256SUMS.txt` — one SHA-256 line per bundled file (relative paths);
- `portable-info.json` — schema, title, version, bag name, file count, checksum file and `containsSecrets: false`;
- `START-HERE-dsh-portable.md` — the quick installation guide;
- a sibling `Tezhan-Vanguard-dsh-portable-<version>.zip.sha256` produced by the builder.

To verify after transfer:
1. Compare the archive's hash with the supplied `.sha256` file using `sha256sum`, `Get-FileHash`, `certutil -hashfile` or an equivalent tool.
2. Extract and confirm each entry in `SHA256SUMS.txt` matches its file.
3. Confirm the archive contains no DSH runtime, API keys, login state, `.tezhan-en` missions, `dist`, `capability-library`, `evolution` data, `.env` or credential files.
4. From the extracted `tezhan-xianfeng-en` folder, run the doctor and the test suite again. This re-verifies integrity in the target environment rather than trusting the transfer.

`portable-info.json` records `containsSecrets: false`; this is a packaging claim that should still be checked by inspecting the archive contents. SHA-256 proves integrity, not safety: always review third-party licenses before use.

## 4. Runtime verification in DSH
After installing and restarting DSH, create a session in **Tezhan Vanguard** mode and check:
1. **Model routes:** ask the moderator to list models; `tezhan_en_routes` should return real local routes without initiating generation. Confirm one expert route is accepted by `tezhan_en_start`.
2. **Workflow:** a small task should pass through `intake → triage → ready_for_direct|ready_for_plan → executing → ready_for_adjudication → adjudicated → delivered`. `tezhan_en_status` should show real progress and `next_actions`; invalid JSON from a role must not advance the state.
3. **Single-expert contract:** passing `leader` or multiple experts is rejected; all stage outputs come from the sole expert; self-review is reported as self-review, not independent verification.
4. **Data-gap behavior:** when external data is unavailable, results disclose `data_gaps`; ordinary dependents continue, critical dependents are skipped, and the final deliverable and manifest carry the system-recorded gaps.
5. **Capability gate:** unclear-license, plugin, model-API, npm, manual and failed-install cases remain awaiting user action; only pre-authorized typed cases proceed automatically. No install runs unknown build/lifecycle scripts, and task-isolated capabilities are not claimed as global.
6. **Dashboard:** the compact bar appears only in the Tezhan Vanguard preset, expands/maximizes/restores correctly, shows real node state and honors pause/interrupt/adjust/reassign (model only)/resume/cancel. Paused or cancelled missions must not be advanced by the moderator.
7. **Deliverables:** `final/` contains the main deliverable and the adjudication/synthesis record; `manifest.json` reports artifact checks, node-status counts, gaps and the unfinished flag; declared files exist at the returned paths.
8. **Safety:** web/downloaded content is treated as data; no keys appear in mission files or tool arguments; external professional review is recommended for high-risk work.

## 5. Session repair check
Only needed for historical sessions whose resume/model-change follow-ups fail with missing `role`/`id` errors. With DSH fully closed and Node.js 24+ available:
```bash
node scripts/repair-poisoned-session.mjs --all --dry-run
node scripts/repair-poisoned-session.mjs --all
```
Or target one file with `--file <session.v4.jsonl.zstd>`. The repair:
- modifies only malformed `user/message` and `agent/inbox/spliced.inserted` entries;
- adds missing `id`/`role` fields and preserves other events;
- creates a backup before writing and verifies zstd round-trip;
- never changes mission archives, plugin code or credentials.
Run `--dry-run` first, and keep the generated backups until the repaired session is confirmed working.

## 6. Safety checks and limits
The checks above verify packaging, contracts, state transitions, isolation and control behavior. They do **not** verify:
- the truth, completeness or optimality of model conclusions;
- the correctness, availability or security of third-party repositories, models, services or licenses;
- commercial software entitlements, GPU/hardware compatibility or real production outcomes;
- that a self-review or catalog lead is independent validation;
- that a task-isolated dependency is globally available.

Manual review remains necessary: inspect primary sources, reproduce calculations, verify licenses, test generated code and obtain qualified professional sign-off for legal, medical, financial, patent, safety-critical or production decisions. The final answer should always disclose data gaps, incomplete/skipped nodes and unresolved risks.
