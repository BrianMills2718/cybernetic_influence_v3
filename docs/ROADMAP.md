---
doc_role: active_authority
authority: canonical
status: active
created: 2026-07-23
updated: 2026-12-03
supersedes: comparison-centered roadmap at 0c91c418377a47185e40456eef77a67686f1f6ac
---

# Generalizable Simulation System Roadmap

## Current frontier — public Red-Team Coordination Lab (2026-12-03)

> **2026-12-03: freeze lifted; public workbench live at <https://brianmills.dev/waltzman/>.** The earlier 2026-11-19
> freeze (adopted after Simudyne never replied to the 2026-09-30 access request in [plan 039](plans/039-simudyne-replacement-trial.md))
> was lifted on 2026-12-03 after a direct kill-test showed stock Concordia without typed world records or deterministic
> gates degenerated into verbose checklist roleplay (`671` calls, `$0.1745`, both branches undecided) whereas this
> repository's typed `general_world_v2` substrate produced clean causal divergence (`15` calls, `$0.21`). The unified
> 3-page Red-Team Coordination Lab (`1 · Start` → `2 · Simulation` → `3 · Compare`) is live on `openrouter/openai/gpt-6.1-sol`
> (backend `personal-vps/apps/waltzman`, Cloudflare Worker `waltzman-retained-review`). Next gate: real-user review
> from Brian and Rand Waltzman before starting another build cycle (see [.project-brain/now.md](../.project-brain/now.md)).

Until 2026-11-19 the rule here was: do not extend the generalized simulator until the off-the-shelf replacement test is complete. The plan below is kept as the record of that gate.

1. Trial **Simudyne Nexus + Agentic Simulation Lab Python SDK** on the retained regional-outbreak coordination experiment.
2. Require the external platform to own generic simulation lifecycle, experiment repetition, recording, and model lifecycle.
3. Preserve only case-specific model logic and domain-specific analysis locally.
4. If the trial passes, retire overlapping Cybernetic Influence infrastructure instead of migrating it.
5. If the trial fails, document the concrete blocker before resuming Concordia-first implementation.

[ADR-017](adr/017-replacement-first-simulation-platform.md) is binding for this gate. The detailed same-case review is [here](research/030-replacement-first-simulation-platform-review-2026-09-30.md).

Everything below remains historical/current-state evidence but does not override this gate.


## Outcome

For an analyst exploring a bounded socio-technical system, turn a described
world into a reviewable simulation configuration, run interacting LLM and
deterministic entities, and inspect:

- what happened under the declared assumptions;
- which actors, mechanisms, information flows, and constraints produced it;
- which alternative pathways or sensitivities deserve further exploration; and
- which retained evidence supports or limits every interpretation.

Delivery maturity is a private functional PoC. Capability ambition is an
advanced generalizable socio-technical simulator, not a predictive oracle or
production platform. Wargaming, economic modeling, and organizational analysis
are exemplar applications rather than separate product definitions.

The mature analyst workflow is:

```text
model a decision environment
  -> run controlled conditions
  -> compare directional changes
  -> diagnose candidate mechanisms
  -> test interventions and alternatives
```

Waltzman- and Levin-informed analyses are replaceable theory modules over that
general simulation and evidence system. Waltzman supplies the first substantial
experimental question; it does not define the simulator or make it an
operational influence detector.

The active contract is the [Generalizable Simulation System Goal](GOAL.md).
[Slice 26](plans/026-concordia-foundation-research.md) source research is
complete, and the product owner adopted **Candidate A — Concordia foundation**
in [ADR-013](adr/013-generalized-simulator-foundation.md). A current-source
revisit and disposable authentic Luna bridge/port probe reaffirmed that choice
on 2026-08-11 while making its remaining uncertainties explicit. The current
Cybernetic Influence product and retained runs are the parity baseline.

[Slice 28](plans/028-natural-language-general-simulation-demo.md) implemented
the first stakeholder-facing general path: discoverable natural-language
authoring, an editable semantic world proposal, compiler-generated execution
coverage, Concordia-owned live execution, strict checkpoints, and generic
replay in port and service-incident domains. Its authentic traces established
the execution seam while exposing one architectural regression: scenario,
run, analysis, and objective-assessment concerns were coupled in the new
`GeneralSimulationProposalV1` path.

[ADR-014](adr/014-separate-simulation-and-analysis-authority.md) corrects that
boundary. [Slice 29](plans/029-separate-simulation-run-analysis.md) has adopted
the split on the public V2 path: new drafts compile separate scenario and run
contracts, theory-neutral runs may complete without an analysis, and analytical
lenses attach afterward without simulation effects. Historical V1 readers and
execution branches remain. The selected relief-port vertical now also proves
declared dependency enforcement, progressive review, and an evidence-linked
Waltzman post-run lens; cross-domain semantic completeness and first-time
stakeholder comprehension remain open rather than being implied by that proof.
The current public candidate for that comprehension judgment is native draft
`draft_981bec08d29e` and retained run `run_702e57f9accc`: a six-step relief-port
replay whose exact bridge inspection commits, whose guarded cargo attempt fails
visibly, and whose detachable Waltzman lens leaves the simulation unchanged.

