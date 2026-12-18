import type { ArticleBlock, ArticleCover } from "./blog/articleModel";

export type ProgramSlug = "kids" | "secondary" | "ielts";
export type ClassFormat = "Offline" | "Online" | "1-1";
export type FaqCategory = "Tuyển sinh" | "Học tập" | "Học phí" | "Phụ huynh";

export interface ProgramItem {
  slug: ProgramSlug;
  name: string;
  shortName: string;
  ageRange: string;
  goal: string;
  summary: string;
  formats: readonly ClassFormat[];
  tone: "pink" | "mint" | "sky";
  highlights: readonly string[];
  sampleUnits: readonly { unit: string; topic: string; outcome: string }[];
}

/** day: 2 = Thứ 2 … 7 = Thứ 7, 8 = Chủ nhật; times are 24h "HH:MM" */
export interface ClassSession {
  day: 2 | 3 | 4 | 5 | 6 | 7 | 8;
  start: string;
  end: string;
}

export interface ClassItem {
  id: string;
  slug: string;
  name: string;
  programSlug: ProgramSlug;
  programName: string;
  format: ClassFormat;
  schedule: string;
  /** weekly sessions for the timetable; omitted when the schedule is flexible (1–1) */
  sessions?: readonly ClassSession[];
  startDate: string;
  /** first lesson, ISO "YYYY-MM-DD"; must fall on one of the session days. Omitted when not fixed (1–1). */
  startsOn?: string;
  seatsTotal: number;
  seatsTaken: number;
  status: "open" | "almost_full" | "upcoming";
  tuitionPlanId: string;
  teacherNote: string;
}

export interface TuitionPlan {
  id: string;
  programSlug: ProgramSlug;
  programName: string;
  format: ClassFormat;
  billingCycle: string;
  feeLabel: string;
  sessionsPerMonth: number;
  /** sample fee in VND for one billing cycle; null = quoted per family (1–1). Real prices pending owner (D-54). */
  feeVnd: number | null;
  cycle: "month" | "course" | "package";
  /** lessons covered by one payment of feeVnd */
  sessionsPerCycle: number;
  includes: readonly string[];
}

export interface TeacherProfile {
  name: string;
  role: string;
  philosophy: string;
  /** D-31: only verified items may be shown; pending items stay in placeholder state. */
  d31Verified: boolean;
  verifiedSummary: string;
  pendingItems: readonly string[];
}

export interface AchievementItem {
  id: string;
  studentAlias: string;
  programName: string;
  milestone: string;
  note: string;
  consentGranted: boolean;
  consentCode: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  mascot: "mimi" | "bobo" | "pipi" | "lulu" | "fifi" | "coco";
  tone: "pink" | "lavender" | "mint" | "peach" | "sky";
  consentGranted: boolean;
}

export interface ArticleItem {
  slug: string;
  title: string;
  category: "Phương pháp" | "Thông báo" | "Kinh nghiệm học";
  publishedAt: string;
  /** Set only when the article was really edited after publishing. */
  updatedAt?: string;
  readTime: string;
  excerpt: string;
  cover?: ArticleCover;
  body: readonly ArticleBlock[];
  published: boolean;
  /** cô Thư pins one article as "Tin nổi bật"; without a pin the newest one leads */
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  /** "read more" links; static routes only (checked by faqModel.test.ts) */
  links?: readonly { label: string; href: string }[];
}

export interface ContactInfo {
  teacherName: string;
  phoneDisplay: string;
  phoneHref: string;
  zaloUrl: string;
  facebookUrl: string;
  address: string;
  workingHours: string;
}

