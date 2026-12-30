import { useEffect, useRef } from 'react';
import { WARNING_ASSETS } from '@/features/simulator/warningAssets';
import { playSfx, playSonification, StemLayer } from '@/services/audio';
import { usePrefsStore } from '@/stores/prefsStore';
import { useSimulatorStore } from '@/stores/simulatorStore';

const near = (v: number, centre: number, width: number) => Math.max(0, 1 - Math.abs(v - centre) / width);

/** Mixes turbine stems from speed and flow, and plays warning tones and transitions. */
export function SimulatorAudio() {
  const audioEnabled = usePrefsStore((s) => s.audioEnabled);
  const volume = usePrefsStore((s) => s.volume);
  const output = useSimulatorStore((s) => s.output);
  const isRunning = useSimulatorStore((s) => s.isRunning);
  const stems = useRef<Record<string, StemLayer> | null>(null);

  useEffect(() => {
    const layer = (name: string) => new StemLayer(`audio/stems/stem-${name}.ogg`);
    stems.current = {
      low: layer('water-low-flow-20m3s'),
      nominal: layer('water-nominal-60m3s'),
      over: layer('water-overload-75m3s'),
      rotor50: layer('rotor-subharmonic-50rpm'),
      rotor150: layer('rotor-mid-150rpm'),
      rotor250: layer('rotor-sync-250rpm'),
      rope: layer('vortex-rope-throb-1hz'),
      fans: layer('cooling-fans-radiator'),
    };
    return () => Object.values(stems.current ?? {}).forEach((s) => s.stop());
  }, []);

  useEffect(() => {
    const s = stems.current;
    if (!s || !output) return;
    const on = isRunning ? 1 : 0;
    const q = output.actualFlowRateM3s;
    const n = output.rotationalSpeedRpm;
    s.low.set(on * near(q, 20, 30));
    s.nominal.set(on * near(q, 60, 25));
    s.over.set(on * near(q, 78, 14));
    s.rotor50.set(on * near(n, 50, 80) * 0.8);
    s.rotor150.set(on * near(n, 150, 90) * 0.8);
    s.rotor250.set(on * near(n, 250, 80) * 0.8);
    s.rope.set(on * (output.flowRatioToBep > 0.05 && output.flowRatioToBep < 0.6 ? 0.8 : 0));
    s.fans.set(on * Math.min(0.5, output.electricalGeneratedPowerW / 1.1e8));
  }, [output, isRunning, audioEnabled, volume]);

  useEffect(
    () =>
      useSimulatorStore.subscribe((next, prev) => {
        if (Object.keys(next.validationErrors).length && next.validationErrors !== prev.validationErrors) playSfx('audio/sfx/sfx-validation-reject.ogg');
        if (next.activeScenarioId !== prev.activeScenarioId && next.activeScenarioId !== 'custom') playSfx('audio/sfx/sfx-ui-preset-load.ogg');
        if (next.input.guideVaneOpeningPct !== prev.input.guideVaneOpeningPct) playSfx('audio/sfx/sfx-wicket-gate-servo.ogg', 0.4);
        if (next.input.netHeadM !== prev.input.netHeadM) playSonification(next.input.netHeadM > prev.input.netHeadM ? 'head-pitch-high' : 'head-pitch-low');
        if (next.input.operatingCondition !== prev.input.operatingCondition) {
          if (next.input.operatingCondition === 'startup') playSfx('audio/sfx/sfx-turbine-startup-ramp.ogg');
          else if (next.input.operatingCondition === 'shutdown') playSfx('audio/sfx/sfx-turbine-shutdown-coast.ogg');
          else if (prev.input.operatingCondition === 'startup') {
            playSfx('audio/sfx/sfx-breaker-close-trip.ogg');
            playSfx('audio/scada-alarms/alarm-02-breaker-closed-confirm.ogg');
            playSonification('sync-phase-match');
          }
        }
        if (!next.output || !prev.output || next.output === prev.output) return;
        const before = new Set(prev.output.warnings.map((w) => w.code));
        const fresh = next.output.warnings.find((w) => !before.has(w.code));
        if (fresh) {
          playSfx(`audio/${WARNING_ASSETS[fresh.code].tone}.ogg`);
          if (fresh.code === 'INSUFFICIENT_GENERATION_FOR_LOAD') playSfx('audio/sfx/sfx-load-deficit-alarm.ogg', 0.6);
          else if (fresh.code === 'DEEP_PART_LOAD_CAVITATION_RISK') playSfx('audio/sfx/sfx-cavitation-crackle.ogg', 0.7);
          else playSfx('audio/sfx/sfx-warning-chime.ogg', 0.5);
        }
        const eff = next.output.turbineEfficiency;
        const was = prev.output.turbineEfficiency;
        if (eff >= 0.919 && was < 0.919) playSonification('bep-sweetspot-lock');
        else if (was - eff > 0.03) playSonification('efficiency-drop-cue');
      }),
    [],
  );
  return null;
}
