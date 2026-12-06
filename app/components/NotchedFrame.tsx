import Image, { type StaticImageData } from "next/image";
import styles from "./NotchedFrame.module.css";

type NotchedFrameProps = {
  image: { src: string | StaticImageData; alt: string };
  topEnd?: React.ReactNode;
  bottomStart?: React.ReactNode;
  preload?: boolean;
  className?: string;
};

export function NotchedFrame({ image, topEnd, bottomStart, preload, className = "" }: NotchedFrameProps) {
  return (
    <figure className={`${styles.frame} bg-raised rounded-frame p-frame-pad ${className}`}>
      <div className={styles.media}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload={preload}
          sizes="(min-width: 72rem) 70rem, 100vw"
          className="rounded-media object-cover animate-pour-in"
        />
      </div>
      {topEnd && <div className={`${styles.tab} ${styles.topEnd}`}>{topEnd}</div>}
      {bottomStart && <div className={`${styles.tab} ${styles.bottomStart}`}>{bottomStart}</div>}
    </figure>
  );
}
