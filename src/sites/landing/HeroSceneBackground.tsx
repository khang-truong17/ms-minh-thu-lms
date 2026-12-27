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
  const firstDesktopSrc = slides[0] ? heroPhotoSrc(slides[0]) : null;

  return (
    <div aria-hidden="true" className={styles.heroScenes}>
      {/* Preload slide 0 only on ≥1024px; below 1024px .heroScenes is display:none and StagePhoto serves the mobile asset. */}
      {firstDesktopSrc ? (
        <link rel="preload" as="image" href={firstDesktopSrc} media="(min-width: 1024px)" />
      ) : null}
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
            className={styles.heroPhoto}
          />
        </div>
      ))}
    </div>
  );
}
