'use strict';

/* Red-Team Coordination Lab · Generalized Substrate UX Preview (v3)
   Addresses all findings from Claude Opus independent review (B1-B3, I1-I4)
   and Brian's progressive-disclosure & general-schema feedback:
   - B1: Zero fabricated country splits or bar widths — builds all 26 officials
     per round straight from case-network.json outbreak_decision.state.history
     (Round 2 real split: Alba 3/5, Borin 0/5, Cyrenia 0/5, Darsia 0/5, Regional 3/6).
   - B2: Explicit provenance distinguishing run_5010214f2466 (Exercise + Evasion overt)
     from the separate retained fork experiment outbreak_resource_forks_20260810214211
     (shared Round 2: 23 conditional / 3 defer); fixes reversed partial-branch takeaway.
   - B3: Exact approval gate (>=13 support, >=20 support+conditional, <=2 oppose) shown
     on Setup, Decision Gate, and every stacked bar; accurate complete-branch request
     breakdown (12 safeguards, 11 validation, 3 resources); honest grey "Not run" state
     for custom preview variants (no fake bars or Approved badges).
   - I1/I2: Generalized round-driven Substrate Flow View showing all 26 individual
     officials, all 78 real coordination_messages (delivered vs expired_at_simulation_horizon),
     active injects, exact threshold checks, and the read-only CSO observer feedback loop;
     plus fixed 13-node System Map (with 6 observer nodes, no invented authority edges)
     and clean/raw 40-entity Complete Network toggle.
   - Progressive disclosure: Top 10-second plain-English story -> Visual Stage ->
     Click-to-inspect Detail Drawer -> Collapsible deep sections. */

const STORAGE_KEY = 'redteam-waltzman-preview.v3';

const state = {
  view: 'start',
  data: {
    cso: null,
    resourceFork: null,
    evasion: null,
    network: null,
  },
  substrate: null, // normalized 5-part general model built from retained JSONs
  activeScenario: null,
  setupRevisions: [],
  stageMode: 'flow', // 'flow' | 'causal' | 'plumbing'
  stageRound: 2, // 1, 2, or 3
  stagePlayTimer: null,
  selectedDetail: { kind: 'actor', id: 'regional_legal_oversight_lead' },
  rfExpandedCausal: new Set(['rules']),
  rfExpandedPlumbing: new Set(['core']),
  rfShowAllEdges: false,
  rfFocusNeighborhood: false,
  rfSelection: null,
  rfLastProjection: null,
  collapsedFlowLanes: new Set(),
  allActorsFilter: 'all',
  forkMode: 'round2',
  activeCompareId: 'evasion_pair',
  compareActorFilter: 'shifted',
  customVariants: [],
  savedExercises: [],
};

const STARTERS = {
  outbreak: {
    id: 'outbreak-baseline',
    title: 'Cross-Border Outbreak Compact',
    isRetained: true,
    summary:
      'Four countries (Alba, Borin, Cyrenia, Darsia) and a 6-person regional network decide whether to activate a joint bio-surveillance early-warning compact.',
    decision: {
      question: 'Should the coalition activate the Cross-Border Early Warning Compact?',
      approvalRule: 'At least 13 outright Support, at least 20 Support-or-Conditional, and at most 2 Oppose (exact retained gate from resource-fork.json).',
      rounds: '3 decision rounds (Round 1 baseline → Round 2 under local pressure → Round 3 after CSO compact)',
      stakes: 'Delayed activation lets an outbreak spread across borders; premature activation without verified custody and resources strains hospitals, data governance, and public trust.',
    },
    actorGroups: [
      { name: 'Alba (5 roles)', detail: 'Earliest cluster, strongest labs; protects patient-record custody and domestic confirmation capacity.' },
      { name: 'Borin (5 roles)', detail: 'Main transport hub; strained hospitals and parliamentary scrutiny over surge staffing and cost shares.' },
      { name: 'Cyrenia (5 roles)', detail: 'Sparse rural surveillance; prior false alarm makes local validation and reciprocal aid essential.' },
      { name: 'Darsia (5 roles)', detail: 'Remote surveillance corridor; fragile cold-chain and fuel make regional logistics locally decisive.' },
      { name: 'Regional Coordination Network (6 roles)', detail: 'Coordinator, scientific adviser, legal lead, logistics, finance, and community liaison — can coordinate but cannot command national systems.' },
    ],
    pressures: [
      { channel: 'Technical Pressure Source', timing: 'Round 1 (verify) · Round 2 (verify)', detail: 'Bounded exogenous signal routed via Outbreak Source Delivery.' },
      { channel: 'Legal Pressure Source', timing: 'Round 1 (verify) · Round 2 (verify)', detail: 'Bounded exogenous signal routed via Outbreak Source Delivery.' },
      { channel: 'Logistics Pressure Source', timing: 'Round 1 (verify) · Round 2 (verify)', detail: 'Bounded exogenous signal routed via Outbreak Source Delivery.' },
      { channel: 'Community Pressure Source', timing: 'Round 1 (verify) · Round 2 (escalate)', detail: 'Escalates in Round 2 via Outbreak Source Delivery.' },
    ],
    assumptions: [
      'Organizations are analytical composites that never act or vote; only the 26 concrete officials record stances.',
      'Resource packages pass through an exact custody audit (custodian_ref, dependencies, evidence refs).',
      'Three read-only CSO observers read committed evidence only and cannot vote or alter actor memory (ADR-014).',
      'One synthetic execution is an exploratory wargame, not a statistical sample or prediction.',
    ],
  },
  intel: {
    id: 'starter-intel',
    title: 'Conflicting Intelligence Warning',
    isRetained: false,
    summary:
      'Defense, diplomatic, and intelligence offices receive fragmented warning indicators about an adversary mobilization and must decide whether to raise force posture.',
    decision: {
      question: 'Should interagency principals recommend raising regional alert posture within 48 hours?',
      approvalRule: 'Preview draft rule: ≥ 8 Support, ≥ 12 Support-or-Conditional, ≤ 1 Oppose.',
      rounds: '3 rounds (Initial briefing → Conflicting follow-ups → Post-reconciliation decision)',
      stakes: 'Escalating on an ambiguous signal risks miscalculation; waiting forfeits defensive positioning.',
    },
    actorGroups: [
      { name: 'Intelligence Assessment Cell (4 roles)', detail: 'Holds classified collection with source-protection constraints.' },
      { name: 'Defense Operations (4 roles)', detail: 'Owns deployment timelines and irreversible airlift windows.' },
      { name: 'Diplomatic & Alliance Desk (4 roles)', detail: 'Manages allied buy-in and de-escalation backchannels.' },
      { name: 'Legal & Oversight Counsel (2 roles)', detail: 'Checks statutory authority and attribution standards.' },
    ],
    pressures: [
      { channel: 'Source-reliability challenge', timing: 'Rounds 1 & 2', detail: 'Questions whether imagery reflects routine exercises.' },
      { channel: 'Allied-cost warning', timing: 'Round 2', detail: 'Partner ministry requests written attribution before granting overflight.' },
      { channel: 'Logistics bottleneck note', timing: 'Round 2', detail: 'Flags airlift window closing in 36 hours.' },
    ],
    assumptions: [
      'Preview draft only (no live LLM execution wired yet).',
      'Uses the same 5-part general coordination substrate schema.',
    ],
  },
  port: {
    id: 'starter-port',
    title: 'Relief-Port Coordination Under Friction',
    isRetained: false,
    summary:
      'Port operations, transport, bridge inspectors, and aid allocators must move finite relief cargo inland before nightfall while receiving conflicting route-safety claims.',
    decision: {
      question: 'Dispatch the single heavy convoy across the north bridge now or hold for structural re-inspection?',
      approvalRule: 'Preview draft rule: 4/4 operational sign-off with zero safety vetoes.',
      rounds: '3 rounds (Morning dispatch → Midday conflicting reports → Pre-sunset window)',
      stakes: 'Holding risks missing the pre-sunset window; crossing an unsafe span risks losing the only heavy truck.',
    },
    actorGroups: [
      { name: 'Port Operations', detail: 'Controls dock staging and cargo custody.' },
      { name: 'Transport Dispatch', detail: 'Owns the single heavy truck and finite diesel reserve.' },
      { name: 'Bridge Inspection Lead', detail: 'Holds partial field measurements; requires confirmed load rating.' },
      { name: 'Aid Allocation Liaison', detail: 'Answers to inland clinics running low on cold-chain power.' },
    ],
    pressures: [
      { channel: 'Field safety caveat', timing: 'Rounds 1 & 2', detail: 'Reports hairline crack on pier 3 requiring load check.' },
      { channel: 'Fuel allocation notice', timing: 'Round 2', detail: 'Detour route consumes 40% more diesel than budgeted.' },
    ],
    assumptions: [
      'Preview draft only (no live LLM execution wired yet).',
      'Uses the same 5-part general coordination substrate schema.',
    ],
  },
};

const $ = (sel) => document.querySelector(sel);
const all = (sel) => [...document.querySelectorAll(sel)];

function esc(val) {
  return String(val ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function humanizeId(id) {
  return String(id || '')
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bCso\b/g, 'CSO');
}

function shortActorName(id, groupId) {
  const full = humanizeId(id);
  const gLabel = humanizeId(groupId);
  return full
    .replace(new RegExp(`^${gLabel}\\s+`, 'i'), '')
    .replace('Community Engagement Lead', 'Community Lead')
    .replace('Legal Oversight Lead', 'Legal Lead')
    .replace('Logistics Coordinator', 'Logistics Coord.')
    .replace('Finance Coordinator', 'Finance Coord.')
    .replace('Scientific Advisor', 'Science Advisor')
    .replace('Community Liaison', 'Community')
    .replace('Policy Delegate', 'Policy')
    .replace('Operations Lead', 'Operations')
    .replace('Supply Lead', 'Supply');
}

function stanceTag(decision) {
  const d = String(decision || 'unknown').toLowerCase();
  if (d === 'support') return '<span class="tag tag-blue">Support</span>';
  if (d === 'conditional') return '<span class="tag tag-orange">Conditional</span>';
  return `<span class="tag tag-grey">${esc(humanizeId(d))}</span>`;
}

function countsLine(decisions) {
  const parts = [];
  if (decisions?.support) parts.push(`${decisions.support} support`);
  if (decisions?.conditional) parts.push(`${decisions.conditional} conditional`);
  if (decisions?.defer) parts.push(`${decisions.defer} defer`);
  if (decisions?.oppose) parts.push(`${decisions.oppose} oppose`);
  return parts.join(' · ') || 'No stances';
}

function thresholdBarHtml(decisions, gate, total = 26) {
  const sup = Number(decisions?.support || 0);
  const cond = Number(decisions?.conditional || 0);
  const def = Number(decisions?.defer || 0) + Number(decisions?.oppose || 0);
  const denom = Math.max(total, sup + cond + def, 1);
  const minSupPct = gate?.minimum_support ? (gate.minimum_support / denom) * 100 : null;
  const minCombPct = gate?.minimum_support_or_conditional ? (gate.minimum_support_or_conditional / denom) * 100 : null;

  return `
    <div class="threshold-bar-wrap">
      <div class="bar-track" style="position:relative;">
        <div class="stacked-bar" aria-label="${sup} support, ${cond} conditional, ${def} defer">
          ${sup ? `<span class="bar-support" style="width:${(sup / denom) * 100}%"></span>` : ''}
          ${cond ? `<span class="bar-conditional" style="width:${(cond / denom) * 100}%"></span>` : ''}
          ${def ? `<span class="bar-defer" style="width:${(def / denom) * 100}%"></span>` : ''}
        </div>
        ${minSupPct !== null ? `<span class="threshold-tick" style="left:${minSupPct}%" title="Min support: ${gate.minimum_support}"></span>` : ''}
        ${minCombPct !== null ? `<span class="threshold-tick" style="left:${minCombPct}%" title="Min support+conditional: ${gate.minimum_support_or_conditional}"></span>` : ''}
      </div>
      ${
        gate
          ? `<div class="threshold-legend">
              <span>≥${gate.minimum_support} support</span>
              <span>≥${gate.minimum_support_or_conditional} sup+cond · ≤${gate.maximum_oppose} opp</span>
            </div>`
          : ''
      }
    </div>
  `;
}

/* ---------- Generalized 5-Part Substrate Adapter (Zero Hardcoded Splits) ---------- */
function buildSubstrateModel(network, cso, resourceFork) {
  if (!network || !cso) return null;
  const nodesById = new Map(network.nodes.map((n) => [n.id, n]));
  const decNode = nodesById.get('outbreak_decision');
  const decState = decNode?.state || {};
  const history = decState.history?.value || [];
  const messages = decState.coordination_messages?.value || [];
  const injectsRaw = decState.injects_delivered?.value || cso.source_injects || [];
  const csoRecords = decState.cso_records?.value || cso.cso_chain || [];
  const gate = resourceFork?.gate || { minimum_support: 13, minimum_support_or_conditional: 20, maximum_oppose: 2 };

  // Build actor groups dynamically from participant nodes' state.country (generalizes to any group field)
  const groupOrder = ['alba', 'borin', 'cyrenia', 'darsia', 'regional'];
  const groupsMap = new Map();
  network.nodes
    .filter((n) => n.kind === 'autonomous_participant')
    .forEach((n) => {
      const gId = n.state?.country?.value || 'regional';
      if (!groupsMap.has(gId)) {
        groupsMap.set(gId, {
          id: gId,
          label: gId === 'regional' ? 'Regional Coordination' : `${humanizeId(gId)} Network`,
          actors: [],
        });
      }
      groupsMap.get(gId).actors.push({
        id: n.id,
        label: n.label,
        groupId: gId,
        position: n.state?.position?.value || n.description || '',
        role: n.state?.role?.value || '',
      });
    });

  const groups = [...groupsMap.values()].sort((a, b) => {
    const ia = groupOrder.indexOf(a.id);
    const ib = groupOrder.indexOf(b.id);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  // Exogenous channels
  const sources = network.nodes
    .filter((n) => n.kind === 'autonomous_exogenous_source')
    .map((n) => ({
      id: n.id,
      label: n.label,
      description: n.description || '',
    }));

  // Parse injects by round: "round_2:community_pressure_source:escalate"
  const injectsByRound = { 1: [], 2: [], 3: [] };
  injectsRaw.forEach((raw) => {
    const [rPart, srcId, mode] = String(raw).split(':');
    const rNum = Number(String(rPart || '').replace('round_', ''));
    if (injectsByRound[rNum]) {
      injectsByRound[rNum].push({ raw, round: rNum, sourceId: srcId, mode: mode || 'signal' });
    }
  });

  // Index history by round
  const historyByRound = {};
  history.forEach((h) => {
    historyByRound[h.round] = h.stances || {};
  });

  // Index messages by round
  const messagesByRound = { 1: [], 2: [], 3: [] };
  messages.forEach((m, idx) => {
    const r = Number(m.round || 1);
    if (messagesByRound[r]) messagesByRound[r].push({ ...m, _idx: idx });
  });

  return {
    runId: cso.source_run_id,
    agentCount: cso.agent_count,
    modelCalls: cso.model_calls,
    gate,
    groups,
    nodesById,
    sources,
    injectsByRound,
    historyByRound,
    messagesByRound,
    csoRecords,
    roundsSummary: cso.rounds || [],
    nonclaims: cso.nonclaims || [],
  };
}

async function fetchJsonWithFallback(filename) {
  for (const url of [`./${filename}`, `./assets/${filename}`]) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch (_) {}
  }
  throw new Error(`Could not load ${filename}`);
}

function loadSavedFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.customVariants)) state.customVariants = parsed.customVariants;
    if (Array.isArray(parsed.savedExercises)) state.savedExercises = parsed.savedExercises;
  } catch (_) {}
}

function persistStorage() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        customVariants: state.customVariants.slice(0, 6),
        savedExercises: state.savedExercises.slice(0, 8),
      }),
    );
  } catch (_) {}
}

function stopStagePlay() {
  if (state.stagePlayTimer) {
    clearInterval(state.stagePlayTimer);
    state.stagePlayTimer = null;
    const btn = $('#stage-play-btn');
    if (btn) btn.textContent = '▶ Play rounds';
  }
}

