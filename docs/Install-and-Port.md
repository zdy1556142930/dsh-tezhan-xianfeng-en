# Installation, Updating and Porting
This guide covers installing Tezhan Vanguard for DeepSeek Harness (DSH), updating it safely, moving it to another computer, configuring isolated dependencies and troubleshooting. For product concepts and the complete workflow see [User-Manual.md](User-Manual.md); for architecture see [DETAIL.md](DETAIL.md); for verification scope see [Verification.md](Verification.md).

## 1. What is in the bundle
- `tezhan-xianfeng-en/`: the installable capability bundle (source, Host and Client modules, presets, skills, docs, catalog, tests and scripts). Package name: `@local/dsh-tezhan-xianfeng-en`.
- Presets: `tezhan-en` (public moderator) and `tezhan-en-role` (controlled solo expert).
- Tools: 12 `tezhan_en_*` tools.
- A portable ZIP, when built or supplied, contains `tezhan-xianfeng-en/`, `SHA256SUMS.txt`, `portable-info.json` and `START-HERE-dsh-portable.md`.
- **Not included in any static bundle:** DSH itself, API keys, login state, caches, mission archives, the persistent capability library, evolution data or third-party software and licenses.

## 2. Requirements
- A runnable DeepSeek Harness. The package targets DSH 0.4-series interfaces and declares **no `engines.dsh` hard gate**; compatibility is verified by runtime behavior. After a DSH major upgrade, run the doctor and a minimal mission regression.
- Real model credentials configured in **DSH Settings → Models/Providers**. Never send keys in chat or store them in mission files.
- DSH search/fetch services for tasks that need current external information.
- A workspace that permits reading and writing for mission archives, skills and task-isolated dependencies.
- For packaging, the doctor and tests: Node.js 20 or newer. `scripts/repair-poisoned-session.mjs` needs Node.js 24+ for built-in zstd.
- Optional: Python and/or npm for task-isolated capability installs. The plugin does not modify system Python or global Node.

## 3. Fresh installation
### 3.1 From the local bundle
1. Place the `tezhan-xianfeng-en` folder in a stable directory, not a temporary directory. Keep its internal relative structure.
2. In DSH, open **Plugins → Add plugin / local directory**, select the folder, install and enable it. Alternatively call the native `plugin_manager.install_bundle` with the folder's absolute path.
3. Configure model/search credentials in DSH settings. This package contains no credentials.
4. **Restart DSH** if the plugin manager reports `restart-required`, or if the current session still runs an older version of the code.
5. Create a new session and select **Tezhan Vanguard** in the mode menu.

### 3.2 From the portable ZIP
1. Verify the archive's SHA-256 against the supplied `.sha256` file, or verify the extracted files using `SHA256SUMS.txt`.
2. Extract the archive to a stable location. Keep `tezhan-xianfeng-en/` together with its files.
3. Install the `tezhan-xianfeng-en` folder as in section 3.1. `portable-info.json` records the version, bag name, checksums file, absence of secrets and the DSH engine note; `START-HERE-dsh-portable.md` is the quick guide.
4. Restart DSH and create a session in Tezhan Vanguard mode.

### 3.3 Confirm the plugin is available
- The mode menu shows **Tezhan Vanguard** (`tezhan-en`). The controlled role preset `tezhan-en-role` is not a public task entry.
- In the session, ask for available model routes; the moderator should call `tezhan_en_routes`.
- Run the offline doctor and, if needed, the test suite from the package directory (section 5).

## 4. Configure the sole expert
1. Ask for available models so the moderator calls `tezhan_en_routes`. Only recommend real returned `provider/model` combinations.
2. Confirm the single expert's role, skills, knowledge/discipline/technical background and model route. No `leader` field and no second expert.
3. Expert JSON shape:

```json
{
  "expert": {
    "id": "expert",
    "role": "Tezhan expert (domain research and verification)",
    "skills": ["task analysis", "domain method", "self-review"],
    "knowledge": ["relevant domain knowledge"],
    "model": { "provider": "real-provider", "model": "real-model-id", "reasoning_effort": "high" }
  }
}
```

`id` defaults to `expert` when omitted, must start with a letter using only letters, digits, `_` and `-`, be at most 32 characters and not be `leader`. A single role object or `{"experts":[{...}]}` with exactly one item is accepted. Passing `leader` or multiple experts is rejected. Model IDs can differ on another computer; never copy an example route without confirming it locally.

