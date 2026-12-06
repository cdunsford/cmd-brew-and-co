import Image from "next/image";
import type { Photo } from "../data/images";

/** The one roast-green panel per page. Headline overlaps the photo by one column on lg. */
export function FeaturePanel({
  id,
  title,
  photo,
  caption,
  action,
  className = "",
}: {
  id: string;
  title: string;
  photo: Photo;
  caption: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      data-tone="roast"
      aria-labelledby={id}
      className={`rounded-panel px-gutter py-section-sm lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6 ${className}`}
    >
      <h2
        id={id}
        className="relative z-10 font-display font-display-heavy uppercase text-display-xl text-headline lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pt-12"
      >
        {title}
      </h2>
      <div className="relative mt-8 aspect-[4/5] lg:col-span-5 lg:col-start-4 lg:row-start-1 lg:mt-28">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 64rem) 28rem, 90vw"
          className="rounded-media object-cover"
        />
      </div>
      <div className="relative -mt-12 mx-4 lg:col-span-4 lg:col-start-7 lg:row-start-2 lg:-mt-16 lg:mx-0">
        <div className="max-w-[34ch] rounded-card bg-raised p-6 text-small text-fg">{caption}</div>
        {action && <div className="mt-6">{action}</div>}
      </div>
    </section>
  );
}