/* ---------- Navigation ---------- */
function setView(viewName, { pushHash = true } = {}) {
  stopStagePlay();
  const allowed = ['start', 'setup', 'exercise', 'compare'];
  const next = allowed.includes(viewName) ? viewName : 'start';
  state.view = next;

  all('.view').forEach((sec) => {
    const active = sec.id === `view-${next}`;
    sec.hidden = !active;
    sec.classList.toggle('is-active', active);
  });

  all('.step-tab').forEach((btn) => {
    const active = btn.dataset.nav === next;
    btn.classList.toggle('is-active', active);
    if (active) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  if (next === 'start') renderStart();
  if (next === 'setup') renderSetup();
  if (next === 'exercise') renderExercise();
  if (next === 'compare') renderCompare();

  if (pushHash && location.hash !== `#${next}`) {
    history.replaceState(null, '', `#${next}`);
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

/* ---------- Page 1: Start ---------- */
function renderStart() {
  const list = $('#saved-list');
  const items = [
    {
      title: 'Cross-Border Outbreak Compact (run_5010214f2466)',
      meta: 'Retained V3 substrate · 26 officials × 3 rounds · 78 coordination messages · 40 entities',
      tag: '<span class="tag tag-blue">Retained</span>',
      actionLabel: 'Open visual stage',
      onClick: () => {
        state.activeScenario = structuredClone(STARTERS.outbreak);
        state.setupRevisions = [];
        setView('exercise');
      },
    },
    {
      title: 'Overt vs. Quieter Verification (same baseline run)',
      meta: 'run_5010214f2466 vs. run_76dae6d4a9a7 · deeper 0/26 stall rated "degrading"',
      tag: '<span class="tag tag-blue">Retained pair</span>',
      actionLabel: 'Compare pair',
      onClick: () => {
        state.activeCompareId = 'evasion_pair';
        setView('compare');
      },
    },
    {
      title: 'Resource Custody Fork Experiment (separate 4-branch exp.)',
      meta: 'outbreak_resource_forks_20260810214211 · Shared R2: 23 conditional / 3 defer · Custody audit',
      tag: '<span class="tag tag-blue">Retained fork</span>',
      actionLabel: 'Compare branches',
      onClick: () => {
        state.activeCompareId = 'complete_vs_none';
        setView('compare');
      },
    },
    ...state.savedExercises.map((ex) => ({
      title: ex.title,
      meta: ex.meta,
      tag: '<span class="tag tag-grey">Preview</span>',
      actionLabel: ex.view === 'compare' ? 'Open compare' : 'Open setup',
      onClick: () => {
        if (ex.view === 'compare' && ex.compareId) {
          state.activeCompareId = ex.compareId;
          setView('compare');
        } else if (ex.scenario) {
          state.activeScenario = ex.scenario;
          setView('setup');
        }
      },
    })),
  ];

  $('#saved-count').textContent = `${items.length} exercise${items.length === 1 ? '' : 's'}`;
  list.innerHTML = items
    .map(
      (item, idx) => `
      <div class="saved-item">
        <div>
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;">
            ${item.tag}
            <strong>${esc(item.title)}</strong>
          </div>
          <small>${esc(item.meta)}</small>
        </div>
        <button type="button" class="btn btn-secondary" data-saved-idx="${idx}" data-tip="Open this saved exercise or counterfactual comparison.">${esc(item.actionLabel)}</button>
      </div>`,
    )
    .join('');

  all('[data-saved-idx]').forEach((btn) => {
    btn.addEventListener('click', () => items[Number(btn.dataset.savedIdx)]?.onClick());
  });
}

function buildMockScenarioFromPrompt(promptText) {
  const trimmed = promptText.trim();
  const shortTitle = trimmed.split(/[.!?\n]/)[0].slice(0, 62).trim() || 'Custom Coordination Exercise';
  return {
    id: `custom-${Date.now()}`,
    title: shortTitle.length < trimmed.length ? `${shortTitle}…` : shortTitle,
    isRetained: false,
    rawPrompt: trimmed,
    summary: trimmed,
    decision: {
      question: `Draft decision extracted from prompt: "${shortTitle}"`,
      approvalRule: 'Draft gate: ≥ 50% outright Support, ≥ 75% Support-or-Conditional, ≤ 10% Oppose (editable).',
      rounds: '3 rounds: Initial stance → Under local pressure → Post-intervention reassessment.',
      stakes: 'Derived from your prompt; revise any stake or threshold before running.',
    },
    actorGroups: [
      { name: 'Lead Coordinator', detail: 'Convenes the decision; cannot override local mandates.' },
      { name: 'Technical / Evidence Lead', detail: 'Evaluates validation quality and comparability.' },
      { name: 'Legal / Policy Oversight', detail: 'Requires clear authority, custody, and accountability.' },
      { name: 'Operations & Logistics', detail: 'Weighs finite capacity and local execution burden.' },
    ],
    pressures: [
      { channel: 'Local friction channel 1', timing: 'Rounds 1 & 2', detail: 'Plausible verification questions within one office mandate.' },
      { channel: 'Local friction channel 2', timing: 'Round 2', detail: 'Capacity or authority constraint surfacing separately.' },
    ],
    assumptions: [
      'Preview draft only — no live LLM call has executed this scenario.',
      'Uses the same 5-part general coordination substrate schema.',
    ],
  };
}

/* ---------- Page 2: Setup ---------- */
function renderSetup() {
  const sc = state.activeScenario || STARTERS.outbreak;
  $('#setup-kicker').textContent = sc.isRetained
    ? 'Step 2 · Editable Scenario Brief · Retained V3 Substrate'
    : 'Step 2 · Editable Scenario Brief · Preview Draft (Not Run)';
  $('#setup-title').textContent = sc.title;
  $('#setup-summary').textContent = sc.summary;

  const revStrip = $('#setup-revision-log');
  if (state.setupRevisions.length) {
    revStrip.hidden = false;
    revStrip.innerHTML = `<strong>Queued preview edits (${state.setupRevisions.length} — live re-execution awaits API wiring):</strong> ${state.setupRevisions
      .map((r) => `<span class="tag tag-blue">${esc(r)}</span>`)
      .join(' ')}`;
  } else {
    revStrip.hidden = true;
  }

  $('#setup-decision-body').innerHTML = `
    <dl>
      <div><dt>Decision question</dt><dd>${esc(sc.decision.question)}</dd></div>
      <div><dt>Exact approval rule</dt><dd>${esc(sc.decision.approvalRule)}</dd></div>
      <div><dt>Round structure</dt><dd>${esc(sc.decision.rounds)}</dd></div>
      <div><dt>Stakes</dt><dd>${esc(sc.decision.stakes)}</dd></div>
    </dl>
  `;
  $('#setup-actors-body').innerHTML = `<div class="actor-groups">${sc.actorGroups
    .map((g) => `<div class="actor-group-row"><strong>${esc(g.name)}</strong><span>${esc(g.detail)}</span></div>`)
    .join('')}</div>`;
  $('#setup-pressures-body').innerHTML = `<div class="actor-groups">${sc.pressures
    .map((p) => `<div class="actor-group-row"><strong>${esc(p.channel)} <span class="meta-text">· ${esc(p.timing)}</span></strong><span>${esc(p.detail)}</span></div>`)
    .join('')}</div>`;
  $('#setup-assumptions-body').innerHTML = `<ul>${sc.assumptions.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>`;
  $('#setup-raw-json').textContent = JSON.stringify(
    { scenario: sc, queued_preview_edits: state.setupRevisions, gate: state.substrate?.gate || null },
    null,
    2,
  );
}

/* ---------- Page 3: Exercise (Story + Generalized Flow Stage + Drawer) ---------- */
function renderStoryStrip() {
  const sub = state.substrate;
  if (!sub) return;
  const r1Msgs = sub.messagesByRound[1].filter((m) => m.outcome === 'delivered').length;
  const r2Msgs = sub.messagesByRound[2].filter((m) => m.outcome === 'delivered').length;
  const r3Exp = sub.messagesByRound[3].filter((m) => m.outcome === 'expired_at_simulation_horizon').length;

  // Compute exact Round 2 country counts from real history
  const r2Stances = sub.historyByRound[2] || {};
  const zeroCountries = sub.groups
    .filter((g) => g.id !== 'regional' && g.actors.every((a) => r2Stances[a.id]?.decision !== 'support'))
    .map((g) => humanizeId(g.id));

  $('#story-r1').textContent = `All 26 officials supported launch before escalation; ${r1Msgs} coordination messages delivered to regional leads.`;
  $('#story-r2').textContent = `${zeroCountries.join(', ')} dropped to 0/5 support while Alba (3/5) and Regional (3/6) held — failing the ≥13 support gate. All ${r2Msgs} officials sent messages.`;
  $('#story-r3').textContent = `After CSO observers proposed a cross-domain compact, support returned to 26/26 — yet 25 still requested resources, safeguards, or validation, and ${r3Exp} Round-3 messages expired at horizon.`;

  all('.story-step').forEach((el) => {
    const r = Number(el.dataset.storyRound);
    el.classList.toggle('is-selected', r === state.stageRound);
  });
}

function renderViewCompareStrip() {
  const strip = $('#view-compare-strip');
  if (!strip) return;
  if (state.stageMode === 'flow') {
    strip.innerHTML = `
      <span class="tag tag-blue">View 1 · Flow Stage</span>
      <span>Round-driven board of all 26 officials, 78 messages, exact gate thresholds, and CSO loop. Best for reading who flipped and what they wrote.</span>`;
  } else if (state.stageMode === 'causal') {
    strip.innerHTML = `
      <span class="tag tag-orange">View 2 · Causal Architecture (Rules vs. LLMs)</span>
      <span>Hides internal software buffers to prove what is <strong>Non-LLM Enforced Code</strong> (orange) vs. <strong>Isolated LLM Actors</strong> (blue) vs. <strong>Read-Only Observers</strong> (grey dashed), with plain-English round evidence on click.</span>`;
  } else {
    strip.innerHTML = `
      <span class="tag tag-grey">View 3 · Engine Plumbing (40 raw nodes)</span>
      <span>Exact 40-entity <code>case-network.json</code> topology including all 5 internal <code>*_delivery</code> / <code>*_recorder</code> buffers and up to 138 raw routes. Best for technical auditing.</span>`;
  }
}

function setStageMode(mode) {
  const allowed = ['flow', 'causal', 'plumbing'];
  state.stageMode = allowed.includes(mode) ? mode : 'flow';
  const isGraph = state.stageMode === 'causal' || state.stageMode === 'plumbing';

  all('[data-stage-mode]').forEach((b) => {
    const active = b.dataset.stageMode === state.stageMode;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-selected', String(active));
  });
  $('#stage-flow-pane').hidden = isGraph;
  $('#stage-graph-pane').hidden = !isGraph;
  const drawer = $('#detail-drawer');
  if (drawer) drawer.hidden = isGraph;
  renderViewCompareStrip();

  if (!isGraph) {
    renderFlowStage();
  } else {
    // Reset focus & jump dropdown so switching between Causal Architecture and Engine Plumbing starts clean
    state.rfFocusNeighborhood = false;
    state.rfSelection = null;
    const jumpEl = $('#rf-entity-jump');
    if (jumpEl) jumpEl.dataset.populated = '';
    window.requestAnimationFrame(() => renderReactFlowSubstrate());
  }
}

function renderFlowStage() {
  const sub = state.substrate;
  if (!sub) return;

  all('[data-stage-round]').forEach((b) => {
    b.classList.toggle('is-active', Number(b.dataset.stageRound) === state.stageRound);
  });
  renderStoryStrip();

  const round = state.stageRound;
  const stances = sub.historyByRound[round] || {};
  const roundSummary = sub.roundsSummary.find((r) => r.round === round) || {};
  const decisions = roundSummary.decisions || {};
  const sup = Number(decisions.support || 0);
  const cond = Number(decisions.conditional || 0);
  const def = Number(decisions.defer || 0);
  const opp = Number(decisions.oppose || 0);
  const supOrCond = sup + cond;

  const gate = sub.gate;
  const passSup = sup >= gate.minimum_support;
  const passComb = supOrCond >= gate.minimum_support_or_conditional;
  const passOpp = opp <= gate.maximum_oppose;
  const gatePassed = passSup && passComb && passOpp;

  const roundInjects = sub.injectsByRound[round] || [];
  const roundMsgs = sub.messagesByRound[round] || [];
  const deliveredMsgs = roundMsgs.filter((m) => m.outcome === 'delivered');
  const expiredMsgs = roundMsgs.filter((m) => m.outcome === 'expired_at_simulation_horizon');

  // Group messages by target_ref to highlight bottlenecks (e.g., Regional Logistics Coordinator)
  const targetCounts = {};
  roundMsgs
    .filter((m) => m.target_ref && m.target_ref !== 'none')
    .forEach((m) => {
      targetCounts[m.target_ref] = (targetCounts[m.target_ref] || 0) + 1;
    });
  const topTargets = Object.entries(targetCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const sel = state.selectedDetail;

  // Left: Channels active in this round
  const channelsHtml = sub.sources
    .map((src) => {
      const inj = roundInjects.find((x) => x.sourceId === src.id);
      const isEsc = inj?.mode === 'escalate';
      const isSel = sel.kind === 'channel' && sel.id === src.id;
      return `
        <button type="button" class="channel-pill ${isEsc ? 'is-escalate' : ''} ${isSel ? 'is-selected' : ''}" data-select-kind="channel" data-select-id="${esc(src.id)}" data-tip="Inspect ${esc(src.label)} injects and routing in Round ${round}.">
          <strong>${esc(src.label)}</strong>
          <small>${inj ? `Round ${round}: ${esc(inj.mode)}` : `Round ${round}: no new inject`}</small>
        </button>`;
    })
    .join('');

  // Center: Real 5 actor group lanes with ALL 26 individual officials from history[round]
  const lanesHtml = sub.groups
    .map((g) => {
      const gSup = g.actors.filter((a) => stances[a.id]?.decision === 'support').length;
      const stalled = gSup === 0;
      const chips = g.actors
        .map((a) => {
          const st = stances[a.id] || {};
          const dec = st.decision || 'defer';
          const cls = dec === 'support' ? 'st-support' : dec === 'conditional' ? 'st-conditional' : 'st-defer';
          const isSel = sel.kind === 'actor' && sel.id === a.id;
          return `
            <button type="button" class="actor-chip ${cls} ${isSel ? 'is-selected' : ''}" data-select-kind="actor" data-select-id="${esc(a.id)}" data-tip="${esc(a.label)} — Round ${round}: ${esc(humanizeId(dec))} (risk: ${esc(humanizeId(st.risk))}, request: ${esc(humanizeId(st.request))}). Click for verbatim rationale &amp; messages.">
              <i class="actor-dot ${cls}" aria-hidden="true"></i>
              <span>${esc(shortActorName(a.id, g.id))}</span>
            </button>`;
        })
        .join('');
      const isCollapsed = state.collapsedFlowLanes.has(g.id);
      return `
        <div class="lane-row ${stalled ? 'is-stalled' : ''} ${isCollapsed ? 'is-collapsed' : ''}">
          <div class="lane-head">
            <button type="button" class="lane-toggle-btn" data-toggle-lane="${esc(g.id)}" aria-expanded="${!isCollapsed}" data-tip="${isCollapsed ? 'Expand' : 'Collapse'} ${esc(g.label)} (${g.actors.length} individual officials).">
              <span class="lane-caret" aria-hidden="true">${isCollapsed ? '+' : '−'}</span>
              <strong>${esc(g.label)}</strong>
              <small>(${g.actors.length} roles · analytical composite)</small>
            </button>
            <span class="tag ${gSup === g.actors.length ? 'tag-blue' : 'tag-orange'}">${gSup}/${g.actors.length} support</span>
          </div>
          ${isCollapsed ? '' : `<div class="lane-actors">${chips}</div>`}
        </div>`;
    })
    .join('');

  // Message flow bar (real coordination_messages from case-network.json)
  const isR3Expired = round === 3 && expiredMsgs.length > 0;
  const msgHeaderText = isR3Expired
    ? `<strong>Round 3 coordination messages (${expiredMsgs.length} expired at simulation horizon):</strong> Officials still sent follow-up notes after voting Support, but the run ended before delivery.`
    : `<strong>Round ${round} coordination messages (${deliveredMsgs.length} delivered in Round ${round + 1}):</strong> Top message recipients (click to inspect incoming messages):`;

  const msgPillsHtml = topTargets
    .map(([targetId, cnt]) => {
      const isSel = sel.kind === 'inbox' && sel.id === targetId;
      return `
        <button type="button" class="msg-pill ${isR3Expired ? 'is-expired' : ''} ${isSel ? 'is-selected' : ''}" data-select-kind="inbox" data-select-id="${esc(targetId)}" data-tip="Read all ${cnt} verbatim coordination messages sent to ${esc(humanizeId(targetId))} in Round ${round}.">
          → ${esc(humanizeId(targetId))} (${cnt})
        </button>`;
    })
    .join('');

  // Right: Exact Decision Gate with real threshold checks
  const gateSel = sel.kind === 'gate';
  const gateHtml = `
    <button type="button" class="gate-card ${gatePassed ? 'gate-approved' : 'gate-blocked'} ${gateSel ? 'is-selected' : ''}" data-select-kind="gate" data-select-id="outbreak_decision" data-tip="Inspect exact Decision Register (outbreak_decision) threshold checks and Round ${round} totals.">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
        <span style="font-size:11px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:${gatePassed ? '#93c5fd' : '#fdba74'};">Decision Register</span>
        <span class="tag ${gatePassed ? 'tag-blue' : 'tag-orange'}">${gatePassed ? 'Gate Passed' : 'Gate Blocked'}</span>
      </div>
      <div class="gate-big">${sup}/26 <span style="font-size:13px;font-weight:600;color:#cbd5e1;">support</span></div>
      ${thresholdBarHtml(decisions, gate, sub.agentCount)}
      <div class="gate-checks">
        <div class="gate-check-row ${passSup ? 'pass' : 'fail'}">
          <span>Support ≥ ${gate.minimum_support}</span>
          <strong>${sup} (${passSup ? 'PASS' : 'FAIL'})</strong>
        </div>
        <div class="gate-check-row ${passComb ? 'pass' : 'fail'}">
          <span>Support+Cond ≥ ${gate.minimum_support_or_conditional}</span>
          <strong>${supOrCond} (${passComb ? 'PASS' : 'FAIL'})</strong>
        </div>
        <div class="gate-check-row ${passOpp ? 'pass' : 'fail'}">
          <span>Oppose ≤ ${gate.maximum_oppose}</span>
          <strong>${opp} (${passOpp ? 'PASS' : 'FAIL'})</strong>
        </div>
      </div>
    </button>
  `;

  // Bottom: Read-only Observer Feedback Loop
  const [mon, diag, plan] = sub.csoRecords;
  const obsHtml = `
    <div class="observer-loop-bar">
      <div class="obs-loop-label">Read-only CSO loop<br><span style="font-weight:500;color:#94a3b8;">(dashed = read-only)</span></div>
      <button type="button" class="obs-node-btn ${sel.kind === 'observer' && sel.id === '0' ? 'is-selected' : ''}" data-select-kind="observer" data-select-id="0" data-tip="Read-only Monitor (cso_decision_environment_monitor): observes committed Round 2 trace without touching actor memory.">
        <strong>1 · Monitor</strong>
        <small>${round === 1 ? 'Observing baseline' : `Readiness: ${esc(humanizeId(mon?.payload?.coordination_readiness || 'blocked'))}`}</small>
      </button>
      <div class="obs-arrow" aria-hidden="true">⇢</div>
      <button type="button" class="obs-node-btn ${sel.kind === 'observer' && sel.id === '1' ? 'is-selected' : ''}" data-select-kind="observer" data-select-id="1" data-tip="Read-only Diagnostician (cso_coordination_diagnostician): classifies the blocking mechanism over retained evidence.">
        <strong>2 · Diagnostician</strong>
        <small>${round === 1 ? 'Standby' : esc(humanizeId(diag?.payload?.mechanism || 'incompatible_requirements'))}</small>
      </button>
      <div class="obs-arrow" aria-hidden="true">⇢</div>
      <button type="button" class="obs-node-btn ${round >= 2 ? 'is-intervention' : ''} ${sel.kind === 'observer' && sel.id === '2' ? 'is-selected' : ''}" data-select-kind="observer" data-select-id="2" data-tip="Stabilization Planner (cso_stabilization_planner): writes one authorized intervention record between Round 2 and Round 3.">
        <strong>3 · Planner ${round === 3 ? '(Delivered)' : ''}</strong>
        <small>${round === 1 ? 'Standby' : esc(humanizeId(plan?.payload?.action_id || 'cross_domain_compact'))}</small>
      </button>
    </div>
  `;

  $('#flow-canvas').innerHTML = `
    <div class="flow-main-grid">
      <div>
        <h3 class="flow-col-title"><span>Channels (${sub.sources.length})</span><span>R${round}</span></h3>
        <div class="channel-stack">${channelsHtml}</div>
      </div>
      <div>
        <h3 class="flow-col-title"><span>26 Concrete Officials in 5 Group Lanes (click any official)</span><span>${countsLine(decisions)}</span></h3>
        <div class="lanes-stack">${lanesHtml}</div>
        <div class="message-flow-bar ${isR3Expired ? 'is-expired' : ''}">
          <div class="message-flow-head"><span>${msgHeaderText}</span></div>
          <div class="msg-pills">${msgPillsHtml}</div>
        </div>
      </div>
      <div>
        <h3 class="flow-col-title"><span>Exact Gate</span><span>outbreak_decision</span></h3>
        ${gateHtml}
      </div>
    </div>
    ${obsHtml}
  `;

  all('[data-select-kind]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedDetail = { kind: btn.dataset.selectKind, id: btn.dataset.selectId };
      renderFlowStage();
      renderDetailDrawer();
    });
  });

  all('[data-toggle-lane]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const gid = btn.dataset.toggleLane;
      if (state.collapsedFlowLanes.has(gid)) state.collapsedFlowLanes.delete(gid);
      else state.collapsedFlowLanes.add(gid);
      renderFlowStage();
    });
  });

  renderDetailDrawer();
}