export const PROGRAMS: readonly ProgramItem[] = [
  {
    slug: "kids",
    name: "Tiếng Anh Thiếu nhi",
    shortName: "Thiếu nhi",
    ageRange: "6 – 11 tuổi (Tiểu học)",
    goal: "Xây nền phát âm, phản xạ nghe nói tự nhiên và yêu thích tiếng Anh.",
    summary:
      "Lộ trình học qua hình ảnh, trò chơi tương tác và hoạt động kể chuyện giúp các bé tiếp thu tự nhiên, không áp lực.",
    formats: ["Offline", "Online", "1-1"],
    tone: "pink",
    highlights: [
      "Làm quen tiếng Anh tự nhiên",
      "Phát triển đủ 4 kỹ năng",
      "Học qua trò chơi và hoạt động",
    ],
    sampleUnits: [
      { unit: "Unit 1", topic: "My Classroom & Friends", outcome: "Chào hỏi, giới thiệu bản thân và đồ dùng học tập" },
      { unit: "Unit 2", topic: "Colors, Shapes & Animals", outcome: "Mô tả sự vật bằng câu đơn hoàn chỉnh" },
      { unit: "Unit 3", topic: "Family & Daily Routine", outcome: "Kể về gia đình và hoạt động hằng ngày" },
    ],
  },
  {
    slug: "secondary",
    name: "Tiếng Anh THCS (Lớp 6 – 9)",
    shortName: "THCS 6–9",
    ageRange: "11 – 15 tuổi (Lớp 6 – 9)",
    goal: "Vững ngữ pháp trọng tâm, nâng điểm trên lớp và tự tin giao tiếp học thuật.",
    summary:
      "Hệ thống hóa kiến thức sách giáo khoa kết hợp luyện 4 kỹ năng, giúp học sinh nắm chắc nền tảng và chuẩn bị kỳ thi chuyển cấp.",
    formats: ["Offline", "Online", "1-1"],
    tone: "mint",
    highlights: [
      "Bám sát chương trình lớp 6–9",
      "Củng cố ngữ pháp, từ vựng",
      "Luyện kiểm tra, thi chuyển cấp",
    ],
    sampleUnits: [
      { unit: "Unit 1", topic: "Tenses & Sentence Structure", outcome: "Phân biệt và vận dụng chính xác các thì cơ bản" },
      { unit: "Unit 2", topic: "Reading Strategies", outcome: "Đọc lướt tìm ý chính và trả lời câu hỏi suy luận" },
      { unit: "Unit 3", topic: "Paragraph Writing", outcome: "Viết đoạn văn 100–120 từ mạch lạc, đúng ngữ pháp" },
    ],
  },
  {
    slug: "ielts",
    name: "Luyện thi IELTS",
    shortName: "IELTS",
    ageRange: "THPT, Sinh viên & Người đi làm",
    goal: "Phát triển đồng đều 4 kỹ năng Nghe – Nói – Đọc – Viết hướng tới mục tiêu band điểm rõ ràng.",
    summary:
      "Lộ trình tinh gọn theo từng mức nền tảng, tập trung chiến lược làm bài, chấm chữa Writing/Speaking kỹ lưỡng.",
    formats: ["Offline", "Online", "1-1"],
    tone: "sky",
    highlights: [
      "Lộ trình theo mục tiêu",
      "Luyện đủ 4 kỹ năng",
      "Chiến lược làm bài hiệu quả",
    ],
    sampleUnits: [
      { unit: "Module 1", topic: "Listening & Reading Accuracy", outcome: "Nắm chắc dạng bài Gap-fill, Matching, True/False/Not Given" },
      { unit: "Module 2", topic: "Writing Task 1 & 2 Structure", outcome: "Lập dàn ý logic và triển khai luận điểm rõ ràng" },
      { unit: "Module 3", topic: "Speaking Fluency & Coherence", outcome: "Phản xạ tự nhiên cho Part 1, Part 2 và Part 3" },
    ],
  },
];

