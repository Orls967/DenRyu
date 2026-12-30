import { HelpCircle } from 'lucide-react';
import { useLightboxStore, type LightboxItem } from '@/stores/lightboxStore';

/** Small help button that opens one or more guide cards in the image viewer. */
export function GuideButton({ label, items }: { label: string; items: LightboxItem[] }) {
  const open = useLightboxStore((s) => s.open);
  return (
    <button type="button" aria-label={`Guide: ${label}`} title={`Guide: ${label}`} onClick={() => open(items, 0)} className="inline-flex shrink-0 rounded text-text-muted hover:text-cyan-accent">
      <HelpCircle className="h-3.5 w-3.5" />
    </button>
  );
}
