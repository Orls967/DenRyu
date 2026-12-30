import { assetUrl } from '@/assets/registry';

/** Monochrome SVG icon tinted with the current text colour (CSS mask). */
export function AssetIcon({ src, className = 'h-3.5 w-3.5', title }: { src: string; className?: string; title?: string }) {
  const url = `url("${assetUrl(src)}")`;
  return (
    <span
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        WebkitMaskImage: url,
        maskImage: url,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  );
}
