import { cn } from '@/lib/utils';

/**
 * Surí brand lockup — recreation of the supplied logo (a slatted bench/table
 * mark + "SURI / furnishing & design"). Drawn in `currentColor` so it inverts
 * cleanly on light (ink) and dark (cream) surfaces.
 *
 * To swap in the official vector: replace the <svg> mark below, or drop an
 * SVG at /public/brand/suri-logo.svg and render it via <img>.
 */

function SuriMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 108 96"
      role="img"
      aria-hidden="true"
      className={cn('h-full w-auto', className)}
      fill="currentColor"
    >
      {/* Two top slats — the seat / tabletop */}
      <rect x="2" y="6" width="104" height="12" rx="1.5" />
      <rect x="2" y="25" width="104" height="12" rx="1.5" />
      {/* Apron / stretcher connecting the legs */}
      <rect x="2" y="58" width="104" height="12" rx="1.5" />
      {/* Legs */}
      <rect x="12" y="44" width="12" height="46" rx="1.5" />
      <rect x="84" y="44" width="12" height="46" rx="1.5" />
    </svg>
  );
}

export default function SuriLogo({
  className,
  variant = 'lockup',
  subtitle = true,
}: {
  className?: string;
  variant?: 'lockup' | 'mark';
  subtitle?: boolean;
}) {
  if (variant === 'mark') {
    return <SuriMark className={className} />;
  }

  return (
    <span className={cn('inline-flex items-center gap-3 leading-none', className)}>
      <SuriMark className="h-[1.65em] shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-sans text-[1.25em] font-extrabold tracking-[0.28em] [text-indent:0.28em]">
          SURI
        </span>
        {subtitle && (
          <span className="mt-[0.35em] font-sans text-[0.5em] font-bold tracking-[0.12em]">
            furnishing &amp; design
          </span>
        )}
      </span>
    </span>
  );
}
