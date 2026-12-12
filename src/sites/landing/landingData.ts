export type MascotId = "mimi" | "bobo" | "pipi" | "lulu" | "fifi" | "coco";

export interface MascotInfo {
  id: MascotId;
  name: string;
  species: string;
  role: string;
  skillFocus: string;
  description: string;
  tone: "pink" | "sky" | "mint" | "lavender" | "peach";
  imageSrc: string;
  alt: string;
  isDraft: true;
}

export interface ProgramWorld {
  id: "kids" | "secondary" | "ielts";
  title: string;
  ageRange: string;
  summary: string;
  href: string;
  ctaLabel: string;
  tone: "peach" | "lavender" | "sky";
}

export interface SkillTab {
  id: "listening" | "speaking" | "reading" | "writing";
  label: string;
  mascotId: MascotId;
  mascotName: string;
  headline: string;
  classroomPractice: string;
  homePractice: string;
}

export interface PlaygroundQuestion {
  id: string;
  prompt: string;
  hint: string;
  options: readonly {
    id: string;
    label: string;
    detail: string;
  }[];
  correctOptionId: string;
  correctFeedback: string;
  retryFeedback: string;
}

export interface AdventureStage {
  step: number;
  title: string;
  shortLabel: string;
  description: string;
  rewardNote: string;
}

export interface TeachingFormat {
  id: "offline" | "online" | "one-on-one";
  title: string;
  groupSize: string;
  summary: string;
  href: string;
  ctaLabel: string;
}

export interface AchievementItem {
  id: string;
  studentLabel: string;
  program: string;
  summary: string;
  hasConsent: boolean;
}

export interface PlatformPreviewSlide {
  id: "student" | "parent" | "studio";
  label: string;
  title: string;
  description: string;
  highlights: readonly string[];
  mascotId: MascotId;
}

export interface UpcomingClassItem {
  id: string;
  name: string;
  program: string;
  schedule: string;
  format: string;
}

export type LandingPageState = "default" | "loading" | "empty" | "error" | "forbidden";

export function parseLandingState(raw?: string | string[]): LandingPageState {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value === "loading" || value === "empty" || value === "error" || value === "forbidden") {
    return value;
  }
  return "default";
}

export const MASCOTS: readonly MascotInfo[] = [
  {
    id: "mimi",
    name: "Mimi",
    species: "Thỏ học tập",
    role: "Chào đón & dẫn đường",
    skillFocus: "Định hướng hành trình",
    description:
      "Mimi đồng hành cùng học sinh từ bước làm quen đầu tiên, hướng dẫn nhẹ nhàng và cổ vũ khi các bạn hoàn thành từng chặng.",
    tone: "pink",
    imageSrc: "/characters/draft/mimi-draft.svg",
    alt: "Nhân vật thỏ Mimi bản nháp (DRAFT) đeo nơ hồng đang vẫy tay chào",
    isDraft: true,
  },
  {
    id: "bobo",
    name: "Bobo",
    species: "Gấu nghe",
    role: "Luyện Nghe (Listening)",
    skillFocus: "Nghe hiểu & Dictation",
    description:
      "Bobo cùng học sinh rèn thói quen lắng nghe chủ động qua audio chuẩn tốc độ và bài tập chép chính tả theo từng Unit.",
    tone: "sky",
    imageSrc: "/characters/draft/bobo-draft.svg",
    alt: "Nhân vật gấu Bobo bản nháp (DRAFT) đeo tai nghe luyện nghe",
    isDraft: true,
  },
  {
    id: "pipi",
    name: "Pipi",
    species: "Vẹt nói",
    role: "Luyện Nói (Speaking)",
    skillFocus: "Phát âm & Shadowing",
    description:
      "Pipi khuyến khích học sinh tự tin mở mic, luyện ngữ điệu tự nhiên và ghi âm bài nói ngắn tại nhà.",
    tone: "mint",
    imageSrc: "/characters/draft/pipi-draft.svg",
    alt: "Nhân vật vẹt Pipi bản nháp (DRAFT) vui vẻ luyện nói",
    isDraft: true,
  },
  {
    id: "lulu",
    name: "Lulu",
    species: "Cú đọc sách",
    role: "Luyện Đọc (Reading)",
    skillFocus: "Đọc hiểu & Chiến lược đề",
    description:
      "Lulu hướng dẫn cách tìm ý chính, đọc lướt thông minh và phân tích ngữ cảnh từ bài đọc Thiếu nhi tới IELTS.",
    tone: "lavender",
    imageSrc: "/characters/draft/lulu-draft.svg",
    alt: "Nhân vật cú Lulu bản nháp (DRAFT) đeo kính tròn đọc sách",
    isDraft: true,
  },
  {
    id: "fifi",
    name: "Fifi",
    species: "Cáo viết lách",
    role: "Luyện Viết (Writing)",
    skillFocus: "Cấu trúc câu & Sửa bài",
    description:
      "Fifi giúp sắp xếp ý mạch lạc, luyện viết câu chuẩn ngữ pháp và theo dõi nhận xét chi tiết từ giáo viên.",
    tone: "peach",
    imageSrc: "/characters/draft/fifi-draft.svg",
    alt: "Nhân vật cáo Fifi bản nháp (DRAFT) cầm bút chì luyện viết",
    isDraft: true,
  },
  {
    id: "coco",
    name: "Coco",
    species: "Mèo từ vựng",
    role: "Từ vựng & Mini Game",
    skillFocus: "Flashcard & Ôn tập vui",
    description:
      "Coco biến việc ôn từ vựng mỗi ngày thành trò chơi nhẹ nhàng với flashcard và câu đố tương tác ngắn.",
    tone: "pink",
    imageSrc: "/characters/draft/coco-draft.svg",
    alt: "Nhân vật mèo Coco bản nháp (DRAFT) đeo chuông vàng ôn từ vựng",
    isDraft: true,
  },
];

