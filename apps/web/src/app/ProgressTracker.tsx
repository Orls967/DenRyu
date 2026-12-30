import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAnatomyStore } from '@/stores/anatomyStore';
import { useJourneyStore } from '@/stores/journeyStore';
import { useProgressStore } from '@/stores/progressStore';
import { useSimulatorStore } from '@/stores/simulatorStore';

const isCavitating = (codes: string[]) => codes.some((c) => c.includes('CAVITATION') || c.includes('VORTEX'));

/** Watches the page stores and records learning progress. Renders nothing. */
export function ProgressTracker() {
  const { pathname } = useLocation();
  const record = useProgressStore((s) => s.record);
  const award = useProgressStore((s) => s.award);
  const component = useAnatomyStore((s) => s.selectedComponentId);
  const stage = useJourneyStore((s) => s.currentStageId);

  useEffect(() => {
    if (pathname === '/anatomy' && component) record('components', component);
  }, [pathname, component, record]);
  useEffect(() => {
    if (pathname === '/journey') record('stages', stage);
  }, [pathname, stage, record]);
  useEffect(() => {
    if (pathname === '/insights') award('insights');
  }, [pathname, award]);

  useEffect(() => {
    if (pathname !== '/simulator') return;
    const seen = useSimulatorStore.getState().activeScenarioId;
    if (seen !== 'custom') record('scenarios', seen);
    return useSimulatorStore.subscribe((next, prev) => {
      if (next.activeScenarioId !== prev.activeScenarioId && next.activeScenarioId !== 'custom') record('scenarios', next.activeScenarioId);
      if (!next.output || next.output === prev.output) return;
      if (next.input.efficiencyMode === 'operating_curve' && next.output.turbineEfficiency >= 0.919) award('bep');
      if (!prev.output) return;
      const before = prev.output.warnings.map((w) => w.code);
      const after = next.output.warnings.map((w) => w.code);
      if (isCavitating(before) && !isCavitating(after) && next.output.electricalGeneratedPowerW > 0) award('cavitation');
      if (prev.input.operatingCondition === 'startup' && next.input.operatingCondition !== 'startup' && next.output.electricalGeneratedPowerW > 0) award('sync');
    });
  }, [pathname, record, award]);
  return null;
}
