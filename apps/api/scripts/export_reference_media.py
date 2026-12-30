"""Regenerates the API examples, golden fixture and model-based CSVs in docs/media.

Every number comes from the real API and engines, so the teaching files agree with the app.
Run from the repository root: apps/api/.venv/bin/python apps/api/scripts/export_reference_media.py
"""

from __future__ import annotations

import csv
import json
import math
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "apps" / "api"))

from fastapi.testclient import TestClient  # noqa: E402

from app.analytics.physics import evaluate_snapshot_reference  # noqa: E402
from app.main import app  # noqa: E402
from app.schemas.analytics import SimulationInputSchema  # noqa: E402

MEDIA = ROOT / "docs" / "media"
API = MEDIA / "api-examples"
SCIENCE = MEDIA / "science-datasets"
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


def snapshot(**changes) -> dict:
    return evaluate_snapshot_reference(SimulationInputSchema(**{**BASE, **changes}))


def write_json(path: Path, data) -> None:
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def write_csv(name: str, rows: list[dict]) -> None:
    with (SCIENCE / name).open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=list(rows[0]), lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)


def read_csv(name: str) -> list[dict]:
    with (SCIENCE / name).open(encoding="utf-8") as fh:
        return list(csv.DictReader(fh))


def scenarios() -> list[dict]:
    files = sorted((ROOT / "data" / "simulation-scenarios").glob("*.json"))
    found = []
    for path in files:
        data = json.loads(path.read_text(encoding="utf-8"))
        items = data if isinstance(data, list) else data.get("scenarios", [data])
        found += [s for s in items if "input" in s]
    return sorted(found, key=lambda s: s["id"])


def export_api() -> None:
    client = TestClient(app)
    write_json(API / "openapi-denryu-analytics-v1.json", app.openapi())
    write_json(API / "res-plant-config-unit01.json", client.get("/api/v1/plant/config").json())

    sweep = {"baseInput": BASE, "sweepParameter": "netHeadM", "minValue": 40.0, "maxValue": 110.0, "steps": 15}
    compare = {"scenarios": [{k: s[k] for k in ("id", "name", "input")} for s in scenarios()]}
    ref = snapshot()
    keys = ("hydraulicPowerW", "turbineMechanicalPowerW", "electricalGeneratedPowerW", "overallEfficiency")
    validate = {"input": BASE, "clientOutput": {k: ref[k] for k in keys}}
    for request, name, route in (
        (sweep, "sensitivity-head", "sensitivity"),
        (compare, "compare-scenarios-a-f", "compare-scenarios"),
        (validate, "validate-output-pass", "validate-output"),
    ):
        write_json(API / f"req-{name}.json", request)
        res = client.post(f"/api/v1/analytics/{route}", json=request)
        res.raise_for_status()
        write_json(API / f"res-{name}.json", res.json())
    error = client.post("/api/v1/analytics/sensitivity", json={**sweep, "steps": 300})
    body = error.json()
    body["error"]["requestId"] = "req_example"
    write_json(API / "res-error-422-max-steps.json", body)

    postman = API / "postman-collection-denryu-v1.json"
    collection = json.loads(postman.read_text(encoding="utf-8"))
    bodies = {"sensitivity": sweep, "compare-scenarios": compare, "validate-output": validate}
    for item in collection["item"]:
        request = item["request"]
        request["url"] = "{{baseUrl}}/api/v1/" + request["url"].split("/api/v1/")[-1].replace("{{baseUrl}}/", "")
        route = request["url"].rsplit("/", 1)[-1]
        if route in bodies:
            request["body"] = {"mode": "raw", "raw": json.dumps(bodies[route], indent=2, ensure_ascii=False)}
    write_json(postman, collection)


def export_fixture() -> None:
    golden = []
    for scenario in scenarios():
        out = evaluate_snapshot_reference(SimulationInputSchema(**scenario["input"]))
        golden.append(
            {
                "id": scenario["id"].split("-")[1].upper(),
                "scenarioId": scenario["id"],
                "PeMW": round(out["electricalGeneratedPowerW"] / 1e6, 6),
                "PdelMW": round(out["deliveredElectricalPowerW"] / 1e6, 6),
                "etaT": round(out["turbineEfficiency"], 6),
                "etaG": round(out["generatorEfficiency"], 6),
                "warnings": out["warningCodes"],
            }
        )
    write_json(MEDIA / "test-fixtures" / "fixture-golden-scenarios-a-to-f.json", {"scenarios": golden})


def mw(value: float) -> str:
    return f"{value / 1e6:.4f}"