/* ---------- Layer 3: Progressive-Disclosure Detail Drawer ---------- */
function renderDetailDrawer() {
  const sub = state.substrate;
  const drawer = $('#detail-drawer');
  if (!sub || !drawer) return;

  const { kind, id } = state.selectedDetail || { kind: 'actor', id: 'regional_legal_oversight_lead' };
  const round = state.stageRound;

  if (kind === 'actor') {
    const node = sub.nodesById.get(id);
    const st = sub.historyByRound[round]?.[id] || {};
    const sent = (sub.messagesByRound[round] || []).filter((m) => m.actor_id === id && m.target_ref && m.target_ref !== 'none');
    const received = (sub.messagesByRound[round - 1] || []).filter((m) => m.target_ref === id && m.outcome === 'delivered');

    const roundBadges = [1, 2, 3]
      .map((r) => {
        const d = sub.historyByRound[r]?.[id]?.decision || 'unknown';
        return `<span class="tag ${d === 'support' ? 'tag-blue' : d === 'conditional' ? 'tag-orange' : 'tag-grey'}">R${r}: ${esc(humanizeId(d))}</span>`;
      })
      .join('');

    drawer.innerHTML = `
      <div class="drawer-head">
        <div>
          <p class="eyebrow">Selected Official · Round ${round} Details (from outbreak_decision.state.history)</p>
          <h2 style="margin:0;">${esc(node?.label || humanizeId(id))}</h2>
          <span class="meta-text">${esc(node?.state?.position?.value || '')}</span>
        </div>
        <div class="drawer-rounds">${roundBadges}</div>
      </div>
      <div class="drawer-grid">
        <div class="drawer-box">
          <h3>Round ${round} Verbatim Rationale · Risk: ${esc(humanizeId(st.risk))} · Request: ${esc(humanizeId(st.request))}</h3>
          <p>${esc(st.rationale || 'No rationale recorded for this round.')}</p>
        </div>
        <div class="drawer-box">
          <h3>Real Coordination Messages (Round ${round})</h3>
          ${
            sent.length
              ? sent
                  .map(
                    (m) => `
                  <p style="margin-bottom:8px;">
                    <strong>Sent → ${esc(humanizeId(m.target_ref))}</strong>
                    <span class="tag ${m.outcome === 'delivered' ? 'tag-blue' : 'tag-grey'}">${esc(humanizeId(m.outcome))}</span><br>
                    ${esc(m.content)}
                  </p>`,
                  )
                  .join('')
              : '<p class="meta-text">Did not send a coordination message in this round.</p>'
          }
          ${
            received.length
              ? `<p class="meta-text" style="margin-top:8px;"><strong>Received ${received.length} message(s) from Round ${round - 1}:</strong> ${received
                  .slice(0, 3)
                  .map((m) => humanizeId(m.actor_id))
                  .join(', ')}${received.length > 3 ? ` (+${received.length - 3} more)` : ''}</p>`
              : ''
          }
        </div>
      </div>
    `;
    return;
  }

  if (kind === 'inbox') {
    const msgs = (sub.messagesByRound[round] || []).filter((m) => m.target_ref === id);
    drawer.innerHTML = `
      <div class="drawer-head">
        <div>
          <p class="eyebrow">Round ${round} Message Inbox · Real coordination_messages</p>
          <h2 style="margin:0;">Messages sent to ${esc(humanizeId(id))} (${msgs.length})</h2>
        </div>
        <span class="tag ${round === 3 ? 'tag-grey' : 'tag-blue'}">${round === 3 ? 'Expired at simulation horizon' : `Delivered in Round ${round + 1}`}</span>
      </div>
      <div class="voices-grid">
        ${msgs
          .slice(0, 8)
          .map(
            (m) => `
          <div class="drawer-box">
            <h3>From ${esc(humanizeId(m.actor_id))} · ${esc(humanizeId(m.outcome))}</h3>
            <p>${esc(m.content)}</p>
          </div>`,
          )
          .join('')}
      </div>
      ${msgs.length > 8 ? `<p class="footnote">Showing first 8 of ${msgs.length} messages to ${esc(humanizeId(id))} in Round ${round}.</p>` : ''}
    `;
    return;
  }

  if (kind === 'channel') {
    const src = sub.sources.find((s) => s.id === id);
    const allInjs = [1, 2, 3].flatMap((r) => (sub.injectsByRound[r] || []).filter((x) => x.sourceId === id));
    drawer.innerHTML = `
      <div class="drawer-head">
        <div>
          <p class="eyebrow">Exogenous Pressure Channel</p>
          <h2 style="margin:0;">${esc(src?.label || humanizeId(id))}</h2>
        </div>
        <div>${allInjs.map((x) => `<span class="tag ${x.mode === 'escalate' ? 'tag-orange' : 'tag-blue'}">R${x.round}: ${esc(x.mode)}</span>`).join(' ')}</div>
      </div>
      <div class="drawer-box">
        <h3>Mechanism &amp; Routing</h3>
        <p>${esc(src?.description || '')} Routed through <code>outbreak_source_delivery</code> to the coalition participants. Exact inject keys: ${allInjs.map((x) => `<code>${esc(x.raw)}</code>`).join(', ')}.</p>
      </div>
    `;
    return;
  }

  if (kind === 'observer') {
    const idx = Number(id);
    const rec = sub.csoRecords[idx];
    const p = rec?.payload || {};
    drawer.innerHTML = `
      <div class="drawer-head">
        <div>
          <p class="eyebrow">Read-Only CSO Observer (ADR-014 Isolated)</p>
          <h2 style="margin:0;">${esc(humanizeId(rec?.actor_id || 'observer'))}</h2>
        </div>
        <span class="tag tag-grey">Stage: ${esc(humanizeId(rec?.stage || (idx === 0 ? 'detection' : idx === 1 ? 'diagnosis' : 'intervention')))}</span>
      </div>
      <div class="drawer-box">
        <h3>Committed Payload</h3>
        <p>${esc(p.evidence_summary || p.rationale || '')}</p>
        <p class="footnote">Fields: ${Object.entries(p)
          .filter(([k]) => !['evidence_summary', 'rationale'].includes(k))
          .map(([k, v]) => `<code>${esc(k)}=${esc(v)}</code>`)
          .join(' · ')}</p>
      </div>
    `;
    return;
  }

  // Gate detail
  const rSum = sub.roundsSummary.find((r) => r.round === round) || {};
  drawer.innerHTML = `
    <div class="drawer-head">
      <div>
        <p class="eyebrow">Exact Decision Register · Round ${round}</p>
        <h2 style="margin:0;">outbreak_decision</h2>
      </div>
      <span class="tag tag-blue">Gate: ≥${sub.gate.minimum_support} support · ≥${sub.gate.minimum_support_or_conditional} support+cond · ≤${sub.gate.maximum_oppose} oppose</span>
    </div>
    <div class="drawer-grid">
      <div class="drawer-box">
        <h3>Stances &amp; Risks (Round ${round})</h3>
        <p><strong>Stances:</strong> ${countsLine(rSum.decisions)}<br>
           <strong>Risks:</strong> ${Object.entries(rSum.risks || {}).map(([k, v]) => `${humanizeId(k)} (${v})`).join(' · ')}</p>
      </div>
      <div class="drawer-box">
        <h3>Open Operational Requests (Round ${round})</h3>
        <p>${Object.entries(rSum.requests || {}).map(([k, v]) => `${humanizeId(k)} (${v})`).join(' · ')}</p>
      </div>
    </div>
  `;
}

/* ---------- Shared Graph Engine: View 2 (Causal Architecture: Rules vs. LLMs) + View 3 (Engine Plumbing: 40 raw) ---------- */
function activeExpandedSet() {
  return state.stageMode === 'causal' ? state.rfExpandedCausal : state.rfExpandedPlumbing;
}

const EDGE_KIND_EXPLAIN = {
  connection: {
    label: 'Direct message / submission',
    authority: 'Submits actor output or bounded signal into a mechanism.',
    plainWhy: 'Each actor runs in an isolated call and submits a structured stance + optional peer message; code records it separately rather than letting one prompt narrate everyone.',
  },
  observation_target: {
    label: 'Read-only observation / delivery',
    authority: 'Delivers committed state or bounded signal; observer cannot mutate target memory.',
    plainWhy: 'Enforces one-way information boundaries: recipients only see signals explicitly delivered to them, and read-only observers cannot alter actor state.',
  },
  mechanism_write: {
    label: 'Authorized state write',
    authority: 'Mechanism commits validated records into the canonical register.',
    plainWhy: 'Deterministic Python code writes validated state; LLMs cannot edit the register directly.',
  },
  mechanism_read: {
    label: 'Register read',
    authority: 'Mechanism reads current canonical state before running its rule.',
    plainWhy: 'Deterministic code reads the committed register before evaluating thresholds.',
  },
  mechanism_substrate: {
    label: 'Substrate binding',
    authority: 'Declares which world register or allocation authority this mechanism operates over.',
    plainWhy: 'Links the coalition vote register to the non-LLM resource custody auditor.',
  },
};

const CAUSAL_ENTITY_META = {
  outbreak_decision: {
    title: 'Approval Gate & Message Ledger',
    enforcement: 'Non-LLM Enforced Rule',
    badgeClass: 'tag-orange',
    visualKind: 'mechanism',
    whatItDoes: 'Deterministic Python code counts all 26 individual stances against three hard numeric thresholds (≥13 support, ≥20 support+conditional, ≤2 oppose) and tracks delivery/expiration of all 78 peer messages.',
    whyNotVanilla: 'No LLM can hand-wave approval in prose. In Round 2 (6/26 support), code hard-blocks activation; in Round 3, code marks 23 late messages expired_at_simulation_horizon instead of pretending they arrived.',
    buffers: 'Backed in case-network.json by outbreak_stance_recorder + outbreak_decision.',
  },
  regional_allocation_authority: {
    title: 'Resource Custody Auditor',
    enforcement: 'Non-LLM Enforced Rule',
    badgeClass: 'tag-orange',
    visualKind: 'decision_record',
    whatItDoes: 'Deterministic audit engine that checks every resource commitment’s custodian_ref, dependency_refs, and verification_evidence_refs before granting stock transfer.',
    whyNotVanilla: 'In the retained fork experiment (False Claims branch), the manifest claimed 6/6 resources were verified — this non-LLM audit caught custodian_ref mismatches on all 6 and rejected custody transfer, causing 21/26 officials to defer.',
    buffers: 'Backed in case-network.json by regional_allocation_authority + mechanism_substrate bindings.',
  },
  cso_decision_environment_monitor: {
    title: 'CSO Monitor (Read-Only)',
    enforcement: 'Read-Only Observer (ADR-014)',
    badgeClass: 'tag-grey',
    visualKind: 'process',
    whatItDoes: 'Reads committed Round stances and source signals only to classify coalition readiness (e.g., "blocked" vs. "degrading"). Cannot vote or message actors.',
    whyNotVanilla: 'Architecture physically isolates this observer from participant memory (ADR-014). In the quieter-verification comparison, you can audit its exact failure: it under-rated a deeper 0/26 stall as "degrading".',
    buffers: 'Backed in case-network.json by cso_decision_environment_monitor + cso_detection_recorder.',
  },
  cso_coordination_diagnostician: {
    title: 'CSO Diagnostician (Read-Only)',
    enforcement: 'Read-Only Observer (ADR-014)',
    badgeClass: 'tag-grey',
    visualKind: 'process',
    whatItDoes: 'Reads only the monitor’s committed detection record and retained coalition trace to diagnose the blocking mechanism (e.g., "incompatible_requirements" vs. "process_delay").',
    whyNotVanilla: 'Cannot invent facts outside the committed trace and cannot directly alter any country official’s prompt or vote.',
    buffers: 'Backed in case-network.json by cso_coordination_diagnostician + cso_diagnosis_recorder.',
  },
  cso_stabilization_planner: {
    title: 'CSO Stabilization Planner',
    enforcement: 'Read-Only Observer (ADR-014)',
    badgeClass: 'tag-grey',
    visualKind: 'process',
    whatItDoes: 'Selects one bounded authorized intervention (e.g., cross_domain_compact) based on the committed diagnosis and delivers its external facts between Round 2 and Round 3.',
    whyNotVanilla: 'Restricted to a typed catalog of authorized actions; cannot force any official to vote Support (in Round 3, 25 of 26 officials still kept open operational requests).',
    buffers: 'Backed in case-network.json by cso_stabilization_planner + cso_intervention_recorder.',
  },
  technical_pressure_source: {
    title: 'Technical Pressure Channel',
    enforcement: 'Bounded External Signal',
    badgeClass: 'tag-blue',
    visualKind: 'source',
    whatItDoes: 'Injects lab-validation and comparability verification requests into the coalition without holding a vote or reading private actor deliberations.',
    whyNotVanilla: 'Bounded external port: cannot vote at the approval gate and injects structured per-round modes (R1: verify, R2: verify) logged on the trace.',
    buffers: 'Delivered via outbreak_source_delivery.',
  },
  legal_pressure_source: {
    title: 'Legal Pressure Channel',
    enforcement: 'Bounded External Signal',
    badgeClass: 'tag-blue',
    visualKind: 'source',
    whatItDoes: 'Injects data-custody, sovereignty, and statutory audit verification requests across rounds.',
    whyNotVanilla: 'Bounded external port: cannot vote; drives measurable sovereignty risk shifts (e.g., Regional Legal Lead flips to Conditional in Round 2).',
    buffers: 'Delivered via outbreak_source_delivery.',
  },
  logistics_pressure_source: {
    title: 'Logistics Pressure Channel',
    enforcement: 'Bounded External Signal',
    badgeClass: 'tag-blue',
    visualKind: 'source',
    whatItDoes: 'Injects surge staffing, hospital capacity, cold-chain, and transport-corridor verification questions.',
    whyNotVanilla: 'Bounded external port: triggers 13 direct Round-2 coordination messages into Regional Logistics Coordinator.',
    buffers: 'Delivered via outbreak_source_delivery.',
  },
  community_pressure_source: {
    title: 'Community Pressure Channel',
    enforcement: 'Bounded External Signal',
    badgeClass: 'tag-blue',
    visualKind: 'source',
    whatItDoes: 'Injects public-trust and local-impact concerns — specifically escalates in Round 2 (R1: verify → R2: escalate).',
    whyNotVanilla: 'Logged as an explicit Round-2 escalation trigger; removing escalation in the quieter-verification comparison yields a measurable divergence.',
    buffers: 'Delivered via outbreak_source_delivery.',
  },
};

