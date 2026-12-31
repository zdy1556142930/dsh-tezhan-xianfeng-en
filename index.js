/**
 * Tezhan Vanguard — DSH Host preset plugin.
 *
 * Registers twelve model-facing management tools. The current DSH agent is only
 * the task moderator. All real work and judgement happen in one controlled
 * Tezhan expert role agent launched on its explicitly configured model route.
 */
import { Coordinator } from './lib/coordinator.mjs'
import { createDashboardHandler, DASHBOARD_PATH } from './lib/dashboard-http.mjs'
import { resolveLibraryDir } from './lib/library.mjs'

export const name = 'tezhan-xianfeng-en'
export const inject = ['tools', 'subagents', 'workingDirectory', 'userQuestions']

const text = (description) => ({ type: 'string', description })
export const canonicalJson = (value) => JSON.parse(JSON.stringify(value))
const output = {
  schema: {
    type: 'object',
    additionalProperties: false,
    required: ['ok', 'message', 'data'],
    properties: {
      ok: { type: 'boolean' },
      message: { type: 'string' },
      data: { type: 'object', additionalProperties: true },
    },
  },
  render(_args, value) {
    return [{ type: 'text', text: `${value.message}\n\n${JSON.stringify(value.data, null, 2)}` }]
  },
}

function tool(name, description, properties, required, run) {
  return {
    name,
    description,
    host: 'independent',
    parameters: { type: 'object', additionalProperties: false, properties, ...(required.length ? { required } : {}) },
    output,
    async execute(args, exec) {
      const value = await run(args, exec)
      // Tool output is canonical lossless JSON. Optional summary fields are
      // commonly absent, so strip every undefined value at one boundary.
      return canonicalJson(value)
    },
  }
}

const teamShape = [
  'team_json is a JSON object string: {"expert": {role}}. Tezhan Vanguard has no President and allows only this one expert; do not pass a leader, and do not pass multiple experts.',
  'For compatibility it also accepts a role object directly, or {"experts":[{role}]} (the array must contain exactly 1 item).',
  'A role object contains: id (optional, defaults to expert; must start with a letter and cannot be leader), role (role name), skills (non-empty string array), knowledge (non-empty string array), model: {provider, model, reasoning_effort?}; optional discipline, tech_stack, notes, responsibilities.',
  'This one expert will personally complete the soundness diagnosis, plan, node execution, self-review, adjudication, and final delivery; the model and configuration must be confirmed by the user and must not be fabricated. Do not include API keys in the parameters.',
].join('\n')