export const PROGRAM_WORLDS: readonly ProgramWorld[] = [
  {
    id: "kids",
    title: "Tiếng Anh Thiếu nhi",
    ageRange: "Lớp 1 – Lớp 5",
    summary:
      "Xây dựng phản xạ nghe nói tự nhiên, từ vựng quen thuộc và niềm yêu thích tiếng Anh qua hoạt động trực quan.",
    href: "/programs/kids",
    ctaLabel: "Xem chương trình Thiếu nhi",
    tone: "peach",
  },
  {
    id: "secondary",
    title: "Tiếng Anh THCS (Lớp 6–9)",
    ageRange: "Lớp 6 – Lớp 9",
    summary:
      "Củng cố ngữ pháp trọng tâm, nâng kỹ năng đọc – viết học thuật và bám sát lộ trình kiểm tra trên trường.",
    href: "/programs/secondary",
    ctaLabel: "Xem chương trình THCS",
    tone: "lavender",
  },
  {
    id: "ielts",
    title: "Luyện thi IELTS",
    ageRange: "THPT & Định hướng mục tiêu",
    summary:
      "Rèn chiến lược 4 kỹ năng theo tiêu chí chấm điểm rõ ràng, kết hợp luyện đề có đồng hồ và chấm sửa chi tiết.",
    href: "/programs/ielts",
    ctaLabel: "Xem chương trình IELTS",
    tone: "sky",
  },
];

export const SKILL_TABS: readonly SkillTab[] = [
  {
    id: "listening",
    label: "Nghe (Listening)",
    mascotId: "bobo",
    mascotName: "Bobo",
    headline: "Lắng nghe có chủ đích, không học vẹt",
    classroomPractice: "Nghe phân đoạn ngắn trên lớp cùng cô Minh Thư, bắt từ khóa và ngữ điệu tự nhiên.",
    homePractice: "Ôn lại với audio chuẩn và bài nghe chép ngắn cùng Bobo theo từng Unit.",
  },
  {
    id: "speaking",
    label: "Nói (Speaking)",
    mascotId: "pipi",
    mascotName: "Pipi",
    headline: "Tự tin phát âm rõ ràng trong nhóm nhỏ",
    classroomPractice: "Thực hành hội thoại theo cặp và nhóm nhỏ 10–15 học sinh để ai cũng có lượt nói.",
    homePractice: "Ghi âm câu trả lời mẫu cùng Pipi để cô theo dõi tiến bộ phát âm.",
  },
  {
    id: "reading",
    label: "Đọc (Reading)",
    mascotId: "lulu",
    mascotName: "Lulu",
    headline: "Hiểu mạch bài đọc và mở rộng vốn từ",
    classroomPractice: "Hướng dẫn cách đọc lướt lấy ý chính và phân tích câu hỏi bẫy.",
    homePractice: "Đọc đoạn văn ngắn theo cấp độ và tra cứu từ khóa ngay trong bài cùng Lulu.",
  },
  {
    id: "writing",
    label: "Viết (Writing)",
    mascotId: "fifi",
    mascotName: "Fifi",
    headline: "Viết đúng cấu trúc, diễn đạt mạch lạc",
    classroomPractice: "Lập dàn ý trực tiếp và sửa những lỗi ngữ pháp thường gặp ngay tại lớp.",
    homePractice: "Nộp bài viết ngắn trên cổng học tập cùng Fifi để nhận nhận xét cụ thể.",
  },
];