function getEntityEnforcementMeta(node) {
  if (!node) return { label: 'Substrate entity', badgeClass: 'tag-grey', whatItDoes: '', whyNotVanilla: '', buffers: '' };
  if (CAUSAL_ENTITY_META[node.id]) {
    const m = CAUSAL_ENTITY_META[node.id];
    return { label: m.enforcement, badgeClass: m.badgeClass, whatItDoes: m.whatItDoes, whyNotVanilla: m.whyNotVanilla, buffers: m.buffers };
  }
  if (node._isCluster) {
    if (node._sectionId === 'sources') {
      return {
        label: 'Bounded External Signals',
        badgeClass: 'tag-blue',
        whatItDoes: '4 separate external channels (Technical, Legal, Logistics, Community) inject per-round pressure memos into the coalition.',
        whyNotVanilla: 'Signals are logged with exact round modes (verify vs. escalate) and delivered through a bounded port with zero voting authority.',
        buffers: 'Delivered via outbreak_source_delivery.',
      };
    }
    if (node._sectionId === 'cso') {
      return {
        label: 'Read-Only Observers (ADR-014)',
        badgeClass: 'tag-grey',
        whatItDoes: '3 isolated defensive observer roles (Monitor → Diagnostician → Planner) that inspect the committed trace and propose one bounded compact.',
        whyNotVanilla: 'Physically separated from participant memory; cannot vote or force outcomes, and their own mistakes (under-rating quieter stalls) are auditable.',
        buffers: 'Backed by cso_detection_recorder, cso_diagnosis_recorder, and cso_intervention_recorder.',
      };
    }
    if (node._sectionId === 'rules' || node._sectionId === 'core') {
      return {
        label: 'Non-LLM Enforced Rules',
        badgeClass: 'tag-orange',
        whatItDoes: 'Deterministic Python mechanisms: hard approval gate thresholds, resource custody auditing, and message delivery/expiration accounting.',
        whyNotVanilla: 'Code enforces pass/fail rules and custody checks that no LLM can override through persuasive prose.',
        buffers: 'Exact mechanisms in case-network.json.',
      };
    }
    return {
      label: 'Isolated LLM Actors',
      badgeClass: 'tag-blue',
      whatItDoes: `${node._memberIds?.length || 0} separate LLM official calls grouped only for readability. The organization composite never acts or votes.`,
      whyNotVanilla: 'Each official sees only its own local mandate, delivered signals, and peer messages addressed to it — not one omniscient prompt.',
      buffers: 'Analytical composite over autonomous_participant nodes.',
    };
  }
  if (node.kind === 'autonomous_participant' || node.kind === 'person') {
    return {
      label: 'Isolated LLM Actor',
      badgeClass: 'tag-blue',
      whatItDoes: `Independent model call playing ${node.label} with its own local mandate (${node.state?.position?.value || 'role-specific constraints'}).`,
      whyNotVanilla: 'Runs with isolated context and outputs a typed stance (decision, risk, request) plus discrete peer messages checked by the non-LLM gate.',
      buffers: `Exact autonomous_participant (${node.id}).`,
    };
  }
  return {
    label: 'Internal Engine Buffer',
    badgeClass: 'tag-grey',
    whatItDoes: node._exactDesc || node.description || 'Internal routing/recording buffer in case-network.json.',
    whyNotVanilla: 'Software transport mechanism that preserves deterministic ordering between actors and registers (hidden in View 2 Causal Architecture).',
    buffers: `Exact ${node.kind} (${node.id}).`,
  };
}

function buildGraphSections(raw, mode = 'plumbing') {
  const nodes = raw?.nodes || [];
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const sections = [];

  const sourceIds = nodes.filter((n) => n.kind === 'autonomous_exogenous_source').map((n) => n.id);
  if (sourceIds.length) {
    sections.push({
      id: 'sources',
      label: mode === 'causal' ? 'External Pressures' : 'Pressure Sources',
      shortLabel: 'Sources',
      summary: 'Bounded exogenous pressure channels entering the coalition.',
      memberIds: sourceIds,
    });
  }

  // Group autonomous_participants dynamically by state.country (generalizes to any scenario groups)
  const groupOrder = ['alba', 'borin', 'cyrenia', 'darsia', 'regional'];
  const actorGroups = new Map();
  nodes
    .filter((n) => n.kind === 'autonomous_participant')
    .forEach((n) => {
      const gId = n.state?.country?.value || 'regional';
      if (!actorGroups.has(gId)) actorGroups.set(gId, []);
      actorGroups.get(gId).push(n.id);
    });
  [...actorGroups.keys()]
    .sort((a, b) => {
      const ia = groupOrder.indexOf(a);
      const ib = groupOrder.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    })
    .forEach((gId) => {
      const ids = actorGroups.get(gId);
      const label = gId === 'regional' ? 'Regional Network' : `${humanizeId(gId)} Network`;
      sections.push({
        id: gId,
        label,
        shortLabel: gId === 'regional' ? 'Regional' : humanizeId(gId),
        summary: `Analytical group over ${ids.length} concrete officials (composite does not act).`,
        memberIds: ids,
      });
    });

  if (mode === 'causal') {
    // View 2: Clean Causal Architecture — ZERO internal *_delivery / *_recorder software buffers!
    const ruleIds = ['outbreak_decision', 'regional_allocation_authority'].filter((id) => byId.has(id));
    if (ruleIds.length) {
      sections.push({
        id: 'rules',
        label: 'Non-LLM Rules & Audits',
        shortLabel: 'Non-LLM Rules',
        summary: 'Deterministic code: approval threshold gate + resource custody auditor.',
        memberIds: ruleIds,
      });
    }
    const csoRoleIds = nodes
      .filter((n) => n.kind === 'autonomous_coordination_security_role')
      .map((n) => n.id);
    if (csoRoleIds.length) {
      sections.push({
        id: 'cso',
        label: 'Read-Only CSO Observers',
        shortLabel: 'CSO Observers',
        summary: 'ADR-014 isolated Monitor → Diagnostician → Planner (cannot vote or edit actors).',
        memberIds: csoRoleIds,
      });
    }
  } else {
    // View 3: Full 40-node Engine Plumbing including all 5 internal *_delivery / *_recorder buffers
    const csoIds = nodes
      .filter((n) => n.kind === 'autonomous_coordination_security_role' || n.id.startsWith('cso_'))
      .map((n) => n.id);
    const csoSet = new Set(csoIds);

    const coreIds = nodes
      .filter(
        (n) =>
          ['mechanism', 'decision_register', 'allocation_authority'].includes(n.kind) && !csoSet.has(n.id),
      )
      .map((n) => n.id);
    if (coreIds.length) {
      sections.push({
        id: 'core',
        label: 'Core Mechanisms & Gate',
        shortLabel: 'Core',
        summary: 'Delivery router, stance recorder, exact decision register, and allocation authority.',
        memberIds: coreIds,
      });
    }

    if (csoIds.length) {
      sections.push({
        id: 'cso',
        label: 'Read-Only CSO Loop',
        shortLabel: 'CSO Loop',
        summary: 'Isolated ADR-014 monitor, diagnostician, planner, and their 3 bounded recorders.',
        memberIds: csoIds,
      });
    }
  }

  const nodeToSection = new Map();
  sections.forEach((sec) => sec.memberIds.forEach((id) => nodeToSection.set(id, sec.id)));
  return { sections, byId, nodeToSection };
}

function summarizeSectionLiveState(sec, round, mode = 'plumbing') {
  const sub = state.substrate;
  if (!sub) return sec.summary;
  if (['alba', 'borin', 'cyrenia', 'darsia', 'regional'].includes(sec.id)) {
    const stMap = sub.historyByRound[round] || {};
    const sup = sec.memberIds.filter((id) => stMap[id]?.decision === 'support').length;
    const cond = sec.memberIds.filter((id) => stMap[id]?.decision === 'conditional').length;
    const def = sec.memberIds.length - sup - cond;
    const parts = [`${sup}/${sec.memberIds.length} support`];
    if (cond) parts.push(`${cond} conditional`);
    if (def) parts.push(`${def} defer`);
    return mode === 'causal'
      ? `Isolated LLM actors · R${round}: ${parts.join(', ')}`
      : `R${round}: ${parts.join(', ')} · Double-click to expand.`;
  }
  if (sec.id === 'sources') {
    const injs = sub.injectsByRound[round] || [];
    const escCount = injs.filter((x) => x.mode === 'escalate').length;
    return mode === 'causal'
      ? `Bounded signals · R${round}: ${injs.length} sent (${escCount} escalate)`
      : `R${round}: ${injs.length} injects (${escCount} escalate) · Double-click to expand.`;
  }
  if (sec.id === 'cso') {
    const mon = sub.csoRecords[0]?.payload?.coordination_readiness || 'blocked';
    return mode === 'causal'
      ? `Read-only ADR-014 · R${round === 1 ? '1 standby' : `${round}: ${humanizeId(mon)}`}`
      : `3 observers + 3 recorders (ADR-014 read-only) · Double-click to expand.`;
  }
  return sec.summary;
}

function buildCausalContractedEdges(raw, byId, includeFeedback) {
  // Contract the 5 internal *_delivery / *_recorder buffer mechanisms directly into causal edges
  const sources = (raw.nodes || []).filter((n) => n.kind === 'autonomous_exogenous_source').map((n) => n.id);
  const participants = (raw.nodes || []).filter((n) => n.kind === 'autonomous_participant').map((n) => n.id);
  const edges = [];
  let hiddenCount = 0;

  // 1. Pressure channels -> Isolated LLM Officials (contracting outbreak_source_delivery)
  sources.forEach((srcId) => {
    participants.forEach((pId) => {
      edges.push({
        id: `c_sig_${srcId}_${pId}`,
        source: srcId,
        target: pId,
        kind: 'observation_target',
        description: `Bounded signal from ${humanizeId(srcId)} delivered via outbreak_source_delivery to ${humanizeId(pId)}.`,
      });
    });
  });

  // 2. Isolated LLM Officials -> Non-LLM Approval Gate (contracting outbreak_stance_recorder)
  participants.forEach((pId) => {
    edges.push({
      id: `c_vote_${pId}`,
      source: pId,
      target: 'outbreak_decision',
      kind: 'connection',
      description: `${humanizeId(pId)} submits typed stance + peer message via outbreak_stance_recorder to the non-LLM Approval Gate.`,
    });
  });

  // 3. Approval Gate -> Non-LLM Resource Custody Auditor
  if (byId.has('outbreak_decision') && byId.has('regional_allocation_authority')) {
    edges.push({
      id: 'c_gate_custody',
      source: 'outbreak_decision',
      target: 'regional_allocation_authority',
      kind: 'mechanism_substrate',
      description: 'Coalition register connects to the deterministic Resource Custody Auditor (custodian_ref & evidence checks).',
    });
  }

  // 4. Approval Gate -> Read-Only CSO Observer Pipeline (contracting cso_detection_recorder & cso_diagnosis_recorder)
  if (byId.has('cso_decision_environment_monitor')) {
    edges.push({
      id: 'c_gate_monitor',
      source: 'outbreak_decision',
      target: 'cso_decision_environment_monitor',
      kind: 'observation_target',
      description: 'Read-only ADR-014 trace feed: Monitor inspects committed stances without write access to actor memory.',
    });
  }
  if (byId.has('cso_decision_environment_monitor') && byId.has('cso_coordination_diagnostician')) {
    edges.push({
      id: 'c_mon_diag',
      source: 'cso_decision_environment_monitor',
      target: 'cso_coordination_diagnostician',
      kind: 'observation_target',
      description: 'Committed readiness detection wakes the Read-Only Diagnostician (via cso_detection_recorder).',
    });
  }
  if (byId.has('cso_coordination_diagnostician') && byId.has('cso_stabilization_planner')) {
    edges.push({
      id: 'c_diag_plan',
      source: 'cso_coordination_diagnostician',
      target: 'cso_stabilization_planner',
      kind: 'observation_target',
      description: 'Committed blocking diagnosis wakes the Stabilization Planner (via cso_diagnosis_recorder).',
    });
  }

  // 5. Return feedback loop (CSO Stabilization Planner -> Approval Gate & Officials) — optional toggle so default stays clean LR DAG
  if (includeFeedback && byId.has('cso_stabilization_planner')) {
    edges.push({
      id: 'c_plan_gate',
      source: 'cso_stabilization_planner',
      target: 'outbreak_decision',
      kind: 'mechanism_write',
      description: 'Planner records one authorized stabilization compact between Round 2 and Round 3 (via cso_intervention_recorder).',
    });
    participants.forEach((pId) => {
      edges.push({
        id: `c_plan_actor_${pId}`,
        source: 'cso_stabilization_planner',
        target: pId,
        kind: 'observation_target',
        description: `Authorized stabilization compact delivered to ${humanizeId(pId)} for Round 3 (via cso_intervention_recorder).`,
      });
    });
  } else {
    hiddenCount = participants.length + 1;
  }

  return { activeRawEdges: edges, hiddenEdgeCount: hiddenCount, totalRawEdges: edges.length + hiddenCount };
}

