"""Focused contracts for the executable public coordination workbench."""

from html.parser import HTMLParser
import json
from pathlib import Path
import plistlib
from typing import cast

from fastapi.testclient import TestClient

from cybernetic_influence.api import create_app


ROOT = Path(__file__).resolve().parents[1]
PUBLIC_ROOT = ROOT / "public" / "waltzman"
PAGE = PUBLIC_ROOT / "index.html"
DATA = PUBLIC_ROOT / "data.json"
SCRIPT = PUBLIC_ROOT / "app.js"
STYLE = PUBLIC_ROOT / "styles.css"
PUBLIC_GRAPH_SCRIPT = PUBLIC_ROOT / "graph-canvas.js"
PUBLIC_GRAPH_STYLE = PUBLIC_ROOT / "graph-canvas.css"
CANONICAL_GRAPH_SCRIPT = ROOT / "web" / "graph-canvas.js"
CANONICAL_GRAPH_STYLE = ROOT / "web" / "graph-canvas.css"
REVIEW_PAGE = PUBLIC_ROOT / "review.html"
REVIEW_STYLE = PUBLIC_ROOT / "review.css"
REVIEW_TRACE = PUBLIC_ROOT / "simulation-trace.md"
AUTONOMOUS_PROBE = PUBLIC_ROOT / "autonomous-probe.json"
RESOURCE_FORK = PUBLIC_ROOT / "resource-fork.json"
CASE_NETWORK = PUBLIC_ROOT / "case-network.json"
PLIST = ROOT / "deploy" / "com.cybernetic-influence.waltzman-public.plist"

RUN_IDS = {
    "run_593ca1c425f2",
    "run_0b5e20260805",
    "run_c688aa8121fe",
    "run_7eae20260805",
    "run_ca9a20260805",
}


