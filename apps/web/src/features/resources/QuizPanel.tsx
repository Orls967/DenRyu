import { useEffect, useMemo, useState } from 'react';
import { assetUrl } from '@/assets/registry';
import { fetchAssetJson } from '@/components/assets/useAssets';
import { Button } from '@/components/ui/Primitives';
import { playSonification } from '@/services/audio';
import { usePrefsStore } from '@/stores/prefsStore';
import { useProgressStore } from '@/stores/progressStore';

interface Question {
  id: string;
  prompt: string;
  correct: string;
  options: string[];
}

const plain = (html: string) => new DOMParser().parseFromString(html, 'text/html').body.textContent?.trim() ?? '';

/** Stable pseudo-random order, so options do not jump between renders. */
const shuffle = (items: string[], seed: number) =>
  items.map((v, i) => ({ v, k: Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453 % 1 })).sort((a, b) => a.k - b.k).map((x) => x.v);

async function loadQuestions(indonesian: boolean, seed: number): Promise<Question[]> {
  if (indonesian) {
    const res = await fetch(assetUrl('media/lms/denryu-quiz-bank-50-questions-id.xml'));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const doc = new DOMParser().parseFromString(await res.text(), 'application/xml');
    return [...doc.querySelectorAll('question[type="multichoice"]')].map((q, i) => {
      const answers = [...q.querySelectorAll('answer')].map((a) => ({ text: plain(a.querySelector('text')?.textContent ?? ''), right: a.getAttribute('fraction') === '100' }));
      return {
        id: q.querySelector('name text')?.textContent ?? String(i),
        prompt: plain(q.querySelector('questiontext text')?.textContent ?? ''),
        correct: answers.find((a) => a.right)?.text ?? '',
        options: shuffle(answers.map((a) => a.text), seed + i),
      };
    });
  }
  const bank = await fetchAssetJson<{ items: { id: string; prompt: string; correct: string; distractors: string[] }[] }>('media/lms/denryu-quiz-bank-qti-v21.json');
  return bank.items.map((q, i) => ({ id: q.id, prompt: q.prompt, correct: q.correct, options: shuffle([q.correct, ...q.distractors], seed + i) }));
}

export function QuizPanel() {
  const language = usePrefsStore((s) => s.language);
  const award = useProgressStore((s) => s.award);
  const [seed, setSeed] = useState(1);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const indonesian = language === 'id';

  useEffect(() => {
    let live = true;
    setAnswers({});
    setIndex(0);
    setError(null);
    loadQuestions(indonesian, seed).then((q) => live && setQuestions(q), (e: Error) => live && setError(e.message));
    return () => {
      live = false;
    };
  }, [indonesian, seed]);

  const score = useMemo(() => questions.filter((q) => answers[q.id] === q.correct).length, [questions, answers]);
  if (error) return <p className="text-sm text-status-warning">The quiz could not be loaded ({error}).</p>;
  const q = questions[index];
  if (!q) return null;
  const picked = answers[q.id];
  const answered = Object.keys(answers).length;
  const finished = answered === questions.length;

  const answer = (option: string) => {
    if (picked) return;
    const next = { ...answers, [q.id]: option };
    setAnswers(next);
    playSonification(option === q.correct ? 'quiz-correct' : 'quiz-review');
    if (questions.every((x) => next[x.id] === x.correct)) award('quiz');
  };

  return (
    <div className="max-w-2xl space-y-3" lang={indonesian ? 'id' : 'en'}>
      <div className="flex items-center justify-between text-xs text-text-secondary">
        <span>Question {index + 1} of {questions.length}</span>
        <span className="font-mono">{score} correct of {answered} answered</span>
      </div>
      <p className="text-base font-medium text-text-primary">{q.prompt}</p>
      <div className="grid gap-2">
        {q.options.map((option) => {
          const right = picked && option === q.correct;
          const wrong = picked === option && option !== q.correct;
          return (
            <button
              key={option}
              type="button"
              disabled={Boolean(picked)}
              onClick={() => answer(option)}
              className={`rounded border px-3 py-2 text-left text-sm ${right ? 'border-status-success bg-status-success/10 text-status-success' : wrong ? 'border-status-error bg-status-error/10 text-status-error' : 'border-subtle bg-canvas text-text-primary enabled:hover:border-cyan-accent'}`}
            >
              {option}
              {right ? ' (correct)' : wrong ? ' (your answer)' : ''}
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</Button>
        <Button size="sm" variant="primary" disabled={index === questions.length - 1} onClick={() => setIndex(index + 1)}>Next question</Button>
        {answered ? <Button size="sm" variant="ghost" onClick={() => setSeed(seed + 1)}>Start over</Button> : null}
        {finished ? <span className="text-sm text-text-primary">Final score: {score} of {questions.length}</span> : null}
      </div>
    </div>
  );
}