## 5. Verify the installation
From the package directory:
```bash
node scripts/doctor.mjs
node --test test/*.test.mjs
```
- The doctor is an offline preflight. Success prints `"offlineChecks": "passed"` with an empty `problems` array. It checks package identity, presets, the bundle patch, Client carrier, catalog size and integrity, the evolution kit, workflow registry, icon, required English documentation, the skill path and module imports. It does not test live model/search services.
- The test suite exercises validation, orchestration, DAG and resilience behavior, capability discovery/approval, the library, evolution, workflows, dashboard controls, UI mount and session repair.
- If the doctor notes `.env`, credentials, `.tezhan-en`, `dist` or other runtime data in the package folder, do not distribute that folder as-is; rebuild from the allow-listed portable manifest.

Runtime smoke test after installation: create a session in Tezhan Vanguard mode, list routes, start a small task with the single expert, follow `tezhan_en_status`, and verify that `final/` files and `manifest.json` are produced in `<workspace>/.tezhan-en/runs/<mission-id>/`. Confirm evidence, gaps and limitations are reported and that the result appears in the dashboard.

## 6. Updating
### 6.1 Through `tezhan_en_evolve`
- Update source is a portable ZIP plus `.sha256` in the local `dist/` directory, or a manifest from `TEZHAN_EN_UPDATE_URL`. `TEZHAN_EN_UPDATE_DIR` or `evolution.updateDir` changes the local source directory.
- Actions: `status`, `run`, `check_update`, `stage_update`, `apply_update`, `rollback`, `rollback_profile`, `kit`.
- `stage_update` downloads and verifies SHA-256, package name/version consistency, then runs the doctor and the full test suite without replacing source.
- `apply_update` and `rollback` require an explicit user request. Application makes a backup first. After applying or rolling back, **restart DSH**.
- `autoStageUpdates` and `autoApplyUpdates` default to off; idle checks may still run. `autoCheckUpdates` defaults to true. Do not treat an automatic check as consent to apply.
- `rollback_profile` restores the previous self-evolution rule profile; it is different from a source rollback.

### 6.2 Manual reinstall
1. Back up any local `capability-library/` and `evolution/` data you want to keep, and close running missions safely.
2. Replace the source folder with the new one, preserving the folder structure and installed location.
3. Reinstall or let DSH reload the plugin; restart when `restart-required` or after an update so Host and Client modules reload.
4. Re-run the doctor and tests, then perform a minimal mission check.
5. If the old source was only overwritten and DSH still runs the previous code, fully restart DSH rather than creating a new server or session.

## 7. Porting to another computer
### 7.1 What to copy
- Copy the package folder or portable ZIP and, if desired, a verified release archive. The ZIP is self-contained for code, docs, skills, catalog and tests.
- Recreate the DSH profile/plugin entry if you are not installing through the UI, and re-enter provider credentials and search/fetch settings in DSH. Copying account data is unnecessary and risky.
- Runtime data (`capability-library/`, `evolution/`) and mission archives (`.tezhan-en/`) are **not** in the static ZIP. Copy them only if you intend to retain local history/libraries; they may contain evidence, downloaded third-party content or environment-specific paths. Never copy credentials.

### 7.2 Steps on the new computer
1. Ensure DSH runs and has a working profile.
2. Install the `tezhan-xianfeng-en` folder (section 3) or reinstall from the portable ZIP.
3. Recreate provider and search credentials in DSH settings. Query `tezhan_en_routes` and confirm the actual model routes; do not reuse a route ID that is absent on the new machine.
4. If you need custom locations, set plugin config or environment variables for library, evolution and update directories before first heavy use.
5. Run the doctor and tests if Node.js is available. Then run a small mission and confirm the dashboard and `final/` outputs.
6. Check licensing and compatibility for third-party packages or commercial software on the new machine; task-isolated runtimes are not portable across different OS/architectures.

### 7.3 Moving mission archives
Mission archives are ordinary workspace files under `.tezhan-en/runs/`. They preserve state, prompts, evidence, reviews and artifacts, but are not a substitute for installed dependencies or model credentials. Keep the `final/`, `manifest.json` and evidence referenced in reports; do not copy secrets or assume archived absolute paths still resolve.

