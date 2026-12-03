# State (2026-12-03)

Detail: `.project-brain/now.md`, `docs/ROADMAP.md` ("Current frontier"), and `docs/plans/039-simudyne-replacement-trial.md`. Short version:

- **Public Red-Team Coordination Lab** (`live`, `https://brianmills.dev/waltzman/`, PRs #60–#69):
  Freeze lifted on 2026-12-03 after the stock Concordia kill-test showed typed `general_world_v2` world records and
  deterministic gates are required for causal divergence. The single canonical 3-page UI (`1 · Start` → `2 · Simulation` → `3 · Compare`)
  serves both the retained 26-official Outbreak Study (CSO stabilization, Overt vs. Quieter verification, 4-branch
  custody fork) and live conversational authoring, execution, and counterfactual comparison on `openrouter/openai/gpt-6.1-sol`
  via `personal-vps` container `waltzman` and Cloudflare Worker `waltzman-retained-review`, bounded by `public_spend_controls`.
- **Simudyne replacement trial, Slice 39** (`closed: access failure`, 2026-11-19): no reply to the 2026-09-30 request to
  `support@simudyne.com`. Trial package retained in `replacement_trials/simudyne_regional_outbreak/`.
- **MVP & general substrate** (`satisfied technically`, stakeholder readout pending): `MVP-C0`–`C5` and `GEN-C0`/`C3`/`C4`
  satisfied on the public V2 path; next gate is Brian's and Rand Waltzman's real-user judgment (`MVP-C6`).
- **Companion routes** (`live`): `/waltzman` redirects (`308`) to `/waltzman/`; `/waltzman/review` serves the retained
  evidence review; `/waltzman/world-substrate/` serves the pinned World Substrate sidecar.
- **Documentation hygiene**: `AGENTS.md`, `README.md`, `docs/ROADMAP.md`, `.project-brain/now.md`, and this file are
  aligned on the 2026-12-03 freeze lift and local `make check` merge gate (`ship`).