export const PLAYGROUND_QUESTIONS: readonly PlaygroundQuestion[] = [
  {
    id: "q-1",
    prompt: "Khi muốn hỏi bạn mình hôm nay cảm thấy thế nào, câu nào tự nhiên nhất?",
    hint: "Dữ liệu mẫu · Chọn đáp án phù hợp bằng chuột hoặc phím Tab + Enter.",
    options: [
      { id: "a", label: "How are you feeling today?", detail: "Hỏi thăm cảm xúc tự nhiên, lịch sự" },
      { id: "b", label: "Where is your pencil case?", detail: "Hỏi vị trí hộp bút" },
      { id: "c", label: "What time is lunch?", detail: "Hỏi giờ ăn trưa" },
    ],
    correctOptionId: "a",
    correctFeedback: "Chính xác! Coco tặng bạn 1 ngôi sao khích lệ cho câu hỏi thăm thật tự nhiên.",
    retryFeedback: "Gần đúng rồi! Gợi ý nhỏ: câu này dùng để hỏi về cảm xúc (feeling) của bạn mình.",
  },
  {
    id: "q-2",
    prompt: "Từ nào mô tả đúng hành động \"luyện nghe đoạn hội thoại tiếng Anh\"?",
    hint: "Dữ liệu mẫu · Chọn 1 trong 3 thẻ bên dưới.",
    options: [
      { id: "a", label: "Listen to a dialogue", detail: "Lắng nghe đoạn hội thoại" },
      { id: "b", label: "Draw a rainbow", detail: "Vẽ cầu vồng" },
      { id: "c", label: "Water the flowers", detail: "Tưới hoa" },
    ],
    correctOptionId: "a",
    correctFeedback: "Tuyệt vời! Bobo và Coco rất vui khi bạn nhận ra cụm từ luyện nghe.",
    retryFeedback: "Chưa đúng hẳn, hãy thử lại với cụm từ bắt đầu bằng \"Listen\" nhé!",
  },
];

export function checkPlaygroundAnswer(question: PlaygroundQuestion, optionId: string): boolean {
  return question.correctOptionId === optionId;
}

export const ADVENTURE_STAGES: readonly AdventureStage[] = [
  {
    step: 1,
    title: "Làm quen Unit",
    shortLabel: "Khởi động nhẹ nhàng",
    description: "Xem mục tiêu bài học, từ vựng cốt lõi và ví dụ trực quan trước giờ lên lớp.",
    rewardNote: "Nhận dấu mốc mở đầu chặng",
  },
  {
    step: 2,
    title: "Thực hành trên lớp",
    shortLabel: "Tương tác nhóm nhỏ",
    description: "Luyện nghe – nói – đọc – viết trực tiếp cùng cô Minh Thư trong lớp 1–1 hoặc 10–15 học sinh.",
    rewardNote: "Ghi nhận điểm tham gia tích cực",
  },
  {
    step: 3,
    title: "Củng cố tại nhà",
    shortLabel: "Tự luyện vừa sức",
    description: "Hoàn thành bài tập ngắn, flashcard hoặc ghi âm nói mà không tạo áp lực phạt streak.",
    rewardNote: "Tích lũy sao khích lệ theo tiến độ",
  },
  {
    step: 4,
    title: "Hoàn thành Unit",
    shortLabel: "Tổng kết & phản hồi",
    description: "Xem lại điểm mạnh, điểm cần ôn và báo cáo rõ ràng dành cho học sinh cùng phụ huynh.",
    rewardNote: "Mở khóa huy hiệu hoàn thành Unit",
  },
];