On 2026-09-09 the product owner tightened the stakeholder criterion around the
actual Waltzman outreach context. The demo must hook an expert on the
local-information-to-collective-coordination question within roughly 30 seconds
and have them typing a simulation request within roughly two minutes. Slice 37
is implemented: the retained flagship result and natural-language composer now form one
default first-screen journey. It explicitly reuses the existing public V2
authoring/run pipeline rather than rebuilding it inside World Substrate;
World Substrate supplies the next living-presentation target for retained runs.
Slice 38 is implemented on this line: `simulation-replay.v1` and the retained influence network now drive a living replay without changing execution.

The public host now has a bounded side-by-side publication seam: the existing
Cybernetic workbench remains the `/waltzman/` surface, while
`/waltzman/world-substrate/` serves a self-contained Living Scene artifact pinned
to an exact `BrianMills2718/world-substrate` revision and SHA-256. This repository
owns only that hosting/provenance seam; World Substrate remains the product and
presentation authority for the living-world artifact.

On 2026-09-13 the powered-off Mac Mini made the public request path unavailable.
ADR-015 moves the committed retained-evidence bundle and its World Substrate
sidecar to Cloudflare Static Assets at `https://brianmills.dev/waltzman/`.
This recovery restores inspectable retained cases and replay without an origin
fallback.