class _PageShape(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.h1_count = 0
        self.element_ids: set[str] = set()
        self.stylesheets: list[str] = []
        self.scripts: list[str] = []

    def handle_starttag(
        self, tag: str, attrs: list[tuple[str, str | None]]
    ) -> None:
        attributes = dict(attrs)
        if tag == "h1":
            self.h1_count += 1
        if element_id := attributes.get("id"):
            self.element_ids.add(element_id)
        if tag == "link" and attributes.get("rel") == "stylesheet":
            self.stylesheets.append(attributes.get("href") or "")
        if tag == "script":
            self.scripts.append(attributes.get("src") or "")


def test_public_3page_workflow_and_conversational_authoring_contract() -> None:
    page = PAGE.read_text(encoding="utf-8")
    script = SCRIPT.read_text(encoding="utf-8")
    shape = _PageShape()
    shape.feed(page)

    assert {
        "view-build",
        "view-simulation",
        "view-compare",
        "start-form",
        "start-prompt",
        "chat-send-btn",
        "start-build-btn",
        "chat-reset-btn",
        "authoring-model-select",
        "authoring-thinking-select",
        "saved-list",
        "sim-brief-section",
        "brief-decision-body",
        "brief-actors-body",
        "brief-records-body",
        "brief-invariants-body",
        "sim-stage-section",
        "sim-stage-sub",
        "stage-play-btn",
        "flow-canvas",
        "rf-graph-host",
        "whatif-form",
        "whatif-input",
        "whatif-submit-btn",
        "compare-title",
        "compare-left-col",
        "compare-right-col",
        "custody-tbody",
        "compare-actor-list",
    }.issubset(shape.element_ids)

    assert "Red-Team Coordination Lab" in page
    assert "What coordination situation do you want to red-team?" in page
    assert "mode: 'discuss'" in script
    assert "mode: 'configure'" in script
    assert "api/authoring/drafts" in script
    assert "api/public-limits" in script
    assert "api/runs" in script
    assert "function formatLiveValue(" in script
    assert "e.kind === 'authorized_access'" in script
    assert "if (state.activeDraft && !state.activeLiveRun) return;" in script

    lowered = page.lower()
    assert "localhost" not in lowered
    assert "tail9c321e" not in lowered
    assert "eventsource" not in script.lower()
    assert "websocket" not in script.lower()
    assert "[hidden]" in STYLE.read_text(encoding="utf-8")


def test_public_assets_and_cache_versioning() -> None:
    page = PAGE.read_text(encoding="utf-8")
    shape = _PageShape()
    shape.feed(page)

    assert any(s.startswith("assets/graph-canvas.css") for s in shape.stylesheets)
    assert any(s.startswith("assets/styles.css") for s in shape.stylesheets)
    non_inline_scripts = [item for item in shape.scripts if item]
    assert any(s.startswith("assets/graph-canvas.js") for s in non_inline_scripts)
    assert any(s.startswith("assets/app.js") for s in non_inline_scripts)


def test_general_run_projection_accepts_draft_id_parameter() -> None:
    import inspect
    from cybernetic_influence.general_simulation.projection import project_general_run

    sig = inspect.signature(project_general_run)
    assert "draft_id" in sig.parameters
    assert sig.parameters["draft_id"].default is None


def _dataset() -> dict[str, object]:
    return cast(dict[str, object], json.loads(DATA.read_text(encoding="utf-8")))


def test_public_graph_renderer_has_one_canonical_compiled_lineage() -> None:
    assert PUBLIC_GRAPH_SCRIPT.read_bytes() == CANONICAL_GRAPH_SCRIPT.read_bytes()
    assert PUBLIC_GRAPH_STYLE.read_bytes() == CANONICAL_GRAPH_STYLE.read_bytes()


def test_completed_case_retains_its_exact_network() -> None:
    network = json.loads(CASE_NETWORK.read_text(encoding="utf-8"))
    assert network["schema_version"] == 1
    assert network["source_run_id"] == "run_5010214f2466"
    assert network["status"] == "completed"
    assert network["scenario"] == "regional_outbreak"
    assert len(network["nodes"]) == 40
    assert len(network["edges"]) == 138


def test_external_review_dossier_is_concise_and_auditable() -> None:
    page = REVIEW_PAGE.read_text(encoding="utf-8")
    style = REVIEW_STYLE.read_text(encoding="utf-8")
    shape = _PageShape()
    shape.feed(page)

    assert shape.h1_count == 1
    assert "assumes familiarity with" in page
    assert "Did we implement Waltzman’s proposed defensive coordination loop faithfully?" in page
    assert "Autonomy boundary" in page
    assert "Fixed decision gate" in page
    assert "Four retained conditions" in page
    assert "Complete adaptive CSO trace" in page
    assert "Planner’s authorized choice set" in page
    assert "Representative independent decisions" in page
    assert "What the evidence supports" in page
    assert "Not established" in page
    assert "run_a27f8e4082ef" in page
    assert 'href="assets/simulation-trace.md"' in page
    assert 'href="assets/cso-case.json"' in page
    assert 'href="assets/evasion-case.json"' in page
    assert "89 model outputs · exact prompts and inputs" in page
    assert 'href="./#simulation"' in page
    assert 'href="./#build"' in page
    assert 'href="./?view=' not in page
    assert 'href="api/runs/' not in page
    assert 'href="review/trace"' not in page
    assert "tail9c321e" not in page.lower()
    assert shape.stylesheets == ["assets/review.css?v=waltzman-review-v1"]
    assert shape.scripts == []
    assert "max-width: 1180px" not in style


def test_tractable_trace_retains_every_model_output_and_review_input() -> None:
    trace = REVIEW_TRACE.read_text(encoding="utf-8")

    assert "../api/runs/" not in trace
    assert "critique of the simulation itself" in trace
    assert "Shared starting situation" in trace
    assert "Exact representative coalition prompt" in trace
    assert "Exact external-source system messages" in trace
    assert "Exact CSO system messages" in trace
    assert "Coalition round 1" in trace
    assert "Coalition round 2" in trace
    assert "Coalition round 3" in trace
    assert "Source phase 1" in trace
    assert "Source phase 2" in trace
    assert "CSO detect → diagnose → select sequence" in trace
    assert "Exact intervention fact delivered to every coalition role" in trace
    assert "Coalition outputs printed: `78`" in trace
    assert "Source outputs printed: `8`" in trace
    assert "CSO outputs printed: `3`" in trace
    assert "Does `cross_domain_compact` bundle so many verified facts" in trace
    assert 60_000 <= len(trace) <= 180_000


def test_autonomous_probe_retains_the_completed_matched_runs() -> None:
    probe = json.loads(AUTONOMOUS_PROBE.read_text(encoding="utf-8"))

    assert probe["schema_version"] == 1
    assert [condition["arm_id"] for condition in probe["conditions"]] == [
        "baseline",
        "adaptive_heterogeneous_pressure",
        "adaptive_pressure_with_stabilization",
    ]
    baseline, adaptive, stabilization = probe["conditions"]
    assert baseline["run_id"] == "run_73b84f6d4682"
    assert adaptive["run_id"] == "run_e3a1f6742777"
    assert baseline["outcome_label"] == "DEPLOY ON TIME"
    assert adaptive["outcome_label"] == "NO DECISION"
    assert [meeting["open_risks"] for meeting in baseline["meetings"]] == [0, 0, 0, 0]
    assert [meeting["open_risks"] for meeting in adaptive["meetings"]] == [0, 1, 3, 3]
    assert len(adaptive["source_moves"]) == 3
    assert stabilization["run_id"] == "run_7b3695edc3c1"
    assert stabilization["outcome_label"] == "NO DECISION"
    assert [meeting["open_risks"] for meeting in stabilization["meetings"]] == [0, 1, 3, 3]
    assert stabilization["meetings"][1]["stances"] == {"support_reduced": 5}


def test_public_dataset_retains_all_five_runs_and_180_agent_stances() -> None:
    dataset = _dataset()

    assert dataset["schema_version"] == 1
    assert dataset["scenario"] == "regional_outbreak"
    assert dataset["agent_count"] == 12
    assert dataset["round_count"] == 3
    assert dataset["total_model_calls"] == 180
    assert isinstance(dataset["source_sha256"], str)
    assert len(dataset["source_sha256"]) == 64

    runs = dataset["runs"]
    assert isinstance(runs, list)
    assert {run["run_id"] for run in runs} == RUN_IDS
    assert sum(run["model_calls"] for run in runs) == 180
    assert sum(len(run["rounds"]) for run in runs) == 15

    stances = [
        stance
        for run in runs
        for round_document in run["rounds"]
        for stance in round_document["stances"]
    ]
    assert len(stances) == 180
    assert all(stance["rationale"].strip() for stance in stances)
    assert all(
        len(round_document["stances"]) == 12
        for run in runs
        for round_document in run["rounds"]
    )
    assert all(len(run["gate_checks"]) == 3 for run in runs)

    outcomes = [run["outcome"] for run in runs]
    assert outcomes.count("joint_response_approved") == 3
    assert outcomes.count("no_joint_response") == 2


def test_public_resource_fork_is_complete_and_checkpoint_paired() -> None:
    evidence = json.loads(RESOURCE_FORK.read_text(encoding="utf-8"))
    assert evidence["schema_version"] == 1
    assert evidence["model"] == "codex/gpt-5.6-luna"
    assert evidence["llm_client_revision"] == (
        "c608df60037ecc9a224b1e16737eeb1e7b2da381"
    )
    assert evidence["agent_count"] == 26
    assert evidence["total_model_calls"] == 160
    assert evidence["shared_checkpoint_digest"]
    assert {item["id"] for item in evidence["branches"]} == {
        "no_intervention", "partial", "complete", "false_claim"
    }
    assert all(len(item["trace_ids"]) == 26 for item in evidence["branches"])
    false_claim = next(item for item in evidence["branches"] if item["id"] == "false_claim")
    assert false_claim["manifest"]["verification_status"] == "contradicted"
    assert all(
        item["world_outcome"] == "claim_rejected_no_custody_change"
        for item in false_claim["resource_commitments"]
    )


def test_public_app_serves_defaults_and_rejects_misrouted_agent_configuration(
    tmp_path: Path,
) -> None:
    client = TestClient(
        create_app(
            web_root=PUBLIC_ROOT,
            run_root=tmp_path / "runs",
            allow_inline_styles=True,
        )
    )

    page = client.get("/")
    assert page.status_code == 200
    assert "style-src 'self' 'unsafe-inline'" in page.headers[
        "content-security-policy"
    ]

    review = client.get("/review")
    assert review.status_code == 200
    assert "External review dossier" in review.text

    trace = client.get("/review/trace")
    assert trace.status_code == 200
    assert trace.headers["content-type"].startswith("text/markdown")
    assert "Tractable simulation trace" in trace.text

    response = client.get("/api/config")
    assert response.status_code == 200
    outbreak = response.json()["scenarios"]["regional_outbreak"]
    configuration = outbreak["editable_configuration"]
    assert configuration["person_contract_id"] == "person_contract_v1"
    assert len(configuration["agents"]) == 26
    assert configuration["agents"][0]["agent_id"] == "alba_epidemiologist"
    person = configuration["agents"][0]["person"]
    assert person["entity_id"] == "alba_epidemiologist"
    assert person["disposition"]
    assert person["memories"]
    assert person["behavioral_profile"]["values"]
    assert person["behavioral_profile"]["goals"]
    assert person["behavioral_profile"]["beliefs"]
    assert person["behavioral_profile"]["decision_tendencies"]
    assert person["behavioral_profile"]["social_perceptions"]
    assert person["behavioral_profile"]["current_state"]
    assert person["behavioral_profile"]["capabilities"]
    assert person["behavioral_profile"]["limitations"]
    assert outbreak["maximum_live_calls"] == 89

    invalid = client.post(
        "/api/runs",
        json={
            "scenario": "service_desk",
            "arm_id": "baseline",
            "execution": "scripted",
            "regional_outbreak_configuration": configuration,
        },
    )
    assert invalid.status_code == 422
    assert "applies only to the regional_outbreak scenario" in invalid.json()["detail"]


def test_public_launch_agent_runs_the_typed_simulator() -> None:
    plist_bytes = PLIST.read_bytes()
    plistlib.loads(plist_bytes)
    plist = plist_bytes.decode("utf-8")

    assert "com.cybernetic-influence.waltzman-public" in plist
    assert "run-with-provider-secret.sh" in plist
    assert "uvicorn" in plist
    assert "cybernetic_influence.public_waltzman:app" in plist
    assert "8621" in plist
    assert "127.0.0.1" in plist
    assert "__PROJECT_ROOT__/.venv/bin/python" in plist
    assert "CYBERNETIC_INFLUENCE_PUBLIC_ROOT" in plist
    assert "CYBERNETIC_INFLUENCE_RUNS_DIR" in plist
    assert "CYBERNETIC_INFLUENCE_LIVE" in plist
    assert "__CERT_CODEX_LUNA__" in plist
    assert "__CERT_CODEX_TERRA__" in plist
    assert "__CERT_COORDINATION_CODEX_TERRA__" in plist
    assert "__PUBLIC_RUN_ROOT__" in plist


def test_inline_boot_script_is_allowed_by_the_content_security_policy(
    tmp_path: Path,
) -> None:
    """The trailing-slash redirect must actually be allowed to run.

    The page carries one inline script: the redirect that makes the shared link
    work when someone opens it without a trailing slash. Deployed under
    `script-src 'self'` the browser refused to execute it, so the fix was live
    and did nothing, and the public link stayed broken while every check passed.

    The policy must therefore carry the hash of the script the page actually
    contains -- computed from the file, so editing the script cannot leave the
    policy behind -- and must still refuse blanket inline execution.
    """
    import base64
    import hashlib
    import re

    markup = (PUBLIC_ROOT / "index.html").read_text(encoding="utf-8")
    bodies = re.compile(r"<script>(.*?)</script>", re.DOTALL).findall(markup)
    assert bodies, "the page no longer has an inline script; drop this test or the CSP hash"

    client = TestClient(
        create_app(
            web_root=PUBLIC_ROOT,
            run_root=tmp_path / "runs",
            allow_inline_styles=True,
        )
    )
    policy = client.get("/").headers["content-security-policy"]

    for body in bodies:
        digest = base64.b64encode(hashlib.sha256(body.encode("utf-8")).digest()).decode()
        assert f"'sha256-{digest}'" in policy, "an inline script the page serves is not allowed"

    assert "'unsafe-inline'" not in policy.split("style-src")[0], (
        "script-src must not fall back to blanket inline execution"
    )