export const CLASSES: readonly ClassItem[] = [
  {
    id: "cls-kids-a",
    slug: "kids-starter-a",
    name: "Kids Starter A (6–8 tuổi)",
    programSlug: "kids",
    programName: "Thiếu nhi",
    format: "Offline",
    schedule: "Thứ 3 – Thứ 5 · 8:00 – 9:30 sáng",
    sessions: [{ day: 3, start: "08:00", end: "09:30" }, { day: 5, start: "08:00", end: "09:30" }],
    startDate: "Dự kiến 19/01/2027",
    startsOn: "2027-01-19",
    seatsTotal: 15,
    seatsTaken: 7,
    status: "open",
    tuitionPlanId: "plan-kids-offline",
    teacherNote: "Phù hợp cho bé mới làm quen tiếng Anh.",
  },
  {
    id: "cls-kids-b",
    slug: "kids-movers-b",
    name: "Kids Movers B (Online)",
    programSlug: "kids",
    programName: "Thiếu nhi",
    format: "Online",
    schedule: "Thứ 3 & Thứ 5 · 18:00 – 19:30",
    sessions: [{ day: 3, start: "18:00", end: "19:30" }, { day: 5, start: "18:00", end: "19:30" }],
    startDate: "Dự kiến 21/01/2027",
    startsOn: "2027-01-21",
    seatsTotal: 8,
    seatsTaken: 7,
    status: "almost_full",
    tuitionPlanId: "plan-kids-online",
    teacherNote: "Lớp tương tác trực tiếp qua phòng học trực tuyến.",
  },
  {
    id: "cls-sec-7a",
    slug: "secondary-grade7-a",
    name: "THCS Lớp 7 – Nền tảng",
    programSlug: "secondary",
    programName: "THCS 6–9",
    format: "Offline",
    schedule: "Thứ 6 – Thứ 7 · 9:30 – 11:00 sáng",
    sessions: [{ day: 6, start: "09:30", end: "11:00" }, { day: 7, start: "09:30", end: "11:00" }],
    startDate: "Dự kiến 22/01/2027",
    startsOn: "2027-01-22",
    seatsTotal: 15,
    seatsTaken: 8,
    status: "open",
    tuitionPlanId: "plan-sec-offline",
    teacherNote: "Củng cố ngữ pháp trọng tâm và kỹ năng đọc viết.",
  },
  {
    id: "cls-sec-9b",
    slug: "secondary-grade9-b",
    name: "THCS Lớp 9 – Ôn vào 10",
    programSlug: "secondary",
    programName: "THCS 6–9",
    format: "Online",
    schedule: "Thứ 7 & Chủ nhật · 14:00 – 15:30",
    sessions: [{ day: 7, start: "14:00", end: "15:30" }, { day: 8, start: "14:00", end: "15:30" }],
    startDate: "Dự kiến 23/01/2027",
    startsOn: "2027-01-23",
    seatsTotal: 12,
    seatsTaken: 10,
    status: "almost_full",
    tuitionPlanId: "plan-sec-online",
    teacherNote: "Luyện đề tổng hợp và rà soát lỗi sai thường gặp.",
  },
  {
    id: "cls-ielts-a",
    slug: "ielts-foundation-a",
    name: "IELTS Foundation",
    programSlug: "ielts",
    programName: "IELTS",
    format: "Online",
    schedule: "Thứ 2 & Thứ 5 · 19:30 – 21:00",
    sessions: [{ day: 2, start: "19:30", end: "21:00" }, { day: 5, start: "19:30", end: "21:00" }],
    startDate: "Dự kiến 25/01/2027",
    startsOn: "2027-01-25",
    seatsTotal: 10,
    seatsTaken: 5,
    status: "open",
    tuitionPlanId: "plan-ielts-online",
    teacherNote: "Yêu cầu làm bài kiểm tra đầu vào trước khi xếp lớp.",
  },
  {
    id: "cls-1on1-flex",
    slug: "coaching-1on1-flex",
    name: "Kèm 1–1 theo mục tiêu riêng",
    programSlug: "ielts",
    programName: "IELTS",
    format: "1-1",
    schedule: "Linh hoạt theo lịch học viên & cô Thư",
    startDate: "Nhận lịch hàng tuần",
    seatsTotal: 1,
    seatsTaken: 0,
    status: "upcoming",
    tuitionPlanId: "plan-1on1",
    teacherNote: "Áp dụng cho Thiếu nhi, THCS hoặc IELTS cần lộ trình cá nhân.",
  },
];

/** HS-03 "Đang học": classes already under way. SAMPLE ONLY (shown with SampleDataBadge) until cô Thư sends the real roster;
 *  kept apart from CLASSES so running classes never appear in enrolment, calendar or class-detail lists. */
export interface RunningClass {
  id: string;
  name: string;
  programName: string;
  programSlug: ProgramSlug;
  format: ClassFormat;
  schedule: string;
  /** first lesson, ISO YYYY-MM-DD */
  startedOn: string;
  sessionsDone: number;
  sessionsTotal: number;
  seatsTaken: number;
  seatsTotal: number;
}

export const RUNNING_CLASSES: readonly RunningClass[] = [
  {
    id: "run-kids-flyers",
    name: "Kids Flyers C (8–10 tuổi)",
    programName: "Thiếu nhi",
    programSlug: "kids",
    format: "Offline",
    schedule: "Thứ 3 – Thứ 5 · 9:45 – 11:00 sáng",
    startedOn: "2026-10-06",
    sessionsDone: 18,
    sessionsTotal: 32,
    seatsTaken: 12,
    seatsTotal: 15,
  },
  {
    id: "run-ielts-pre",
    name: "IELTS Pre-Intermediate",
    programName: "IELTS",
    programSlug: "ielts",
    format: "Online",
    schedule: "Thứ 3 & Thứ 6 · 20:00 – 21:30",
    startedOn: "2026-11-03",
    sessionsDone: 11,
    sessionsTotal: 24,
    seatsTaken: 8,
    seatsTotal: 10,
  },
];

