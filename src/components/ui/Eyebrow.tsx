import { cn } from '@/lib/utils';

/**
 * The atelier "spec label": a small mono caption with a lead rule.
 * Recurs above every section as a craft signature.
 */
export default function Eyebrow({
  children,
  className,
  rule = true,
}: {
  children: React.ReactNode;
  className?: string;
  rule?: boolean;
}) {
  return (
    <span className={cn('eyebrow inline-flex items-center gap-3', className)}>
      {rule && <span aria-hidden className="h-px w-8 bg-clay/60" />}
      {children}
    </span>
  );
}
