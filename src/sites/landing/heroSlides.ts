/**
 * LS-02 hero slides (sample content, draft pending D-34).
 * Evergreen slides have no dates; event/holiday slides show only inside [startsOn, endsOn] (inclusive, Vietnam date)
 * and are placed first while active.
 * shortcut: slides live in code, so changing them needs a deploy; move to CMS-L (Studio) when the backend exists.
 */

export type HeroTone = "pink" | "mint" | "peach" | "sky" | "lavender";

export type HeroCta = { label: string; href: string } | { label: string; scrollTo: string };

export type HeroSlide = {
  id: string;
  kind: "evergreen" | "event" | "holiday";
  /** YYYY-MM-DD, inclusive; both set or both absent */
  startsOn?: string;
  endsOn?: string;
  /** higher shows first among active dated slides */
  priority?: number;
  tone: HeroTone;
  eyebrow: string;
  /** big headline; wrap the word that gets the hand-drawn underline in *asterisks* (in both languages) */
  title: string;
  lead: string;
  primary: HeroCta;
  secondary?: HeroCta;
  /** mobileSrc: 4:3 reframe with the subject centred, shown in the phone frame (<1024px) */
  photo: { src: string; mobileSrc?: string; alt: string };
};

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "brand",
    kind: "evergreen",
    tone: "pink",
    eyebrow: "Lớp tiếng Anh của cô Minh Thư",
    title: "Học tiếng Anh *vui,* tiến bộ đều mỗi tuần",
    lead: "Đồng hành cùng học sinh qua 3 chương trình Thiếu nhi, THCS (Lớp 6–9) và IELTS trong lớp học quy mô nhỏ, ấm áp và dễ theo dõi tiến độ.",
    primary: { label: "Khám phá ngay", scrollTo: "ls-03" },
    photo: {
      src: "/illustrations/photo/hero/brand.webp",
      mobileSrc: "/illustrations/photo/hero/mobile/brand.webp",
      alt: "Các bạn nhỏ quây quanh bàn gỗ, cùng xem bảng hình vẽ trong một lớp học nhỏ.",
    },
  },
  {
    id: "play",
    kind: "evergreen",
    tone: "mint",
    eyebrow: "Học mà chơi",
    title: "Mỗi ngày một *trò chơi* tiếng Anh nhỏ",
    lead: "Thử ngay câu đố từ vựng trên trang này, không cần tài khoản. Trong lớp, em còn có thẻ từ, ghép câu và hành trình leo núi.",
    primary: { label: "Chơi thử ngay", scrollTo: "ls-08" },
    photo: {
      src: "/illustrations/photo/hero/play.webp",
      mobileSrc: "/illustrations/photo/hero/mobile/play.webp",
      alt: "Tay các bạn nhỏ ghép thẻ hình con vật và trái cây trong trò chơi tiếng Anh.",
    },
  },
  {
    id: "consult",
    kind: "evergreen",
    tone: "sky",
    eyebrow: "Tuyển sinh",
    title: "Tìm *lộ trình* phù hợp cho con",
    lead: "Để lại thông tin, cô Minh Thư sẽ liên hệ tư vấn lớp theo độ tuổi và trình độ của con.",
    primary: { label: "Đăng ký tư vấn", href: "/admissions/consultation" },
    secondary: { label: "Xem các lớp", href: "/classes" },
    photo: {
      src: "/illustrations/photo/hero/consult.webp",
      mobileSrc: "/illustrations/photo/hero/mobile/consult.webp",
      alt: "Phụ huynh và bé ngồi trò chuyện với giáo viên bên bàn, trên bàn có sổ và tách trà.",
    },
  },
  {
    id: "teachers-day-2026",
    kind: "holiday",
    startsOn: "2026-11-10",
    endsOn: "2026-11-20",
    priority: 10,
    tone: "lavender",
    eyebrow: "Ngày Nhà giáo Việt Nam 20/11",
    title: "Cảm ơn *thầy cô*",
    lead: "Cùng Mimi học cách viết lời cảm ơn thầy cô bằng tiếng Anh thật dễ thương.",
    primary: { label: "Học lời chúc", scrollTo: "ls-08" },
    photo: {
      src: "/illustrations/photo/hero/teachers-day-2026.webp",
      mobileSrc: "/illustrations/photo/hero/mobile/teachers-day-2026.webp",
      alt: "Bàn tay em nhỏ trao bó hoa và thiệp vẽ trái tim cho giáo viên.",
    },
  },
  {
    id: "christmas-2026",
    kind: "holiday",
    startsOn: "2026-12-01",
    endsOn: "2026-12-26",
    priority: 10,
    tone: "mint",
    eyebrow: "Mùa Giáng sinh",
    title: "*Giáng sinh* an lành, học thật vui",
    lead: "Cùng Mimi học từ vựng chủ đề Giáng sinh và gửi lời chúc bằng tiếng Anh tới bạn bè, gia đình.",
    primary: { label: "Học từ vựng Giáng sinh", scrollTo: "ls-08" },
    secondary: { label: "Đăng ký tư vấn", href: "/admissions/consultation" },
    photo: {
      src: "/illustrations/photo/hero/christmas-2026.webp",
      alt: "Một bé treo thẻ hình ngôi sao lên cây thông nhỏ trong phòng khách ấm áp.",
    },
  },
  {
    id: "tet-2027",
    kind: "holiday",
    // Tết Nguyên Đán 2027: 06/02/2027
    startsOn: "2027-01-25",
    endsOn: "2027-02-14",
    priority: 10,
    tone: "peach",
    eyebrow: "Chúc mừng năm mới 2027",
    title: "Đón *Tết*, học lời chúc mới",
    lead: "Học cách chúc Tết bằng tiếng Anh cùng Mimi và các bạn, để năm mới thêm nhiều tiến bộ.",
    primary: { label: "Học lời chúc Tết", scrollTo: "ls-08" },
    photo: {
      src: "/illustrations/photo/hero/tet-2027.webp",
      mobileSrc: "/illustrations/photo/hero/mobile/tet-2027.webp",
      alt: "Một bé mặc áo dài tô màu thiệp hoa mai bên cành đào ngày Tết.",
    },
  },
  {
    id: "children-day-2027",
    kind: "holiday",
    startsOn: "2027-05-25",
    endsOn: "2027-06-01",
    priority: 10,
    tone: "sky",
    eyebrow: "Quốc tế Thiếu nhi 1/6",
    title: "Ngày hội của *các bạn nhỏ*",
    lead: "Một tuần học vui với trò chơi tiếng Anh và những ngôi sao thưởng cho mọi bạn nhỏ.",
    primary: { label: "Chơi thử ngay", scrollTo: "ls-08" },
    photo: {
      src: "/illustrations/photo/hero/children-day-2027.webp",
      mobileSrc: "/illustrations/photo/hero/mobile/children-day-2027.webp",
      alt: "Các bạn nhỏ cầm chong chóng giấy chạy dưới dây cờ và bóng bay ngày Thiếu nhi.",
    },
  },
];

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Today's date in Vietnam as YYYY-MM-DD (the class runs on Vietnam time). */
export function vietnamToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(now);
}

