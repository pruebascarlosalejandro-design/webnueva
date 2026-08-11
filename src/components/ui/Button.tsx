import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const button = cva(
  'group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-tight ' +
    'transition-[background-color,border-color,color,transform] duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2',
  {
    variants: {
      variant: {
        solid: 'bg-espresso text-cream hover:bg-clay-deep',
        cream: 'bg-cream text-espresso hover:bg-clay-warm',
        outline: 'border border-ink/20 text-ink hover:border-clay hover:text-clay',
        ghost: 'text-clay hover:text-clay-deep px-0',
      },
      size: {
        md: 'px-6 py-3.5 text-[0.9rem]',
        sm: 'px-5 py-2.5 text-[0.82rem]',
      },
    },
    defaultVariants: { variant: 'solid', size: 'md' },
  },
);

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  arrow?: boolean;
} & VariantProps<typeof button>;

export default function Button({
  href,
  children,
  variant,
  size,
  className,
  external,
  arrow = true,
}: ButtonProps) {
  const isExternal =
    external ?? (href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel'));

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
          strokeWidth={2}
        />
      )}
    </>
  );

  const classes = cn(button({ variant, size }), className);

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
