# Cybernetic Influence V3

> **Active public Red-Team Coordination Lab (freeze lifted 2026-12-03).** The earlier 2026-11-19 freeze was lifted on
> 2026-12-03 after a direct kill-test showed stock Concordia without typed world records or deterministic gates
> degenerated into checklist roleplay. The live public workbench at <https://brianmills.dev/waltzman/> runs on this
> repository's `general_world_v2` substrate (`personal-vps` container `waltzman` + Cloudflare Worker `waltzman-retained-review`).
> See [.project-brain/now.md](.project-brain/now.md) for current status.


Cybernetic Influence is becoming a generalizable, reviewable simulator for
bounded socio-technical worlds. Concordia is the adopted simulation foundation;
the current Cybernetic Influence application is the capability-parity baseline
and a source of selected exact mechanisms, evidence projections, authoring,
analysis, and presentation features.

Wargaming, economic modeling, and organizational analysis are exemplar uses,
not separate product definitions. The system explores conditional pathways and
sensitivities under declared assumptions; it is not a prediction engine.

The current application and public Waltzman workbench remain useful retained
examples and capability evidence. They have not yet been migrated to the new
foundation and must not be mistaken for its general product architecture.

## Start here

- [Current goal](docs/GOAL.md) — replacement-first outcome and gate.
- [Simudyne replacement trial](docs/plans/039-simudyne-replacement-trial.md) — exact same-case acceptance protocol.
- [Roadmap](docs/ROADMAP.md) — current truth and implementation sequence.
- [Foundation decision: ADR-013](docs/adr/013-generalized-simulator-foundation.md)
  — accepted Concordia-first authority boundary.
- [Historical Concordia bounded design: Slice 27](docs/handoffs/027-foundation-implementation.md)
  — retained fallback design; paused by the replacement-first gate in ADR-017.
- [Retained MVP design: Slice 24](docs/plans/024-configurable-theory-analysis-mvp.md)
  — completed technical baseline with a separate stakeholder readout pending.
- [Post-MVP perturbation design: Slice 22](docs/plans/022-composite-agency-perturbation-assay.md)
  — completed scripted assay foundation and separately gated next packets.
- [Coordination dynamics experiment: Slice 27](docs/plans/027-coordination-dynamics-experiment.md)
  — four matched conditions, two retained exact replicates per condition, and
  evidence-reversible directional contrasts.
- [Architectural decisions](docs/adr/README.md) — binding ontology and runtime
  constraints.
- [Research basis](docs/research/001-from-minds-to-coordination.md) — what the
  Waltzman source does and does not support.
- [Historical archive](docs/archive/README.md) — completed plans and dated host
  evidence, preserved for recovery rather than normal execution.

## Run locally

`make install` needs these already present; it installs none of them:

- `make` itself — without it the first command below is just
  `make: command not found`;
- [`uv`](https://docs.astral.sh/uv/), which `make install` uses to create
  `.venv` and install the locked dependencies;
- Python 3.12 or newer (the floor `pyproject.toml` declares) on `PATH` as
  `python3`, since `make install` runs `uv venv --python python3`;
- Node 20.19+ or 22.12+ with npm — the floor the pinned Vite build declares.

```bash
make install
make check
make serve
```

Open <http://127.0.0.1:8620>.

Scripted reference runs are zero-cost. Live LLM execution requires the shared
`llm_client` integration and explicit live authorization; model availability,
reasoning options, and observed spend are shown by the running application.
Do not infer current route availability from historical documentation.

## What the application shows

The current application is the pre-migration parity baseline. It shows:

- a pre-run spatial topology and configured interaction-pathway map;
- a realized causal graph after retained events exist;
- concise and detailed causal narratives grounded in retained evidence;
- person, process, and execution-inert composite accounts;
- a retained five-condition composite-capability comparison with exact row,
  boundary, graph, narrative, measurement, and event step-down;
- a retained four-condition coordination experiment separating pressure,
  feedback adaptation, and authoritative validation, with two exact runs per
  condition; and
- scenario assumptions, exact mechanisms, and analyst-safe trace step-down.

For a private Mac development host, use the concise
[host runbook](docs/operations/mac-mini.md). It links dated deployment and
capacity records only when they are needed for diagnosis.

## Lineage

- `cybernetic_influence`: archived original research implementation.
- `cybernetic_influence_v2`: inactive retained source/evidence predecessor;
  unique branches still require disposition before it is archive-safe.
- this repository: the sole current product/runtime line, with no V2 imports.

The earlier repositories and archived V3 slices are hidden lineage sources,
not runtime dependencies, project-picker entries, or current instructions.

Code2 format entry (scoped to the public spend controls): [docs/index.md](docs/index.md).