On 2026-09-15, ADR-016 restored live authoring and execution: the simulator runs
in Docker on Brian's personal netcup VPS with its run store on a durable disk,
the Cloudflare Worker proxies `/waltzman/api/*` to it through the tunnel, and the
OpenRouter Sol route is certified on that host. The public demo stays open with
no sign-in; spend is bounded by `public_spend_controls` (per-visitor hourly
limits, daily caps on live runs and authoring, the existing per-call budget and
call-count ceilings, and llm_client's monthly project budget). Deployment,
certification refresh, and backups live in `BrianMills2718/personal-vps`
`apps/waltzman/`.

## Repository Lineage Disposition

The repository lineage is `cybernetic_influence` ->
`cybernetic_influence_v2` -> this repository. The first repository is an
archived historical predecessor. Its declared archive exists on the desktop at
revision `42a4b3614eee9a741f88f4e349329b1a05cf0a20`; the laptop's clean duplicate
checkout is eligible for the reviewed archive procedure rather than continued
project navigation.

The V2 repository is an inactive retained source/evidence predecessor, not an
operational or capability authority. Fresh observation on 2026-08-31 found no
Project Graph consumers, no laptop process or listener, no Mac checkout or
service, and two deployed Mac services sourced from this V3 lineage. Its
preserved feature branch is 17 commits ahead of current V2 `main`: 16
substantive commits plus the 2026-08-31 merge that added the retained-lineage
notice. The 16 substantive commits have now been dispositioned; none requires a
new cherry-pick into V3:

| V2 commit | Disposition | Current custody |
| --- | --- | --- |
| `889dab0` | superseded | The provider-specific direct-OpenAI path is replaced by V3's shared `llm_client` boundary; the bounded sample remains historical evidence. |
| `5b3cd66` | accepted donor | The versioned decision-wire contracts entered V3's initial commit; the core file is byte-identical after the package rename. |
| `3b1c516` | recovery-only evidence | The completed Terra sample remains immutable run evidence on the preserved V2 branch and is not current route evidence. |
| `c187bfd` | recovery-only evidence | The report-model binding describes the retained sample; V3 owns current report contracts and evidence. |
| `2aa3df7` | historical plan | The scaffold-sensitivity plan records why the experiment was run; it owns no current sequencing. |
| `84faad6` | accepted donor | Closed cognition profiles entered V3's initial service-desk scenario. |
| `22c0e6c` | superseded | The zero-spend preview informed the experiment, while V3 owns the current preview/API surface. |
| `4e24930` | accepted donor | Source-recomputed fidelity logic entered V3's initial service-desk fidelity module. |
| `3fed1aa` | superseded | The V2 scaffold job owner is replaced by V3-native run persistence and API ownership. |
| `d0b50bd` | superseded | Safe source inspection is provided by V3's current run-store, presentation, and API boundaries. |
| `13f27e1` | recovery-only evidence | The scaffold audit remains historical evidence; the V2-specific inspection adapter was intentionally not migrated. |
| `e5e9ee7` | superseded | The V2 one-click workflow is replaced by V3's operator-first application. |
| `c2f267a` | accepted donor | The scaffold-specific medium-reasoning policy entered the V3 service-desk fixture. |
| `df736bf` | accepted donor | Positions-as-external-context behavior entered V3's initial service-desk scenario. |
| `4355994` | accepted design donor | V3 was initialized 33 minutes later with the causal core, active runtime, service-desk scenario, and a new operator-first surface; the old workbench was not copied wholesale. |
| `a7ebcfa` | partially accepted donor | Active-runtime model justification was reintroduced in V3 the same day; V2-only substrate, spike, and workbench call sites remain historical. |

The preserved branch is not a merge candidate. At `71d3aee`, `make check`
fails the neutral-core gate because `a7ebcfa` changed `harness.py` and
`llm_cognition.py` without recapturing the protected baseline; the native test
suite runs 769 tests with three failures and one skip, including that same
baseline drift and a stale trace-gate assertion. By contrast, the focused V3
causal-runtime, presentation, run-store, API, and public-workbench selection ran
116 tests with 114 passing; the two failures are unrelated static public
Waltzman copy assertions.

Repository recovery custody is complete. Every local V2 branch tip is contained
by a remote ref. The local stash `recovery-stranded-work-20260824` contains 57
untracked blobs, all byte-identical to the same paths on
`origin/recovery/stranded-work-20260824`. The substantive feature tip remains at
`origin/agent/direct-openai-terra-service-desk`. Project Meta Plan 252 then
archived the complete clean V2 checkout on 2026-09-01 at
`/home/brian/archive/cybernetic_influence_v2/20260831_222711/cybernetic_influence_v2`.
The archive receipt records HEAD `71d3aee0a3498da1b755c2ab75e72fb7ec713e21`
and the reviewed directory digest. V2 receives no new product work and is not a
normal project-picker entry.

This repository is the sole current product/runtime lineage. That authority is
also observed operationally: the Mac mini runs the private application and
public Waltzman service from V3 paths, and the Project Deck publishes the
Cybernetic Influence surfaces from those services.

Within this repository, labels such as "V1 path" and "public V2 path" name
internal contract or application generations. They do not by themselves refer
to the earlier repositories or prove that those repositories are active.

## Retained Baseline Outcome Probe

Starting input:

> Model a multinational partnership deciding whether and how to deploy a
> bio-surveillance capability while different communities and participants
> encounter different technical, sovereignty, safety, and transparency
> concerns.

User operation:

1. converse with the authoring assistant;
2. inspect and edit the compiled people, information, mechanisms, places,
   candidate boundary, collective goal, run termination, and assumptions;
3. approve the configuration;
4. play one live coordination simulation; and
5. inspect the story, maps, participant/boundary accounts, and two theoretical
   readouts.

Inspectable result:

- retained approved-scenario and run URLs;
- initial situation, concise trajectory, outcome, and completion reason;
- spatial topology, configured interaction pathways, and realized causal graph;
- separate Waltzman and Levin findings;
- method labels distinguishing exact, calculated, and LLM-coded findings; and
- evidence step-down through a retained run-evidence bundle.

Negative case: a draft that requests an unsupported behavior, references a
missing entity, connects incompatible interfaces, or lacks a candidate goal or
terminal condition remains visibly unapprovable. A failed analysis leaves the
completed simulation intact and visible.

Non-claim: the PoC does not establish predictive accuracy, empirical validity,
hostile attribution, consciousness, or a universal scalar measure.

This completed Cybernetic Influence workflow is the parity target, not the new
foundation. After parity, a materially different exemplar must reuse the same
Concordia authoring/execution seams before generalizability is claimed.

## Retained Baseline Workflow Architecture

The current Cybernetic Influence baseline distinguishes four specifications.
Migration should preserve their useful public separation while changing the
execution foundation:

```text
ScenarioSpec + RunSpec
        -> causal execution
        -> RunEvidenceBundle
        -> AnalysisSpec
        -> per-run Waltzman and Levin findings

ExperimentSpec + several retained runs
        -> post-MVP comparison, perturbation, or robustness analysis
```

### Scenario specification

Owns what is simulated:

- people, positions, descriptive dispositions, memories, and capabilities;
- information, sources, recipients, representations, channels, and timing;
- world objects, records, policies, incentives, software, and mechanisms;
- places and spatial topology;
- candidate analytical boundaries, collective goals, and constraints;
- decision procedures, feedback, schedules, and terminal conditions; and
- fidelity assumptions and known omissions.

Waltzman's heterogeneous, individualized, distributed, adaptive, and persistent
interactions are scenario expressiveness requirements. They are not themselves
per-run measurements.

### Run specification

Owns one execution's model, reasoning, horizon, budgets, timing options,
authorization, and checkpoint identity. It does not change the scenario's
meaning.

### Analysis specification

Owns versioned per-run constructs, operational definitions, required evidence,
method, aggregation, uncertainty, and limitations.

- The Waltzman module analyzes trust structure, perceived risk, and
  coordination readiness.
- The Levin module analyzes candidate boundary/goal, collective glue,
  boundary-scale activity, observed correction, persistence, adaptation, and
  scale-specific competence.

The modules share evidence but do not share conclusions or mutate execution.

### Experiment specification

Owns post-MVP conditions, perturbations, repetitions, matching rules, and
cross-run comparisons. It is explicitly outside the current MVP but is the
first missing product boundary after the architecture decision. Its first
representative vertical is:

- a matched ordinary-decision baseline;
- the existing fixed heterogeneous-pressure behavior as a control;
- heterogeneous influence sources that can adapt to local reactions while
  retaining a shared objective;
- the same pressure with one reviewed stabilization intervention;
- two deterministic lifecycle replicates per condition for the first mechanism
  proof, without treating them as an uncertainty estimate; and
- time-, subgroup-, and evidence-resolved comparison of trust structure,
  perceived risk, and coordination readiness.

The output is a candidate directional pattern under declared simulated
conditions, not evidence of hostile attribution or an operational detector.

## Current Truth

### Outcome progress

- The canonical configurable Waltzman–Levin workflow is technically observed
  through conversational authoring, approval, live execution, dual analysis,
  restart, and reopen.
- Closed scenario playback, conversational authoring for two short templates,
  and the fixed multi-episode coordination scenario are technically observed.
- The operator has repeatedly reviewed the private UI and accepted the current
  maps, live causal animation, authoring conversation, and multi-episode
  narrative as useful foundations.
- An audit of the retained canonical run found one invalid Levin goal
  classification plus incomplete configured-graph relationships and ambiguous
  terminal wording. The implementation repair and corrected provider-free
  retained readout are complete; stakeholder comprehension is the remaining
  MVP decision.

### Enabling progress

- Autonomous causal execution, exact mechanisms, information lineage, positive
  modeled time, replay, pause/resume, and retained narratives are implemented.
- Spatial topology, configured pathways, realized causal graphs, and
  execution-inert analytical boundaries are implemented.
- The authoring workflow supports revision, direct person editing, approval,
  compiled previews, and live/reference execution for two templates.
- The fixed coordination scenario supports five LLM people, recurring meetings,
  exact decision mechanisms, typed boundary activity, and Waltzman-inspired
  measurement.
- Coordination product launch is live-agent only. Scripted person policies are
  retained solely as explicitly enabled internal verification fixtures;
  historical scripted runs remain readable.
- Accepted live Terra/medium baseline, pressure, and stabilization trajectories
  remain retained evidence; see [Mac operations](operations/mac-mini.md).
- Comparison schema version 2 and its zero-cost six-run fixture remain working
  post-MVP infrastructure.
- Authored draft `draft_019c16228a62` and live run
  `run_e1a91d0a47e1` provide the canonical Packet 24C evidence. The live run
  retained 46 participant calls, 45 narrator calls, the exact outcome
  `no_decision_by_horizon`, and separate Waltzman and Levin readouts.
- Corrected draft `draft_6fbb279df69b` and zero-call reference run
  `run_eded0f70b15f` provide Packet 24D evidence. The run ended
  `scope_reduced`; both theory modules are available; the Levin goal result is
  calculated from retained configuration, terminal state, and completion
  evidence; the preview has 51 causal and 3 analytical-only nodes with no
  unexplained isolation.
- Approved draft `draft_760f90419937` and live run `run_2250cbb74f44` provide
  Packet 24E stakeholder-demo evidence. All five people were live LLM agents;
  the run retained 51 participant calls, 46 narrator calls, daily meetings on
  modeled days 0 through 3, `no_decision_by_horizon`, and both theory readouts
  bound to one evidence bundle.
- The Packet 24E audit narrowed the Waltzman claim: the corrected surface is a
  single-run measurement instrument. It exposes the exact outcome and event
  chronology and explicitly does not claim adaptive influence, a directional
  invariant, causal influence, attribution, or proportionality.
- Slice 27 now supplies the first provider-free `ExperimentSpec` vertical: four
  ordered conditions, two retained runs per condition, concrete feedback into
  adaptive source processes, one authoritative-validation intervention, three
  cross-condition contrasts, strict complete-matrix reopening, and UI
  step-down to either exact run. The observed scripted batch produced full
  deployment in baseline, no decision under both pressure variants, and reduced
  scope with validation. Adaptation changed retained source messages but did
  not change the selected exact metrics in this batch; that null contrast is
  retained rather than promoted to an invariant.
- The Waltzman-facing twelve-agent outbreak probe now retains two authentic
  baseline/pressure pairs and one matched stabilization replay. Both baselines
  ended 12-support with approval. The pressure runs ended 5-conditional/7-defer
  and 12-defer with no approval and twelve resource requests. Replaying the same
  two capacity developments with a verified allocation package ended
  11-support/1-conditional and restored approval. All five trajectories used
  `codex/gpt-5.6-luna` at medium reasoning with 36 completed calls each and no
  observed cost. These are candidate-mechanism demonstrations, not effect
  estimates or invariants.
- A 2026-08-05 audit found that participant system prompts in those outbreak
  runs disclosed the condition identifier before round one. They remain useful
  product artifacts but no longer support matched-condition inference. The
  corrected deployment and clean condition-blind replacement are now complete:
  `run_8924342b56ce`, `run_946a10a820fc`, and `run_05acbaea1137` produced
  baseline approval, pressure non-approval, and restored approval respectively.
  The exact run-scoped public comparison excludes incompatible historical rows.
- The retained 26-agent cross-border compact experiment
  `outbreak_resource_forks_20260810214211` supplies the current
  stakeholder-facing case. One execution reached a shared checkpoint
  (`390dd408…`, 56 model calls, 23 conditional and 3 defer) and continued four
  ways under an identical world, agent set, memory, prompt, model, and coalition
  gate, varying only the arriving resource package: none, two verified, six
  verified, and six claimed-but-contradicted. All four continuations ended
  `no_joint_response` with zero support positions. The informative contrast is
  compositional rather than terminal: the named top risk moves from capacity
  (24 of 26 with no package) to a mixed evidence-quality, sovereignty, and
  legitimacy profile with the complete package (capacity 9, evidence quality 9,
  sovereignty 5), and requested next steps move from resources (14 to 3) to
  safeguards (0 to 12). The contradicted false-claim branch returns to the
  no-package profile exactly. 160 total model calls on `codex/gpt-5.6-luna` at
  medium reasoning, observed cost $0. This is a candidate mechanism about
  layered constraint structure, not an effect estimate. It was produced by
  `scripts/probe_outbreak_resource_forks.py` and published through
  `scripts/build_resource_fork_public.py` as static evidence; the product's own
  `ExperimentSpec` authority cannot yet express a checkpoint fork.

### Process progress

- The previous goal incorrectly made a strict repeated comparison the MVP
  completion boundary and placed Levin-relevant output after the MVP.
- On 2026-07-30 the operator replaced that target. The old goal is superseded;
  its completed work is retained rather than replayed.

## Capability Map

| ID | Capability | Dependency | State | Satisfaction gate |
|---|---|---|---|---|
| `MVP-C0` | Existing causal execution, evidence, maps, narrative, pause/resume | hard | satisfied | Preserve regression behavior |
| `MVP-C1` | Conversational multi-episode coordination `ScenarioSpec` | hard | satisfied | One reviewed draft compiles to the existing coordination runtime without hand-editing Python |
| `MVP-C2` | Explicit `RunSpec` and `AnalysisSpec` snapshot bound to the approved scenario | hard | satisfied | Preview and retained run expose all three identities and digests |
| `MVP-C3` | Theory-neutral `RunEvidenceBundle` | hard | satisfied | Bundle includes configuration, state/events, information lineage, participant evidence, boundary activity, and completion evidence with reference validation |
| `MVP-C4` | Waltzman per-run module over the evidence bundle | hard | satisfied | Existing exact/coded measures consume the common bundle and render with method/provenance |
| `MVP-C5` | Levin per-run module over the evidence bundle | hard | satisfied | Candidate goal/boundary, glue, activity, correction, persistence, adaptation, and limits render without an aggregate executor or scalar |
| `MVP-C6` | One integrated private review flow | evidence | technical execution passed; stakeholder judgment pending | Analyst authors, approves, runs, understands, and disputes the canonical example without raw JSON |
| `POST-C1` | `ExperimentSpec` and matched decision-environment experiment | hard after foundation decision | provider-free mechanism proof technically satisfied; stakeholder readout pending | Baseline, fixed pressure, adaptive pressure, and authoritative validation have two retained runs each, cross-condition contrasts, time/subgroup measures, and exact evidence step-down |
| `POST-C2` | Perturbation, robustness, and persuadability assays | optional | Packets 22A0–22A2 technically satisfied; stakeholder readout pending | Five matched provider-free rows distinguish concrete pathways and step down through one comparison UI to exact retained evidence |
| `GEN-C0` | Concordia owns one general world-transition vertical end to end | hard | satisfied by Slice 28 | Port and service worlds compile from domain-neutral contracts, execute authentic Luna actors and adjudicators, restore strictly, and prove the old runtime did not execute |
| `GEN-C1` | Current Cybernetic Influence capability parity on Concordia | hard | substantially satisfied on the public V2 path; stakeholder comprehension and broader-domain proof remain | Authoring, execution, retention, replay, maps, narration, and analyses are inspectably equivalent, and consequential generated constraints have declared enforcement coverage |
| `GEN-C2` | Cross-domain generalization | evidence | representative port/service seam observed; broader claim deferred | One materially different exemplar reuses the same seams without generated code or a scenario-specific runtime |
| `GEN-C3` | Scenario, run, analysis, and experiment authority are separated | hard | satisfied for public V2 writes and execution; historical V1 retirement is partial | One authentic run has analysis-free actor/adjudicator inputs and theory-neutral evidence; post-run analysis attachment changes no simulation call, context, revision, or evidence digest |
| `GEN-C4` | Generated configurations are causally closed over declared consequential dependencies | hard | satisfied for the selected relief-port vertical; cross-domain semantic completeness remains fallible | Every declared material resource, authorization, topology, and prerequisite is mapped to an exact authority, an explicitly coarse authority, or a visible unsupported result; generated revisions receive a separate dependency review without treating it as proof of universal completeness |
| `GEN-C5` | Review is progressively editable without hiding the complete contract | evidence | satisfied on the public V2 path; external stakeholder judgment remains part of `MVP-C6` | A first-time analyst can move through World, People, Information, Processes, Run, and optional Analysis as distinct editable sections, inspect the generated graph, approve, run, and replay without scanning the full contract at once |

The only open MVP boundary is the stakeholder judgment portion of `MVP-C6`.
Packet 24E supplies the candidate surface for that judgment; it does not mark
the judgment passed on the operator's behalf.

## Shortest Critical Path

There are five explicit tracks rather than one blended implementation queue:

1. **Generated-configuration causal closure — selected vertical satisfied.**
   Exact transport contracts now enforce generic typed prerequisites, and the
   trusted runtime injects compiled guards when an actor selects a transport.
   A separate semantic review can repair omitted prerequisites before approval.
   Authentic draft `draft_981bec08d29e` compiled the current relief-port world;
   authentic run `run_702e57f9accc` committed the scoped bridge inspection and
   rejected the later cargo attempt because three exact guards were unmet.
   Cargo and fuel remained unchanged. This remains a selected-vertical result:
   the semantic reviewer can miss unstated dependencies and must not be
   presented as a universal correctness proof.
2. **Progressive editing — selected V2 path satisfied.** The generated draft
   now opens into World, People, Information, Processes, Run, and optional
   Analysis sections. Each section exposes only its relevant direct editor;
   the generated graph, one-click approval/run action, model revision prompt,
   and complete typed contract remain available. External stakeholder
   comprehension remains the `MVP-C6` judgment boundary rather than another
   implementation prerequisite.
3. **Waltzman analysis depth — selected V2 path satisfied.** The deterministic
   post-run lens now derives information exposure, source-reliance proxies,
   expressed concern domains, shared action dependencies, and
   coordination-readiness trajectories from retained typed evidence. It reports
   operational definitions, record references, uncertainty, and limitations;
   it does not add a trust score, call another model, or affect execution. The
   public projection now distinguishes rejected proposals from committed world
   operations in both the replay and readiness trajectory.
4. **V1 retirement — bounded cleanup after V2 stability.** Preserve immutable
   historical artifacts and their reader, but remove or quarantine remaining
   V1 new-execution branches once the public V2 consumer checks pass. One
   concrete symptom, diagnosed 2026-08-25: the replay scene builder derives an
   event scene's visible nodes and edges from `transitions[].transaction.
   operations` and `operation_attributions`, and runs created through the V1
   `reviewed-coordination-drafts` scripted path retain no `transitions` at all.
   Every such event scene renders one node, no edges, and "No change
   committed.", with all edges appearing only in the final outcome scene, which
   is why `test_reviewed_coordination_example_runs_reopens_and_isolates_
   analysis_corruption` was red. Public V2 runs are unaffected: retained
   `run_012aa6971e69` and `run_702e57f9accc` both populate `visible_edge_ids`
   on event scenes on the live deployment.

   **Corrected 2026-09-06.** Missing `transitions` was not what emptied
   `visible_edge_ids`. The scene builder expanded a moment into its mechanism
   neighbours from its *contract* nodes only, so a node that reached the scene
   through `changed_node_ids` or as a participant pulled in no neighbours, and
   `induced_edge_ids` — which requires both endpoints visible — had nothing to
   match. Seeding that expansion from every node the moment touched puts edges
   back on the coordination example's event scenes without changing V1
   retention, and the test is green. What does remain attributable to the
   absent `transitions` is narrower: at least one event scene still resolves to
   zero visible nodes and renders an empty canvas, and the "No change
   committed." facts are unchanged. The V1 retirement above is still the fix
   for that remainder, which is now a residual scene rather than every scene.
5. **Stakeholder readout — separate retained MVP boundary.** The operator
   selected the 26-agent resource-fork case on 2026-08-19 and **replaced it on
   2026-08-23** with the CSO stabilization run `run_5010214f2466` (Slice 31),
   now rendered at `?view=case` as a seven-step walkthrough ending in the
   threshold-managed evasion pair (Slice 33). The fork case remains retained
   evidence and is no longer the nominated demo. Review `?view=case` and decide
   whether its world, three rounds, detect/diagnose/stabilize cell, evasion
   contrast, evidence, and limitations are understandable without raw JSON.
   Retained public run `run_702e57f9accc` remains available as the general
   V2 parity exemplar for the same judgment about the authoring path. Neither
   judgment establishes cross-domain generality or decides the generalized
   product architecture.

Detailed MVP implementation authority:
[Slice 24](plans/024-configurable-theory-analysis-mvp.md).

In parallel, the operator separately authorized the provider-free execution
vertical of [Slice 22](plans/022-composite-agency-perturbation-assay.md).
Packets 22A0–22A2 now define the strict assay contracts, compile and execute the
five scripted rows, calculate evidence-reversible vectors, retain the results,
and present one matched comparison with exact run and boundary step-down. This
does not authorize live repetitions, scalar agency scores, or causal/predictive
claims.

The operator also authorized
[Slice 27](plans/027-coordination-dynamics-experiment.md) as a reversible
post-MVP mechanism proof. It does not authorize live repetitions, empirical
calibration, causal attribution, or operational detection.

## Artifact Dispositions

| Artifact | Disposition | Reason |
|---|---|---|
| [Goal](GOAL.md) | update/active | Owns the generalized product outcome and retained parity baseline |
| This roadmap | update/active | Owns current direction and first missing boundary |
| [Slice 17](archive/plans/017-conversational-scenario-authoring.md) | reuse unchanged | Completed authoring foundation |
| [Slice 21](archive/plans/021-coordination-environment-assay.md) | completed foundation; 21C post-MVP | Runtime and per-run Waltzman work are reused; paid comparison is not active |
| [Slice 22](plans/022-composite-agency-perturbation-assay.md) | Packets 22A0–22A2 implemented; the assay was inert from 2026-08-03 to 2026-08-25 and is repaired by [Slice 35](plans/035-restore-the-perturbation-assay-timeline.md); stakeholder readout still pending | Five zero-cost scripted rows, retained exact readouts, and one comparison/step-down UI exist, and live repetitions remain unauthorized. `54394e0` compressed the shared coordination scenario for demo pacing (`MEETING_DAYS` `(0, 3, 6, 9)`→`(0, 1, 2, 3)`, `DECISION_DEADLINE_DAY` 10→4). The assay expressed its own timing as absolute day counts against the 10-day world, so `PERTURBATION_APPLICATION_TIME` became exactly the deadline: every perturbation landed after the last meeting, the control ended `no_decision_by_horizon` at minute 5768, and four of the five rows were indistinguishable. Slice 35 derives the assay's timing from the scenario's meeting cadence instead; the five rows now separate (control `deploy_on_time`, `route_interruption` with a measured recovery and a non-empty `alternate_routes_used`, `external_risk` with a measured recovery, `feedback_interruption` failing on a named `unresolved_risk_load`). Readouts retained before 2026-08-25 were produced under a different world and are not comparable to post-repair rows |
| [Slice 24](plans/024-configurable-theory-analysis-mvp.md) | active MVP authority | Owns the separate MVP acceptance contract and M7 boundary |
| [Slice 25](plans/025-typed-component-composition.md) | 25A–25C retained; 25D paused | Useful local composition evidence, but not authority for choosing the generalized product foundation |
| [Slice 26](plans/026-concordia-foundation-research.md) | research complete; owner disposition recorded | Source audit remains valid; owner revised the invariant premise and selected Candidate A |
| [ADR 013](adr/013-generalized-simulator-foundation.md) | accepted | Concordia owns the simulation foundation; selected CI capabilities migrate as components/projections |
| [Foundation Slice 27](handoffs/027-foundation-implementation.md) | implemented through Slice 28 | General bridge/port vertical exercises the adopted world-transition seam without the old runtime as hidden executor |
| [Slice 28](plans/028-natural-language-general-simulation-demo.md) | implemented foundation; superseded in part | General authoring, Concordia execution, evidence, graphs, and replay are retained; its monolithic proposal is replaced by Slice 29 |
| [ADR 014](adr/014-separate-simulation-and-analysis-authority.md) | accepted | Causal execution receives only scenario/run contracts; analysis is a separately attachable read-only authority |
| [Slice 29](plans/029-separate-simulation-run-analysis.md) | implemented selected path; follow-up active | V2 contracts, public adoption, and authentic isolation proof are complete; V1 retirement, progressive editing, causal-closure verification, and deeper analysis remain explicit follow-up boundaries |
| [Slice 30](plans/030-unified-frontend-experimentation-and-levin-analysis.md) | Designs A and B implemented and deployed; Design C blocked, pause/resume named-not-specified | RunSpec-level experimentation (`POST /api/authoring/drafts/{draft_id}/experiments`) and a genuine V2 Levin analysis profile (deployed to `public/waltzman/`, verified live) close two gaps found auditing `web/` against `public/waltzman/`; graph-projection/boundary-collapse and pause/resume are explicitly blocked, not silently dropped |
| [Slice 31](plans/031-cso-stabilization-flagship.md) | implemented; supersedes the resource-fork demo selection | The CSO stabilization run `run_5010214f2466` replaced the four-way resource fork as the stakeholder-facing flagship on 2026-08-23 after two independent reviews; the fork case remains retained evidence, not the nominated demo |
| [Slice 32](plans/032-authoring-route-stays-certified.md) | implemented and installed | `scripts/refresh_authoring_certification.py` re-certifies, installs the ids into the service plist and restarts, on a nightly 03:30 launchd job; it closes the manual step that repeatedly took the public Create surface dark |
| [Slice 33](plans/033-evasion-space-case.md) | implemented as one bounded pair; original no-detection endpoint failed; calibration follow-up deferred | Run `run_76dae6d4a9a7` (`threshold_managed_evasion`) keeps the coalition, source roles and detection cell fixed while changing the source expression policy. The shaped arm was detected, but read less severely and with a different mechanism: `degrading`/`process_delay` instead of `blocked`/`incompatible_requirements`, despite reaching 0 outright support at its worst round versus 6 in the overt arm. This is under-classification/misdiagnosis evidence for this authored pair, not a detector miss or proof of equal pressure dose. Benign controls and an explicit sensitivity/false-positive calibration remain deferred |
| [Slice 34](plans/034-demo-quality-system.md) | implemented and running nightly | A claims-versus-evidence check fails the deploy when the page states something the retained runs do not support; the 04:15 launchd audit runs it with asset resolution, control visibility and certification margin, and writes the verdict into the served page. No model calls |
| [Slice 35](plans/035-restore-the-perturbation-assay-timeline.md) | implemented 2026-08-25 | The perturbation assay derives `PERTURBATION_APPLICATION_TIME` and `VERIFICATION_FEEDBACK_DELAY` from the scenario's meeting cadence rather than absolute day counts, so re-pacing the demo world re-paces the assay coherently instead of silently making it inert. Both constants are private to `experiments/composite_agency.py`; the demo, the public V2 path, and the scenario's typed contracts are untouched |
| [Slice 36](plans/036-human-project-picker-pilot.md) | active; functional workspace and automatic claim lifecycle proven | Project-local membership, Project Graph validation, generated workspace consumption, and the in-VS Code Quick Pick are the bounded pilot. The workspace always contains V3 as Current Product and `llm_client` as Shared Infrastructure; an exact-session claim substitutes only the member path and sanctioned closeout restores it. V1/V2 remain archived hidden reference-only lineage. Brian has opened the project through the installed picker; the remaining acceptance evidence is regeneration and exact inspection of the merged two-folder workspace. |
| [Slice 40](plans/040-system-model.md) | implemented 2026-10-08 | [System model](model/ODD.md): every kind of thing an author can declare with its defining class, every stored record with the code that writes it, and what each view shows ([view coverage](model/VIEW_COVERAGE.md), 16 gaps). `tests/test_system_model.py` parses the code and fails on drift. Documentation and test only; adds no simulator capability |
| [Experiment Slice 27](plans/027-coordination-dynamics-experiment.md) | provider-free mechanism proof technically complete; stakeholder readout pending | Four conditions and eight ordinary retained runs isolate pressure presence, adaptation, and authoritative validation with evidence step-down |
| [ADR 006](adr/006-boundaries-are-derived-coarse-grainings.md) | keep | Organizations remain execution-inert analytical views |
| [ADR 012](adr/012-decision-environment-measures-are-derived.md) | amend | Generalizes measurement input from trace-centric evidence to a run-evidence bundle |
| [Waltzman source note](research/001-from-minds-to-coordination.md) | amend | Separates scenario inputs, per-run measurements, and experiments |
| [Coordination lab note](WALTZMAN_COORDINATION_LAB_NOTE.md) and [outreach draft](WALTZMAN_OUTREACH_DRAFT.md) | update/active | Rewritten 2026-08-19 around the selected 26-agent resource-fork case; the earlier source-pressure quartet is retained below as prior evidence |

Historical commits, runs, traces, comparison artifacts, and operations records
remain evidence. They do not own current direction.

## Binding and retained design decisions

ADR-013 governs the new foundation. Earlier ADRs remain binding for the
retained baseline and become migration requirements only where the modeled
question or a parity contract explicitly selects their distinction; they do
not silently recreate the old runtime as a universal invariant set.

- [ADR 006](adr/006-boundaries-are-derived-coarse-grainings.md): retained
  organizational analyses use reversible boundaries rather than hidden
  executors; a future aggregate actor requires an explicit component contract.
- [ADR 008](adr/008-separate-spatial-topology-from-routing-and-permission.md):
  spatial adjacency is not communication, capability, or authorization.
- [ADR 010](adr/010-autonomous-multirate-process-time.md): retain independent
  modeled timescales where the scenario question requires multirate behavior.
- [ADR 011](adr/011-declared-representation-depth.md): representation depth is
  explicit, question-relative, and replaceable.
- [ADR 012](adr/012-decision-environment-measures-are-derived.md): theoretical
  measurements are derived analyst views and never hidden causal state.

- [ADR 013](adr/013-generalized-simulator-foundation.md): Concordia owns the
  generalized simulation foundation. Exact typed state and evidence are
  selective components/projections, not a second foundational runtime.

## Planning Frontier

- `MVP-C1` through `MVP-C5` are satisfied on retained canonical evidence.
- `MVP-C6` has passed technical execution on the corrected retained run; only
  stakeholder comprehensibility remains unobserved.
- Provider-backed execution is operationally conditional on a certified route
  with available capacity. Reference execution remains available and meaningful.
- The Packet-22A0 contract foundation, Packet-22A1 five-row scripted
  execution/readout, and Packet-22A2 analyst comparison are technically
  satisfied. Stakeholder comprehension is unobserved; live repetitions,
  robustness claims, attribution, calibration, and prediction remain deferred.
  Evasion is no longer wholly deferred: Slice 33 retains one bounded
  threshold-managed under-classification pair. Its original no-detection
  endpoint failed; detector calibration against benign controls and the
  remaining section-7 dimensions stay deferred.
- Slice 27's eight-run provider-free experiment and strict retained readout are
  technically observed. The adaptation contrast is flat on the selected exact
  metrics in the reference batch even though adaptive follow-up events are
  retained; broader adaptive semantics and stochastic/live repetitions remain
  separate future decisions.
- Slice 25 Packets 25A–25C prove a bounded local registry, composition receipt,
  mixed scenario, and authoring path. They do not prove that the current
  runtime is the optimal generalized foundation.
- Slice 26A–26D are complete. Its Candidate C recommendation was conditional on
  preserving every existing CI invariant. The owner clarified the broader,
  exploratory general-simulation goal and adopted Candidate A. The source audit
  remains evidence; the product tradeoff changed.
- `GEN-C0` is satisfied by the Slice 28 production path and authentic traces.
  `GEN-C3` is satisfied for public V2 writes and execution, with historical V1
  retirement still partial. `GEN-C4` is satisfied for the selected relief-port
  vertical through declared exact/coarse/unsupported enforcement and semantic
  review, without claiming universal completeness. `GEN-C2` retains one
  representative cross-domain proof; broader generality and first-time
  stakeholder comprehension remain open.

## Continue, Reset, Scale, Stop

- **Decision:** reset the foundation to Concordia while retaining the current
  product as parity evidence. Retain useful CI mechanisms and surfaces; replace
  its foundational runtime authority; clear the obsolete Candidate C handoff.
- **Continue:** use the retained CSO stabilization run `run_5010214f2466`
  with its `threshold_managed_evasion` counterpart `run_76dae6d4a9a7`
  (rendered at `?view=case`) as the stable stakeholder-facing demo, selected by
  the operator on 2026-08-23 in place of the 26-agent resource-fork case
  (`outbreak_resource_forks_20260810214211`), which remains retained evidence.
  The retained relief-port run `run_702e57f9accc` remains the parity exemplar
  for the general author→review→run→replay path and its post-run Waltzman
  attachment, but it is no longer the nominated demo. The remaining decision on
  the flagship case is usefulness, not first execution or defect discovery.
- **Reset:** at the earliest of roughly 45 minutes, two consecutive non-outcome
  increments, or user concern about pace, compare the current path with the most
  valuable reversible next move. Reset immediately if configuration requires
  arbitrary generated mechanism code or a second runtime.
- **Scale:** do not proceed beyond the retained scripted Packet-22A2 comparison
  into live repetitions without the required human readout and separate
  selection of Packet 22B.
- **Stop:** if the resulting analysis cannot distinguish scenario inputs from
  derived findings, or aggregate findings cannot step down to retained evidence.

## Deferred options

After the provider-free mechanism proof, decide whether its flat adaptation
contrast justifies richer recipient response semantics before any live or
stochastic repetition. Later options remain conditional rather than automatic:

- Waltzman's candidate directional invariants; calibration of the retained
  threshold-managed pair against benign controls and independently defined
  coordination impairment; and the evasion dimensions beyond Slice 33 —
  temporal fragmentation, segmented targeting, oscillation, and variable
  switching;
- Levin-style perturbation, member replacement, recovery, robustness, and
  persuadability assays;
- additional component and scenario families beyond the required
  generalization exemplar;
- empirical calibration, attribution, operational detection, and predictive
  evaluation only when representative real-world evidence exists; and
- production or public deployment.
