"use client";

import { Download, FileText, Lightbulb } from "lucide-react";
import Image from "next/image";
import { formatFileSize } from "@/shared/components/media/fileUploadLogic";
import { useI18n, useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import {
  formatDuration,
  tableOfContents,
  type ArticleBlock,
} from "./articleModel";
import styles from "./Article.module.css";

export function ArticleBody({
  body,
  fileSizes,
}: {
  body: readonly ArticleBlock[];
  fileSizes: Readonly<Record<string, number>>;
}) {
  const { locale } = useI18n();
  const t = useT();
  const toc = tableOfContents(body);
  const tocIdByBlockIdx = new Map<number, string>();
  let h2Cursor = 0;
  body.forEach((b, i) => {
    if (b.type === "h2") {
      const entry = toc[h2Cursor++];
      if (entry) tocIdByBlockIdx.set(i, entry.id);
    }
  });

  return (
    <div className={styles.body}>
      {body.map((block, idx) => {
        if (block.type === "p") {
          return (
            <p key={idx} className={styles.paragraph}>
              <T>{block.text}</T>
            </p>
          );
        }

        if (block.type === "h2") {
          return (
            <h2 key={idx} id={tocIdByBlockIdx.get(idx)} className={styles.h2}>
              <T>{block.text}</T>
            </h2>
          );
        }

        if (block.type === "list") {
          const ListTag = block.ordered ? "ol" : "ul";
          return (
            <ListTag key={idx} className={styles.list}>
              {block.items.map((item) => (
                <li key={item}>
                  <T>{item}</T>
                </li>
              ))}
            </ListTag>
          );
        }

        if (block.type === "callout") {
          return (
            <aside
              key={idx}
              aria-label={t(block.title)}
              className={styles.callout}
            >
              <div className={styles.calloutHead}>
                <Lightbulb
                  size={18}
                  className={styles.calloutIcon}
                  aria-hidden="true"
                />
                <span>
                  <T>{block.title}</T>
                </span>
              </div>
              <p className={styles.calloutText}>
                <T>{block.text}</T>
              </p>
            </aside>
          );
        }

        if (block.type === "image") {
          return (
            <figure key={idx} className={styles.figure}>
              {block.fit === "cutout" ? (
                <div className={styles.cutoutPanel}>
                  <Image
                    src={block.src}
                    alt={t(block.alt)}
                    width={block.width}
                    height={block.height}
                    unoptimized
                    className={styles.cutoutImg}
                  />
                </div>
              ) : (
                <Image
                  src={block.src}
                  alt={t(block.alt)}
                  width={block.width}
                  height={block.height}
                  unoptimized
                  className={styles.sceneImg}
                />
              )}
              {block.caption && (
                <figcaption className={styles.caption}>
                  <T>{block.caption}</T>
                </figcaption>
              )}
            </figure>
          );
        }

        if (block.type === "video") {
          const dur = formatDuration(block.durationSec);
          return (
            <figure key={idx} className={styles.figure}>
              <video
                controls
                preload="none"
                poster={block.poster}
                playsInline
                className={styles.videoEl}
              >
                <source src={block.src} type="video/mp4" />
                {block.tracks.map((tr) => (
                  <track
                    key={`${tr.lang}-${tr.src}`}
                    kind="captions"
                    srcLang={tr.lang}
                    label={tr.lang === "vi" ? t("Tiếng Việt") : "English"}
                    src={tr.src}
                    default={tr.lang === locale}
                  />
                ))}
              </video>
              <figcaption className={styles.caption}>
                <div className={styles.videoCaptionRow}>
                  <span className={styles.videoTitle}>
                    <T>{block.title}</T>
                  </span>
                  <span
                    className={styles.videoDuration}
                    aria-label={`${t("Thời lượng")} ${dur}`}
                  >
                    {dur}
                  </span>
                </div>
                {block.caption && (
                  <p style={{ margin: "var(--space-1) 0 0" }}>
                    <T>{block.caption}</T>
                  </p>
                )}
              </figcaption>
              {block.transcript.length > 0 && (
                <details className={styles.transcriptBox}>
                  <summary className={styles.transcriptSummary}>
                    <T>Xem lời thoại</T>
                  </summary>
                  <div className={styles.transcriptLines}>
                    {block.transcript.map((line) => (
                      <p key={line}>
                        <T>{line}</T>
                      </p>
                    ))}
                  </div>
                </details>
              )}
            </figure>
          );
        }

        // block.type === "file"
        const bytes = fileSizes[block.href];
        const sizeText = bytes != null ? formatFileSize(bytes) : "";
        const metaText = sizeText ? `${block.format} · ${sizeText}` : block.format;
        const downloadLabel = sizeText
          ? t("Tải xuống {title} ({format}, {size})", {
              title: t(block.title),
              format: block.format,
              size: sizeText,
            })
          : `${t("Tải xuống")} ${t(block.title)} (${block.format})`;

        return (
          <div key={idx} className={styles.fileCard}>
            <div className={styles.fileThumb} aria-hidden="true">
              <FileText size={20} />
              <span>{block.format}</span>
            </div>
            <div className={styles.fileBody}>
              <a href={block.href} className={styles.fileTitleLink}>
                <T>{block.title}</T>
              </a>
              <p className={styles.fileMeta}>{metaText}</p>
              <p className={styles.fileDesc}>
                <T>{block.description}</T>
              </p>
              <a
                href={block.href}
                download
                aria-label={downloadLabel}
                className={styles.fileDownloadBtn}
              >
                <Download size={16} aria-hidden="true" />
                <span>
                  <T>Tải xuống</T>
                </span>
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