def export_science() -> None:
    rows = []
    for head in range(25, 121):
        o = snapshot(netHeadM=float(head))
        rows.append({"net_head_m": head, "actual_flow_m3s": f"{o['actualFlowRateM3s']:.4f}", "hydraulic_mw": mw(o["hydraulicPowerW"]), "mech_mw": mw(o["turbineMechanicalPowerW"]), "elec_mw": mw(o["electricalGeneratedPowerW"]), "turbine_eff": f"{o['turbineEfficiency']:.5f}", "overall_eff": f"{o['overallEfficiency']:.5f}", "torque_mnm": mw(o["turbineTorqueNm"])})
    write_csv("ds-01-head-sweep-25-to-120m.csv", rows)

    rows = []
    for flow in range(5, 81):
        o = snapshot(requestedFlowRateM3s=float(flow))
        rows.append({"req_flow_m3s": flow, "actual_flow_m3s": f"{o['actualFlowRateM3s']:.4f}", "hydraulic_mw": mw(o["hydraulicPowerW"]), "elec_mw": mw(o["electricalGeneratedPowerW"]), "turbine_eff": f"{o['turbineEfficiency']:.5f}", "overall_eff": f"{o['overallEfficiency']:.5f}"})
    write_csv("ds-02-flow-sweep-5-to-80m3s.csv", rows)

    rows = []
    for gate in range(0, 101):
        o = snapshot(guideVaneOpeningPct=float(gate))
        rows.append({"guide_vane_pct": gate, "q_avail_m3s": f"{72.0 * gate / 100:.4f}", "actual_flow_m3s": f"{o['actualFlowRateM3s']:.4f}", "elec_mw": mw(o["electricalGeneratedPowerW"]), "overall_eff": f"{o['overallEfficiency']:.5f}"})
    write_csv("ds-03-wicket-gate-0-to-100pct.csv", rows)

    # The hill chart, daily dispatch and parity sets keep their sample points; only results are recomputed.
    rows = read_csv("ds-04-francis-hill-chart-grid-20x20.csv")
    for r in rows:
        o = snapshot(netHeadM=float(r["head_m"]), requestedFlowRateM3s=float(r["req_flow_m3s"]), guideVaneOpeningPct=100.0)
        r.update(actual_flow_m3s=f"{o['actualFlowRateM3s']:.3f}", turbine_eff=f"{o['turbineEfficiency']:.5f}", elec_mw=f"{o['electricalGeneratedPowerW'] / 1e6:.3f}")
    write_csv("ds-04-francis-hill-chart-grid-20x20.csv", rows)

    rows = read_csv("ds-05-annual-8760h-synthetic-dispatch.csv")
    for r in rows:
        o = snapshot(netHeadM=float(r["head_m"]), requestedFlowRateM3s=float(r["avg_flow_m3s"]), guideVaneOpeningPct=100.0)
        power = o["electricalGeneratedPowerW"] / 1e6
        r.update(avg_flow_m3s=f"{o['actualFlowRateM3s']:.2f}", avg_elec_mw=f"{power:.3f}", daily_energy_mwh=f"{power * 24:.2f}")
    write_csv("ds-05-annual-8760h-synthetic-dispatch.csv", rows)

    rows = []
    for s in scenarios():
        o = evaluate_snapshot_reference(SimulationInputSchema(**s["input"]))
        i = s["input"]
        rows.append({"code": s["id"].split("-")[1].upper(), "id": s["id"], "head_m": i["netHeadM"], "req_flow_m3s": i["requestedFlowRateM3s"], "gate_pct": i["guideVaneOpeningPct"], "actual_flow_m3s": f"{o['actualFlowRateM3s']:.3f}", "elec_mw": f"{o['electricalGeneratedPowerW'] / 1e6:.3f}", "overall_eff": f"{o['overallEfficiency']:.5f}"})
    write_csv("ds-14-6-scenarios-benchmark-matrix.csv", rows)

    # Parity set: the Python reference against the Rust/WASM engine, both evaluated here.
    rows = read_csv("ds-18-1000pt-latin-hypercube-parity-bench.csv")
    inputs = [{**BASE, "netHeadM": float(r["head_m"]), "requestedFlowRateM3s": float(r["req_flow_m3s"]), "guideVaneOpeningPct": float(r["gate_pct"])} for r in rows]
    run = subprocess.run(["node", str(ROOT / "apps/web/scripts/wasm-snapshot.mjs")], input=json.dumps(inputs), capture_output=True, text=True, check=True)
    worst = 0.0
    for r, i, rust in zip(rows, inputs, json.loads(run.stdout), strict=True):
        ref = evaluate_snapshot_reference(SimulationInputSchema(**i))["electricalGeneratedPowerW"]
        err = abs(rust["electricalGeneratedPowerW"] - ref) / max(1.0, abs(ref))
        worst = max(worst, err)
        r.update(ref_elec_w=f"{ref:.2f}", rel_err=f"{err:.1e}", parity_status="PASS" if err <= 1e-12 else "FAIL")
    write_csv("ds-18-1000pt-latin-hypercube-parity-bench.csv", rows)
    print(f"Largest Rust/Python difference over {len(rows)} points: {worst:.2e}")


if __name__ == "__main__":
    export_api()
    export_fixture()
    export_science()
    assert math.isclose(snapshot()["electricalGeneratedPowerW"], 44_551_816.33, abs_tol=0.01)
