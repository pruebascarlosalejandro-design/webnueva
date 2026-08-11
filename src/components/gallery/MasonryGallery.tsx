import Image from 'next/image';
import type { SuriImage } from '@/content/images';
import { cn } from '@/lib/utils';

function GalleryItem({ img, index }: { img: SuriImage; index: number }) {
  return (
    <div
      className="reveal-up mb-5 break-inside-avoid"
      style={{ animationDelay: `${(index % 6) * 70}ms` }}
    >
      <div className="group relative overflow-hidden rounded-[var(--radius-suri)] bg-linen">
        <Image
          src={img.src}
          alt={img.alt}
          width={1200}
          height={1500}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="h-auto w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}

export default function MasonryGallery({
  images,
  columns = 3,
  className,
}: {
  images: readonly SuriImage[];
  columns?: 2 | 3;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'gap-5 [column-gap:1.25rem]',
        columns === 3 ? 'columns-1 sm:columns-2 lg:columns-3' : 'columns-1 sm:columns-2',
        className,
      )}
    >
      {images.map((img, i) => (
        <GalleryItem key={img.src} img={img} index={i} />
      ))}
    </div>
  );
}