export const TUITION_PLANS: readonly TuitionPlan[] = [
  {
    id: "plan-kids-offline",
    programSlug: "kids",
    programName: "Thiếu nhi",
    format: "Offline",
    billingCycle: "Theo tháng (8 buổi)",
    feeLabel: "1.600.000 đ / tháng (mẫu)",
    sessionsPerMonth: 8,
    feeVnd: 1_600_000,
    cycle: "month",
    sessionsPerCycle: 8,
    includes: ["Tài liệu học tập tại lớp", "Tài khoản ôn tập trên LMS", "Báo cáo tiến độ cho phụ huynh"],
  },
  {
    id: "plan-kids-online",
    programSlug: "kids",
    programName: "Thiếu nhi",
    format: "Online",
    billingCycle: "Theo tháng (8 buổi)",
    feeLabel: "1.400.000 đ / tháng (mẫu)",
    sessionsPerMonth: 8,
    feeVnd: 1_400_000,
    cycle: "month",
    sessionsPerCycle: 8,
    includes: ["Lớp trực tuyến sĩ số nhỏ", "Kho flashcard & mini game", "Báo cáo tiến độ cho phụ huynh"],
  },
  {
    id: "plan-sec-offline",
    programSlug: "secondary",
    programName: "THCS 6–9",
    format: "Offline",
    billingCycle: "Theo tháng (8 buổi)",
    feeLabel: "1.800.000 đ / tháng (mẫu)",
    sessionsPerMonth: 8,
    feeVnd: 1_800_000,
    cycle: "month",
    sessionsPerCycle: 8,
    includes: ["Giáo trình chuyên đề ngữ pháp", "Bài tập & chấm chữa trên LMS", "Đánh giá định kỳ cuối tháng"],
  },
  {
    id: "plan-sec-online",
    programSlug: "secondary",
    programName: "THCS 6–9",
    format: "Online",
    billingCycle: "Theo tháng (8 buổi)",
    feeLabel: "1.600.000 đ / tháng (mẫu)",
    sessionsPerMonth: 8,
    feeVnd: 1_600_000,
    cycle: "month",
    sessionsPerCycle: 8,
    includes: ["Học trực tuyến tương tác", "Bài tập luyện đề trên LMS", "Theo dõi tiến độ cùng phụ huynh"],
  },
  {
    id: "plan-ielts-online",
    programSlug: "ielts",
    programName: "IELTS",
    format: "Online",
    billingCycle: "Theo khóa (24 buổi)",
    feeLabel: "4.800.000 đ / khóa (mẫu)",
    sessionsPerMonth: 8,
    feeVnd: 4_800_000,
    cycle: "course",
    sessionsPerCycle: 24,
    includes: ["Kiểm tra đầu vào 4 kỹ năng", "Chữa Writing & Speaking chi tiết", "Phòng thi thử trực tuyến"],
  },
  {
    id: "plan-1on1",
    programSlug: "ielts",
    programName: "Theo yêu cầu (1–1)",
    format: "1-1",
    billingCycle: "Theo gói 10 buổi",
    feeLabel: "Liên hệ tư vấn cụ thể (mẫu)",
    sessionsPerMonth: 8,
    feeVnd: null,
    cycle: "package",
    sessionsPerCycle: 10,
    includes: ["Giáo án thiết kế riêng", "Lịch học linh hoạt", "Theo sát tiến độ từng buổi"],
  },
];

export const TEACHER_PROFILE: TeacherProfile = {
  name: "Cô Minh Thư",
  role: "Giáo viên phụ trách & sáng lập lớp học",
  philosophy: "Truyền cảm hứng học tập – Đào tạo bài bản – Tiến bộ mỗi ngày.",
  // owner-provided 2026-12-10 (tuyển sinh posters); certificate scans received 2026-12-13 (LS-16, D-31)
  d31Verified: false,
  verifiedSummary: "IELTS 7.0 · Chứng chỉ TESOL · 4 năm kinh nghiệm giảng dạy",
  pendingItems: [
    "Ảnh chân dung chính thức của giáo viên (đang chờ cung cấp)",
  ],
};

