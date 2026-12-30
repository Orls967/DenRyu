"""Keeps the downloadable examples and fixtures in docs/media true to the API."""

import json
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.analytics.physics import evaluate_snapshot_reference
from app.main import app
from app.schemas.analytics import SimulationInputSchema

MEDIA = Path(__file__).resolve().parents[3] / "docs" / "media"
client = TestClient(app)
BASE = {
    "netHeadM": 85.0,
    "requestedFlowRateM3s": 60.0,
    "guideVaneOpeningPct": 85.0,
    "turbineEfficiencyRef": 0.92,
    "generatorEfficiencyRef": 0.975,
    "requestedLoadW": 40_000_000,
    "operatingCondition": "normal",
    "efficiencyMode": "operating_curve",
}


def load(path: str):
    return json.loads((MEDIA / path).read_text(encoding="utf-8"))


@pytest.mark.parametrize(
    ("name", "route"),
    [
        ("sensitivity-head", "sensitivity"),
        ("compare-scenarios-a-f", "compare-scenarios"),
        ("validate-output-pass", "validate-output"),
    ],
)
def test_example_request_gives_example_response(name, route):
    res = client.post(f"/api/v1/analytics/{route}", json=load(f"api-examples/req-{name}.json"))
    assert res.status_code == 200
    assert res.json() == load(f"api-examples/res-{name}.json")


def test_openapi_plant_config_and_error_examples_are_current():
    # Schema details vary with the FastAPI version, so compare the routes and models only.
    saved, live = load("api-examples/openapi-denryu-analytics-v1.json"), app.openapi()
    assert set(saved["paths"]) == set(live["paths"])
    assert set(saved["components"]["schemas"]) == set(live["components"]["schemas"])
    assert client.get("/api/v1/plant/config").json() == load("api-examples/res-plant-config-unit01.json")
    error = load("api-examples/res-error-422-max-steps.json")["error"]
    assert error["code"] == "VALIDATION_ERROR"


def test_edge_case_fixture():
    for case in load("test-fixtures/fixture-edge-cases-zero-negative-clamped.json")["cases"]:
        inputs = {**BASE, **{k: v for k, v in case.items() if k in BASE}}
        out = evaluate_snapshot_reference(SimulationInputSchema(**inputs))
        if "expectedPeW" in case:
            assert out["electricalGeneratedPowerW"] == case["expectedPeW"], case["name"]
        if "expectedPeCapW" in case:
            assert out["electricalGeneratedPowerW"] == case["expectedPeCapW"], case["name"]


def test_challenge_packs_match_reference():
    packs = sorted((MEDIA.parents[1] / "apps/web/public/data-packs").glob("challenge-*.json"))
    assert len(packs) == 6
    for path in packs:
        pack = json.loads(path.read_text(encoding="utf-8"))
        out = evaluate_snapshot_reference(SimulationInputSchema(**pack["input"]))
        ref = pack["referenceOutput"]
        assert out["electricalGeneratedPowerW"] / 1e6 == pytest.approx(ref["electricalGeneratedPowerMW"], abs=1e-6)
        assert sorted(out["warningCodes"]) == sorted(ref["warningCodes"])