## 8. Isolated dependencies, permissions and safety gates
- **Python:** auto-approved only for clearly licensed binary wheels from the bundled catalog, installed with `pip --only-binary=:all:` into the task's `runtime/python`; source builds are never used. Mirrors are tried in order (defaults include Tsinghua, Aliyun, Tencent Cloud, Huawei Cloud and USTC) with fallback. `TEZHAN_EN_PYTHON` / `capability.pythonExecutable` (then `DSH_PYTHON`) selects the interpreter; `TEZHAN_EN_PYPI_INDEXES` / `capability.pypiIndexUrls` overrides indexes.
- **npm:** requires explicit approval; installs into the task's `runtime/node` with `--ignore-scripts --omit=dev --save-exact`, without lifecycle scripts or global changes. `TEZHAN_EN_NPM` / `capability.npmExecutable` selects npm.
- **Skills:** clearly licensed GitHub skill packages at a pinned commit are auto-approved and copied only as skill directories to the current workspace `.dsh/skills`; existing same-name skills are not overwritten and repository scripts are not run.
- **Workflow algorithms:** free/open-source packages for the algorithms selected at triage may be acquired before planning, into task-local wheel/skill/vendor locations. Set `workflowAcquisition: false` to disable; unlicensed, commercial, oversized or manual items fall back to native implementations.
- **Source:** non-algorithm source downloads and manual items require approval and are extracted without building or running anything. DSH plugins go through the DSH plugin manager after approval. Model APIs/SDKs must be configured by the user in DSH.
- **Persistent reuse:** successful clearly licensed installs are stored with source, fixed commit, version, license and per-file SHA-256 under `capability-library/` by default or the configured directory. Reuse validates integrity first. Static ZIPs never include this local state.
- Capability installation is task-scoped or workspace-scoped; it is not global. Commercial CAD/CAE/EDA/PLC/Office software, licenses, models, GPU, quotas and asset rights are supplied by the user. Never bypass licenses or place production equipment under unsupervised control.

## 9. Configuration and environment reference
| Setting | Effect |
|---|---|
| `capabilityLibraryDir` / `capability.libraryDir` / `TEZHAN_EN_LIBRARY_DIR` | Persistent capability library path; explicit config takes precedence over the environment, which takes precedence over the plugin-directory default |
| `evolution.dataDir` / `TEZHAN_EN_EVOLUTION_DIR` | Self-evolution data directory; `config.evolution` fields override the environment or default |
| `evolution.updateUrl` / `TEZHAN_EN_UPDATE_URL` | Update manifest URL |
| `evolution.updateDir` / `TEZHAN_EN_UPDATE_DIR` | Local update-package directory; defaults to the sibling `dist/` directory |
| `capability.pythonExecutable` / `TEZHAN_EN_PYTHON` | Python interpreter for isolated binary-wheel installs; uses `DSH_PYTHON` as fallback |
| `capability.npmExecutable` / `TEZHAN_EN_NPM` | npm executable for isolated script-disabled installs |
| `capability.pypiIndexUrls` / `TEZHAN_EN_PYPI_INDEXES` | Ordered PyPI simple indexes (comma/newline separated); defaults to trusted mirrors |
| `evolution.nodeExecutable` / `TEZHAN_EN_NODE_EXECUTABLE` | Node executable used to validate staged updates; `DSH_NODE_EXECUTABLE` is a fallback |
| `workflowAcquisition: false` | Disable automatic acquisition for selected workflow algorithms |
| `evolution.enabled`, `evolution.idleAfterMs`, `evolution.cpuMaxPercent`, `evolution.minFreeMemPercent`, `evolution.minFreeMemMb`, `evolution.autoCheckUpdates`, `evolution.autoStageUpdates`, `evolution.autoApplyUpdates` | Evolution and update scheduling thresholds; stage/apply default off, update checks default on |
| `runsDir` | Mission root relative to the workspace; default `.tezhan-en/runs` |
| `roleDisposeDeadlineMs` | Background role-disposal bound; default and maximum 60,000 ms |
| `evolution.keepSnapshots`, `evolution.maxExperiences`, `evolution.windowSize`, `evolution.baselineWindow`, `evolution.minSamples`, `evolution.regressionDrop` | Evolution retention, sample window and rollback sensitivity |
Put plugin-specific keys under the plugin row's `config` in the DSH profile. Mission-level options (`max_attempts`, `max_nodes`, `failure_policy`, `max_gap_reworks`, `max_parallel`, `attempt_timeout_ms`, retrieval budgets, cache, cascade and split/hedge options) belong in `options_json` at `tezhan_en_start`, or in the mission archive for audit. Never put API keys, tokens or passwords into plugin config, mission files, prompts or capability queries.