export const ACHIEVEMENTS: readonly AchievementItem[] = [
  {
    id: "ach-01",
    studentAlias: "Học viên M.A (mẫu)",
    programName: "Thiếu nhi",
    milestone: "Hoàn thành lộ trình Starter với 95% bài tập đúng hạn",
    note: "Tự tin đọc truyện ngắn và giao tiếp các chủ đề quen thuộc.",
    consentGranted: true,
    consentCode: "CONSENT-SAMPLE-01",
  },
  {
    id: "ach-02",
    studentAlias: "Học viên T.N (mẫu)",
    programName: "THCS 6–9",
    milestone: "Cải thiện kỹ năng viết đoạn văn và ngữ pháp trọng tâm",
    note: "Duy trì thói quen ôn tập đều đặn hàng tuần trên LMS.",
    consentGranted: true,
    consentCode: "CONSENT-SAMPLE-02",
  },
  {
    id: "ach-03",
    studentAlias: "Học viên H.P (mẫu)",
    programName: "IELTS",
    milestone: "Hoàn thành đủ 6 bài thi thử mô phỏng đúng thời gian",
    note: "Tăng độ ổn định ở kỹ năng Đọc và Viết.",
    consentGranted: true,
    consentCode: "CONSENT-SAMPLE-03",
  },
];

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: "gal-01",
    title: "Giờ học Phonics cùng thẻ hình (Mẫu)",
    caption: "Minh họa hoạt động lớp Thiếu nhi — ảnh thật sẽ cập nhật khi có sự đồng ý công bố.",
    category: "Thiếu nhi",
    mascot: "mimi",
    tone: "pink",
    consentGranted: true,
  },
  {
    id: "gal-02",
    title: "Thảo luận nhóm THCS (Mẫu)",
    caption: "Minh họa giờ luyện nói theo cặp của học sinh THCS.",
    category: "THCS 6–9",
    mascot: "bobo",
    tone: "mint",
    consentGranted: true,
  },
  {
    id: "gal-03",
    title: "Phòng luyện tập từ vựng (Mẫu)",
    caption: "Minh họa góc tự luyện Flashcard trên LMS của cô Minh Thư.",
    category: "Hoạt động LMS",
    mascot: "coco",
    tone: "sky",
    consentGranted: true,
  },
  {
    id: "gal-04",
    title: "Chữa bài Writing IELTS (Mẫu)",
    caption: "Minh họa buổi hướng dẫn lập dàn ý và sửa lỗi bài viết.",
    category: "IELTS",
    mascot: "fifi",
    tone: "sky",
    consentGranted: true,
  },
];

