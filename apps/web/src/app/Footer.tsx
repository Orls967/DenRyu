import { Link } from 'react-router-dom';
import { assetUrl } from '@/assets/registry';
import { usePrefsStore } from '@/stores/prefsStore';

export function Footer() {
  const light = usePrefsStore((s) => s.theme) === 'classroom';
  return (
    <footer className="mt-8 border-t border-subtle bg-surface">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <img src={assetUrl(`images/brand/denryu-logo-horizontal-${light ? 'light' : 'dark'}.svg`)} alt="DENRYU" className="h-10" loading="lazy" />
        <p className="max-w-xl text-xs text-text-secondary">
          Synthetic educational model of one Francis hydro unit. Not plant telemetry, an OEM datasheet, or a design tool.
        </p>
        <div className="flex items-center gap-4 text-xs">
          <Link to="/resources" className="text-cyan-accent hover:underline">Learning Lab</Link>
          <Link to="/library" className="text-cyan-accent hover:underline">Sources and assumptions</Link>
          <img src={assetUrl('images/brand/denryu-unit01-stamp.svg')} alt="Unit 01, 50 Hz, 24 poles" className="hidden h-9 md:block" loading="lazy" />
        </div>
      </div>
    </footer>
  );
}
