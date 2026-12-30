import { Clapperboard, Square } from 'lucide-react';

export type Cinematic = { kind: 'tour'; file: string } | { kind: 'macro'; file: string };

const ITEMS: { file: string; kind: Cinematic['kind']; label: string }[] = [
  { kind: 'tour', file: 'data-packs/tour-full-plant-cinematic.json', label: 'Whole plant flight' },
  { kind: 'tour', file: 'data-packs/tour-water-drop-pov.json', label: 'Follow a drop of water' },
  { kind: 'tour', file: 'data-packs/tour-francis-macro-orbit.json', label: 'Around the Francis runner' },
  { kind: 'tour', file: 'data-packs/tour-electrical-bus-to-grid.json', label: 'Busbar to grid' },
  { kind: 'macro', file: 'data-packs/choreography/choreo-macro-dam-to-grid-flyover.json', label: 'Dam to grid overview' },
  { kind: 'macro', file: 'data-packs/choreography/choreo-macro-francis-pit.json', label: 'Turbine pit, opened up' },
  { kind: 'macro', file: 'data-packs/choreography/choreo-macro-generator-airgap.json', label: 'Generator air gap' },
];

/** Starts one of the scripted camera flights over the journey scene. */
export function CinematicMenu({ active, waypoint, onStart, onStop }: { active: Cinematic | null; waypoint: string; onStart: (c: Cinematic) => void; onStop: () => void }) {
  return (
    <div className="pointer-events-auto flex items-center gap-2 rounded-md border border-subtle bg-surface/90 px-2.5 py-1.5 text-xs">
      <Clapperboard className="h-3.5 w-3.5 text-cyan-accent" />
      {active ? (
        <>
          <span className="text-text-primary">{waypoint || ITEMS.find((i) => i.file === active.file)?.label}</span>
          <button type="button" onClick={onStop} className="inline-flex items-center gap-1 text-cyan-accent hover:underline"><Square className="h-3 w-3" />Stop flight</button>
        </>
      ) : (
        <select
          aria-label="Camera flights"
          value=""
          onChange={(e) => {
            const item = ITEMS.find((i) => i.file === e.target.value);
            if (item) onStart({ kind: item.kind, file: item.file });
          }}
          className="bg-transparent text-xs text-text-primary focus:outline-none"
        >
          <option value="">Camera flights</option>
          {ITEMS.map((i) => <option key={i.file} value={i.file}>{i.label}</option>)}
        </select>
      )}
    </div>
  );
}
