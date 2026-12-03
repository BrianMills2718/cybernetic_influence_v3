# Now (2026-12-03)

**Stopped at:** Live Red-Team Coordination Lab deployed and verified end-to-end at `https://brianmills.dev/waltzman/` on `openrouter/openai/gpt-6.1-sol`.

**Current state:**
- `public/waltzman/{index.html,styles.css,app.js}` is the single canonical 3-page Red-Team Coordination Lab (`1 · Start` → `2 · Simulation` → `3 · Compare`):
  - **1 · Start**: ChatGPT-style conversational scenario builder wired to `POST /api/authoring/drafts/{id}/messages` (`mode: "discuss"` for fast multi-turn clarification + `mode: "configure"` on explicit **Build simulation →** click), dynamic Model and Thinking-level selectors from `/api/config`, instant Outbreak Study entry, live starter prompts, and completed live server runs from `/api/runs`.
  - **2 · Simulation**: Readable 4-Card Setup Brief (`1 Decision & Schedule`, `2 Actors & Local Context`, `3 World Records & Channels`, `4 Enforced Invariants & Assumptions`) with inline progressive disclosure inside every card (verbatim prompts, all 26 individual officials or compiled 8-dimension behavioral profiles, 6 custody commitments or withheld hidden world records, CSO observer payloads, non-claims), followed on the same page by the 3 verified Outbreak findings, 4 national fault-line quotes, inline controlled experiments (Overt vs. Quieter Verification & 4-Branch Custody Fork), Interactive Visual Stage (`Flow Stage` + `Causal Architecture`), and live counterfactual runner.
  - **3 · Compare**: Side-by-side Baseline vs. Counterfactual outcomes, dot/shift legends, custody audit tables, and observer/actor reasoning diffs.
- **Stock Concordia kill-test verdict (2026-12-02):** A 6-step baseline + fork run (`671` calls, `$0.1745` measured on `openrouter/openai/gpt-6-luna`) showed stock Concordia without typed world records or deterministic gates degenerated into procedural checklist roleplay where both branches ended undecided and the red-team role failed to adapt adversarially. By contrast, `cybernetic_influence_v3`'s typed `general_world_v2` substrate compiled hidden state and invariants cleanly and produced real causal divergence (`hold` vs. `raise_to_precautionary_readiness`) in `15` calls (`$0.21` per run).
- **Production deployment:** Cloudflare Worker `waltzman-retained-review` (`brianmills.dev/waltzman` 308 redirect + `brianmills.dev/waltzman/*`) backed by `personal-vps` container `waltzman` (`scripts/certify_codex_luna.py` fixed with per-run UTC `trace_id`s, `waltzman-cert.timer` active; saved `general_world_v2` runs preserve `authoring.draft_id`).

**Next step:** Get Brian's and Rand Waltzman's real-user feedback on `https://brianmills.dev/waltzman/` before starting any further platform work.

**Rule for every agent:** read this file first. When your change moves where the project stands, update `now.md` (and `state.md` if needed) in the same pull request. `python3 ~/code/agentic-engineering-system-canonical/scripts/hive/brain_fresh.py .` exits 1 when this brain is stale.
