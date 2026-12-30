import { useNavigate } from 'react-router-dom';
import { AssetImage } from '@/components/assets/AssetImage';
import { usePrefsStore } from '@/stores/prefsStore';

const PERSONAS = [
  { id: 'undergrad', file: 'persona-01-undergrad-engineering-student', label: 'Engineering student', to: '/anatomy?component=comp-runner&mode=exploded' },
  { id: 'highschool', file: 'persona-02-highschool-stem-learner', label: 'High school learner', to: '/journey' },
  { id: 'operator', file: 'persona-03-plant-trainee-operator', label: 'Trainee operator', to: '/simulator' },
  { id: 'educator', file: 'persona-04-university-educator-lecturer', label: 'Educator', to: '/resources?section=curriculum' },
  { id: 'visitor', file: 'persona-05-museum-science-visitor', label: 'Museum visitor', to: '/journey?play=1' },
  { id: 'developer', file: 'persona-06-open-source-developer', label: 'Developer', to: '/resources?section=data' },
];

export function LearningPaths() {
  const persona = usePrefsStore((s) => s.persona);
  const setPrefs = usePrefsStore((s) => s.setPrefs);
  const navigate = useNavigate();
  return (
    <section className="space-y-3">
      <div>
        <h2 className="font-display text-lg font-semibold text-text-primary">Pick a starting point</h2>
        <p className="text-xs text-text-secondary">Each path opens the part of the app that suits it best.</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {PERSONAS.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-label={`Start as ${p.label}`}
            aria-pressed={persona === p.id}
            onClick={() => {
              setPrefs({ persona: p.id });
              navigate(p.to);
            }}
            className={`overflow-hidden rounded-md border bg-surface text-left transition-colors hover:border-cyan-accent/60 ${persona === p.id ? 'border-cyan-accent' : 'border-subtle'}`}
          >
            <AssetImage src={`images/personas/${p.file}.svg`} alt="" />
          </button>
        ))}
      </div>
    </section>
  );
}
