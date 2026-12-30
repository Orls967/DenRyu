import { useEffect, useId, useRef, useState } from 'react';
import { assetUrl } from '@/assets/registry';
import type { SimulationInput, SimulationOutput } from '@/types/domain';

interface GaugeSpec {
  file: string;
  title: string;
  /** Needle angle in degrees from vertical; null for gauges without a needle. */
  angle: number | null;
  /** Replaces the printed sample values, keyed by the text found in the drawing. */
  text: Record<string, string>;
  bar?: { kind: 'column' | 'arc'; fraction: number };
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, Number.isFinite(v) ? v : 0));
const dial = (v: number, max: number) => -135 + 270 * clamp01(v / max);
const halfDial = (fraction: number) => -90 + 180 * clamp01(fraction);

function gaugeSpecs(input: SimulationInput, out: SimulationOutput): GaugeSpec[] {
  const mw = out.electricalGeneratedPowerW / 1e6;
  const torque = out.turbineTorqueNm / 1e6;
  const bepPct = out.flowRatioToBep * 100;
  const frequency = (out.rotationalSpeedRpm * 24) / 120;
  const synced = out.operatingCondition !== 'startup' && out.operatingCondition !== 'shutdown';
  return [
    { file: 'gauge-tachometer-rpm', title: 'Shaft speed', angle: dial(out.rotationalSpeedRpm, 350), text: { '250 rpm': `${out.rotationalSpeedRpm.toFixed(0)} rpm` } },
    { file: 'gauge-megawatt-dispatch', title: 'Electrical output', angle: dial(mw, 60), text: { '44.6 MW': `${mw.toFixed(1)} MW` } },
    { file: 'gauge-shaft-torque-mnm', title: 'Shaft torque', angle: dial(torque, 2.5), text: { '1.75 MN·m': `${torque.toFixed(2)} MN·m` } },
    { file: 'gauge-cavitation-thoma-margin', title: 'Flow against best efficiency point', angle: dial(bepPct, 140), text: { '103.4 %': `${bepPct.toFixed(1)} %` } },
    {
      file: 'gauge-synchroscope-50hz',
      title: 'Synchroscope',
      angle: synced ? 0 : -60,
      text: { '50.00 Hz · Δθ = 0.0°': synced ? `${frequency.toFixed(2)} Hz · in step` : `${frequency.toFixed(2)} Hz · breaker open` },
    },
    {
      file: 'gauge-wicket-gate-protractor',
      title: 'Wicket gate opening',
      angle: halfDial(input.guideVaneOpeningPct / 100),
      text: { '82%': `${input.guideVaneOpeningPct.toFixed(0)}%`, 'NOMINAL SCENARIO A': 'LIVE SETPOINT' },
      bar: { kind: 'arc', fraction: input.guideVaneOpeningPct / 100 },
    },
    {
      file: 'gauge-overall-efficiency-arc',
      title: 'Overall efficiency',
      angle: halfDial(out.overallEfficiency),
      text: {
        '89.08%': `${(out.overallEfficiency * 100).toFixed(2)}%`,
        'η_t 91.8% × η_g 97.0%': `η_t ${(out.turbineEfficiency * 100).toFixed(1)}% × η_g ${(out.generatorEfficiency * 100).toFixed(1)}%`,
      },
      bar: { kind: 'arc', fraction: out.overallEfficiency },
    },
    { file: 'gauge-hydraulic-piezometer', title: 'Net head', angle: null, text: { '85.0 m': `${input.netHeadM.toFixed(1)} m` }, bar: { kind: 'column', fraction: input.netHeadM / 130 } },
  ];
}

/** Inlines a gauge drawing once, then moves its needle, bar and readout with the simulation. */
function LiveGauge({ spec }: { spec: GaugeSpec }) {
  const host = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, '');
  const [ready, setReady] = useState(false);
  const labels = useRef(new Map<string, SVGTextElement>());

  useEffect(() => {
    let live = true;
    fetch(assetUrl(`images/gauges/${spec.file}.svg`))
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((source) => {
        if (!live || !host.current) return;
        const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
        const svg = doc.documentElement as unknown as SVGSVGElement;
        // Several gauges share gradient and needle ids, so scope them per instance.
        svg.querySelectorAll('[id]').forEach((el) => {
          el.setAttribute('data-part', el.id);
          el.id = `${uid}-${el.id}`;
        });
        svg.querySelectorAll('[fill^="url(#"]').forEach((el) => el.setAttribute('fill', el.getAttribute('fill')!.replace('url(#', `url(#${uid}-`)));
        svg.removeAttribute('width');
        svg.removeAttribute('height');
        svg.setAttribute('class', 'h-full w-full');
        svg.setAttribute('aria-hidden', 'true');
        labels.current.clear();
        svg.querySelectorAll('text').forEach((t) => labels.current.set(t.textContent ?? '', t));
        const needle = svg.querySelector<SVGGElement>('[data-part="needle"]');
        if (needle) {
          const [, , cx, cy] = /rotate\(([-\d.]+) ([\d.]+) ([\d.]+)\)/.exec(needle.getAttribute('transform') ?? '') ?? [];
          needle.removeAttribute('transform');
          needle.style.transformOrigin = `${cx}px ${cy}px`;
          needle.style.transition = 'transform 400ms ease-out';
        }
        host.current.replaceChildren(document.importNode(svg, true));
        labels.current.clear();
        host.current.querySelectorAll('text').forEach((t) => labels.current.set(t.textContent ?? '', t));
        setReady(true);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [spec.file, uid]);

  useEffect(() => {
    if (!ready || !host.current) return;
    const needle = host.current.querySelector<SVGGElement>('[data-part="needle"]');
    if (needle && spec.angle !== null) needle.style.transform = `rotate(${spec.angle}deg)`;
    Object.entries(spec.text).forEach(([sample, value]) => {
      const el = labels.current.get(sample);
      if (el) el.textContent = value;
    });
    const bar = host.current.querySelector('[data-part="fill-bar"]');
    if (bar && spec.bar) {
      const f = clamp01(spec.bar.fraction);
      if (spec.bar.kind === 'column') {
        const height = 234 * f;
        bar.setAttribute('y', String(282 - height));
        bar.setAttribute('height', String(height));
      } else {
        const a = Math.PI * (1 - f);
        bar.setAttribute('d', f > 0 ? `M 40 162 A 120 120 0 0 1 ${160 + 120 * Math.cos(a)} ${162 - 120 * Math.sin(a)}` : '');
      }
    }
  }, [ready, spec]);

  const reading = Object.values(spec.text)[0];
  return <div ref={host} role="img" aria-label={`${spec.title}: ${reading}`} className="mx-auto flex h-40 w-full items-center justify-center" />;
}

export function LiveGauges({ input, output }: { input: SimulationInput; output: SimulationOutput }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {gaugeSpecs(input, output).map((spec) => <LiveGauge key={spec.file} spec={spec} />)}
    </div>
  );
}
