import Image from "next/image";
import { heroPhotoSrc, type HeroSlide } from "./heroSlides";
import styles from "./Landing.module.css";

/** Full-bleed photo behind each slide (≥1024px); crossfades with the active slide. Decorative: the slide's own image carries the alt. */
export function HeroSceneBackground({
  slides,
  currentIndex,
}: {
  slides: readonly HeroSlide[];
  currentIndex: number;
}) {
  return (
    <div aria-hidden="true" className={styles.heroScenes}>
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          data-tone={slide.tone}
          className={`${styles.heroScene} ${i === currentIndex ? styles.heroSceneActive : ""}`}
        >
          <Image
            src={heroPhotoSrc(slide)}
            alt=""
            fill
            sizes="100vw"
            unoptimized
            preload={i === 0}
            className={styles.heroPhoto}
          />
        </div>
      ))}
    </div>
  );
}