// Sample articles (labelled "Dữ liệu mẫu" on the page). Text only restates what the site already says; no new policies or results.
export const ARTICLES: readonly ArticleItem[] = [
  {
    slug: "giup-be-lam-quen-tieng-anh-khong-ap-luc",
    title: "Giúp bé làm quen tiếng Anh nhẹ nhàng, không áp lực",
    category: "Phương pháp",
    publishedAt: "2026-11-18",
    readTime: "4 phút đọc",
    excerpt: "Bắt đầu bằng âm thanh, hình ảnh quen thuộc và thời lượng ngắn mỗi ngày giúp trẻ duy trì hứng thú lâu dài.",
    // T-083 C5
    cover: {
      src: "/illustrations/storybook/blog/be-lam-quen-day.webp",
      eveningSrc: "/illustrations/storybook/blog/be-lam-quen-evening.webp",
      alt: "Tranh vẽ phụ huynh và bé cùng đọc sách tranh trên sofa, bên cạnh là xấp thẻ từ vựng.",
      width: 960,
      height: 640,
    },
    body: [
      { type: "p", text: "Ở lứa tuổi tiểu học, việc tạo cảm giác an toàn và vui vẻ khi phát âm quan trọng hơn việc ghi nhớ thật nhiều quy tắc ngữ pháp." },
      { type: "h2", text: "Mỗi ngày một chút ở nhà" },
      { type: "p", text: "Phụ huynh có thể cùng con nghe một đoạn hội thoại ngắn 10 phút mỗi tối hoặc ôn lại 5 thẻ từ vựng trên hệ thống LMS mà không cần kiểm tra gắt gao." },
      {
        type: "image",
        src: "/illustrations/storybook/study-kit.webp",
        alt: "Tranh vẽ một cuốn sách mở có hình quả táo và chiếc ô tô, bên cạnh là bút chì và xấp thẻ từ vựng.",
        width: 640,
        height: 425,
        caption: "Sách tranh và thẻ từ vựng là đủ cho 10 phút mỗi tối.",
        fit: "cutout",
      },
      { type: "h2", text: "Khen đúng lúc" },
      { type: "p", text: "Khi bé được khích lệ đúng lúc, phản xạ nghe nói sẽ hình thành tự nhiên theo từng tuần." },
    ],
    published: true,
  },
  {
    slug: "lo-trinh-on-ngu-phap-thcs-vung-chac",
    title: "Cách hệ thống hóa ngữ pháp THCS để không học vẹt",
    category: "Kinh nghiệm học",
    publishedAt: "2026-11-25",
    readTime: "5 phút đọc",
    excerpt: "Thay vì chép công thức rời rạc, học sinh nên gắn mỗi cấu trúc với tình huống đặt câu và bài đọc ngắn.",
    // T-083 R2 (AI-generated still life, no people)
    cover: {
      src: "/illustrations/photo/grammar-notebook.webp",
      alt: "Ảnh cuốn vở ghi chép có giấy note ba màu và bút dạ quang.",
      width: 1200,
      height: 800,
    },
    body: [
      { type: "p", text: "Nhiều học sinh lớp 6–9 gặp khó khăn khi làm bài kiểm tra vì nhớ công thức nhưng chưa hiểu ngữ cảnh sử dụng." },
      { type: "h2", text: "Mỗi chuyên đề gồm 3 phần" },
      { type: "p", text: "Tại lớp học của cô Minh Thư, mỗi chuyên đề ngữ pháp đều đi kèm:" },
      { type: "list", items: ["Ví dụ thực tế", "Bài tập sửa lỗi sai", "Phần luyện viết ngắn"] },
      {
        type: "image",
        src: "/illustrations/storybook/student-thinking.webp",
        alt: "Tranh vẽ một cậu bé ngồi trên ghế gỗ, ôm cuốn sách, tay chống cằm suy nghĩ.",
        width: 406,
        height: 640,
        caption: "Hiểu ngữ cảnh trước, nhớ công thức sau.",
        fit: "cutout",
      },
      { type: "h2", text: "Phát hiện lỗi sớm" },
      { type: "p", text: "Việc làm bài tập trên LMS giúp giáo viên phát hiện sớm lỗi lặp lại để hỗ trợ kịp thời." },
    ],
    published: true,
  },
  {
    slug: "chuan-bi-truoc-khi-kiem-tra-dau-vao-ielts",
    title: "Cần chuẩn bị gì trước buổi kiểm tra đầu vào IELTS?",
    category: "Thông báo",
    publishedAt: "2026-12-01",
    readTime: "3 phút đọc",
    excerpt: "Buổi kiểm tra đầu vào giúp xác định đúng trình độ hiện tại để xếp lớp phù hợp, không cần ôn tủ trước.",
    // T-083 R1 (AI-generated still life, no people)
    cover: {
      src: "/illustrations/photo/ielts-prep-desk.webp",
      alt: "Ảnh bàn học với tai nghe, bút chì, giấy kẻ dòng và đồng hồ, chuẩn bị cho buổi kiểm tra.",
      width: 1200,
      height: 800,
    },
    body: [
      { type: "p", text: "Bài kiểm tra đầu vào được thiết kế để phản ánh trung thực khả năng Nghe, Đọc, Viết và trao đổi ngắn của học viên." },
      { type: "h2", text: "Bài kiểm tra gồm những phần nào" },
      { type: "list", items: ["Nghe", "Đọc", "Viết", "Trao đổi ngắn với cô Thư"] },
      {
        type: "video",
        src: "/blog/media/kiem-tra-dau-vao.mp4",
        poster: "/blog/media/kiem-tra-dau-vao-poster.webp",
        title: "Video mẫu: buổi kiểm tra đầu vào gồm những phần nào",
        durationSec: 24,
        tracks: [
          { lang: "vi", src: "/blog/media/kiem-tra-dau-vao.vi.vtt" },
          { lang: "en", src: "/blog/media/kiem-tra-dau-vao.en.vtt" },
        ],
        transcript: [
          "Video mẫu: buổi kiểm tra đầu vào gồm những phần nào.",
          "Phần Nghe.",
          "Phần Đọc.",
          "Phần Viết.",
          "Trao đổi ngắn với cô Thư.",
          "Sau buổi kiểm tra, cô Thư tư vấn lộ trình lớp học và tài liệu phù hợp.",
        ],
        caption: "Video minh họa, không có tiếng. Lời thoại đầy đủ nằm ngay bên dưới.",
      },
      { type: "h2", text: "Bạn cần chuẩn bị gì" },
      { type: "list", items: ["Thiết bị ổn định (nếu kiểm tra online)", "Tai nghe", "Tinh thần thoải mái, không cần ôn tủ trước"] },
      {
        type: "file",
        href: "/blog/files/chuan-bi-kiem-tra-dau-vao.pdf",
        title: "Danh sách chuẩn bị trước buổi kiểm tra đầu vào",
        format: "PDF",
        description: "Một trang, in ra để đánh dấu từng mục trước buổi kiểm tra.",
      },
      { type: "h2", text: "Sau buổi kiểm tra" },
      { type: "p", text: "Sau buổi kiểm tra, cô Thư sẽ tư vấn lộ trình lớp học và tài liệu phù hợp với mục tiêu của bạn." },
      {
        type: "callout",
        title: "Chưa chắc nên chọn lớp nào?",
        text: "Bạn có thể đăng ký tư vấn trước. Cô Thư sẽ trao đổi trực tiếp và đề xuất lớp phù hợp.",
      },
    ],
    published: true,
  },
];