export const TEACHING_FORMATS: readonly TeachingFormat[] = [
  {
    id: "offline",
    title: "Lớp trực tiếp (Offline)",
    groupSize: "Nhóm nhỏ 10–15 học sinh",
    summary: "Tương tác trực tiếp tại lớp, rèn phản xạ giao tiếp và sửa bài ngay cùng cô.",
    href: "/classes",
    ctaLabel: "Xem danh sách lớp",
  },
  {
    id: "online",
    title: "Lớp trực tuyến (Online)",
    groupSize: "Nhóm nhỏ 10–15 học sinh",
    summary: "Học qua phòng học trực tuyến có tài liệu đồng bộ, thuận tiện cho học sinh ở xa.",
    href: "/classes/schedule",
    ctaLabel: "Xem lịch khai giảng",
  },
  {
    id: "one-on-one",
    title: "Kèm riêng 1–1",
    groupSize: "1 giáo viên · 1 học sinh",
    summary: "Lộ trình cá nhân hóa theo tốc độ riêng, phù hợp ôn thi mục tiêu hoặc củng cố nền tảng.",
    href: "/admissions",
    ctaLabel: "Đăng ký tư vấn 1–1",
  },
];

// BR-PRO-005: Only consented achievements may be rendered. Empty by default until ConsentEvent records exist.
export const ACHIEVEMENTS_SEED: readonly AchievementItem[] = [];

export function getConsentedAchievements(items: readonly AchievementItem[]): AchievementItem[] {
  return items.filter((item) => item.hasConsent);
}

export const PLATFORM_PREVIEWS: readonly PlatformPreviewSlide[] = [
  {
    id: "student",
    label: "Student Mode",
    title: "Góc học tập của học sinh",
    description: "Bản đồ Unit trực quan, bài luyện 4 kỹ năng, đồng hồ luyện đề và sao khích lệ nhẹ nhàng.",
    highlights: [
      "Theo dõi chặng Unit đang học và bài cần hoàn thành",
      "Ôn từ vựng với flashcard và mini game ngắn",
      "Ghi âm bài nói và xem nhận xét từng bài",
    ],
    mascotId: "mimi",
  },
  {
    id: "parent",
    label: "Parent Mode",
    title: "Góc theo dõi dành cho phụ huynh",
    description: "Xem lịch học, điểm chuyên cần và nhận xét định kỳ của cô Minh Thư một cách minh bạch.",
    highlights: [
      "Tóm tắt tiến độ theo tuần/tháng dễ đọc",
      "Thông báo lịch học và nhắc bài nhẹ nhàng",
      "Trao đổi trực tiếp với giáo viên khi cần hỗ trợ",
    ],
    mascotId: "lulu",
  },
  {
    id: "studio",
    label: "Teacher Studio",
    title: "Không gian giảng dạy của cô Minh Thư",
    description: "Quản lý lớp học, chấm bài có nhận xét chi tiết và cập nhật nội dung bài giảng đồng bộ.",
    highlights: [
      "Tổ chức Unit và ngân hàng bài luyện 4 kỹ năng",
      "Chấm bài viết – nói kèm nhận xét rõ ràng",
      "Quản lý lịch khai giảng và hồ sơ tư vấn tuyển sinh",
    ],
    mascotId: "fifi",
  },
];

export const UPCOMING_CLASSES: readonly UpcomingClassItem[] = [
  {
    id: "cls-kids-01",
    name: "Thiếu nhi Khởi đầu (Mẫu)",
    program: "Tiếng Anh Thiếu nhi",
    schedule: "Sáng Thứ 3 – Thứ 5 · 8:00 – 9:30 (dự kiến)",
    format: "Nhóm 10–15 học sinh",
  },
  {
    id: "cls-sec-01",
    name: "THCS Nền tảng Lớp 6–7 (Mẫu)",
    program: "Tiếng Anh THCS",
    schedule: "Sáng Thứ 6 – Thứ 7 · 9:30 – 11:00 (dự kiến)",
    format: "Nhóm 10–15 học sinh · Offline / Online",
  },
  {
    id: "cls-ielts-01",
    name: "IELTS Foundation (Mẫu)",
    program: "Luyện thi IELTS",
    schedule: "Linh hoạt theo đánh giá đầu vào",
    format: "Nhóm nhỏ / Kèm 1–1",
  },
];

export const LANDING_CONTACT = {
  brandName: "MS. MINH THƯ — English Learning World",
  note: "Hotline/Zalo 0898.548.633 · Facebook: English with Ms. Thu · Học trực tiếp tại Xã An Phước, Đồng Nai.",
  zaloLabel: "Zalo tư vấn 0898.548.633",
  facebookLabel: "Facebook: English with Ms. Thu",
  privacyHref: "/legal/privacy",
  termsHref: "/legal/terms",
  contactHref: "/contact",
} as const;
