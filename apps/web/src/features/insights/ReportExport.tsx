import { useState } from 'react';
import { assetUrl } from '@/assets/registry';
import { AssetIcon } from '@/components/assets/AssetIcon';
import { Button } from '@/components/ui/Primitives';
import { playSfx } from '@/services/audio';
import type { InsightDiagnostic } from '@/features/insights/insightsEngine';
import type { SimulationInput, SimulationOutput } from '@/types/domain';

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(src));
    img.src = assetUrl(src);
  });

async function drawReport(input: SimulationInput, out: SimulationOutput, diagnostics: InsightDiagnostic[]): Promise<Blob> {
  const [header, strip, footer, watermark] = await Promise.all([
    loadImage('images/brand/report-export-header.svg'),
    loadImage('images/export/report-scenario-badge-strip.svg'),
    loadImage('images/export/report-footer-disclaimer-bar.svg'),
    loadImage('images/export/report-watermark-synthetic.svg'),
  ]);
  const w = 1200;
  const rows: [string, string][] = [
    ['Net head', `${input.netHeadM.toFixed(1)} m`],
    ['Actual flow', `${out.actualFlowRateM3s.toFixed(2)} m³/s`],
    ['Guide vane opening', `${input.guideVaneOpeningPct.toFixed(0)} %`],
    ['Hydraulic power', `${(out.hydraulicPowerW / 1e6).toFixed(2)} MW`],
    ['Shaft power', `${(out.turbineMechanicalPowerW / 1e6).toFixed(2)} MW`],
    ['Generated', `${(out.electricalGeneratedPowerW / 1e6).toFixed(2)} MW`],
    ['Delivered', `${(out.deliveredElectricalPowerW / 1e6).toFixed(2)} MW`],
    ['Overall efficiency', `${(out.overallEfficiency * 100).toFixed(2)} %`],
    ['Shaft torque', `${(out.turbineTorqueNm / 1e6).toFixed(3)} MN·m`],
    ['Speed', `${out.rotationalSpeedRpm.toFixed(1)} rpm`],
  ];
  const h = 392 + rows.length * 34 + diagnostics.length * 34 + 130;
  const canvas = document.createElement('canvas');
  canvas.width = w * 2;
  canvas.height = h * 2;
  const c = canvas.getContext('2d');
  if (!c) throw new Error('canvas');
  c.scale(2, 2);
  c.fillStyle = '#0B1016';
  c.fillRect(0, 0, w, h);
  c.drawImage(header, 0, 0, w, 180);
  c.drawImage(watermark, w - 48 - 380, 216 + rows.length * 34, 380, 44);
  c.drawImage(strip, 48, 196, w - 96, ((w - 96) * 64) / 960);
  let y = 306;
  rows.forEach(([label, value]) => {
    c.font = '16px Inter, sans-serif';
    c.fillStyle = '#94A3B8';
    c.fillText(label, 48, y);
    c.font = '600 16px "JetBrains Mono", monospace';
    c.fillStyle = '#F1F5F9';
    c.fillText(value, 320, y);
    y += 34;
  });
  y += 14;
  c.font = '600 18px Inter, sans-serif';
  c.fillText('Diagnostics', 48, y);
  y += 32;
  c.font = '16px Inter, sans-serif';
  diagnostics.forEach((d) => {
    c.fillStyle = d.severity === 'error' ? '#EF4444' : d.severity === 'warning' ? '#F59E0B' : '#36C5D9';
    c.fillRect(48, y - 11, 10, 10);
    c.fillStyle = '#F1F5F9';
    c.fillText(d.title, 70, y, w - 118);
    y += 34;
  });
  c.drawImage(footer, 48, h - 48 - ((w - 96) * 56) / 1000, w - 96, ((w - 96) * 56) / 1000);
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('canvas'))), 'image/png'));
}

/** Saves the current operating point as a labelled PNG. Runs in the browser only. */
export function ReportExport({ input, output, diagnostics }: { input: SimulationInput; output: SimulationOutput; diagnostics: InsightDiagnostic[] }) {
  const [state, setState] = useState<'idle' | 'busy' | 'failed'>('idle');
  const save = async () => {
    setState('busy');
    try {
      const url = URL.createObjectURL(await drawReport(input, output, diagnostics));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'denryu-report.png';
      a.click();
      playSfx('audio/sfx/sfx-ui-export-snap.ogg');
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setState('idle');
    } catch {
      setState('failed');
    }
  };
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm" variant="secondary" disabled={state === 'busy'} onClick={() => void save()}>
        <AssetIcon src="icons/ui/icon-ui-export-snapshot.svg" />
        Save report image
      </Button>
      <a className="text-xs text-cyan-accent hover:underline" href={assetUrl('images/export/social-release-card-v1.png')} download>Share card (PNG)</a>
      {state === 'failed' ? <span className="text-xs text-status-warning">The report could not be created in this browser.</span> : null}
    </div>
  );
}