export const FAQS: readonly FaqItem[] = [
  {
    id: "faq-1",
    category: "Tuyển sinh",
    question: "Tôi có thể tự đăng ký tài khoản học viên ngay trên web không?",
    answer:
      "Không. Để đảm bảo xếp đúng lớp và quản lý an toàn cho học sinh, phụ huynh/học viên gửi yêu cầu tư vấn, học thử hoặc ghi danh trước. Sau khi cô Minh Thư duyệt hồ sơ, hệ thống sẽ gửi thông tin kích hoạt tài khoản.",
    links: [{ label: "Xem các bước ghi danh", href: "/admissions" }],
  },
  {
    id: "faq-2",
    category: "Tuyển sinh",
    question: "Làm sao để biết bé hoặc học viên phù hợp với lớp nào?",
    answer:
      "Bạn có thể đặt lịch tư vấn hoặc đăng ký kiểm tra đầu vào miễn phí tại mục Tuyển sinh. Cô Thư sẽ trao đổi trực tiếp và đề xuất lớp phù hợp.",
    links: [{ label: "Đăng ký tư vấn", href: "/admissions/consultation" }, { label: "Đặt lịch kiểm tra", href: "/admissions/placement-test" }],
  },
  {
    id: "faq-3",
    category: "Học tập",
    question: "Lớp học có những hình thức nào?",
    answer:
      "Hiện tại lớp học có 3 hình thức: Học trực tiếp tại lớp (Offline), Học trực tuyến qua mạng (Online) và Kèm 1–1 theo mục tiêu riêng.",
    links: [{ label: "So sánh các hình thức học", href: "/classes" }],
  },
  {
    id: "faq-4",
    category: "Học phí",
    question: "Học phí được thu theo chu kỳ nào và thanh toán ra sao?",
    answer:
      "Học phí được tính theo tháng hoặc theo khóa tùy chương trình (hiển thị tại trang Học phí). Khi ghi danh được duyệt, phụ huynh nhận liên kết xác nhận khoản phí riêng tư qua tin nhắn/email.",
    links: [{ label: "Xem học phí", href: "/tuition" }],
  },
  {
    id: "faq-5",
    category: "Phụ huynh",
    question: "Phụ huynh theo dõi việc học của con như thế nào?",
    answer:
      "Mỗi phụ huynh có chế độ Phụ huynh riêng trên LMS để xem lịch học, điểm chuyên cần, kết quả bài tập và trao đổi với cô Minh Thư.",
  },
  // T-078: answers restate facts already on the site (classFormats, tuition page, admissions journey, CONTACT_INFO). No new policy.
  {
    id: "faq-6",
    category: "Tuyển sinh",
    question: "Có được học thử trước khi ghi danh không?",
    answer: "Có. Bạn gửi yêu cầu học thử tại mục Tuyển sinh, cô Thư sẽ liên hệ để hẹn buổi học phù hợp.",
    links: [{ label: "Đăng ký học thử", href: "/admissions/trial" }],
  },
  {
    id: "faq-7",
    category: "Tuyển sinh",
    question: "Buổi kiểm tra đầu vào gồm những phần nào?",
    answer: "Bài kiểm tra gồm Nghe, Đọc, Viết và trao đổi ngắn với cô Thư. Bạn không cần ôn tủ trước. Sau buổi kiểm tra, cô Thư sẽ tư vấn lộ trình lớp học phù hợp.",
    links: [{ label: "Đặt lịch kiểm tra", href: "/admissions/placement-test" }],
  },
  {
    id: "faq-8",
    category: "Học tập",
    question: "Lớp học trực tiếp ở đâu, vào giờ nào?",
    answer: "Lớp học tại Xã An Phước, Đồng Nai. Các lớp trực tiếp học buổi sáng, 8:00 – 9:30 hoặc 9:30 – 11:00. Lịch của từng lớp có trong bảng Lịch khai giảng.",
    links: [{ label: "Xem lịch học", href: "/classes/schedule" }],
  },
  {
    id: "faq-9",
    category: "Học tập",
    question: "Mỗi lớp có bao nhiêu học sinh?",
    answer: "Lớp trực tiếp có 10–15 học sinh. Lớp trực tuyến học theo nhóm nhỏ, sĩ số đang chờ cô Thư xác nhận. Kèm 1–1 chỉ có một học viên.",
    links: [{ label: "So sánh các hình thức học", href: "/classes" }],
  },
  {
    id: "faq-10",
    category: "Học tập",
    question: "Học trực tuyến cần chuẩn bị gì?",
    answer: "Học viên cần máy tính hoặc máy tính bảng có kết nối ổn định và tai nghe. Đường dẫn vào lớp được gửi sau khi ghi danh.",
  },
  {
    id: "faq-11",
    category: "Học phí",
    question: "Khi nào phải đóng học phí?",
    answer: "Chỉ sau khi cô Thư duyệt hồ sơ ghi danh. Phụ huynh nhận đường dẫn thanh toán riêng qua tin nhắn hoặc email.",
    links: [{ label: "Xem học phí", href: "/tuition" }],
  },
  {
    id: "faq-12",
    category: "Phụ huynh",
    question: "Phụ huynh liên hệ cô Thư bằng cách nào?",
    answer: "Gọi hoặc nhắn Zalo số 0898.548.633, hoặc gửi tin nhắn tại trang Liên hệ.",
    links: [{ label: "Trang Liên hệ", href: "/contact" }],
  },
];

