"use client";

import { Camera, ChevronLeft, ChevronRight, ImageIcon, Play } from "lucide-react";
import Image from "next/image";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { Button } from "@/shared/components/ui/Button";
import { Dialog } from "@/shared/components/ui/Dialog";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  GALLERY_SHOW_WISHLIST,
  GALLERY_WISHLIST,
  getPublishablePhotos,
  youtubeEmbedUrl,
  type GalleryCategory,
  type GalleryPhoto,
  type GalleryWish,
} from "./galleryData";
import styles from "./ClassGallery.module.css";

type Item = { id: string; category: GalleryCategory; caption: string; photo?: GalleryPhoto; wish?: GalleryWish };

const TONE: Record<GalleryCategory, string> = { class: styles.tonePink, activity: styles.toneMint, event: styles.toneSky };
const CATEGORY_LABEL: Record<GalleryCategory, string> = { class: "Giờ học", activity: "Hoạt động", event: "Sự kiện" };

function TileArt({ item, large = false }: { item: Item; large?: boolean }) {
  const t = useT();
  if (item.photo) {
    const img = item.photo.image;
    return (
      <>
        <Image
          src={img.src}
          width={img.width}
          height={img.height}
          alt={t(img.alt)}
          className={styles.photo}
          sizes={large ? "(min-width: 768px) 880px, 100vw" : "(min-width: 768px) 420px, (min-width: 480px) 50vw, 100vw"}
        />
        {item.photo.video ? (
          <span className={styles.playBadge} aria-hidden="true">
            <Play size={large ? 28 : 20} fill="currentColor" />
          </span>
        ) : null}
      </>
    );
  }
  return (
    <span className={styles.wishArt} aria-hidden="true">
      <MascotFigure name={item.wish!.mascot} size={large ? 160 : 96} />
      <Camera size={large ? 28 : 20} className={styles.camera} />
    </span>
  );
}

/**
 * Class photo gallery for the landing page and the homepage (D-49). Real photos only with consent;
 * until then the draft site shows labelled frames describing the photos it waits for.
 * The parent renders the <section> and points aria-labelledby at `headingId`.
 */
export function ClassGallery({
  headingId,
  variant = "section",
  headingLevel = "h2",
  labelledBy,
}: {
  headingId?: string;
  variant?: "section" | "page";
  headingLevel?: "h2" | "h3";
  labelledBy?: string;
}) {
  const t = useT();
  const photos = getPublishablePhotos(GALLERY_PHOTOS);
  const usingWishlist = photos.length === 0;
  const all: Item[] = usingWishlist
    ? GALLERY_WISHLIST.map((w) => ({ id: w.id, category: w.category, caption: w.caption, wish: w }))
    : photos.map((p) => ({ id: p.id, category: p.category, caption: p.caption, photo: p }));

  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (usingWishlist && !GALLERY_SHOW_WISHLIST) return null;

  const items = filter === "all" ? all : all.filter((i) => i.category === filter);
  const current = openIndex === null ? null : items[openIndex];
  const step = (d: number) => setOpenIndex((i) => (i === null ? i : (i + d + items.length) % items.length));
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };
  const Heading = headingLevel;

  return (
    <div className={styles.gallery} aria-labelledby={variant === "page" ? labelledBy : undefined}>
      <div className={styles.head}>
        {variant === "section" ? (
          <div>
            <Heading id={headingId} className={styles.title}>
              <T>Thư viện ảnh lớp học</T>
            </Heading>
            <p className={styles.subtitle}>
              <T>Những khoảnh khắc học mà chơi ở lớp cô Minh Thư.</T>
            </p>
            {usingWishlist ? (
              <p className={styles.draftNote}>
                <ImageIcon size={14} aria-hidden="true" />{" "}
                <T>Khung ảnh minh họa: chờ cô Thư gửi ảnh lớp học thật kèm đồng ý của phụ huynh (D-49)</T>
              </p>
            ) : null}
          </div>
        ) : null}
        <div className={styles.filters} role="group" aria-label={t("Lọc ảnh theo chủ đề")}>
          {GALLERY_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={styles.filter}
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              <T>{c.label}</T>
            </button>
          ))}
        </div>
      </div>

      <ul className={`${styles.grid} ${variant === "page" ? styles.gridPage : ""}`}>
        {items.map((item, i) => (
          <li
            key={item.id}
            className={`${styles.tile} ${TONE[item.category]}`}
            // justified rows: each tile grows in proportion to its photo (portraits trimmed to 4:5 at most), so rows stay level without blowing photos up
            style={{ "--ar": item.photo ? Math.max(item.photo.image.width / item.photo.image.height, 0.8) : 4 / 3 } as CSSProperties}
          >
            <button type="button" className={styles.tileBtn} onClick={() => setOpenIndex(i)}>
              <TileArt item={item} />
              <span className={styles.caption}>
                <span className={styles.captionText}>
                  <T>{item.caption}</T>
                </span>
                <span className={styles.chip}>
                  {item.wish ? <T>Chờ ảnh thật</T> : item.photo?.video ? <T>Video</T> : <T>{CATEGORY_LABEL[item.category]}</T>}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog
        open={current !== null}
        onClose={() => setOpenIndex(null)}
        className={styles.dialog}
        closeLabel={t("Đóng")}
        title={current ? t(current.caption) : ""}
        description={
          current
            ? t("{category} · Ảnh {n}/{total}", { category: t(CATEGORY_LABEL[current.category]), n: (openIndex ?? 0) + 1, total: items.length })
            : undefined
        }
      >
        {current ? (
          <div className={styles.viewer} onKeyDown={onKey}>
            <div className={`${styles.frame} ${TONE[current.category]}`}>
              {current.photo?.video?.kind === "mp4" ? (
                <video
                  key={current.id}
                  className={styles.video}
                  src={current.photo.video.src}
                  poster={current.photo.image.src}
                  controls
                  preload="none"
                  playsInline
                  aria-label={t(current.photo.image.alt)}
                >
                  {current.photo.video.captions ? (
                    <track kind="captions" src={current.photo.video.captions} srcLang="vi" label="Tiếng Việt" default />
                  ) : null}
                </video>
              ) : current.photo?.video?.kind === "youtube" ? (
                <iframe
                  key={current.id}
                  className={styles.video}
                  src={youtubeEmbedUrl(current.photo.video.id)}
                  title={t(current.caption)}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <TileArt item={current} large />
              )}
            </div>
            {current.wish ? (
              <p className={styles.wishNote}>
                <T>Khung này chờ ảnh thật từ lớp học. Ảnh chỉ được đăng khi phụ huynh đồng ý (và bé đồng ý nếu bé từ 7 tuổi và lộ mặt).</T>
              </p>
            ) : null}
            {items.length > 1 ? (
              <div className={styles.nav}>
                <Button variant="outline" onClick={() => step(-1)}>
                  <ChevronLeft size={18} aria-hidden="true" /> <T>Ảnh trước</T>
                </Button>
                <Button variant="outline" onClick={() => step(1)}>
                  <T>Ảnh sau</T> <ChevronRight size={18} aria-hidden="true" />
                </Button>
              </div>
            ) : null}
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
