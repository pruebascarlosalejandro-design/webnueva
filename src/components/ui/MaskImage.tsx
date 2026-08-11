import Image from 'next/image';
import { cn } from '@/lib/utils';

type MaskImageProps = {
  src: string;
  alt: string;
  className?: string;
  /** Aspect ratio utility, e.g. 'aspect-[4/5]'. */
  ratio?: string;
  priority?: boolean;
  sizes?: string;
  delay?: number;
};

/**
 * Editorial image reveal: the frame wipes open (CSS `.reveal-mask`). CSS-driven
 * so it is instant under reduced motion and never leaves the image hidden. The
 * container's transform is left free so callers can add a hover zoom.
 */
export default function MaskImage({
  src,
  alt,
  className,
  ratio = 'aspect-[4/5]',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  delay = 0,
}: MaskImageProps) {
  return (
    <div
      className={cn('reveal-mask relative overflow-hidden bg-linen', ratio, className)}
      style={{ animationDelay: `${delay * 90}ms` }}
    >
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
    </div>
  );
}
