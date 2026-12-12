// T-075: article body as typed blocks (no markdown dependency), plus the pure helpers the article page needs.

export interface ArticleCover {
  src: string;
  /** Evening version shown in the dark theme (memory: dark mode = evening scene, never inverted). */
  eveningSrc?: string;
  alt: string;
  width: number;
  height: number;
}

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: readonly string[]; ordered?: boolean }
  | { type: "callout"; title: string; text: string }
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
      /** "cutout" = transparent character/object, drawn on a tinted panel; "scene" = full-bleed picture. */
      fit: "scene" | "cutout";
    }
  | {
      type: "video";
      src: string;
      poster: string;
      title: string;
      durationSec: number;
      tracks: readonly { lang: "vi" | "en"; src: string }[];
      transcript: readonly string[];
      caption?: string;
    }
  | {
      type: "file";
      href: string;
      title: string;
      format: "PDF" | "DOCX" | "XLSX" | "PPTX";
      description: string;
    };

export interface TocEntry {
  id: string;
  text: string;
}

/** URL-safe id from a Vietnamese heading: "Sau buổi kiểm tra" → "sau-buoi-kiem-tra". */
export function headingId(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** One entry per h2, ids made unique in order ("x", "x-2", ...). The page uses the same ids on the headings. */
export function tableOfContents(body: readonly ArticleBlock[]): TocEntry[] {
  const seen = new Map<string, number>();
  const out: TocEntry[] = [];
  for (const block of body) {
    if (block.type !== "h2") continue;
    const base = headingId(block.text) || "muc";
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    out.push({ id: n === 1 ? base : `${base}-${n}`, text: block.text });
  }
  return out;
}

/** Show the TOC only when it helps: 3+ sections (NN/g: a TOC for a short page is noise). */
export const TOC_MIN_SECTIONS = 3;

interface Listable {
  slug: string;
  category: string;
  publishedAt: string;
  published: boolean;
}

/** Same category first, then the newest; never the current article or an unpublished one. */
export function relatedArticles<A extends Listable>(current: A, all: readonly A[], limit = 2): A[] {
  return all
    .filter((a) => a.published && a.slug !== current.slug)
    .sort(
      (a, b) =>
        Number(b.category === current.category) - Number(a.category === current.category) ||
        b.publishedAt.localeCompare(a.publishedAt),
    )
    .slice(0, limit);
}

/** "2026-12-01" → "1 tháng 12, 2026" (vi) / "1 December 2026" (en). UTC so the day never shifts. */
export function formatArticleDate(iso: string, locale: "vi" | "en"): string {
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** 75 → "1:15" for the video length label. */
export function formatDuration(totalSec: number): string {
  const s = Math.max(0, Math.round(totalSec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Every public file an article body points at (for the asset-exists test and preloading decisions). */
export function articleAssetPaths(body: readonly ArticleBlock[], cover?: ArticleCover): string[] {
  const paths: string[] = [];
  if (cover) paths.push(cover.src, ...(cover.eveningSrc ? [cover.eveningSrc] : []));
  for (const b of body) {
    if (b.type === "image") paths.push(b.src);
    if (b.type === "video") paths.push(b.src, b.poster, ...b.tracks.map((t) => t.src));
    if (b.type === "file") paths.push(b.href);
  }
  return paths;
}
