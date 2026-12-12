/**
 * Class photo gallery (landing LS-21 + homepage HS-GAL). No invented photos: the list starts EMPTY.
 * Photos of children are published only with consent (ADR-005 / BR-PRO-005, same rule as D-41; source and rules: D-49).
 */

export type GalleryCategory = "class" | "activity" | "event";

export type GalleryPhoto = {
  id: string;
  category: GalleryCategory;
  /** short caption, e.g. "Giờ học nhóm nhỏ lớp Thiếu nhi" */
  caption: string;
  /** the photo, or the poster frame when `video` is set */
  image: { src: string; width: number; height: number; alt: string };
  /** a short clip: a self-hosted mp4 (optional WebVTT captions) or a YouTube video id */
  video?: { kind: "mp4"; src: string; captions?: string } | { kind: "youtube"; id: string };
  /** YYYY-MM */
  takenOn?: string;
  /** a child's face can be recognised in the photo */
  facesVisible: boolean;
  consent: {
    /** guardian consent for every child in the photo */
    guardian: boolean;
    /** consent of each child aged 7 or older whose face is visible (ADR-005) */
    child: boolean | "not-required";
    recordedOn?: string;
  };
};

/** a photo the gallery is waiting for: shown as a labelled frame on the draft site only */
export type GalleryWish = {
  id: string;
  category: GalleryCategory;
  caption: string;
  mascot: "lulu" | "fifi" | "coco" | "mimi" | "bobo" | "pipi";
};

export const GALLERY_CATEGORIES: readonly { id: GalleryCategory | "all"; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "class", label: "Giờ học" },
  { id: "activity", label: "Hoạt động" },
  { id: "event", label: "Sự kiện" },
];

// Real class photos sent by the owner on 2026-12-10, who confirmed guardian consent for every child and consent of children aged 7+ (D-49).
// Do not add stock or AI images here. Video example (needs its own consent):
// { ..., image: { src: "/gallery/<poster>.webp", ... }, video: { kind: "mp4", src: "/gallery/<clip>.mp4", captions: "/gallery/<clip>.vi.vtt" } }
// { ..., video: { kind: "youtube", id: "<11-char id>" } }
const OWNER_CONSENT = { guardian: true, child: true, recordedOn: "2026-12-10" } as const;
export const GALLERY_PHOTOS: readonly GalleryPhoto[] = [
  {
    id: "dap-tay-tu-vung",
    category: "activity",
    caption: "Trò chơi từ vựng chủ đề phương tiện giao thông",
    image: { src: "/gallery/dap-tay-tu-vung-hd.webp", width: 1180, height: 664, alt: "Cô giáo quỳ trước bảng thẻ hình xe đạp và ô tô, đập tay với một bé trai; các bạn ngồi ghế phía sau quan sát." },
    facesVisible: true,
    consent: OWNER_CONSENT,
  },
  {
    id: "doc-truyen-cung-co",
    category: "class",
    caption: "Đọc sách tranh tiếng Anh cùng cô",
    image: { src: "/gallery/doc-truyen-cung-co-hd.webp", width: 664, height: 1180, alt: "Cô giáo ngồi trên sàn lớp, đeo micro, cầm sách tranh đọc cùng các bé đang chăm chú nhìn trang sách." },
    facesVisible: true,
    consent: OWNER_CONSENT,
  },
  {
    id: "tieng-anh-1-1-to-mau",
    category: "class",
    caption: "Tô màu phiếu từ vựng cùng bài học trên máy tính",
    image: { src: "/gallery/tieng-anh-1-1-to-mau-hd.webp", width: 1180, height: 664, alt: "Hai bé gái ngồi bên bàn tô màu phiếu bài tập tiếng Anh, một bé cười tươi; bên cạnh là máy tính đang mở bài học." },
    facesVisible: true,
    consent: OWNER_CONSENT,
  },
  {
    id: "chup-anh-cung-co",
    category: "activity",
    caption: "Khoảnh khắc vui cùng cô sau giờ học",
    image: { src: "/gallery/chup-anh-cung-co-hd.webp", width: 1180, height: 886, alt: "Cô giáo chụp ảnh cùng bốn bé, các bé cười và giơ tay hình chữ V." },
    facesVisible: true,
    consent: OWNER_CONSENT,
  },
];

/** the kinds of photo the layout was designed for; a brief for cô Thư, not a claim that they exist */
export const GALLERY_WISHLIST: readonly GalleryWish[] = [
  { id: "small-group", category: "class", caption: "Giờ học nhóm nhỏ trên lớp", mascot: "lulu" },
  { id: "vocab-game", category: "activity", caption: "Trò chơi từ vựng cùng các bạn", mascot: "coco" },
  { id: "speaking", category: "class", caption: "Bé luyện nói trước lớp", mascot: "pipi" },
  { id: "reading-corner", category: "activity", caption: "Góc đọc truyện tiếng Anh", mascot: "fifi" },
  { id: "storytelling", category: "event", caption: "Buổi kể chuyện tiếng Anh", mascot: "mimi" },
  { id: "end-of-term", category: "event", caption: "Buổi tổng kết cuối khóa", mascot: "bobo" },
];

/** shortcut: draft site shows the wishlist as labelled frames; set false before launch (then the gallery hides until real photos exist). */
export const GALLERY_SHOW_WISHLIST = true;

/** guardian consent always; a visible face of a child needs the child's consent unless not required; alt text is mandatory */
export function isPhotoPublishable(p: GalleryPhoto): boolean {
  if (!p.consent.guardian) return false;
  if (p.facesVisible && p.consent.child !== true && p.consent.child !== "not-required") return false;
  if (p.video?.kind === "youtube" && !/^[\w-]{11}$/.test(p.video.id)) return false;
  return Boolean(p.image?.src && p.image.alt.trim());
}

/** privacy-enhanced embed: no YouTube cookies until the visitor presses play */
export function youtubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
}

export function getPublishablePhotos(items: readonly GalleryPhoto[]): GalleryPhoto[] {
  return items.filter(isPhotoPublishable);
}
