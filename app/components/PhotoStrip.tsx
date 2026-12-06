import Image from "next/image";
import type { Photo } from "../data/images";

/** Four 4:5 photos in a tight row. Order: drink, making, savoury, sweet. */
export function PhotoStrip({
  items,
  className = "",
}: {
  items: { photo: Photo; caption?: string }[];
  className?: string;
}) {
  return (
    <ul className={`grid grid-cols-2 gap-2 md:grid-cols-4 ${className}`}>
      {items.map(({ photo, caption }) => (
        <li key={photo.src}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-card">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 48rem) 25vw, 50vw" className="object-cover" />
          </div>
          {caption && <p className="mt-2 text-small text-fg-muted">{caption}</p>}
        </li>
      ))}
    </ul>
  );
}
