import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AssetImage } from '@/components/assets/AssetImage';
import { Button } from '@/components/ui/Primitives';
import { usePrefsStore } from '@/stores/prefsStore';

const STEPS = [
  { file: 'onboard-01-welcome-3d-navigation', alt: 'Move around the plant: drag to orbit, right-drag to pan, scroll to zoom' },
  { file: 'onboard-02-click-isolate-explode', alt: 'Click any of the 36 components to inspect it, isolate it or explode the view' },
  { file: 'onboard-03-follow-9stage-energy', alt: 'Follow the nine-stage Energy Journey' },
  { file: 'onboard-04-run-scenarios-a-to-f', alt: 'Run scenarios A to F in the simulator' },
  { file: 'onboard-05-verify-rust-python-parity', alt: 'The Rust engine and the Python service are cross-checked' },
  { file: 'onboard-06-keyboard-a11y-offline', alt: 'Keyboard control and the 2D schematic work without 3D' },
];

/** Six-step introduction. Opened on request, so it never blocks the page. */
export function OnboardingTour({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const setPrefs = usePrefsStore((s) => s.setPrefs);
  const next = useRef<HTMLButtonElement>(null);
  const finish = () => {
    setPrefs({ onboardingSeen: true });
    onClose();
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;
  useEffect(() => {
    next.current?.focus();
    const key = (e: KeyboardEvent) => e.key === 'Escape' && finishRef.current();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  const current = STEPS[step];
  const last = step === STEPS.length - 1;
  return (
    <div role="dialog" aria-modal="true" aria-label="Quick start" className="fixed inset-0 z-[60] flex items-center justify-center bg-canvas/85 p-4" onClick={finish}>
      <div className="w-full max-w-2xl rounded-md border border-subtle bg-surface p-4" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-base font-semibold">Quick start</h2>
          <button type="button" aria-label="Close quick start" onClick={finish} className="rounded border border-subtle p-1.5 hover:border-cyan-accent"><X className="h-4 w-4" /></button>
        </div>
        <AssetImage key={current.file} src={`images/onboarding/${current.file}.svg`} alt={current.alt} eager />
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-text-secondary">{step + 1} / {STEPS.length}</span>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>Back</Button>
            <button ref={next} type="button" onClick={() => (last ? finish() : setStep((s) => s + 1))} className="rounded border border-cyan-accent bg-cyan-accent/15 px-3 py-1.5 text-xs font-medium text-cyan-accent hover:bg-cyan-accent/25">
              {last ? 'Done' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