/** `?today=YYYY-MM-DD` lets the owner preview a holiday slide; anything else falls back to the real date. */
export function parsePreviewDate(raw?: string | string[]): string | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value || !ISO_DATE.test(value)) return null;
  const d = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== value ? null : value;
}

export function isSlideActive(slide: HeroSlide, today: string): boolean {
  if (!slide.startsOn || !slide.endsOn) return true;
  return slide.startsOn <= today && today <= slide.endsOn;
}

/** Active dated slides first (priority, then start date), then evergreen slides in their listed order. */
export function pickHeroSlides(slides: readonly HeroSlide[], today: string | null): HeroSlide[] {
  const evergreen = slides.filter((s) => !s.startsOn);
  if (!today) return evergreen;
  const dated = slides
    .filter((s) => s.startsOn && isSlideActive(s, today))
    .sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0) || a.startsOn!.localeCompare(b.startsOn!));
  return [...dated, ...evergreen];
}

/** Wrap-around index for prev/next. */
export function stepIndex(current: number, delta: number, count: number): number {
  return count === 0 ? 0 : (((current + delta) % count) + count) % count;
}

/** Codex replaces hero photos under the same file names; bump this so browsers drop the cached copy. */
const HERO_PHOTO_VERSION = 4;
export const heroPhotoSrc = (slide: HeroSlide, src = slide.photo.src) => `${src}?v=${HERO_PHOTO_VERSION}`;