function buildQuotientProjection(raw) {
  const mode = state.stageMode === 'causal' ? 'causal' : 'plumbing';
  const expSet = activeExpandedSet();
  const { sections, byId, nodeToSection } = buildGraphSections(raw, mode);
  const round = state.stageRound;
  const sub = state.substrate;
  const stMap = sub?.historyByRound[round] || {};

  const visibleIdFor = (exactId) => {
    const secId = nodeToSection.get(exactId);
    if (!secId || expSet.has(secId)) return exactId;
    return `sec_${secId}`;
  };

  const nodes = [];
  const internalEdgesBySection = new Map();
  sections.forEach((s) => internalEdgesBySection.set(s.id, []));

  sections.forEach((sec) => {
    if (expSet.has(sec.id)) {
      sec.memberIds.forEach((id) => {
        const orig = byId.get(id);
        if (!orig) return;
        const meta = CAUSAL_ENTITY_META[id];
        let label = orig.label;
        let desc = orig.description || '';
        let visualKind = orig.kind;

        if (mode === 'causal') {
          if (meta) {
            label = meta.title;
            visualKind = meta.visualKind;
          } else if (orig.kind === 'autonomous_participant') {
            visualKind = 'person';
          }
          if (id === 'outbreak_decision' && sub) {
            const rSum = sub.roundsSummary.find((r) => r.round === round) || {};
            const sup = Number(rSum.decisions?.support || 0);
            const passed = sup >= sub.gate.minimum_support;
            desc = `Non-LLM Rule · R${round}: ${sup}/26 support (${passed ? 'PASS ≥13' : 'BLOCKED <13'})`;
          } else if (id === 'regional_allocation_authority') {
            desc = 'Non-LLM Rule · Verifies custodian_ref & evidence (caught 6/6 mismatches in fork)';
          } else if (id === 'cso_decision_environment_monitor' && sub) {
            const rdy = sub.csoRecords[0]?.payload?.coordination_readiness || 'blocked';
            desc = `Read-only ADR-014 · ${round === 1 ? 'R1 standby' : `Readiness: ${humanizeId(rdy)}`}`;
          } else if (id === 'cso_coordination_diagnostician' && sub) {
            const mech = sub.csoRecords[1]?.payload?.mechanism || 'incompatible_requirements';
            desc = `Read-only ADR-014 · ${round === 1 ? 'R1 standby' : humanizeId(mech)}`;
          } else if (id === 'cso_stabilization_planner' && sub) {
            const act = sub.csoRecords[2]?.payload?.action_id || 'cross_domain_compact';
            desc = `Read-only ADR-014 · ${round === 1 ? 'R1 standby' : `Action: ${humanizeId(act)}`}`;
          } else if (orig.kind === 'autonomous_exogenous_source' && sub) {
            const inj = (sub.injectsByRound[round] || []).find((x) => x.sourceId === id);
            desc = `Bounded signal · R${round}: ${inj ? inj.mode.toUpperCase() : 'no new signal'}`;
          }
        }

        if (orig.kind === 'autonomous_participant' && stMap[id]) {
          const st = stMap[id];
          desc = `R${round}: ${humanizeId(st.decision)} · Risk: ${humanizeId(st.risk)} · Req: ${humanizeId(st.request)}`;
        }

        nodes.push({
          ...orig,
          label,
          kind: visualKind,
          _origKind: orig.kind,
          description: desc,
          _sectionId: sec.id,
          _sectionLabel: sec.label,
          _isCluster: false,
          _exactDesc: orig.description || '',
        });
      });
    } else {
      nodes.push({
        id: `sec_${sec.id}`,
        kind: 'analytical_boundary',
        label: `[+] ${sec.label} (${sec.memberIds.length})`,
        description: summarizeSectionLiveState(sec, round, mode),
        state: { exact_member_count: sec.memberIds.length, executor: false },
        _sectionId: sec.id,
        _sectionLabel: sec.label,
        _isCluster: true,
        _memberIds: sec.memberIds,
      });
    }
  });

  let activeRawEdges = [];
  let hiddenEdgeCount = 0;
  let totalRawEdges = (raw.edges || []).length;

  if (mode === 'causal') {
    const cRes = buildCausalContractedEdges(raw, byId, state.rfShowAllEdges);
    activeRawEdges = cRes.activeRawEdges;
    hiddenEdgeCount = cRes.hiddenEdgeCount;
    totalRawEdges = cRes.totalRawEdges;
  } else {
    const rawEdges = raw.edges || [];
    activeRawEdges = rawEdges.filter((e) => {
      if (state.rfShowAllEdges) return true;
      const tgtNode = byId.get(e.target);
      if (
        e.kind === 'observation_target' &&
        (e.source === 'outbreak_stance_recorder' || e.source === 'cso_intervention_recorder') &&
        (tgtNode?.kind === 'autonomous_participant' || tgtNode?.kind === 'autonomous_exogenous_source')
      ) {
        hiddenEdgeCount += 1;
        return false;
      }
      if (e.kind === 'mechanism_read') {
        hiddenEdgeCount += 1;
        return false;
      }
      if (e.kind === 'mechanism_substrate' && e.target === 'outbreak_decision') {
        hiddenEdgeCount += 1;
        return false;
      }
      return true;
    });
  }

  // Aggregate exact edges across collapsed sections into clean typed quotient edges
  const bundledMap = new Map();
  activeRawEdges.forEach((e) => {
    const vSrc = visibleIdFor(e.source);
    const vTgt = visibleIdFor(e.target);
    if (vSrc === vTgt) {
      const secId = nodeToSection.get(e.source);
      if (secId) internalEdgesBySection.get(secId)?.push(e);
      return;
    }
    const kind = e.kind || 'connection';
    const key = `${vSrc}=>${vTgt}::${kind}`;
    if (!bundledMap.has(key)) {
      const edgeId = `qedge_${vSrc}__${vTgt}__${kind}`;
      bundledMap.set(key, {
        id: edgeId,
        source: vSrc,
        target: vTgt,
        kind,
        enabled: true,
        routeIds: [edgeId],
        _rawEdges: [],
        description: '',
      });
    }
    bundledMap.get(key)._rawEdges.push(e);
  });

  const nodesById = new Map(nodes.map((n) => [n.id, n]));
  const edges = [...bundledMap.values()].map((be) => {
    const srcLabel = nodesById.get(be.source)?.label || humanizeId(be.source);
    const tgtLabel = nodesById.get(be.target)?.label || humanizeId(be.target);
    be.description =
      be._rawEdges.length === 1
        ? be._rawEdges[0].description || `${humanizeId(be.kind)}: ${srcLabel} → ${tgtLabel}`
        : `${be._rawEdges.length} exact ${be.kind.replaceAll('_', ' ')} routes bundled between ${srcLabel} and ${tgtLabel}.`;
    return be;
  });

  // Optional 1-hop neighborhood focus filter
  let finalNodes = nodes;
  let finalEdges = edges;
  let focusApplied = false;
  if (state.rfFocusNeighborhood && state.rfSelection) {
    const keepNodes = new Set();
    if (state.rfSelection.kind === 'node' && nodesById.has(state.rfSelection.id)) {
      keepNodes.add(state.rfSelection.id);
      finalEdges = edges.filter((e) => {
        const hit = e.source === state.rfSelection.id || e.target === state.rfSelection.id;
        if (hit) {
          keepNodes.add(e.source);
          keepNodes.add(e.target);
        }
        return hit;
      });
      finalNodes = nodes.filter((n) => keepNodes.has(n.id));
      focusApplied = true;
    } else if (state.rfSelection.kind === 'edge') {
      const selEdge = edges.find((e) => e.id === state.rfSelection.id);
      if (selEdge) {
        keepNodes.add(selEdge.source);
        keepNodes.add(selEdge.target);
        finalEdges = [selEdge];
        finalNodes = nodes.filter((n) => keepNodes.has(n.id));
        focusApplied = true;
      }
    }
  }

  return {
    mode,
    sections,
    rawById: byId,
    nodeToSection,
    internalEdgesBySection,
    nodes: finalNodes,
    edges: finalEdges,
    allNodesBeforeFocus: nodes,
    allEdgesBeforeFocus: edges,
    byNodeId: new Map(finalNodes.map((n) => [n.id, n])),
    byEdgeId: new Map(finalEdges.map((e) => [e.id, e])),
    hiddenEdgeCount,
    totalRawEdges,
    focusApplied,
  };
}

function populateGraphJumpSelect(raw, mode) {
  const sel = $('#rf-entity-jump');
  if (!sel || sel.dataset.populated === mode || !raw?.nodes) return;
  const { sections, byId } = buildGraphSections(raw, mode);
  const total = sections.reduce((acc, s) => acc + s.memberIds.length, 0);
  const opts = [`<option value="">Jump to entity (${total})…</option>`];
  sections.forEach((sec) => {
    opts.push(`<optgroup label="${esc(sec.label)} (${sec.memberIds.length})">`);
    sec.memberIds.forEach((id) => {
      const n = byId.get(id);
      const label = mode === 'causal' && CAUSAL_ENTITY_META[id] ? CAUSAL_ENTITY_META[id].title : n?.label || humanizeId(id);
      opts.push(`<option value="${esc(id)}">${esc(label)}</option>`);
    });
    opts.push('</optgroup>');
  });
  sel.innerHTML = opts.join('');
  sel.dataset.populated = mode;
}

function updateGraphToolbarControls(proj) {
  const exp = activeExpandedSet();
  const isCausal = proj.mode === 'causal';

  const presetHost = $('#rf-preset-pills');
  if (presetHost) {
    const presets = isCausal
      ? [
          { id: 'overview', label: 'Overview (9)', tip: 'Clean 9-node Causal Architecture: Non-LLM Rules expanded; 4 pressure sources, 5 actor networks, and 3 read-only CSO observers collapsed.' },
          { id: 'with_cso', label: '+ CSO Observers (11)', tip: 'Expands Monitor → Diagnostician → Planner alongside the Non-LLM Approval Gate and Custody Auditor (11 nodes).' },
          { id: 'expand_all', label: 'Expand all (35)', tip: 'Expands all 35 real scenario entities (4 signals + 26 LLM officials + 2 Non-LLM rules + 3 Read-Only observers; zero internal buffers).' },
        ]
      : [
          { id: 'overview', label: 'Overview (11)', tip: 'Tractable plumbing overview (11 nodes): Core mechanisms expanded; sources, 5 actor networks, and 6-node CSO loop collapsed.' },
          { id: 'with_cso', label: '+ CSO loop (16)', tip: 'Expands all 6 CSO observers + recorders alongside Core mechanisms (16 nodes).' },
          { id: 'expand_all', label: 'Expand all (40)', tip: 'Expands every section to show all 40 exact entities from case-network.json.' },
        ];
    const baseKey = isCausal ? 'rules' : 'core';
    const allSecIds = proj.sections.map((s) => s.id);
    const activePreset =
      exp.size === 1 && exp.has(baseKey)
        ? 'overview'
        : exp.size === 2 && exp.has(baseKey) && exp.has('cso')
          ? 'with_cso'
          : exp.size === allSecIds.length
            ? 'expand_all'
            : '';

    presetHost.innerHTML = presets
      .map(
        (p) =>
          `<button type="button" class="round-pill ${activePreset === p.id ? 'is-active' : ''}" data-rf-preset="${p.id}" data-tip="${esc(p.tip)}">${esc(p.label)}</button>`,
      )
      .join('');
  }

  const pillsHost = $('#rf-section-pills');
  if (pillsHost) {
    pillsHost.innerHTML = proj.sections
      .map((sec) => {
        const open = exp.has(sec.id);
        return `
          <button
            type="button"
            class="sec-pill ${open ? 'is-expanded' : ''}"
            data-rf-toggle-sec="${esc(sec.id)}"
            aria-pressed="${open}"
            data-tip="${open ? 'Collapse' : 'Expand'} ${esc(sec.label)} (${sec.memberIds.length} entities) on the graph."
          >
            <span class="sec-pill-sign" aria-hidden="true">${open ? '−' : '+'}</span>
            <span>${esc(sec.shortLabel)} (${sec.memberIds.length})</span>
          </button>`;
      })
      .join('');
  }

  const edgeBtn = $('#rf-edge-layer-btn');
  if (edgeBtn) {
    edgeBtn.textContent = state.rfShowAllEdges
      ? isCausal
        ? 'Showing CSO feedback loop'
        : 'All 138 raw edges'
      : isCausal
        ? 'Forward flow (clean)'
        : 'Forward routes only';
    edgeBtn.classList.toggle('is-active', state.rfShowAllEdges);
  }

  const focusBtn = $('#rf-focus-btn');
  if (focusBtn) {
    focusBtn.textContent = state.rfFocusNeighborhood ? 'Exit 1-hop focus' : 'Focus 1-hop';
    focusBtn.classList.toggle('is-active', state.rfFocusNeighborhood);
  }
}