## 10. Building a portable ZIP
From the package directory run `node scripts/build-portable.mjs`. The script copies only the allow-listed `portable.json` include entries into `tezhan-xianfeng-en/`, verifies the technical docs and bundle patch exist, writes the package README, generates `SHA256SUMS.txt` and `portable-info.json`, and creates `dist/Tezhan-Vanguard-dsh-portable-<version>.zip` plus a `.sha256` file in the sibling `dist/` directory. `.tezhan-en`, `dist`, `.env`, credential files, caches and transient test outputs are excluded by the manifest policy; do not manually zip the whole working directory. After transfer, check the archive hash, extract it and rerun the doctor/tests to confirm integrity.

## 11. Troubleshooting
- **Tezhan Vanguard is missing from the mode menu:** confirm the folder was installed and enabled and its internal structure is intact; restart DSH; check the bundle patch declares `tezhan-en` and `tezhan-en-role`.
- **Model route fails (401/404/connection/model not found):** verify provider credentials and model IDs in DSH settings; call `tezhan_en_routes`. If a node is paused, use the dashboard's in-place model change (per-node `provider/model`/effort; there is no person reassignment). Do not create a new mission to start over.
- **A tool or package is reported as "not installed":** catalog entries are leads, not installations. Check `capabilities` and `workflow_acquisition` in `tezhan_en_status`; approve what requires approval; confirm the actual task-isolated runtime, workspace skill path or library entry before claiming success.
- **Automatic install failed:** inspect the error and mirror attempts. Set `TEZHAN_EN_PYTHON`/`TEZHAN_EN_NPM` if executables are unavailable, choose working indexes via `TEZHAN_EN_PYPI_INDEXES`, or let the user install manually and confirm. Never bypass approval or run unknown build scripts.
- **Capability library or evolution directory cannot be created:** set a writable `capabilityLibraryDir`/`capability.libraryDir` or `evolution.dataDir` (or the corresponding environment variables). A read-only plugin directory reports unavailable instead of silently writing elsewhere.
- **Dashboard does not appear:** confirm the session preset is `tezhan-en`, the plugin is enabled, the container is not collapsed and the page was refreshed after a Host/Client rebuild. Other presets intentionally do not poll this dashboard. If the host has no web server, tools still work but the route is not mounted.
- **Clicking Resume or changing a node model leads to `messages[...]: missing field role` / `INVALID_REQUEST`:** this indicates an incomplete historical message structure. Fully quit DSH, back up the session, then run `node scripts/repair-poisoned-session.mjs --all --dry-run` to check, and `--all` to repair. Use `--file <session.v4.jsonl.zstd>` for one file. Node.js 24+ is required for built-in zstd. Restart DSH and resume. Reinstalling the plugin does not rewrite existing history.
- **An update has no effect:** after applying or rolling back, restart DSH. Check `tezhan_en_evolve status` for staged/applied/backup state; use `rollback` only on explicit request.
- **Doctor fails after moving files:** re-extract the full folder; ensure all English docs, `skills/tezhan-xianfeng-en/SKILL.md`, the catalog, registries and the bundle patch exist. Check that the Node version is at least 20 and the package name was not edited.
- **Malformed session repair says zstd is unsupported:** use Node.js 24+ (the runtime shipped with DSH is suitable) and ensure DSH is fully closed before writing.
- **High load or repeated 429 responses:** automatic concurrency reduces windows; set `max_parallel` as a numeric hard cap, adjust `auto_ceiling`, `provider_default_limit`/`provider_limits`, or raise `attempt_timeout_ms` for genuinely long model calls. Check `state.concurrency` and node attempt metrics for the recorded reason.
- **After a DSH upgrade:** no hard engine gate is declared. Run the doctor and a minimal mission; if an interface mismatch appears, use a compatible DSH release or wait for a verified plugin update rather than bypassing validation.

## 12. Coexistence and removal
The English edition's package, presets, tools, task directory, dashboard route, client slot and environment variables are distinct from the Chinese edition and from Zongcai Thinktank. Both editions can be installed in the same DSH profile; each keeps its own missions, capability library and evolution data. Removing the plugin does not delete workspace mission archives (`.tezhan-en/runs/`) or external files it produced; back up and remove those deliberately. If runtime data lives inside the installed plugin folder (`capability-library/`, `evolution/`), removing that folder deletes it, so copy it first if it must be kept.
