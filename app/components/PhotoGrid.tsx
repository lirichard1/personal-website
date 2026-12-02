"use client"
import Image from 'next/image';

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
}

interface PhotoGridProps {
  photos?: PhotoItem[];
}

// Default placeholder data for 8 photos (4 columns x 2 rows)
const defaultPhotos: PhotoItem[] = [
  { id: '1', src: '/point.png', alt: 'Photo 1' },
  { id: '2', src: '/point_1.png', alt: 'Photo 2' },
  { id: '3', src: '/point_2.png', alt: 'Photo 3' },
  { id: '4', src: '/point_3.png', alt: 'Photo 4' },
  { id: '5', src: '/inference.png', alt: 'Photo 5' },
  { id: '6', src: '/inference1.png', alt: 'Photo 6' },
  { id: '7', src: '/inference2.png', alt: 'Photo 7' },
  { id: '8', src: '/inference3.png', alt: 'Photo 8' },
];

export default function PhotoGrid({ photos = defaultPhotos }: PhotoGridProps) {
  const gridPhotos = photos.slice(0, 8);

  return (
    <section className="mx-auto w-full max-w-4xl px-4">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
        {gridPhotos.map((photo) => (
          <div
            key={photo.id}
            className="group relative aspect-square w-full overflow-hidden rounded-xl bg-neutral-100 shadow-sm"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