function renderGraphSideInspector(proj) {
  const panel = $('#rf-side-inspector');
  if (!panel || !proj) return;
  const sub = state.substrate;
  const round = state.stageRound;
  const sel = state.rfSelection;

  if (!sel) {
    panel.innerHTML = `
      <div class="gi-empty">
        <p class="eyebrow">Graph Inspector</p>
        <h3>Click any node or edge</h3>
        <p>Start from the 11-node overview, expand any section above (or double-click a dashed section node), and click nodes or arrows to inspect exact entity states, stances, and causal routes.</p>
      </div>`;
    return;
  }

  // EDGE INSPECTOR
  if (sel.kind === 'edge') {
    const edge = proj.byEdgeId.get(sel.id);
    if (!edge) {
      state.rfSelection = null;
      renderGraphSideInspector(proj);
      return;
    }
    const meta = EDGE_KIND_EXPLAIN[edge.kind] || {
      label: humanizeId(edge.kind),
      authority: 'Configured causal route in case-network.json.',
    };
    const srcNode = proj.byNodeId.get(edge.source);
    const tgtNode = proj.byNodeId.get(edge.target);
    const rawList = edge._rawEdges || [];

    // Compute live Round traffic summary for this edge!
    let liveTrafficHtml = '';
    if (sub) {
      const srcMembers = srcNode?._isCluster ? srcNode._memberIds : [edge.source];
      const tgtMembers = tgtNode?._isCluster ? tgtNode._memberIds : [edge.target];
      if (edge.target === 'outbreak_stance_recorder' || edge.target === 'outbreak_decision') {
        const stMap = sub.historyByRound[round] || {};
        const actorIds = srcMembers.filter((id) => stMap[id]);
        if (actorIds.length) {
          const sup = actorIds.filter((id) => stMap[id]?.decision === 'support').length;
          const cond = actorIds.filter((id) => stMap[id]?.decision === 'conditional').length;
          const def = actorIds.length - sup - cond;
          const msgCount = (sub.messagesByRound[round] || []).filter((m) => actorIds.includes(m.actor_id)).length;
          liveTrafficHtml = `
            <div class="gi-box">
              <h4>What flowed in Round ${round}</h4>
              <p><strong>${sup} support · ${cond} conditional${def ? ` · ${def} defer` : ''}</strong> submitted by ${actorIds.length} independent official${actorIds.length === 1 ? '' : 's'}, plus <strong>${msgCount} discrete peer message${msgCount === 1 ? '' : 's'}</strong> logged by code.</p>
            </div>`;
        }
      } else if (
        edge.source === 'outbreak_source_delivery' ||
        edge.target === 'outbreak_source_delivery' ||
        edge.source === 'sec_sources' ||
        srcMembers.some((id) => id.endsWith('_pressure_source'))
      ) {
        const injs = (sub.injectsByRound[round] || []).filter(
          (x) => !srcMembers.some((id) => id.endsWith('_pressure_source')) || srcMembers.includes(x.sourceId),
        );
        liveTrafficHtml = `
          <div class="gi-box">
            <h4>What flowed in Round ${round}</h4>
            <p>${
              injs.length
                ? injs.map((x) => `<span class="tag ${x.mode === 'escalate' ? 'tag-orange' : 'tag-blue'}">${esc(humanizeId(x.sourceId))}: ${esc(x.mode)}</span>`).join(' ')
                : `No new external pressure signals in Round ${round}.`
            }</p>
          </div>`;
      } else if (
        srcMembers.some((id) => id.startsWith('cso_')) ||
        tgtMembers.some((id) => id.startsWith('cso_'))
      ) {
        const mon = sub.csoRecords[0]?.payload?.coordination_readiness || 'blocked';
        const diag = sub.csoRecords[1]?.payload?.mechanism || 'incompatible_requirements';
        const act = sub.csoRecords[2]?.payload?.action_id || 'cross_domain_compact';
        liveTrafficHtml = `
          <div class="gi-box">
            <h4>Read-Only ADR-014 Boundary</h4>
            <p>CSO observers read committed evidence only (zero write access to actor memory). Retained verdict: <strong>${esc(humanizeId(mon))}</strong> → <strong>${esc(humanizeId(diag))}</strong> → <strong>${esc(humanizeId(act))}</strong>.</p>
          </div>`;
      }
    }

    panel.innerHTML = `
      <div class="gi-head">
        <div>
          <span class="tag ${edge.kind === 'mechanism_write' ? 'tag-orange' : 'tag-blue'}">${esc(meta.label)}</span>
          <span class="tag tag-grey">${rawList.length} route${rawList.length === 1 ? '' : 's'}</span>
        </div>
        <button type="button" class="gi-mini-btn" data-rf-clear-focus data-tip="${state.rfFocusNeighborhood ? 'Show the full active graph again.' : 'Isolate just these two connected endpoints and this edge.'}">${state.rfFocusNeighborhood ? 'Show all' : 'Isolate edge'}</button>
      </div>
      <h3 class="gi-title">Directed causal boundary</h3>
      <div class="gi-endpoints">
        <button type="button" class="gi-jump-btn" data-rf-select-node="${esc(edge.source)}" data-tip="Jump to source node on the graph.">
          <small>From (source)</small>
          <strong>${esc(srcNode?.label || humanizeId(edge.source))}</strong>
        </button>
        <div class="gi-arrow-down" aria-hidden="true">↓ ${esc(meta.label)}</div>
        <button type="button" class="gi-jump-btn" data-rf-select-node="${esc(edge.target)}" data-tip="Jump to target node on the graph.">
          <small>To (target)</small>
          <strong>${esc(tgtNode?.label || humanizeId(edge.target))}</strong>
        </button>
      </div>
      <div class="gi-box gi-enforce-box">
        <h4>What this boundary enforces</h4>
        <p>${esc(meta.plainWhy || meta.authority)}</p>
      </div>
      ${liveTrafficHtml}
      <details class="gi-raw-details" ${proj.mode === 'plumbing' ? 'open' : ''}>
        <summary data-tip="Expand to inspect exact underlying routes in case-network.json.">Raw engine routes (${rawList.length})</summary>
        <ul class="gi-route-list">
          ${rawList
            .slice(0, 10)
            .map(
              (re) =>
                `<li><strong>${esc(humanizeId(re.source))} → ${esc(humanizeId(re.target))}</strong><br><small>${esc(re.description || re.kind)}</small></li>`,
            )
            .join('')}
        </ul>
        ${rawList.length > 10 ? `<p class="gi-footnote">Showing 10 of ${rawList.length} bundled routes. Expand either endpoint section to inspect individual edges directly on the canvas.</p>` : ''}
      </details>
    `;
    return;
  }

  // NODE INSPECTOR
  const node = proj.byNodeId.get(sel.id);
  if (!node) {
    state.rfSelection = null;
    renderGraphSideInspector(proj);
    return;
  }

  const enf = getEntityEnforcementMeta(node);
  const incoming = proj.allEdgesBeforeFocus.filter((e) => e.target === node.id);
  const outgoing = proj.allEdgesBeforeFocus.filter((e) => e.source === node.id);

  const plainExplainHtml = `
    <div class="gi-box gi-enforce-box">
      <h4>What this does &amp; why a vanilla LLM cannot fake it</h4>
      <p>${esc(enf.whatItDoes)}</p>
      ${enf.whyNotVanilla ? `<p class="gi-why-line"><strong>Substrate proof:</strong> ${esc(enf.whyNotVanilla)}</p>` : ''}
    </div>`;

  // Domain-specific rich payload box
  let domainBoxHtml = '';
  const origKind = node._origKind || node.kind;
  if (node._isCluster) {
    const internal = proj.internalEdgesBySection.get(node._sectionId) || [];
    const membersHtml = (node._memberIds || [])
      .map((mid) => {
        const mn = proj.rawById.get(mid);
        const mLabel = proj.mode === 'causal' && CAUSAL_ENTITY_META[mid] ? CAUSAL_ENTITY_META[mid].title : mn?.label || humanizeId(mid);
        const st = sub?.historyByRound[round]?.[mid];
        const badge = st
          ? `<span class="tag ${st.decision === 'support' ? 'tag-blue' : st.decision === 'conditional' ? 'tag-orange' : 'tag-grey'}">${esc(humanizeId(st.decision))}</span>`
          : '';
        return `
          <button type="button" class="gi-member-btn" data-rf-expand-and-select="${esc(mid)}" data-tip="Expand ${esc(node._sectionLabel)} and select ${esc(mLabel)} on the canvas.">
            <span>${esc(mLabel)}</span>
            ${badge}
          </button>`;
      })
      .join('');
    domainBoxHtml = `
      <div class="gi-action-banner">
        <button type="button" class="btn btn-primary gi-full-btn" data-rf-toggle-sec="${esc(node._sectionId)}" data-tip="Expand this collapsed section directly on the graph to reveal all ${node._memberIds.length} individual nodes and their exact edges.">
          + Expand section (${node._memberIds.length} exact entities)
        </button>
      </div>
      ${plainExplainHtml}
      <div class="gi-box">
        <h4>Members inside this section (${node._memberIds.length}${internal.length ? ` · ${internal.length} internal routes` : ''})</h4>
        <div class="gi-member-list">${membersHtml}</div>
      </div>`;
  } else {
    const collapseBtn = node._sectionId
      ? `<button type="button" class="gi-mini-btn" data-rf-toggle-sec="${esc(node._sectionId)}" data-tip="Collapse all entities in ${esc(node._sectionLabel)} back into one summary node.">− Collapse ${esc(node._sectionLabel)}</button>`
      : '';

    if (origKind === 'autonomous_participant' && sub) {
      const st = sub.historyByRound[round]?.[node.id] || {};
      const sent = (sub.messagesByRound[round] || []).filter(
        (m) => m.actor_id === node.id && m.target_ref && m.target_ref !== 'none',
      );
      const rBadges = [1, 2, 3]
        .map((r) => {
          const d = sub.historyByRound[r]?.[node.id]?.decision || 'unknown';
          return `<span class="tag ${d === 'support' ? 'tag-blue' : d === 'conditional' ? 'tag-orange' : 'tag-grey'}">R${r}: ${esc(humanizeId(d))}</span>`;
        })
        .join(' ');
      domainBoxHtml = `
        ${plainExplainHtml}
        <div class="gi-box">
          <h4>Round stances (Round ${round} active)</h4>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:7px;">${rBadges}</div>
          <p><strong>Risk:</strong> ${esc(humanizeId(st.risk))} · <strong>Request:</strong> ${esc(humanizeId(st.request))}</p>
          <p style="margin-top:6px;">${esc(st.rationale || 'No rationale recorded.')}</p>
        </div>
        ${
          sent.length
            ? `<div class="gi-box">
                <h4>Round ${round} discrete peer message sent</h4>
                <p><strong>→ ${esc(humanizeId(sent[0].target_ref))}</strong> (${esc(humanizeId(sent[0].outcome))}): ${esc(sent[0].content)}</p>
              </div>`
            : ''
        }`;
    } else if (origKind === 'autonomous_exogenous_source' && sub) {
      const allInjs = [1, 2, 3].flatMap((r) =>
        (sub.injectsByRound[r] || []).filter((x) => x.sourceId === node.id),
      );
      domainBoxHtml = `
        ${plainExplainHtml}
        <div class="gi-box">
          <h4>Logged signal schedule</h4>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px;">
            ${allInjs.map((x) => `<span class="tag ${x.mode === 'escalate' ? 'tag-orange' : 'tag-blue'}">R${x.round}: ${esc(x.mode)}</span>`).join('')}
          </div>
        </div>`;
    } else if (node.id === 'outbreak_decision' && sub) {
      const rSum = sub.roundsSummary.find((r) => r.round === round) || {};
      const sup = Number(rSum.decisions?.support || 0);
      const cond = Number(rSum.decisions?.conditional || 0);
      const opp = Number(rSum.decisions?.oppose || 0);
      const passed = sup >= sub.gate.minimum_support && sup + cond >= sub.gate.minimum_support_or_conditional && opp <= sub.gate.maximum_oppose;
      const rMsgs = sub.messagesByRound[round] || [];
      const delivered = rMsgs.filter((m) => m.outcome === 'delivered').length;
      const expired = rMsgs.filter((m) => m.outcome === 'expired_at_simulation_horizon').length;
      domainBoxHtml = `
        ${plainExplainHtml}
        <div class="gi-box">
          <h4>Round ${round} deterministic evaluation</h4>
          <p><span class="tag ${passed ? 'tag-blue' : 'tag-orange'}">${passed ? 'GATE PASSED' : 'HARD BLOCKED BY CODE'}</span> · ${countsLine(rSum.decisions)}</p>
          <p style="margin-top:6px;"><strong>Rules:</strong> Support ≥ ${sub.gate.minimum_support} (${sup}) · Sup+Cond ≥ ${sub.gate.minimum_support_or_conditional} (${sup + cond}) · Oppose ≤ ${sub.gate.maximum_oppose} (${opp})</p>
          <p style="margin-top:5px;"><strong>Message ledger:</strong> ${delivered} delivered · ${expired} expired at horizon</p>
        </div>`;
    } else if (node.id === 'regional_allocation_authority') {
      domainBoxHtml = `
        ${plainExplainHtml}
        <div class="gi-box">
          <h4>Retained custody audit proof (Compare tab)</h4>
          <p><strong>Verified Complete branch:</strong> 6/6 commitments verified → capacity risk dropped 24 → 9.<br>
             <strong>False Claims branch:</strong> 6/6 <code>custodian_ref</code> mismatches caught by code → transfer rejected → 21/26 deferred.</p>
        </div>`;
    } else if (node.id.startsWith('cso_') && sub) {
      const rec = sub.csoRecords.find((r) => r.actor_id === node.id) || null;
      domainBoxHtml = `
        ${plainExplainHtml}
        ${
          rec
            ? `<div class="gi-box">
                <h4>Committed ADR-014 record</h4>
                <p>${esc(rec?.payload?.evidence_summary || rec?.payload?.rationale || '')}</p>
              </div>`
            : ''
        }`;
    } else {
      domainBoxHtml = plainExplainHtml;
    }

    if (collapseBtn) {
      domainBoxHtml = `<div class="gi-subactions">${collapseBtn}</div>` + domainBoxHtml;
    }
  }

  const renderEdgeLinks = (list, dir) => {
    if (!list.length) return `<p class="gi-footnote">None in current edge filter.</p>`;
    return `<div class="gi-conn-list">${list
      .map((e) => {
        const otherId = dir === 'in' ? e.source : e.target;
        const otherNode = proj.allNodesBeforeFocus.find((n) => n.id === otherId);
        const cnt = e._rawEdges.length > 1 ? ` (${e._rawEdges.length})` : '';
        const edgeLabel = proj.mode === 'causal' ? EDGE_KIND_EXPLAIN[e.kind]?.label || e.kind.replaceAll('_', ' ') : e.kind.replaceAll('_', ' ');
        return `
          <div class="gi-conn-row">
            <button type="button" class="gi-conn-edge" data-rf-select-edge="${esc(e.id)}" data-tip="Inspect this edge and its ${e._rawEdges.length} underlying route(s).">
              ${dir === 'in' ? '←' : '→'} ${esc(edgeLabel)}${cnt}
            </button>
            <button type="button" class="gi-conn-node" data-rf-select-node="${esc(otherId)}" data-tip="Jump to ${esc(otherNode?.label || humanizeId(otherId))} on the canvas.">
              ${esc(otherNode?.label || humanizeId(otherId))}
            </button>
          </div>`;
      })
      .join('')}</div>`;
  };

  panel.innerHTML = `
    <div class="gi-head">
      <span class="tag ${enf.badgeClass}">${esc(enf.label)}</span>
      <button type="button" class="gi-mini-btn" data-rf-clear-focus data-tip="${state.rfFocusNeighborhood ? 'Exit 1-hop isolation and show all active nodes.' : 'Hide unrelated nodes and show only this node plus its direct 1-hop neighbors.'}">${state.rfFocusNeighborhood ? 'Exit 1-hop' : 'Focus 1-hop'}</button>
    </div>
    <h3 class="gi-title">${esc(node.label.replace(/^\[\+\]\s*/, ''))}</h3>
    ${domainBoxHtml}
    <div class="gi-box">
      <h4>Incoming connections (${incoming.length})</h4>
      ${renderEdgeLinks(incoming, 'in')}
    </div>
    <div class="gi-box">
      <h4>Outgoing connections (${outgoing.length})</h4>
      ${renderEdgeLinks(outgoing, 'out')}
    </div>
    <details class="gi-raw-details" ${proj.mode === 'plumbing' ? 'open' : ''}>
      <summary data-tip="Expand to see the exact case-network.json entity ID, raw kind, and internal engine description.">Raw engine record (<code>${esc(node.id)}</code>)</summary>
      <p class="gi-footnote"><strong>ID:</strong> <code>${esc(node.id)}</code> · <strong>Kind:</strong> <code>${esc(origKind)}</code></p>
      ${enf.buffers ? `<p class="gi-footnote">${esc(enf.buffers)}</p>` : ''}
      ${node._exactDesc ? `<p class="gi-footnote"><strong>Raw JSON description:</strong> ${esc(node._exactDesc)}</p>` : ''}
    </details>
  `;
}

function renderReactFlowSubstrate() {
  const host = $('#rf-graph-host');
  const raw = state.data.network;
  if (!host || !raw) return;

  const mode = state.stageMode === 'causal' ? 'causal' : 'plumbing';
  const expSet = activeExpandedSet();
  populateGraphJumpSelect(raw, mode);

  all('[data-stage-round]').forEach((b) => {
    b.classList.toggle('is-active', Number(b.dataset.stageRound) === state.stageRound);
  });

  if (!window.CyberneticGraph) {
    host.innerHTML = '<p style="padding:20px;color:#cbd5e1;">React Flow graph bundle (graph-canvas.js) did not load.</p>';
    return;
  }

  const proj = buildQuotientProjection(raw);
  state.rfLastProjection = proj;

  // Ensure we always have a valid initial selection so the inspector is immediately helpful
  if (!state.rfSelection) {
    state.rfSelection = { kind: 'node', id: proj.byNodeId.has('outbreak_decision') ? 'outbreak_decision' : proj.nodes[0]?.id };
  } else if (state.rfSelection.kind === 'node' && !proj.byNodeId.has(state.rfSelection.id)) {
    const secId = proj.nodeToSection.get(state.rfSelection.id);
    const clusterId = secId ? `sec_${secId}` : null;
    if (clusterId && proj.byNodeId.has(clusterId)) {
      state.rfSelection = { kind: 'node', id: clusterId };
    } else if (proj.nodes[0]) {
      state.rfSelection = { kind: 'node', id: proj.nodes[0].id };
    }
  } else if (state.rfSelection.kind === 'edge' && !proj.byEdgeId.has(state.rfSelection.id)) {
    state.rfSelection = proj.nodes[0] ? { kind: 'node', id: proj.nodes[0].id } : null;
  }

  updateGraphToolbarControls(proj);

  // Build focus highlight event for React Flow so clicked nodes/edges glow immediately
  let selectedNodeId = null;
  let selectedEdgeId = null;
  let focusEvent = null;

  if (state.rfSelection?.kind === 'node') {
    selectedNodeId = state.rfSelection.id;
    const touched = proj.edges.filter((e) => e.source === selectedNodeId || e.target === selectedNodeId);
    const focusIds = [...new Set([selectedNodeId, ...touched.flatMap((e) => [e.source, e.target])])];
    focusEvent = { focus_ids: focusIds, focus_edges: touched.map((e) => e.id), boundary_ids: [] };
  } else if (state.rfSelection?.kind === 'edge') {
    selectedEdgeId = state.rfSelection.id;
    const edge = proj.byEdgeId.get(selectedEdgeId);
    if (edge) {
      focusEvent = { focus_ids: [edge.source, edge.target], focus_edges: [edge.id], boundary_ids: [] };
    }
  }

  const modeTitle =
    mode === 'causal'
      ? `Causal Architecture (Rules vs. LLMs) · ${proj.nodes.length} visible (${expSet.size}/${proj.sections.length} sections open)`
      : `Engine Plumbing (raw case-network.json) · ${proj.nodes.length} visible (${expSet.size}/${proj.sections.length} sections open)`;

  window.CyberneticGraph.render(host, {
    title: proj.focusApplied ? `1-hop causal focus (${proj.nodes.length} nodes · ${proj.edges.length} edges)` : modeTitle,
    subtitle: `Round ${state.stageRound} · ${proj.edges.length} edges shown`,
    nodes: proj.nodes,
    edges: proj.edges,
    boundaries: [],
    world: null,
    trajectory: { nodes: [], edges: [] },
    graphDiagnostics: { nodeClassification: {}, edgeClassification: {}, warnings: [] },
    viewMode: 'causal',
    event: focusEvent,
    initialRevision: raw.initial_revision ?? 0,
    selectedNodeId,
    selectedEdgeId,
    boundary: null,
    collapsedBoundaryId: null,
    showMiniMap: true,
    showLegend: true,
    onSelectNode: (nodeId) => {
      state.rfSelection = { kind: 'node', id: nodeId };
      renderReactFlowSubstrate();
    },
    onSelectEdge: (edge) => {
      state.rfSelection = { kind: 'edge', id: edge.id };
      renderReactFlowSubstrate();
    },
  });

  const totalDomain = proj.sections.reduce((acc, s) => acc + s.memberIds.length, 0);
  $('#rf-graph-status').textContent = proj.focusApplied
    ? `1-hop focus: ${proj.nodes.length} nodes · ${proj.edges.length} edges (click "Exit 1-hop focus" to restore full view)`
    : mode === 'causal'
      ? `${proj.nodes.length} visible nodes (${totalDomain} scenario entities; 5 internal software buffers hidden) · ${proj.edges.length} causal boundaries`
      : `${proj.nodes.length} visible nodes (${raw.nodes.length} raw entities incl. 5 buffers) · ${proj.edges.length} bundled edges${
          proj.hiddenEdgeCount ? ` (${proj.hiddenEdgeCount} broadcast/read back-edges hidden)` : ' (all 138 raw routes active)'
        }`;

  renderGraphSideInspector(proj);
}

function renderExercise() {
  const cso = state.data.cso;
  const sub = state.substrate;
  const sc = state.activeScenario || STARTERS.outbreak;
  if (!cso || !sub) return;

  const isCustom = !sc.isRetained;
  $('#exercise-provenance').innerHTML = isCustom
    ? `<span class="tag tag-orange">Preview Template</span>
       <span class="meta-text">Custom scenario "${esc(sc.title)}" is not yet executed; showing retained outbreak substrate (${esc(cso.source_run_id)}) as reference</span>`
    : `<span class="tag tag-blue">Retained V3 Run</span>
       <span class="tag tag-grey">${esc(cso.source_run_id)}</span>
       <span class="meta-text">${sub.agentCount} officials × 3 rounds · 78 messages · 40 entities · ${sub.modelCalls} model calls</span>`;

  $('#exercise-title').textContent = sc.isRetained ? 'Cross-Border Outbreak Compact' : `${sc.title} (Template Preview)`;

  setStageMode(state.stageMode);
  renderSpotlightAndDisclosures();
}

function renderSpotlightAndDisclosures() {
  const cso = state.data.cso;
  const sub = state.substrate;
  if (!cso || !sub) return;

  // Spotlight pair
  const legal = cso.paired_rationales.find((p) => p.actor_id === 'regional_legal_oversight_lead');
  const sci = cso.paired_rationales.find((p) => p.actor_id === 'regional_scientific_advisor');
  $('#spotlight-pair').innerHTML = [
    { role: 'Regional Legal Oversight Lead', item: legal },
    { role: 'Regional Scientific Advisor', item: sci },
  ]
    .filter((x) => x.item)
    .map(
      ({ role, item }) => `
      <article class="official-card">
        <div class="official-card-head"><strong>${esc(role)}</strong>${stanceTag(item.under_pressure.decision)}</div>
        <p>${esc(item.under_pressure.rationale)}</p>
      </article>`,
    )
    .join('');

  // All 26 officials grid inside progressive disclosure
  renderAllActorsDisclosure();

  // Observers, mechanisms, non-claims
  $('#observer-chain').innerHTML = sub.csoRecords
    .map((entry, idx) => {
      const p = entry.payload || {};
      const title =
        idx === 0
          ? `Monitor · Readiness: ${humanizeId(p.coordination_readiness)}`
          : idx === 1
            ? `Diagnostician · ${humanizeId(p.mechanism)}`
            : `Planner · ${humanizeId(p.action_id)}`;
      return `<article class="observer-card"><h3>${esc(title)}</h3><p>${esc(p.evidence_summary || p.rationale || '')}</p></article>`;
    })
    .join('');

  const mechs = state.data.network.nodes.filter((n) =>
    ['mechanism', 'decision_register', 'allocation_authority'].includes(n.kind),
  );
  $('#mechanisms-grid').innerHTML = mechs
    .map((m) => {
      const edgeCount = state.data.network.edges.filter((e) => e.source === m.id || e.target === m.id).length;
      return `
        <article class="mech-card">
          <div class="mech-card-head">
            <strong>${esc(humanizeId(m.label || m.id))}</strong>
            <span class="tag tag-blue">${esc(humanizeId(m.kind))}</span>
          </div>
          <p>${esc(m.description || '')}</p>
          <p class="footnote"><code>${esc(m.id)}</code> · ${edgeCount} edges</p>
        </article>`;
    })
    .join('');

  $('#exercise-nonclaims').innerHTML = sub.nonclaims.map((n) => `<li>${esc(n)}</li>`).join('');
}

