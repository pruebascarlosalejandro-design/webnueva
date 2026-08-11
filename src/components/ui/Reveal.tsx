import { cn } from '@/lib/utils';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Stagger index — multiplies the base delay for editorial cascades. */
  delay?: number;
  as?: 'div' | 'span' | 'li' | 'section' | 'figure' | 'header';
};

/**
 * Elegant entrance: fade + a short rise, played on mount via a CSS animation
 * (`.reveal-up`). CSS-driven on purpose — under reduced motion the global
 * @media rule makes it instant, so content is guaranteed visible for everyone
 * with no JS, no IntersectionObserver, and no hydration coupling.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: RevealProps) {
  return (
    <Tag className={cn('reveal-up', className)} style={{ animationDelay: `${delay * 80}ms` }}>
      {children}
    </Tag>
  );
}