export const CONTACT_INFO: ContactInfo = {
  teacherName: "Cô Minh Thư",
  phoneDisplay: "0898.548.633",
  phoneHref: "tel:0898548633",
  zaloUrl: "https://zalo.me/0898548633",
  facebookUrl: "https://www.facebook.com/MinhThu2401", // owner-provided 2026-12-10
  address: "Xã An Phước, Đồng Nai",
  workingHours: "Sáng 8:00 – 11:00 · Thứ 3 – Thứ 5 hoặc Thứ 6 – Thứ 7",
};

export const PREVIEW_VOCAB = [
  { word: "Confident", phonetic: "/ˈkɒn.fɪ.dənt/", meaning: "Tự tin", example: "She feels confident speaking English in class." },
  { word: "Curious", phonetic: "/ˈkjʊə.ri.əs/", meaning: "Ham học hỏi, tò mò", example: "Curious learners ask great questions." },
  { word: "Progress", phonetic: "/ˈprəʊ.ɡres/", meaning: "Sự tiến bộ", example: "Small daily steps create steady progress." },
] as const;

export const PREVIEW_QUIZ = {
  question: "Chọn từ phù hợp để hoàn thành câu: \"Every small step helps you make ____.\"",
  options: ["progress", "homework", "pencil", "window"],
  answer: "progress",
  explanation: "\"make progress\" là cụm từ cố định mang nghĩa \"tiến bộ\".",
} as const;

export const PREVIEW_READING = {
  title: "Reading Sample: A Morning in the Library",
  passage:
    "Every Saturday morning, Minh visits the neighborhood library with his notebook. He picks one short English story, reads ten pages slowly, and writes three new words he likes. After a few weeks, reading feels much easier and more enjoyable.",
  question: "Minh làm gì mỗi sáng thứ Bảy?",
  answer: "Đọc một truyện tiếng Anh ngắn và ghi lại 3 từ mới yêu thích.",
} as const;

export function getProgramBySlug(slug: string): ProgramItem | undefined {
  return PROGRAMS.find((p) => p.slug === slug);
}

export function getClassBySlug(slug: string): ClassItem | undefined {
  return CLASSES.find((c) => c.slug === slug);
}

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((a) => a.slug === slug && a.published);
}
