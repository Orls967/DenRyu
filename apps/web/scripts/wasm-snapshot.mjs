// Reads a JSON array of SimulationInput on stdin and prints the Rust/WASM outputs as JSON.
import { readFileSync } from 'node:fs';
import { initSync, WasmSimulationEngine } from '../src/wasm/pkg/denryu_engine.js';

initSync({ module: readFileSync(new URL('../src/wasm/pkg/denryu_engine_bg.wasm', import.meta.url)) });
const engine = new WasmSimulationEngine();
const inputs = JSON.parse(readFileSync(0, 'utf8'));
process.stdout.write(JSON.stringify(inputs.map((input) => engine.evaluateSnapshot(input))));