export function apply(ctx, config = {}) {
  // DSH's Client module scanner only inspects top-level Loader entries. The
  // preset-scoped row below owns all Host tools, task state and the dashboard
  // API. A second top-level row with this reserved flag exists only so
  // client-modules can discover and serve this package's ./client bundle.
  // It must never create another Coordinator, capability library or route.
  if (config?.dashboardClientOnly === true) return

  // Plugin activation creates the persistent library at the package directory
  // by default, or at the user's explicit config/env path.
  const libraryDir = resolveLibraryDir({ config, env: process.env })
  const coordinator = new Coordinator(ctx, {
    ...config,
    capability: {
      ...(config.capability ?? {}),
      libraryDir,
      log: config.capability?.log ?? (message => { try { ctx.logger?.warn?.(`[tezhan-en] ${message}`) } catch { /* logging is best effort */ } }),
    },
  })
  // Starts only an unref'd timer; no disk, network or model work happens here.
  coordinator.evolution?.start({ isBusy: () => coordinator.controls.runs.size > 0 })
  const definitions = [
    tool(
      'tezhan_en_start',
      'Create a Tezhan Vanguard mission and validate the single expert configuration. Use when: the user explicitly asks Tezhan Vanguard to complete a mission, and you have collected the mission background and this one Tezhan expert\'s role, skills, knowledge, and model. Hard rules: no President; the team keeps exactly one expert. The model route must already be registered in the local DSH. Returns mission_id and the next step.',
      {
        mission_json: text('JSON string of the mission object, containing at least title, background, objective; recommended fields include deliverables, acceptance_criteria, constraints, attachments.'),
        team_json: text(teamShape),
        options_json: text('Optional JSON string: {"max_attempts":1-8 (default 2), "max_nodes":1-48 (default 24), "failure_policy":"continue|escalate" (default continue), "max_gap_reworks":0-3 (default 1), "max_parallel":"auto"|1-6 (default "auto": automatically compute the initial concurrency from task content/ready width/hardware guardrails/provider quota; an explicit number acts as a hard cap while the initial window is still chosen automatically), "attempt_timeout_ms":30000-14400000 (default 1800000 = 30-minute hard timeout), "max_search_queries":0-50 (default 8), "max_fetched_pages":0-100 (default 20), "max_same_failure":0-6 (default 2, the circuit breaker trips when the same failure signature reaches the threshold; 0 disables), "evidence_cache":true|false (default true; BM25+cosine/RRF/MMR cache), "model_cascade":[{"provider":"…","model":"…"}] (up to 4; first route chosen by difficulty, escalation for rework selected by UCB bandit), "auto_split_on_failure":true|false (default false; automatic HTN split on circuit breaker), "hedge_after_ms":0 or 20-1800000 (default 0 disabled; start a redundant backup if the critical-path first try is still running after this many milliseconds, winner takes all), "adaptive_rate_limit":true|false (default true, AIMD rate limiting), "saturation_queries":1-10 (default 2, VOI retrieval saturation early stop), "max_low_score_reviews":0-6 (default 3, sequential low-score early stop; 0 disables), "cheap_review_screen":true|false (default true, low-cost pre-screen), "bandit_routing":true|false (default true, UCB1 cascade routing), "auto_ceiling":1-6 (default 6, hard cap in auto mode), "provider_default_limit":1-6 (default 2, conservative initial window when the same provider quota is unknown), "provider_limits":{"provider-id":1-6} (optional, limit concurrency per model provider), "language":"…"}.'),
      },
      ['mission_json', 'team_json'],
      (args, exec) => coordinator.start(args, exec),
    ),
    tool(
      'tezhan_en_routes',
      'List the model providers and model IDs currently registered in DSH (no keys, no generation). Call when you need to help the user choose the model for the sole Tezhan expert; recommend only actually returned provider/model combinations.',
      {}, [],
      (args, exec) => coordinator.listRoutes(args, exec),
    ),
    tool(
      'tezhan_en_stage',
      'Run one controlled coordination/review stage with the sole Tezhan expert. stage=triage: mission soundness diagnosis, and first decide whether a workflow is needed: simple, single-step, low-risk, directly verifiable missions output workflow_mode=direct, otherwise workflow and plan with the minimum necessary nodes; stage=direct: only for direct missions, the expert executes and delivers directly without building a DAG/multi-node workflow; stage=plan: output and validate the mission DAG (the same expert may own multiple nodes and mark decisive predecessors in critical_depends_on); stage=review: node_id is required; self-review against the acceptance criteria and decide pass, pass_with_gaps, rework, reject, or incomplete; inability to find external data must not trigger unlimited rework; stage=adjudicate: after all nodes reach a final state (including passed with gaps, incomplete, or skipped), compare and adjudicate, choosing only a node with actual results as the backbone; stage=synthesize: produce and deliver the final product per the adjudication, and it must state data gaps and unfinished/skipped items. There is no independent President or other reviewer; all stages are completed by the same expert; stage order and quality gates are enforced by the program. If the expert reports a software capability gap, the program automatically searches the built-in catalog, GitHub, and the DSH plugin marketplace and creates a request; a blocking gap sets the status to awaiting_capability and requires the user\'s decision first.',
      {
        mission_id: text('Mission ID returned by tezhan_en_start.'),
        stage: { type: 'string', enum: ['triage', 'direct', 'plan', 'review', 'adjudicate', 'synthesize'], description: 'The expert stage to run now. direct is only for simple missions and is decided first by triage; multi-step missions go plan → execute/review → adjudicate → synthesize.' },
        node_id: text('Required when stage=review; the node ID to review, e.g. T1.'),
      },
      ['mission_id', 'stage'],
      (args, exec) => coordinator.controlled(args, exec, `Tezhan expert stage: ${args.stage ?? ''}`, 'stage', (a, e) => coordinator.stage(a, e)),
    ),
    tool(
      'tezhan_en_execute',
      'Dispatch a ready node to the sole Tezhan expert (using the model and tools bound to that expert), wait for, and save the real result. Available only when the mission status is executing, the node is pending or needs_rework, and all predecessor nodes are in a final state; incomplete predecessors or data gaps do not block non-critical successors, and this node is automatically skipped when a critical predecessor is incomplete. The Tezhan expert really searches, calculates, or writes files. If the expert reports a software capability gap, the program automatically searches GitHub and the DSH plugin marketplace and creates a suggestion/request; a blocking gap pauses the workflow for user approval, and the moderator must not install it on its own.',
      {
        mission_id: text('Mission ID.'),
        node_id: text('Node ID in the plan, e.g. T1. The owner must be the sole Tezhan expert; the model can be changed for this node in the node details.'),
      },
      ['mission_id', 'node_id'],
      (args, exec) => coordinator.controlled(args, exec, `Expert execution: ${args.node_id ?? ''}`, 'expert', (a, e) => coordinator.expert(a, e)),
    ),
    tool(
      'tezhan_en_decide',
      'Record the mission requester\'s explicit decision on a mission revision; available only when status is awaiting_decision. Call only after the user clearly expressed the decision in this or the most recent reply; silence, ambiguity, or your own suggestion does not count as consent. effect=approve_revised agrees to continue with the revised proposal; proceed_original only when the expert offered that option and the user insists on the original mission; needs_more_info pauses for more information; cancel cancels. Do not call again when an interactive choice has already been recorded automatically.',
      {
        mission_id: text('Mission ID.'),
        effect: { type: 'string', enum: ['approve_revised', 'proceed_original', 'needs_more_info', 'cancel'] },
        user_statement: text('Summarize the decision the mission requester actually and explicitly expressed; preserve their qualifications.'),
      },
      ['mission_id', 'effect', 'user_statement'],
      (args, exec) => coordinator.controlled(args, exec, 'Record user mission decision', 'decision', (a, e) => coordinator.decide(a, e)),
    ),
    tool(
      'tezhan_en_allow_retry',
      'Available only when the mission is paused because a node was blocked/rejected (status escalated, usually failure_policy=escalate or a legacy mission), to record the mission requester\'s explicit approval of additional attempts. Under the default continue mode an incomplete node is recorded automatically and the workflow continues, so this tool is not needed. The expert or moderator must not grant additional attempts on their own. Do not call when the user does not agree to additional attempts.',
      {
        mission_id: text('Mission ID.'),
        node_id: text('The blocked or rejected node ID.'),
        user_statement: text('The mission requester\'s exact words or faithful summary explicitly agreeing to continue/add attempts.'),
        extra_attempts: { type: 'integer', description: 'Number of additional attempts, 1–5, default 1.' },
      },
      ['mission_id', 'node_id', 'user_statement'],
      (args, exec) => coordinator.controlled(args, exec, 'Record user authorization for additional attempts', 'retry', (a, e) => coordinator.allowRetry(a, e)),
    ),
    tool(
      'tezhan_en_advance',
      'Automatically and continuously advance the Tezhan expert\'s node execution, hard budgets, and self-review within the same mission: review pending submissions first; when multiple nodes are ready, prioritize by critical path (CPM/HEFT list scheduling), automatically compute effective concurrency from task content/hardware/provider (max_parallel may be auto or a numeric hard cap), invoke roles concurrently, then merge state serially, and review one by one; a single attempt reaching attempt_timeout_ms is forcibly aborted by the host and recorded as a failure; the same failure signature reaching max_same_failure trips the circuit breaker (optional automatic HTN split); when rework is required and budget remains, re-dispatch automatically and escalate models per model_cascade; a critical-path first try may use a hedged backup attempt. Incomplete nodes, data gaps, or exhausted rework record the reason and continue with other executable nodes; successors whose critical dependency failed are skipped automatically; by default it stops only for pending user decisions, pending manual capability approval, pause, cancel, delivery, or step budget. It must not bypass any approval, evidence, or quality gate, and it must not be used to create a new mission.',
      {
        mission_id: text('Mission ID.'),
        max_steps: { type: 'integer', description: 'Optional: maximum number of steps to advance automatically this call (each node execution or review counts as 1 step), 1–60, default 12.' },
      },
      ['mission_id'],
      (args, exec) => coordinator.controlled(args, exec, 'Advance mission automatically', 'auto', (a, e) => coordinator.advance(a, e)),
    ),
    tool(
      'tezhan_en_capability_decide',
      'Record and execute the mission requester\'s decision on capability requests that were not auto-approved. Python binary wheels from the trusted domestic PyPI mirror and clearly licensed GitHub skill packages are auto-approved by the user\'s pre-authorization policy and installed in isolation, with no need to call this tool; this tool only handles requests that still require manual approval (e.g. DSH plugins, model APIs, Node packages, source/manual, unclear provenance/license, or failed automatic installation). action=approve: after the user explicitly approves the selected candidate, the program executes by type: DSH plugins are installed by the DSH native plugin manager; skills are downloaded from a pinned GitHub commit and installed into the current workspace\'s .dsh/skills; code packages install only binary wheels/npm into a mission-isolated runtime or download and extract source into a mission-isolated vendor directory, without running source build scripts; model APIs still require manual integration by the user. Every successfully installed/downloaded open-source capability is also copied into the plugin\'s persistent capability library (by default capability-library in the plugin directory, or a directory specified by user config/environment), with provenance, version, license, and SHA-256 integrity manifest; later similar missions validate and reuse it automatically. action=reject: neither download nor install. action=confirm_installed: the user explicitly states they have manually installed/integrated it or it is available after a restart; the program records this and unblocks. Call only after the user explicitly expresses a decision; do not approve on your own or choose for the user. When candidate_id is omitted the recommended candidate is used; when the user chose another candidate you must pass its ID.',
      {
        mission_id: text('Mission ID.'),
        application_id: text('Auto-generated capability request ID, e.g. APP-001, from tezhan_en_status / a stage return\'s capabilities.applications.'),
        action: { type: 'string', enum: ['approve', 'reject', 'confirm_installed'], description: 'The user\'s decision. Approval immediately triggers the corresponding download/install or manual step.' },
        user_statement: text('The mission requester\'s exact words or faithful summary clearly expressing the decision, the approval scope, or confirmation that it is complete.'),
        candidate_id: text('Optional candidate ID (e.g. C1, C2), passed only when the user explicitly chose it; omitting it means the user agrees to the system-recommended candidate.'),
      },
      ['mission_id', 'application_id', 'action', 'user_statement'],
      (args, exec) => coordinator.controlled(args, exec, `Capability request: ${args.action ?? ''}`, 'capability', (a, e) => coordinator.decideCapability(a, e)),
    ),
    tool(
      'tezhan_en_catalog_search',
      'Offline search of Tezhan Vanguard\'s built-in "researched free and open-source capability catalog": recommends matching code packages, skill packages, DSH plugins, or reference material by task type/need keywords, returning license, official GitHub link, categories, recommendation reason, caveats, and planned installation method (isolated Python wheel / isolated npm package / SKILL.md / DSH plugin / source download / manual installation). It does not download, install, or run anything. Matching approved capabilities already saved in the plugin\'s persistent capability library are automatically prioritized for reuse in mission capability searches; this query only shows the research catalog. Use before starting or with mission keywords to evaluate available capabilities; actual acquisition must happen inside a mission when a role reports a capability gap and an approval request is generated, and only after the user explicitly approves.',
      {
        query: text('Capability need/type keywords, e.g. "PDF OCR table", "editable PPT for a paper group meeting", "finite element structural analysis", "CFD OpenFOAM", "Lean4 theorem proving", "vLLM deployment".'),
        kind: { type: 'string', enum: ['code_package', 'skill', 'dsh_plugin', 'reference'], description: 'Optional; generally defaults to code_package; queries containing awesome/selfhosted/list/benchmark etc. automatically search as reference in read-only mode. skill=installable SKILL.md skill package; dsh_plugin=DSH plugin; reference=research benchmark/Awesome list/conditional or unclear-license read-only lead (never auto-installed).' },
        mission_id: text('Optional mission ID. When provided, the mission\'s goal/deliverable keywords are added to the matching context on this machine only (never sent as GitHub search terms).'),
        limit: { type: 'integer', description: 'Optional number of results, 1–20, default 8.' },
      },
      ['query'],
      (args, exec) => coordinator.catalogSearch(args, exec),
    ),
    tool(
      'tezhan_en_status',
      'Read Tezhan Vanguard mission status, node progress, review feedback, automatic capability search results and requests (capabilities), items awaiting user decisions, and next_actions. If you are unsure which step to take before starting a new round of tool calls, call this first. Omit mission_id to get the most recently updated mission in the current workspace.',
      { mission_id: text('Optional mission ID.') },
      [],
      (args, exec) => coordinator.status(args, exec),
    ),
    tool(
      'tezhan_en_workflow_strategy',
      'Recommend a workflow execution path (direct or workflow), topology (single/linear/dag/parallel_dag/hierarchical/adaptive), optimization goal, and 2–6 applicable open-source ideas/algorithms (dag-toposort/Flash DAG parallel, DAAO difficulty routing, AFlow search, EvoAgentX evolution, TodoEvolve meta-planning, AgentForge strict DAG, OmniNova hierarchical, Orchflows composition, Rein quality gate, gh-aw adaptive routing, etc.) based on task type/requirements/complexity. This tool is read-only; before a mission starts the host automatically obtains the free open-source packages corresponding to the selected algorithms (persistent library first; unlicensed/commercial/oversized items fall back to native implementations). Use task to query before starting, or mission_id to query an existing mission. triage automatically validates/completes the algorithm selection, and the plan stage performs topological sorting, transitive dependency reduction, parallel layers/critical path/difficulty hints; it does not bypass acceptance, approval, or safety gates.',
      {
        task: text('Optional: mission text/goal/delivery requirements; use either this or mission_id.'),
        mission_id: text('Optional: an existing mission ID; its content and triage results will be used.'),
        workflow_mode: { type: 'string', enum: ['direct', 'workflow'], description: 'Optional: force evaluation of direct/workflow; inferred automatically when omitted.' },
        complexity: { type: 'string', enum: ['simple', 'moderate', 'complex'], description: 'Optional: mission complexity.' },
        estimated_nodes: { type: 'integer', description: 'Optional: expected minimum necessary node count, 1–48.' },
        optimization_goal: { type: 'string', enum: ['speed', 'balanced', 'quality'], description: 'Optional: fastest completion / balanced / highest quality.' },
      },
      [],
      (args, exec) => coordinator.workflowStrategy(args, exec),
    ),
    tool(
      'tezhan_en_evolve',
      'View or trigger Tezhan Vanguard\'s native self-evolution engine (by default it runs automatically only when the computer is idle and CPU/memory usage is low). action=status shows idle scheduling, resource thresholds, historical experience statistics, current rules, snapshots, and update status; run immediately performs one low-resource statistical optimization (updates only local method prompts, does not change code); check_update checks the local dist or update manifest (TEZHAN_EN_UPDATE_URL); stage_update downloads, verifies SHA-256, and runs doctor and the full test suite but does not replace anything yet; apply_update applies a verified update (only on explicit user request; requires restarting DSH afterward); rollback restores the most recent source backup; rollback_profile restores the previous self-evolution rules; kit shows the built-in self-evolution capability kit registry (external repositories are installed or referenced on demand and do not start with activation). Experience records only mission statistics, never content/keys. apply_update/rollback overwrite plugin source, so call them only on explicit user request.',
      {
        action: { type: 'string', enum: ['status', 'run', 'check_update', 'stage_update', 'apply_update', 'rollback', 'rollback_profile', 'kit'], description: 'Self-evolution action to perform.' },
      },
      ['action'],
      (args, exec) => coordinator.evolve(args, exec),
    ),
  ]
  for (const definition of definitions) {
    ctx.effect(() => ctx.tools.register(definition))
  }
  ctx.effect(() => () => coordinator.evolution?.stop())
  // Optional Web carrier: base/headless profiles have no webServer and keep
  // working. cordis inject waits for the carrier and owns the route's lifecycle.
  if (typeof ctx.inject === 'function') {
    ctx.inject(['webServer'], webCtx => {
      webCtx.effect(() => webCtx.webServer.register({
        kind: 'exact', path: DASHBOARD_PATH, auth: 'required', handler: createDashboardHandler(coordinator),
      }))
    })
  }
}
