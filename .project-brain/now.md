# Now (2026-12-02)

**Stopped at:** Brian lifted the 2026-11-26 freeze on 2026-12-02 ("yes you can
remove any blockers that are stoping us") after a live quality gate on
`openrouter/openai/gpt-6.1-sol` confirmed `general_world_v2` compiles typed
world records, hidden state, and enforced invariants from plain English and
produces real counterfactual divergence (`$0.72` measured end-to-end across
authoring + baseline + counterfactual edit + counterfactual run).

**Current state:**
- `public/waltzman/{index.html,styles.css,app.js}` is the single canonical
  4-page Red-Team Coordination Lab (Start → Setup → Exercise → Compare) with
  ablated 2-tab visualization (`Flow Stage` + `Causal Architecture`, plus
  optional `Engine plumbing (40 raw)` toggle), wired directly to
  `/api/authoring/*` and `/api/runs/*` alongside instant retained outbreak
  evidence.
- Deployed to `https://brianmills.dev/waltzman/` via
  `~/code2/personal-vps/apps/waltzman/deploy.sh` +
  `refresh-certification.sh --force` (advertising `openrouter/openai/gpt-6.1-sol`).

**Next step:** Get Brian's and Rand Waltzman's real-user feedback on the live
tool at `https://brianmills.dev/waltzman/` before starting any further platform
work.

**Rule for every agent:** read this file first. When your change moves where
the project stands, update `now.md` (and `state.md` if needed) in the same pull
request. `python3 ~/code/agentic-engineering-system-canonical/scripts/hive/brain_fresh.py .`
exits 1 when this brain is stale.