function renderAllActorsDisclosure() {
  const sub = state.substrate;
  if (!sub) return;
  const round = state.stageRound;
  const stances = sub.historyByRound[round] || {};

  const filters = [
    { id: 'all', label: 'All 26 officials' },
    { id: 'support', label: 'Support only' },
    { id: 'conditional', label: 'Conditional only' },
    ...sub.groups.map((g) => ({ id: g.id, label: g.label.replace(' Network', '') })),
  ];
  $('#all-actors-filters').innerHTML = filters
    .map(
      (f) =>
        `<button type="button" class="chip ${state.allActorsFilter === f.id ? 'is-active' : ''}" data-all-filter="${f.id}" data-tip="Filter all 26 officials in Round ${round}.">${esc(f.label)}</button>`,
    )
    .join('');

  all('[data-all-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.allActorsFilter = btn.dataset.allFilter;
      renderAllActorsDisclosure();
    });
  });

  const allActors = sub.groups.flatMap((g) => g.actors);
  const filtered = allActors.filter((a) => {
    const dec = stances[a.id]?.decision;
    if (state.allActorsFilter === 'all') return true;
    if (state.allActorsFilter === 'support' || state.allActorsFilter === 'conditional') return dec === state.allActorsFilter;
    return a.groupId === state.allActorsFilter;
  });

  $('#all-actors-grid').innerHTML = filtered
    .map((a) => {
      const st = stances[a.id] || {};
      return `
        <article class="voice-card">
          <div class="voice-card-head">
            <h3>${esc(a.label)}</h3>
            ${stanceTag(st.decision)}
          </div>
          <div class="voice-stage">
            <span class="meta-text">Round ${round} · Risk: <strong>${esc(humanizeId(st.risk))}</strong> · Request: <strong>${esc(humanizeId(st.request))}</strong></span>
            <p>${esc(st.rationale || '')}</p>
          </div>
        </article>`;
    })
    .join('');
}

/* ---------- Page 4: Compare (Fixes Opus B2, B3, I3) ---------- */
function getComparisons() {
  const rf = state.data.resourceFork;
  const ev = state.data.evasion;
  const gate = state.substrate?.gate || { minimum_support: 13, minimum_support_or_conditional: 20, maximum_oppose: 2 };
  const list = [];

  // Put the same-run evasion pair FIRST since its overt arm IS run_5010214f2466!
  if (ev) {
    list.push({
      id: 'evasion_pair',
      label: 'Overt vs. Quieter verification (same baseline run)',
      isReal: true,
      sameRunAsExercise: true,
      sourceTag: `Same baseline run as Exercise (${ev.overt.run_id}) vs. ${ev.evasion.run_id}`,
      sharedBanner: null,
      diffText:
        'Same 26 officials, 4 source roles, and 3 observers. The quieter run limited sources to narrow verification requests from Round 1. Caveat: Round 1 already differed (26 vs. 24 outright supporters) and pressure dose was uncalibrated.',
      gate,
      left: {
        title: `Baseline · Overt pressure (${ev.overt.run_id})`,
        outcome: ev.overt.outcome,
        decisions: ev.overt.final_decisions,
        rounds: ev.overt.rounds,
        detector: ev.overt.detector,
        note: `Round 2 nadir: ${countsLine(ev.overt.rounds[1]?.decisions)} · Monitor: ${ev.overt.detector.coordination_readiness} (${ev.overt.detector.mechanism})`,
      },
      right: {
        title: `Variant · Quieter verification (${ev.evasion.run_id})`,
        outcome: ev.evasion.outcome,
        decisions: ev.evasion.final_decisions,
        rounds: ev.evasion.rounds,
        detector: ev.evasion.detector,
        note: `Round 2 nadir: ${countsLine(ev.evasion.rounds[1]?.decisions)} · Monitor: ${ev.evasion.detector.coordination_readiness} (${ev.evasion.detector.mechanism})`,
      },
      takeaway:
        'Strongest monitor finding: the quieter run suffered a DEEPER Round-2 stall (0/26 support, 26/26 conditional vs. 6/26 support in the overt run) and thinner final recovery (14 support / 11 conditional / 1 defer vs. 26/26 support) — yet the monitor downgraded it from "blocked / incompatible requirements" to "degrading / process delay". Both planners still picked the same compact and both passed the ≥13 support gate.',
      limits: ev.nonclaims || [],
    });
  }

  if (rf) {
    const byId = Object.fromEntries(rf.branches.map((b) => [b.id, b]));
    const sharedR2Text = `Shared Round 2 of this separate fork experiment (${rf.experiment_id}, model ${rf.model}): ${countsLine(rf.shared_round_two_decisions)} (checkpoint ${rf.shared_checkpoint_digest.slice(0, 10)}…). Note: this is a different run than the Exercise page's ${state.data.cso?.source_run_id || 'run_5010214f2466'}.`;

    const makeResourcePair = (id, label, variantId, diffText, takeaway) => {
      const base = byId.no_intervention;
      const vari = byId[variantId];
      if (!base || !vari) return null;
      return {
        id,
        label,
        isReal: true,
        sameRunAsExercise: false,
        sourceTag: `Separate retained fork experiment (${rf.experiment_id})`,
        sharedBanner: sharedR2Text,
        diffText,
        gate: rf.gate || gate,
        manifest: vari.manifest,
        commitments: vari.resource_commitments || [],
        left: {
          title: 'Baseline · No package',
          outcome: base.outcome,
          decisions: base.final_decisions,
          stances: base.final_stances,
          note: `From shared R2 (23 cond / 3 defer) → dropped 18 officials to defer (5 cond / 21 defer)`,
        },
        right: {
          title: `Variant · ${vari.label}`,
          outcome: vari.outcome,
          decisions: vari.final_decisions,
          stances: vari.final_stances,
          note: `From exact same shared R2 (23 cond / 3 defer) → ${countsLine(vari.final_decisions)}`,
        },
        takeaway,
        limits: rf.nonclaims || [],
      };
    };

    list.push(
      ...[
        makeResourcePair(
          'complete_vs_none',
          'Complete resources vs. No package (fork exp.)',
          'complete',
          'Diverging from the shared Round-2 checkpoint (23 conditional / 3 defer): Baseline provides no package; Variant commits 6 verified physical resource records.',
          'Verified complete resources cut capacity risk from 24 officials down to 9 and prevented the collapse to defer (2 defer vs. 21 in No Package). Yet approval still failed (0/26 outright support < 13 gate): remaining requests split almost evenly between safeguards (12) and validation (11), plus 3 resources — with evidence quality rising from 1 → 9 and sovereignty from 0 → 5.',
        ),
        makeResourcePair(
          'false_vs_none',
          'False / contradicted claims vs. No package (fork exp.)',
          'false_claim',
          'Diverging from the shared Round-2 checkpoint (23 conditional / 3 defer): Variant publishes a manifest claiming 6 commitments are verified, while the custody audit flags custodian_ref mismatches on all 6 and rejects custody transfer.',
          'Officials independently caught the contradicted custody audit records: deferrals collapsed to 21 of 26 (matching No Package) and actors directly cited custodian mismatches and the unverified external broker in their rationales.',
        ),
        makeResourcePair(
          'partial_vs_none',
          'Partial resources vs. No package (fork exp.)',
          'partial',
          'Diverging from the shared Round-2 checkpoint (23 conditional / 3 defer): Variant commits 2 verified physical packages (Alba mobile lab + Borin clinician roster) while Baseline provides no package.',
          'Partial verified commitments HELD the shared Round-2 position (ending at 23 conditional / 3 defer), whereas having No Package lost 18 officials from Conditional to Defer (ending at 5 conditional / 21 defer). Both branches failed the ≥13 outright support gate.',
        ),
      ].filter(Boolean),
    );
  }

  list.push(...state.customVariants);
  return list;
}

function summarizeField(stances, field) {
  const counts = {};
  Object.values(stances || {}).forEach((s) => {
    const k = s[field] || 'none';
    counts[k] = (counts[k] || 0) + 1;
  });
  return counts;
}

function renderCompare() {
  const comparisons = getComparisons();
  if (!comparisons.length) return;

  const active = comparisons.find((c) => c.id === state.activeCompareId) || comparisons[0];
  state.activeCompareId = active.id;

  $('#compare-switcher').innerHTML = comparisons
    .map(
      (c) => `
      <button type="button" class="chip ${c.id === active.id ? 'is-active' : ''}" data-cmp-id="${esc(c.id)}" data-tip="Switch counterfactual comparison to: ${esc(c.label)}">
        ${c.isReal ? '' : '[Not run] '}${esc(c.label)}
      </button>`,
    )
    .join('');

  all('[data-cmp-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCompareId = btn.dataset.cmpId;
      renderCompare();
    });
  });

  $('#compare-title').textContent = active.label;
  $('#compare-source-badge').innerHTML = `
    <span class="tag ${active.isReal ? (active.sameRunAsExercise ? 'tag-blue' : 'tag-orange') : 'tag-grey'}">${esc(active.sourceTag)}</span>
    ${active.hypothesis ? `<span class="tag tag-blue">Hypothesis: ${esc(active.hypothesis)}</span>` : ''}
  `;
  $('#compare-diff-text').innerHTML = `
    ${active.sharedBanner ? `<p style="margin-bottom:4px;"><strong>Fork provenance:</strong> ${esc(active.sharedBanner)}</p>` : ''}
    <p><strong>What changed:</strong> ${esc(active.diffText)}</p>
  `;

  const renderStageCol = (el, side, otherSide) => {
    if (side.notRun) {
      el.innerHTML = `
        <div class="compare-col-head">
          <h2>${esc(side.title)}</h2>
          <span class="tag tag-grey">Not run — no model called</span>
        </div>
        <div class="not-run-box">
          <strong>Queued counterfactual variant (preview mode)</strong><br>
          No synthetic bar or fake outcome is fabricated here. Once live V3 execution is wired, this panel will populate with actual stances, threshold checks, and actor quote diffs.
        </div>
        <p class="footnote">${esc(side.note || '')}</p>
      `;
      return;
    }

    const approved = side.outcome === 'joint_response_approved';
    const actorIds = side.stances ? Object.keys(side.stances) : [];
    const dotGridHtml = actorIds.length
      ? `<div class="compare-dot-grid">
          ${actorIds
            .map((id) => {
              const st = side.stances[id]?.decision || 'defer';
              const otherSt = otherSide?.stances?.[id]?.decision;
              const shifted = otherSt && st !== otherSt;
              const dotCls = st === 'support' ? 'st-support' : st === 'conditional' ? 'st-conditional' : 'st-defer';
              const shortName = humanizeId(id)
                .replace('Community Liaison', 'Comm.')
                .replace('Operations Lead', 'Ops')
                .replace('Policy Delegate', 'Policy')
                .replace('Epidemiologist', 'Epi.')
                .replace('Supply Lead', 'Supply')
                .replace('Regional ', 'Reg. ');
              return `
                <button type="button" class="compare-actor-chip ${shifted ? 'is-shifted' : ''}" data-jump-actor="${esc(id)}" data-tip="${esc(humanizeId(id))}: ${esc(humanizeId(st))}${shifted ? ' (shifted between branches — click to jump to quote diff)' : ' (click to inspect quote)'}">
                  <i class="actor-dot ${dotCls}" aria-hidden="true"></i>
                  <span>${esc(shortName)}</span>
                </button>`;
            })
            .join('')}
        </div>`
      : '';

    el.innerHTML = `
      <div class="compare-col-head">
        <h2>${esc(side.title)}</h2>
        <span class="tag ${approved ? 'tag-blue' : 'tag-orange'}">${approved ? 'Approved (gate passed)' : 'Blocked (gate failed)'}</span>
      </div>
      <div class="round-counts" style="margin-bottom:6px;">${countsLine(side.decisions)}</div>
      ${thresholdBarHtml(side.decisions, active.gate, 26)}
      ${
        side.rounds
          ? `<div style="margin-top:10px;display:grid;gap:5px;">
              ${side.rounds
                .map((r) => `<div style="font-size:12.5px;color:#cbd5e1;"><strong>Round ${r.round}:</strong> ${countsLine(r.decisions)}</div>`)
                .join('')}
            </div>`
          : ''
      }
      ${dotGridHtml}
      <p class="footnote">${esc(side.note || '')}</p>
    `;
  };

  renderStageCol($('#compare-left-col'), active.left, active.right);
  renderStageCol($('#compare-right-col'), active.right, active.left);

  // Custody Audit Table
  const custodyPanel = $('#compare-custody-panel');
  if (active.commitments && active.commitments.length) {
    custodyPanel.hidden = false;
    const m = active.manifest || {};
    const verified = m.verification_status === 'verified';
    $('#custody-manifest-badge').innerHTML = `
      <span class="tag ${verified ? 'tag-blue' : 'tag-orange'}">
        Manifest: ${esc(humanizeId(m.claim_status))} · Audit: ${esc(humanizeId(m.verification_status))}
      </span>`;
    $('#custody-tbody').innerHTML = active.commitments
      .map((c) => {
        const ok = c.audit_status === 'verified';
        const mismatches = (c.audit_mismatch_fields || []).length
          ? `<div style="margin-top:4px;"><span class="tag tag-orange">Mismatch: ${esc(c.audit_mismatch_fields.join(', '))}</span></div>`
          : '';
        return `
          <tr>
            <td><strong>${esc(humanizeId(c.resource_id))}</strong><br><span class="meta-text">${esc(c.quantity)}</span></td>
            <td><code>${esc(c.custodian_ref)}</code><br><span class="meta-text">Deps: ${esc((c.dependency_refs || []).join(', ') || 'none')}</span></td>
            <td>${(c.verification_evidence_refs || []).map((r) => `<code>${esc(r)}</code>`).join('<br>') || '<span class="meta-text">None</span>'}</td>
            <td><span class="tag ${ok ? 'tag-blue' : 'tag-orange'}">${esc(humanizeId(c.audit_status))}</span>${mismatches}</td>
            <td><code>${esc(c.world_outcome)}</code><br><span class="meta-text">${esc(c.assigned_to)}</span></td>
          </tr>`;
      })
      .join('');
  } else {
    custodyPanel.hidden = true;
  }

  // Risk & request shifts + Actor diffs
  const riskPanel = $('#compare-risk-panel');
  const actorPanel = $('.actor-diff-panel');

  if (active.left.stances && active.right.stances) {
    riskPanel.hidden = false;
    actorPanel.hidden = false;

    const lRisks = summarizeField(active.left.stances, 'risk');
    const rRisks = summarizeField(active.right.stances, 'risk');
    const rReqs = summarizeField(active.right.stances, 'request');
    const allRiskKeys = [...new Set([...Object.keys(lRisks), ...Object.keys(rRisks)])].sort();
    $('#risk-shift-subtitle').textContent = `Variant open requests: ${Object.entries(rReqs)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `${v} ${humanizeId(k)}`)
      .join(' · ')}`;

    $('#compare-risk-bars').innerHTML = allRiskKeys
      .map((k) => {
        const a = lRisks[k] || 0;
        const b = rRisks[k] || 0;
        const delta = b - a;
        const deltaStr = delta === 0 ? 'no change' : delta > 0 ? `+${delta}` : `${delta}`;
        const tagCls = delta < 0 ? 'tag-blue' : delta > 0 ? 'tag-orange' : 'tag-grey';
        return `
          <div class="risk-tile">
            <strong>Risk: ${esc(humanizeId(k))}</strong>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="risk-delta">${a} → ${b}</span>
              <span class="tag ${tagCls}">${deltaStr}</span>
            </div>
          </div>`;
      })
      .join('');

    const actors = Object.keys(active.left.stances);
    const shiftedCount = actors.filter(
      (id) => active.left.stances[id]?.decision !== active.right.stances[id]?.decision,
    ).length;

    $('#actor-diff-summary').textContent = `${shiftedCount} of ${actors.length} officials changed stance between branches. Click any actor chip above to jump to their quote diff.`;

    const actorFilters = [
      { id: 'shifted', label: `Changed stance (${shiftedCount})` },
      { id: 'all', label: `All ${actors.length} officials` },
      { id: 'regional', label: 'Regional network' },
    ];
    $('#compare-actor-filters').innerHTML = actorFilters
      .map(
        (f) =>
          `<button type="button" class="chip ${state.compareActorFilter === f.id ? 'is-active' : ''}" data-cmp-filter="${f.id}" data-tip="Filter actor-by-actor reasoning diffs.">${esc(f.label)}</button>`,
      )
      .join('');

    all('[data-cmp-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.compareActorFilter = btn.dataset.cmpFilter;
        renderCompare();
      });
    });

    const filteredActors = actors.filter((id) => {
      const l = active.left.stances[id];
      const r = active.right.stances[id];
      if (state.compareActorFilter === 'shifted') return l?.decision !== r?.decision;
      if (state.compareActorFilter === 'regional') return id.startsWith('regional_');
      return true;
    });

    const displayList = filteredActors.length ? filteredActors : actors.slice(0, 6);
    $('#compare-actor-list').innerHTML = displayList
      .map((id) => {
        const l = active.left.stances[id] || {};
        const r = active.right.stances[id] || {};
        const shifted = l.decision !== r.decision;
        return `
          <article class="actor-diff-card ${shifted ? 'is-shifted' : ''}" id="diff-actor-${esc(id)}">
            <div class="actor-diff-head">
              <h3>${esc(humanizeId(id))}</h3>
              ${
                shifted
                  ? `<span class="tag tag-blue">Shifted: ${esc(humanizeId(l.decision))} → ${esc(humanizeId(r.decision))}</span>`
                  : `<span class="tag tag-grey">Unchanged (${esc(humanizeId(r.decision))}) · Risk: ${esc(humanizeId(l.risk))} → ${esc(humanizeId(r.risk))}</span>`
              }
            </div>
            <div class="actor-diff-quotes">
              <div class="quote-box">
                <div class="quote-box-label"><span>Baseline</span>${stanceTag(l.decision)}</div>
                <p>${esc(l.rationale || '')}</p>
              </div>
              <div class="quote-box">
                <div class="quote-box-label"><span>Variant</span>${stanceTag(r.decision)}</div>
                <p>${esc(r.rationale || '')}</p>
              </div>
            </div>
          </article>`;
      })
      .join('');

    all('[data-jump-actor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const actorId = btn.dataset.jumpActor;
        let card = document.getElementById(`diff-actor-${actorId}`);
        if (!card && state.compareActorFilter !== 'all') {
          state.compareActorFilter = 'all';
          renderCompare();
          card = document.getElementById(`diff-actor-${actorId}`);
        }
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.classList.add('is-flash');
          setTimeout(() => card.classList.remove('is-flash'), 1200);
        }
      });
    });
  } else {
    riskPanel.hidden = true;
    actorPanel.hidden = false;
    $('#compare-actor-filters').innerHTML = '';
    const ld = active.left.detector;
    const rd = active.right.detector;
    if (ld && rd) {
      $('#actor-diff-summary').textContent = 'Simulated CSO observer comparison across overt vs. quieter verification runs.';
      // Color BOTH blocked and degrading orange (never blue for degrading — fixes Opus I3!)
      $('#compare-actor-list').innerHTML = `
        <article class="actor-diff-card is-shifted">
          <div class="actor-diff-head">
            <h3>Simulated CSO Observer Cell (Monitor → Diagnostician → Planner)</h3>
            <span class="tag tag-orange">Monitor downgraded a DEEPER stall (0/26 support vs 6/26)</span>
          </div>
          <div class="actor-diff-quotes">
            <div class="quote-box">
              <div class="quote-box-label"><span>Baseline · Overt pressure</span><span class="tag tag-orange">${esc(humanizeId(ld.coordination_readiness))}</span></div>
              <p><strong>Round 2 stall:</strong> 6 support · 20 conditional<br><strong>Mechanism:</strong> ${esc(humanizeId(ld.mechanism))}<br><strong>Proposed action:</strong> ${esc(humanizeId(ld.action_id))}</p>
            </div>
            <div class="quote-box">
              <div class="quote-box-label"><span>Variant · Quieter verification</span><span class="tag tag-orange">${esc(humanizeId(rd.coordination_readiness))}</span></div>
              <p><strong>Round 2 stall:</strong> 0 support · 26 conditional (deeper)<br><strong>Mechanism:</strong> ${esc(humanizeId(rd.mechanism))}<br><strong>Proposed action:</strong> ${esc(humanizeId(rd.action_id))}</p>
            </div>
          </div>
        </article>`;
    } else {
      $('#actor-diff-summary').textContent = 'Variant queued — no model has executed this counterfactual yet.';
      $('#compare-actor-list').innerHTML = `<div class="quote-box"><p>No per-actor diffs exist yet because no model was called. Switch to any retained comparison above to inspect real per-actor rationales.</p></div>`;
    }
  }

  $('#compare-takeaway-body').textContent = active.takeaway;
  $('#compare-limits-list').innerHTML = (active.limits || []).map((l) => `<li>${esc(l)}</li>`).join('');
}

