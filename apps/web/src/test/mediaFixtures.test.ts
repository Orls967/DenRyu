import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { CAMERA_PRESETS } from '@/components-3d/presets';
import { generateOperatingInsights } from '@/features/insights/insightsEngine';
import { WARNING_ASSETS } from '@/features/simulator/warningAssets';
import { COMPONENTS, JOURNEY_STAGES, SCENARIO_PRESETS } from '@/services/dataLoader';
import { initSync, WasmSimulationEngine } from '@/wasm/pkg/denryu_engine.js';
import type { SimulationInput, SimulationOutput } from '@/types/domain';

const media = resolve(process.cwd(), '../../docs/media');
const load = (path: string) => JSON.parse(readFileSync(resolve(media, path), 'utf8'));
let engine: WasmSimulationEngine;
const run = (input: SimulationInput) => engine.evaluateSnapshot(input) as SimulationOutput;

beforeAll(() => {
  initSync({ module: readFileSync(resolve(process.cwd(), 'src/wasm/pkg/denryu_engine_bg.wasm')) });
  engine = new WasmSimulationEngine();
});

describe('Shared fixtures against the Rust/WASM engine', () => {
  it('reproduces the golden scenarios A to F', () => {
    const { scenarios } = load('test-fixtures/fixture-golden-scenarios-a-to-f.json');
    expect(scenarios).toHaveLength(SCENARIO_PRESETS.length);
    for (const golden of scenarios) {
      const preset = SCENARIO_PRESETS.find((s) => s.id === golden.scenarioId)!;
      const out = run(preset.input);
      expect(out.electricalGeneratedPowerW / 1e6).toBeCloseTo(golden.PeMW, 6);
      expect(out.deliveredElectricalPowerW / 1e6).toBeCloseTo(golden.PdelMW, 6);
      expect(out.turbineEfficiency).toBeCloseTo(golden.etaT, 6);
      expect(out.warnings.map((w) => w.code).sort()).toEqual([...golden.warnings].sort());
    }
  });

  it('stays inside the cross-language parity tolerance', () => {
    const { maxRelativeTolerance } = load('test-fixtures/fixture-parity-tolerance-1e-12.json');
    const { input, clientOutput } = load('api-examples/req-validate-output-pass.json');
    const out = run(input) as unknown as Record<string, number>;
    for (const [key, reference] of Object.entries(clientOutput as Record<string, number>)) {
      expect(Math.abs(out[key] - reference) / reference).toBeLessThanOrEqual(maxRelativeTolerance);
    }
  });

  it('has art for every warning code', () => {
    const { warnings } = load('test-fixtures/fixture-all-8-warning-triggers.json');
    expect(Object.keys(WARNING_ASSETS).sort()).toEqual([...warnings].sort());
  });

  it('keeps the camera presets inside the documented range', () => {
    const f = load('test-fixtures/fixture-camera-presets-bounds.json');
    expect(CAMERA_PRESETS[f.defaultPreset]).toBeDefined();
    expect(Object.keys(CAMERA_PRESETS).length).toBeGreaterThanOrEqual(f.presetCount);
  });

  it('can raise every insight rule', () => {
    const { ruleIds } = load('test-fixtures/fixture-insights-engine-all-rules.json');
    const base = SCENARIO_PRESETS[0].input;
    const inputs: SimulationInput[] = [
      base,
      { ...base, operatingCondition: 'shutdown' },
      { ...base, requestedFlowRateM3s: 25 },
      { ...base, requestedFlowRateM3s: 72, guideVaneOpeningPct: 100 },
      { ...base, guideVaneOpeningPct: 60 },
      { ...base, requestedLoadW: 60e6 },
    ];
    const seen = new Set(inputs.flatMap((i) => generateOperatingInsights(i, run(i)).map((d) => d.id)));
    expect(ruleIds.filter((id: string) => !seen.has(id))).toEqual([]);
  });

  it('keeps every field the published schemas require', () => {
    const required = (name: string): string[] => load(`science-datasets/schemas/schema-${name}.json`).required;
    const missing = (name: string, items: object[]) => items.flatMap((item) => required(name).filter((k) => !(k in item)));
    expect(missing('component', COMPONENTS)).toEqual([]);
    expect(missing('stage', JOURNEY_STAGES)).toEqual([]);
    expect(missing('scenario', SCENARIO_PRESETS)).toEqual([]);
    expect(missing('simulation-output', [run(SCENARIO_PRESETS[0].input)])).toEqual([]);
    const read = (path: string) => JSON.parse(readFileSync(resolve(media, '../../data', path), 'utf8'));
    expect(missing('plant-config', [read('plant-config/denryu-unit-01.json')])).toEqual([]);
    const relationships = read('component-metadata/relationships.json');
    expect(missing('relationship', Array.isArray(relationships) ? relationships : relationships.relationships)).toEqual([]);
  });
});