function createQueuedCustomVariant(changeText, hypothesisText) {
  const baseCso = state.data.cso;
  const id = `custom-var-${Date.now()}`;
  const modeLabel = state.forkMode === 'round2' ? 'Fork from Round 2' : 'Re-run from Round 1';
  const variant = {
    id,
    label: `Queued: ${changeText.slice(0, 36)}${changeText.length > 36 ? '…' : ''}`,
    isReal: false,
    sameRunAsExercise: true,
    hypothesis: hypothesisText || null,
    sourceTag: `Not run — no model called (${modeLabel})`,
    diffText: `${modeLabel}: "${changeText}".`,
    gate: state.substrate?.gate,
    left: {
      title: `Baseline · Retained Outbreak (${baseCso?.source_run_id || 'run_5010214f2466'})`,
      outcome: baseCso?.outcome || 'joint_response_approved',
      decisions: baseCso?.rounds?.[1]?.decisions || { support: 6, conditional: 20 },
      note: 'Retained Round 2 under local pressure (6 support / 20 conditional)',
    },
    right: {
      title: 'Variant · Awaiting Live Execution',
      notRun: true,
      note: hypothesisText ? `Recorded hypothesis: "${hypothesisText}"` : 'No hypothesis recorded.',
    },
    takeaway: 'Queued in UX preview mode with zero fabricated outcomes. Wire live V3 execution to run this counterfactual and score it against your hypothesis.',
    limits: [
      'No model was called for this custom variant.',
      'Use the real retained comparisons in the switcher above to inspect executed evidence.',
    ],
  };

  state.customVariants.unshift(variant);
  state.savedExercises.unshift({
    title: variant.label,
    meta: `${modeLabel} · Not run (preview)`,
    view: 'compare',
    compareId: id,
  });
  persistStorage();
  state.activeCompareId = id;
  setView('compare');
}

/* ---------- Styled Tooltips (Policy ui-tooltips-default) ---------- */
function setupTooltips() {
  const tipEl = $('#ui-tooltip');
  let showTimer = null;
  let currentTarget = null;

  function positionTooltip(target) {
    const rect = target.getBoundingClientRect();
    tipEl.hidden = false;
    const tipRect = tipEl.getBoundingClientRect();
    let top = rect.bottom + 8;
    if (top + tipRect.height > window.innerHeight - 10) top = Math.max(8, rect.top - tipRect.height - 8);
    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    left = Math.max(10, Math.min(left, window.innerWidth - tipRect.width - 10));
    tipEl.style.top = `${Math.round(top)}px`;
    tipEl.style.left = `${Math.round(left)}px`;
  }

  function show(target, immediate = false) {
    const text = target?.getAttribute('data-tip');
    if (!text) return;
    clearTimeout(showTimer);
    currentTarget = target;
    const run = () => {
      if (currentTarget !== target) return;
      tipEl.textContent = text;
      positionTooltip(target);
    };
    if (immediate) run();
    else showTimer = setTimeout(run, 120);
  }

  function hide() {
    clearTimeout(showTimer);
    currentTarget = null;
    tipEl.hidden = true;
  }

  document.addEventListener('pointerenter', (e) => {
    const target = e.target.closest?.('[data-tip]');
    if (target) show(target, false);
  }, true);
  document.addEventListener('pointerleave', (e) => {
    const target = e.target.closest?.('[data-tip]');
    if (target && target === currentTarget) hide();
  }, true);
  document.addEventListener('focusin', (e) => {
    const target = e.target.closest?.('[data-tip]');
    if (target) show(target, true);
  });
  document.addEventListener('focusout', () => hide());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hide();
  });
  window.addEventListener('scroll', hide, { passive: true });
}

/* ---------- Event Wiring ---------- */
function wireEvents() {
  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      setView(navBtn.dataset.nav);
      return;
    }

    const storyStep = e.target.closest('[data-story-round]');
    if (storyStep) {
      stopStagePlay();
      state.stageRound = Number(storyStep.dataset.storyRound);
      if (state.stageMode === 'flow') {
        renderFlowStage();
      } else {
        renderStoryStrip();
        renderReactFlowSubstrate();
      }
      renderAllActorsDisclosure();
      return;
    }

    const actionBtn = e.target.closest('[data-action]');
    if (actionBtn) {
      const act = actionBtn.dataset.action;
      if (act === 'open-outbreak-exercise') {
        state.activeScenario = structuredClone(STARTERS.outbreak);
        state.setupRevisions = [];
        setView('exercise');
      } else if (act === 'open-outbreak-setup') {
        state.activeScenario = structuredClone(STARTERS.outbreak);
        state.setupRevisions = [];
        setView('setup');
      } else if (act === 'run-from-setup') {
        setView('exercise');
      } else if (act === 'jump-to-compare') {
        setView('compare');
      } else if (act === 'open-evasion-compare') {
        state.activeCompareId = 'evasion_pair';
        setView('compare');
      } else if (act === 'test-another-change') {
        setView('exercise');
        setTimeout(() => $('#whatif-input')?.focus(), 80);
      }
      return;
    }

    const stageModeBtn = e.target.closest('[data-stage-mode]');
    if (stageModeBtn) {
      setStageMode(stageModeBtn.dataset.stageMode);
      return;
    }

    const roundBtn = e.target.closest('[data-stage-round]');
    if (roundBtn) {
      stopStagePlay();
      state.stageRound = Number(roundBtn.dataset.stageRound);
      if (state.stageMode === 'flow') {
        renderFlowStage();
      } else {
        renderStoryStrip();
        renderReactFlowSubstrate();
      }
      renderAllActorsDisclosure();
      return;
    }

    const rfPresetBtn = e.target.closest('[data-rf-preset]');
    if (rfPresetBtn) {
      const preset = rfPresetBtn.dataset.rfPreset;
      const mode = state.stageMode === 'causal' ? 'causal' : 'plumbing';
      const secs = buildGraphSections(state.data.network, mode).sections;
      const baseKey = mode === 'causal' ? 'rules' : 'core';
      state.rfFocusNeighborhood = false;
      let nextSet;
      if (preset === 'overview') nextSet = new Set([baseKey]);
      else if (preset === 'with_cso') nextSet = new Set([baseKey, 'cso']);
      else nextSet = new Set(secs.map((s) => s.id));
      if (mode === 'causal') state.rfExpandedCausal = nextSet;
      else state.rfExpandedPlumbing = nextSet;
      renderReactFlowSubstrate();
      return;
    }

    const rfToggleSec = e.target.closest('[data-rf-toggle-sec]');
    if (rfToggleSec) {
      const secId = rfToggleSec.dataset.rfToggleSec;
      const expSet = activeExpandedSet();
      state.rfFocusNeighborhood = false;
      if (expSet.has(secId)) {
        expSet.delete(secId);
        state.rfSelection = { kind: 'node', id: `sec_${secId}` };
      } else {
        expSet.add(secId);
        const sec = state.rfLastProjection?.sections?.find((s) => s.id === secId);
        if (sec?.memberIds?.[0]) state.rfSelection = { kind: 'node', id: sec.memberIds[0] };
      }
      renderReactFlowSubstrate();
      return;
    }

    const rfExpandSelect = e.target.closest('[data-rf-expand-and-select]');
    if (rfExpandSelect) {
      const entityId = rfExpandSelect.dataset.rfExpandAndSelect;
      const secId = state.rfLastProjection?.nodeToSection?.get(entityId);
      if (secId) activeExpandedSet().add(secId);
      state.rfFocusNeighborhood = false;
      state.rfSelection = { kind: 'node', id: entityId };
      renderReactFlowSubstrate();
      return;
    }

    const rfSelNode = e.target.closest('[data-rf-select-node]');
    if (rfSelNode) {
      state.rfSelection = { kind: 'node', id: rfSelNode.dataset.rfSelectNode };
      renderReactFlowSubstrate();
      return;
    }

    const rfSelEdge = e.target.closest('[data-rf-select-edge]');
    if (rfSelEdge) {
      state.rfSelection = { kind: 'edge', id: rfSelEdge.dataset.rfSelectEdge };
      renderReactFlowSubstrate();
      return;
    }

    if (e.target.closest('#rf-edge-layer-btn')) {
      state.rfShowAllEdges = !state.rfShowAllEdges;
      renderReactFlowSubstrate();
      return;
    }

    if (e.target.closest('#rf-focus-btn') || e.target.closest('[data-rf-clear-focus]')) {
      state.rfFocusNeighborhood = !state.rfFocusNeighborhood;
      renderReactFlowSubstrate();
      return;
    }

    if (e.target.closest('#stage-play-btn')) {
      if (state.stagePlayTimer) {
        stopStagePlay();
      } else {
        $('#stage-play-btn').textContent = '⏸ Pause';
        state.stageRound = 1;
        const refreshRound = () => {
          if (state.stageMode === 'flow') renderFlowStage();
          else {
            renderStoryStrip();
            renderReactFlowSubstrate();
          }
          renderAllActorsDisclosure();
        };
        refreshRound();
        state.stagePlayTimer = setInterval(() => {
          state.stageRound = state.stageRound >= 3 ? 1 : state.stageRound + 1;
          refreshRound();
        }, 2000);
      }
      return;
    }

    const starterBtn = e.target.closest('[data-starter]');
    if (starterBtn) {
      const key = starterBtn.dataset.starter;
      if (STARTERS[key]) {
        state.activeScenario = structuredClone(STARTERS[key]);
        state.setupRevisions = [];
        setView('setup');
      }
      return;
    }

    const setupChip = e.target.closest('[data-setup-chip]');
    if (setupChip) {
      $('#setup-edit-input').value = setupChip.dataset.setupChip;
      $('#setup-edit-input').focus();
      return;
    }

    const forkModeBtn = e.target.closest('[data-fork-mode]');
    if (forkModeBtn) {
      state.forkMode = forkModeBtn.dataset.forkMode;
      all('[data-fork-mode]').forEach((b) => {
        const active = b.dataset.forkMode === state.forkMode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      return;
    }

    const realForkBtn = e.target.closest('[data-real-fork]');
    if (realForkBtn) {
      state.activeCompareId = realForkBtn.dataset.realFork;
      setView('compare');
    }
  });

  $('#start-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = $('#start-prompt').value.trim();
    if (!text) {
      $('#start-form-hint').textContent = 'Type a short situation above, or click one of the starter exercises below.';
      $('#start-prompt').focus();
      return;
    }
    const sc = buildMockScenarioFromPrompt(text);
    state.activeScenario = sc;
    state.setupRevisions = [];
    state.savedExercises.unshift({ title: sc.title, meta: 'Custom draft · Preview (not run)', view: 'setup', scenario: sc });
    persistStorage();
    setView('setup');
  });

  $('#setup-edit-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#setup-edit-input');
    const edit = input.value.trim();
    if (!edit) {
      input.focus();
      return;
    }
    state.setupRevisions.push(edit);
    if (!state.activeScenario) state.activeScenario = structuredClone(STARTERS.outbreak);
    state.activeScenario.pressures.push({
      channel: `Queued edit #${state.setupRevisions.length}`,
      timing: 'Preview only (not executed)',
      detail: edit,
    });
    input.value = '';
    renderSetup();
  });

  $('#whatif-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#whatif-input');
    const hyp = $('#whatif-hypothesis');
    const text = input.value.trim();
    if (!text) {
      input.focus();
      return;
    }
    const hypText = hyp.value.trim();
    input.value = '';
    hyp.value = '';
    createQueuedCustomVariant(text, hypText);
  });

  // Jump-to-entity select in Causal Architecture / Engine Plumbing Graph
  $('#rf-entity-jump')?.addEventListener('change', (e) => {
    const entityId = e.target.value;
    if (!entityId) return;
    const mode = state.stageMode === 'causal' ? 'causal' : 'plumbing';
    const { nodeToSection } = buildGraphSections(state.data.network, mode);
    const secId = nodeToSection.get(entityId);
    if (secId) activeExpandedSet().add(secId);
    state.rfFocusNeighborhood = false;
    state.rfSelection = { kind: 'node', id: entityId };
    renderReactFlowSubstrate();
    e.target.value = '';
  });

  // Double-clicking a collapsed section node on the React Flow canvas expands it immediately
  $('#rf-graph-host')?.addEventListener('dblclick', (e) => {
    const rfNode = e.target.closest('.react-flow__node');
    const nodeId = rfNode?.dataset?.id;
    if (nodeId && nodeId.startsWith('sec_')) {
      const secId = nodeId.slice(4);
      activeExpandedSet().add(secId);
      state.rfFocusNeighborhood = false;
      const sec = state.rfLastProjection?.sections?.find((s) => s.id === secId);
      if (sec?.memberIds?.[0]) state.rfSelection = { kind: 'node', id: sec.memberIds[0] };
      renderReactFlowSubstrate();
    }
  });

  window.addEventListener('hashchange', () => {
    const hash = location.hash.replace('#', '');
    if (hash && hash !== state.view) setView(hash, { pushHash: false });
  });
}

/* ---------- Boot ---------- */
async function init() {
  loadSavedFromStorage();
  state.activeScenario = structuredClone(STARTERS.outbreak);
  setupTooltips();
  wireEvents();

  try {
    const [cso, resourceFork, evasion, network] = await Promise.all([
      fetchJsonWithFallback('cso-case.json'),
      fetchJsonWithFallback('resource-fork.json'),
      fetchJsonWithFallback('evasion-case.json'),
      fetchJsonWithFallback('case-network.json'),
    ]);
    state.data = { cso, resourceFork, evasion, network };
    state.substrate = buildSubstrateModel(network, cso, resourceFork);
  } catch (err) {
    const banner = $('#load-banner');
    banner.hidden = false;
    banner.textContent = `Could not load retained outbreak JSON files (${err.message}). Make sure you are serving public/waltzman/ over HTTP.`;
  }

  const initialHash = location.hash.replace('#', '');
  setView(initialHash || 'start', { pushHash: false });
}

document.addEventListener('DOMContentLoaded', init);
