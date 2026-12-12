import { SAMPLE_SHIFT_DAYS, SAMPLE_TODAY, reanchorInPlace } from "../../shared/time/sampleClock.ts";
/**
 * SAMPLE DATA ONLY (labelled "Dữ liệu mẫu" on screen). Not a real student.
 * Shapes mirror what the API will return for R-S04A-03; replace with the
 * service call once MOD-08/MOD-13 endpoints exist (T-009).
 */

export type StationKind = "done" | "current" | "next" | "camp" | "summit";
export type ActivityState = "done" | "doing" | "todo";

export type Station = {
  no: number;
  title: string;
  kind: StationKind;
  /** position on the desktop map, % of width/height */
  x: number;
  y: number;
  stars?: number;
  /** ISO date (yyyy-mm-dd) for test stations */
  date?: string;
  unlockCondition?: string;
  activities: { name: string; state: ActivityState; note?: string; href?: string }[];
  next?: { label: string; href: string };
};

export const sampleStudent = { name: "Nguyễn Minh An", course: "Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu" };

/** Fixed "today" so the countdown is stable in demos; the server date replaces it later. */
export const sampleToday = SAMPLE_TODAY;

const unit = (state: ActivityState) =>
  ["Từ vựng", "Nghe", "Đọc", "Viết"].map((name) => ({ name, state }));

export const stations: Station[] = [
  { no: 1, title: "Unit 1 · School life", kind: "done", x: 18, y: 88, stars: 3, activities: unit("done") },
  { no: 2, title: "Unit 2 · My home", kind: "done", x: 42, y: 80, stars: 2, activities: unit("done") },
  { no: 3, title: "Unit 3 · Friends", kind: "done", x: 68, y: 72, stars: 3, activities: unit("done") },
  {
    no: 4,
    title: "Unit 4 · My town",
    kind: "current",
    x: 50,
    y: 62,
    activities: [
      { name: "Từ vựng", state: "done" },
      { name: "Nghe", state: "done" },
      { name: "Đọc", state: "doing", href: "/learn/student/lessons/u4-reading" },
      { name: "Viết", state: "todo" },
      { name: "Bài tập về nhà", state: "todo", note: "Hạn Thứ Sáu", href: "/learn/student/homework/u4-homework" },
    ],
    next: { label: "Tiếp tục: Đọc", href: "/learn/student/lessons/u4-reading" },
  },
  {
    no: 5,
    title: "Giữa kỳ",
    kind: "camp",
    x: 26,
    y: 52,
    date: "2026-12-18",
    unlockCondition: "Xong cả 5 hoạt động của Trạm 4",
    activities: [
      { name: "Ôn tập Unit 1–4", state: "todo" },
      { name: "Bài kiểm tra giữa kỳ", state: "todo" },
    ],
  },
  { no: 6, title: "Unit 5 · Nature", kind: "next", x: 44, y: 40, unlockCondition: "Xong bài kiểm tra giữa kỳ (Trạm 5)", activities: unit("todo") },
  { no: 7, title: "Unit 6 · Festivals", kind: "next", x: 66, y: 31, unlockCondition: "Xong Trạm 6", activities: unit("todo") },
  { no: 8, title: "Unit 7 · Media", kind: "next", x: 48, y: 20, unlockCondition: "Xong Trạm 7", activities: unit("todo") },
  {
    no: 9,
    title: "Đỉnh · Cuối kỳ",
    kind: "summit",
    x: 50,
    y: 7,
    date: "2027-01-15",
    unlockCondition: "Qua Trạm nghỉ và xong Unit 5–7",
    activities: [
      { name: "Ôn tập toàn khóa", state: "todo" },
      { name: "Bài kiểm tra cuối kỳ", state: "todo" },
    ],
  },
];

export const progress = { done: 14, total: 30, score: "8,2", scoredCount: 3, stars: 8, starsMax: 9 };

/* -------------------------------------------------------------------------- */
/*  T-035..T-037 Labeled Sample Data (Dữ liệu mẫu giả định — không phải thật) */
/* -------------------------------------------------------------------------- */

export interface StudentProfile {
  id: string;
  fullName: string;
  email: string;
  programVariant: "kids" | "teen" | "ielts";
  programName: string;
  isIeltsTrack: boolean;
  ieltsTargetBand: number | null;
  currentClassId: string;
}

export const sampleProfile: StudentProfile = {
  id: "stu-sample-01",
  fullName: "Nguyễn Minh An",
  email: "minhan.sample@example.test",
  programVariant: "teen",
  programName: "Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu",
  isIeltsTrack: true,
  ieltsTargetBand: 6.5,
  currentClassId: "cls-eng6-t36",
};

export interface StudentClassItem {
  id: string;
  name: string;
  programName: string;
  programVariant: "kids" | "teen" | "ielts";
  status: "ACTIVE" | "COMPLETED" | "PAUSED";
  scheduleRule: string;
  deliveryMode: "Offline" | "Online" | "1–1";
  teacherName: string;
  progressPct: number;
  adventureHref: string;
  lessonsHref: string;
}

export const sampleClasses: StudentClassItem[] = [
  {
    id: "cls-eng6-t36",
    name: "Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu",
    programName: "Teen Academy · Grade 6",
    programVariant: "teen",
    status: "ACTIVE",
    scheduleRule: "Thứ Ba & Thứ Sáu · 18:00 – 19:30",
    deliveryMode: "Offline",
    teacherName: "Cô Minh Thư",
    progressPct: 47,
    adventureHref: "/learn/student/adventure",
    lessonsHref: "/learn/student/lessons?classId=cls-eng6-t36",
  },
  {
    id: "cls-ielts-found",
    name: "IELTS Foundation · Speaking & Writing",
    programName: "IELTS Academy · Band 5.0–6.5",
    programVariant: "ielts",
    status: "ACTIVE",
    scheduleRule: "Chủ Nhật · 09:00 – 10:30",
    deliveryMode: "Online",
    teacherName: "Cô Minh Thư",
    progressPct: 30,
    adventureHref: "/learn/student/adventure",
    lessonsHref: "/learn/student/lessons?classId=cls-ielts-found",
  },
  {
    id: "cls-eng5-summer",
    name: "Tiếng Anh 5 · Ôn hè",
    programName: "Kids World · Grade 5",
    programVariant: "kids",
    status: "COMPLETED",
    scheduleRule: "Đã kết thúc · Tháng 08/2026",
    deliveryMode: "Offline",
    teacherName: "Cô Minh Thư",
    progressPct: 100,
    adventureHref: "/learn/student/adventure",
    lessonsHref: "/learn/student/lessons?classId=cls-eng5-summer",
  },
];

export interface LessonResourceItem {
  id: string;
  title: string;
  kind: "PDF" | "WORKSHEET" | "SLIDES";
  sizeLabel: string;
  downloadable: boolean;
  /** Short-lived signed URL (never raw storage_key). */
  signedUrl: string;
}

export interface LessonActivityItem {
  id: string;
  title: string;
  kind: "VIDEO" | "AUDIO" | "READING" | "QUIZ";
  durationLabel: string;
  completed: boolean;
}

export interface StudentLesson {
  id: string;
  classId: string;
  className: string;
  unitTitle: string;
  sessionLabel: string;
  title: string;
  objectives: string[];
  viewed: boolean;
  mediaKind: "video" | "audio";
  /** Short-lived signed URL; expiresAt allows testing expired-link refresh. */
  mediaSignedUrl: string;
  mediaExpiresAt: string;
  recordingEnabled: boolean;
  resources: LessonResourceItem[];
  activities: LessonActivityItem[];
}

export const sampleLessons: StudentLesson[] = [
  {
    id: "u4-reading",
    classId: "cls-eng6-t36",
    className: "Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu",
    unitTitle: "Unit 4 · My town",
    sessionLabel: "Buổi 12 · 08/12/2026",
    title: "Đọc hiểu: My neighbourhood & places",
    objectives: [
      "Nhận biết từ vựng chỉ địa điểm quen thuộc trong khu phố",
      "Đọc tìm thông tin chi tiết về vị trí và hướng đi",
      "Trả lời 5 câu hỏi đọc hiểu ngắn",
    ],
    viewed: false,
    mediaKind: "audio",
    mediaSignedUrl: "https://media.example.test/signed/u4-reading.mp3?token=sample-valid",
    mediaExpiresAt: "2099-01-01T00:00:00.000Z",
    recordingEnabled: false,
    resources: [
      {
        id: "res-u4-1",
        title: "Phiếu đọc hiểu Unit 4 (PDF)",
        kind: "PDF",
        sizeLabel: "420 KB",
        downloadable: true,
        signedUrl: "https://media.example.test/signed/u4-reading.pdf?token=sample-valid",
      },
      {
        id: "res-u4-2",
        title: "Bảng từ vựng minh họa",
        kind: "SLIDES",
        sizeLabel: "1.1 MB",
        downloadable: false,
        signedUrl: "https://media.example.test/signed/u4-vocab-slides.pdf?token=sample-valid",
      },
    ],
    activities: [
      { id: "act-1", title: "Nghe đoạn giới thiệu khu phố", kind: "AUDIO", durationLabel: "3 phút", completed: true },
      { id: "act-2", title: "Đọc bài khóa trang 38", kind: "READING", durationLabel: "8 phút", completed: false },
      { id: "act-3", title: "Kiểm tra nhanh 5 câu", kind: "QUIZ", durationLabel: "5 phút", completed: false },
    ],
  },
  {
    id: "u4-listening",
    classId: "cls-eng6-t36",
    className: "Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu",
    unitTitle: "Unit 4 · My town",
    sessionLabel: "Buổi 11 · 05/12/2026",
    title: "Nghe: Hỏi đường đến hiệu sách",
    objectives: [
      "Nghe hiểu các cụm từ chỉ đường: turn left, turn right, go straight",
      "Ghi chú thông tin địa điểm trên bản đồ",
    ],
    viewed: true,
    mediaKind: "audio",
    mediaSignedUrl: "https://media.example.test/signed/u4-listening.mp3?token=sample-valid",
    mediaExpiresAt: "2099-01-01T00:00:00.000Z",
    recordingEnabled: false,
    resources: [
      {
        id: "res-u4-3",
        title: "Audio script & bài tập nghe",
        kind: "WORKSHEET",
        sizeLabel: "310 KB",
        downloadable: true,
        signedUrl: "https://media.example.test/signed/u4-script.pdf?token=sample-valid",
      },
    ],
    activities: [
      { id: "act-4", title: "Nghe hội thoại mẫu", kind: "AUDIO", durationLabel: "4 phút", completed: true },
      { id: "act-5", title: "Điền bản đồ khu phố", kind: "READING", durationLabel: "6 phút", completed: true },
    ],
  },
  {
    id: "ielts-w1",
    classId: "cls-ielts-found",
    className: "IELTS Foundation · Speaking & Writing",
    unitTitle: "Module 1 · Task 1 Overview",
    sessionLabel: "Buổi 4 · 07/12/2026",
    title: "Writing Task 1: Mô tả xu hướng biểu đồ đường",
    objectives: [
      "Viết câu Overview nêu bật 2 xu hướng chính",
      "Dùng đúng thì quá khứ đơn cho số liệu lịch sử",
    ],
    viewed: true,
    mediaKind: "video",
    mediaSignedUrl: "https://media.example.test/signed/ielts-w1.mp4?token=sample-valid",
    mediaExpiresAt: "2099-01-01T00:00:00.000Z",
    recordingEnabled: false,
    resources: [],
    activities: [
      { id: "act-6", title: "Xem video hướng dẫn Overview", kind: "VIDEO", durationLabel: "12 phút", completed: true },
    ],
  },
];

export type HomeworkStatus = "TODO" | "DRAFT" | "SUBMITTED" | "GRADED";
export type HomeworkKind = "ASSESSMENT" | "UPLOAD" | "SPEAKING" | "WRITING";

export interface HomeworkItem {
  id: string;
  classId: string;
  title: string;
  unitLabel: string;
  kind: HomeworkKind;
  status: HomeworkStatus;
  dueAt: string;
  dueLabel: string;
  latePolicy: string;
  instructions: string;
  attachmentNote?: string;
  scoreLabel?: string;
  teacherFeedback?: string;
  questions?: { id: string; prompt: string; options: string[] }[];
}

export const sampleHomeworks: HomeworkItem[] = [
  {
    id: "u4-homework",
    classId: "cls-eng6-t36",
    title: "Bài tập Unit 4 · My town",
    unitLabel: "Unit 4 · Tiếng Anh 6",
    kind: "UPLOAD",
    status: "TODO",
    dueAt: "2026-12-11T21:00:00+07:00",
    dueLabel: "Thứ Sáu, 11/12 · 21:00",
    latePolicy: "Cho phép nộp muộn tối đa 24 giờ (không trừ điểm trong tuần đầu).",
    instructions:
      "Em viết 5 câu mô tả khu phố của em bằng tiếng Anh vào vở hoặc gõ trực tiếp bên dưới, sau đó chụp ảnh hoặc tải tệp PDF lên nhé.",
    attachmentNote: "Hỗ trợ ảnh (JPG, PNG), PDF, tối đa 10 MB mỗi tệp.",
  },
  {
    id: "u4-speaking",
    classId: "cls-eng6-t36",
    title: "Nói: Giới thiệu đường đến trường",
    unitLabel: "Unit 4 · Tiếng Anh 6",
    kind: "SPEAKING",
    status: "DRAFT",
    dueAt: "2026-12-13T21:00:00+07:00",
    dueLabel: "Chủ Nhật, 13/12 · 21:00",
    latePolicy: "Nộp đúng hạn để cô Thư kịp nghe và góp ý trước buổi Thứ Ba.",
    instructions:
      "Ghi âm 45–60 giây chỉ đường từ nhà em đến trường. Nếu micro chưa bật được, em có thể tải lên tệp ghi âm (.mp3, .m4a, .wav).",
  },
  {
    id: "ielts-task1-draft",
    classId: "cls-ielts-found",
    title: "IELTS Writing Task 1 · Line Graph",
    unitLabel: "Module 1 · IELTS Foundation",
    kind: "WRITING",
    status: "SUBMITTED",
    dueAt: "2026-12-07T23:59:00+07:00",
    dueLabel: "Đã nộp · 07/12/2026",
    latePolicy: "Đã nộp đúng hạn.",
    instructions: "Viết đoạn Overview (50–70 từ) cho biểu đồ lượng khách du lịch 2015–2020.",
  },
  {
    id: "u3-quiz",
    classId: "cls-eng6-t36",
    title: "Ôn tập Unit 3 · Friends",
    unitLabel: "Unit 3 · Tiếng Anh 6",
    kind: "ASSESSMENT",
    status: "GRADED",
    dueAt: "2026-12-02T21:00:00+07:00",
    dueLabel: "Đã chấm · 03/12/2026",
    latePolicy: "Hoàn thành đúng hạn.",
    instructions: "Chọn đáp án đúng nhất cho 3 câu hỏi ôn tập từ vựng tính cách.",
    scoreLabel: "9,0 / 10",
    teacherFeedback: "Con nắm rất chắc tính từ miêu tả bạn bè. Chú ý phân biệt 'confident' và 'creative' nhé!",
    questions: [
      { id: "q1", prompt: "Nam likes helping his classmates. He is very ___.", options: ["kind", "shy", "boring"] },
      { id: "q2", prompt: "Lan always has new ideas for art projects. She is ___.", options: ["creative", "quiet", "strict"] },
      { id: "q3", prompt: "Minh talks easily with new friends. He is ___.", options: ["friendly", "nervous", "late"] },
    ],
  },
];

export type PracticeSkill = "listening" | "speaking" | "reading" | "writing";

export interface PracticeActivity {
  id: string;
  skill: PracticeSkill;
  unitLabel: string;
  title: string;
  description: string;
  durationLabel: string;
  promptText: string;
  audioUrl?: string;
}

export const samplePracticeActivities: PracticeActivity[] = [
  {
    id: "prac-l1",
    skill: "listening",
    unitLabel: "Unit 4 · My town",
    title: "Nghe phân biệt tên địa điểm",
    description: "Nghe đoạn hội thoại ngắn và ghi nhớ 3 địa điểm được nhắc đến.",
    durationLabel: "4 phút",
    promptText: "Nghe kỹ đoạn âm thanh và nhắc lại tên 3 địa điểm theo đúng thứ tự.",
    audioUrl: "https://media.example.test/signed/prac-u4-listening.mp3?token=sample-valid",
  },
  {
    id: "prac-s1",
    skill: "speaking",
    unitLabel: "Unit 4 · My town",
    title: "Luyện phát âm cụm chỉ đường",
    description: "Đọc to rõ 4 cụm từ: turn left, turn right, go straight, across the street.",
    durationLabel: "3 phút",
    promptText: "Bấm ghi âm và đọc chậm rãi từng cụm từ 2 lần.",
  },
  {
    id: "prac-r1",
    skill: "reading",
    unitLabel: "Unit 4 · My town",
    title: "Đọc nhanh biển báo khu phố",
    description: "Đọc 4 biển báo ngắn và tự kiểm tra nghĩa tiếng Việt.",
    durationLabel: "5 phút",
    promptText: "Pedestrian crossing · Library quiet zone · Bookshop open 8:00–20:00 · Bus stop ahead.",
  },
  {
    id: "prac-w1",
    skill: "writing",
    unitLabel: "Unit 4 · My town",
    title: "Viết 3 câu giới thiệu góc học tập",
    description: "Tự luyện viết câu ngắn với 'There is' và 'There are'.",
    durationLabel: "6 phút",
    promptText: "Ví dụ: There is a small library near my house. There are many trees along the street.",
  },
];

export interface VocabularyCard {
  id: string;
  setId: string;
  term: string;
  phonetic: string;
  meaningVi: string;
  example: string;
  audioUrl: string;
}

export interface VocabularySet {
  id: string;
  title: string;
  unitLabel: string;
}

export const sampleVocabularySets: VocabularySet[] = [
  { id: "vset-u4", title: "Unit 4 · My town", unitLabel: "Tiếng Anh 6" },
  { id: "vset-u3", title: "Unit 3 · Friends", unitLabel: "Tiếng Anh 6" },
];

export const sampleVocabularyCards: VocabularyCard[] = [
  {
    id: "voc-1",
    setId: "vset-u4",
    term: "neighbourhood",
    phonetic: "/ˈneɪbəhʊd/",
    meaningVi: "khu phố, vùng lân cận",
    example: "My neighbourhood is quiet and green.",
    audioUrl: "https://media.example.test/signed/voc-neighbourhood.mp3?token=sample-valid",
  },
  {
    id: "voc-2",
    setId: "vset-u4",
    term: "crossroads",
    phonetic: "/ˈkrɒsrəʊdz/",
    meaningVi: "ngã tư, giao lộ",
    example: "Turn right at the next crossroads.",
    audioUrl: "https://media.example.test/signed/voc-crossroads.mp3?token=sample-valid",
  },
  {
    id: "voc-3",
    setId: "vset-u4",
    term: "bookshop",
    phonetic: "/ˈbʊkʃɒp/",
    meaningVi: "hiệu sách",
    example: "There is a cosy bookshop opposite the park.",
    audioUrl: "https://media.example.test/signed/voc-bookshop.mp3?token=sample-valid",
  },
  {
    id: "voc-4",
    setId: "vset-u4",
    term: "peaceful",
    phonetic: "/ˈpiːsfl/",
    meaningVi: "yên bình",
    example: "The park is very peaceful in the morning.",
    audioUrl: "https://media.example.test/signed/voc-peaceful.mp3?token=sample-valid",
  },
  {
    id: "voc-5",
    setId: "vset-u3",
    term: "confident",
    phonetic: "/ˈkɒnfɪdənt/",
    meaningVi: "tự tin",
    example: "She feels confident when speaking English.",
    audioUrl: "https://media.example.test/signed/voc-confident.mp3?token=sample-valid",
  },
  {
    id: "voc-6",
    setId: "vset-u3",
    term: "creative",
    phonetic: "/kriˈeɪtɪv/",
    meaningVi: "sáng tạo",
    example: "Minh is creative and loves drawing.",
    audioUrl: "https://media.example.test/signed/voc-creative.mp3?token=sample-valid",
  },
];

export interface PictureMatchPair {
  id: string;
  word: string;
  clue: string;
  meaningVi: string;
}

export interface QuickQuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  encouragement: string;
}

export interface SentenceBuilderItem {
  id: string;
  hintVi: string;
  words: string[];
  correctSentence: string;
}

export const samplePictureMatchPairs: PictureMatchPair[] = [
  { id: "pm-1", word: "bookshop", clue: "Nơi mua sách và truyện", meaningVi: "hiệu sách" },
  { id: "pm-2", word: "crossroads", clue: "Hai con đường giao nhau", meaningVi: "ngã tư" },
  { id: "pm-3", word: "peaceful", clue: "Không ồn ào, rất dễ chịu", meaningVi: "yên bình" },
  { id: "pm-4", word: "library", clue: "Nơi mượn sách và đọc yên tĩnh", meaningVi: "thư viện" },
];

export const sampleQuickQuizQuestions: QuickQuizQuestion[] = [
  {
    id: "qq-1",
    prompt: "Từ nào có nghĩa là 'hiệu sách'?",
    options: ["bookshop", "bakery", "station"],
    correctIndex: 0,
    encouragement: "Chính xác! 'Bookshop' là hiệu sách.",
  },
  {
    id: "qq-2",
    prompt: "Khi muốn bảo bạn rẽ trái, em nói gì?",
    options: ["Go straight", "Turn left", "Turn right"],
    correctIndex: 1,
    encouragement: "Tuyệt vời! 'Turn left' là rẽ trái.",
  },
  {
    id: "qq-3",
    prompt: "Chọn từ miêu tả khu phố yên bình:",
    options: ["noisy", "crowded", "peaceful"],
    correctIndex: 2,
    encouragement: "Chuẩn luôn! 'Peaceful' nghĩa là yên bình.",
  },
];

export const sampleSentenceBuilderItems: SentenceBuilderItem[] = [
  {
    id: "sb-1",
    hintVi: "Có một hiệu sách gần nhà em.",
    words: ["near", "There", "is", "my house.", "a bookshop"],
    correctSentence: "There is a bookshop near my house.",
  },
  {
    id: "sb-2",
    hintVi: "Hãy rẽ phải ở ngã tư tiếp theo.",
    words: ["at", "Turn right", "the next", "crossroads."],
    correctSentence: "Turn right at the next crossroads.",
  },
];

export interface StudentExamSummary {
  id: string;
  title: string;
  kind: "QUIZ" | "EXAM" | "IELTS_MOCK";
  className: string;
  timeLimitSec: number;
  attemptLimit: number;
  attemptsUsed: number;
  opensAt: string;
  dueAt: string;
  windowLabel: string;
  status: "OPEN" | "UPCOMING" | "COMPLETED";
  isIelts: boolean;
}

export const sampleExams: StudentExamSummary[] = [
  {
    id: "exam-midterm-eng6",
    title: "Kiểm tra Giữa kỳ · Unit 1–4",
    kind: "EXAM",
    className: "Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu",
    timeLimitSec: 1200,
    attemptLimit: 2,
    attemptsUsed: 0,
    opensAt: "2026-12-01T00:00:00+07:00",
    dueAt: "2026-12-20T23:59:00+07:00",
    windowLabel: "Mở đến 20/12/2026 · 23:59",
    status: "OPEN",
    isIelts: false,
  },
  {
    id: "exam-ielts-mock-1",
    title: "IELTS Mini Mock · Reading & Grammar",
    kind: "IELTS_MOCK",
    className: "IELTS Foundation · Speaking & Writing",
    timeLimitSec: 900,
    attemptLimit: 1,
    attemptsUsed: 0,
    opensAt: "2026-12-05T00:00:00+07:00",
    dueAt: "2026-12-22T23:59:00+07:00",
    windowLabel: "Mở đến 22/12/2026 · 23:59",
    status: "OPEN",
    isIelts: true,
  },
  {
    id: "exam-final-eng6",
    title: "Kiểm tra Cuối kỳ · Toàn khóa",
    kind: "EXAM",
    className: "Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu",
    timeLimitSec: 2700,
    attemptLimit: 1,
    attemptsUsed: 0,
    opensAt: "2027-01-10T08:00:00+07:00",
    dueAt: "2027-01-15T21:00:00+07:00",
    windowLabel: "Mở từ 10/01/2027",
    status: "UPCOMING",
    isIelts: false,
  },
  {
    id: "exam-u12-quiz",
    title: "Kiểm tra nhanh · Unit 1–2",
    kind: "QUIZ",
    className: "Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu",
    timeLimitSec: 600,
    attemptLimit: 1,
    attemptsUsed: 1,
    opensAt: "2026-11-10T00:00:00+07:00",
    dueAt: "2026-11-20T23:59:00+07:00",
    windowLabel: "Đã hoàn thành · 18/11/2026",
    status: "COMPLETED",
    isIelts: false,
  },
];

export interface ExamQuestionItem {
  id: string;
  order: number;
  prompt: string;
  options: { id: string; label: string }[];
  /** NOTE: Never sent to client in production (BR-PRO-006). Used only by server-side review simulation. */
}

export interface ExamRoomPayload {
  examId: string;
  title: string;
  isIelts: boolean;
  attemptId: string;
  assessmentVersionId: string;
  durationSec: number;
  questions: ExamQuestionItem[];
}

export const sampleExamRooms: Record<string, ExamRoomPayload> = {
  "exam-midterm-eng6": {
    examId: "exam-midterm-eng6",
    title: "Kiểm tra Giữa kỳ · Unit 1–4",
    isIelts: false,
    attemptId: "att-sample-midterm-01",
    assessmentVersionId: "ver-midterm-v1",
    durationSec: 1200,
    questions: [
      {
        id: "eq-1",
        order: 1,
        prompt: "There ___ a quiet library across from our school.",
        options: [
          { id: "a", label: "is" },
          { id: "b", label: "are" },
          { id: "c", label: "am" },
        ],
      },
      {
        id: "eq-2",
        order: 2,
        prompt: "Excuse me, could you tell me the ___ to the bookshop?",
        options: [
          { id: "a", label: "road" },
          { id: "b", label: "way" },
          { id: "c", label: "street" },
        ],
      },
      {
        id: "eq-3",
        order: 3,
        prompt: "Lan enjoys drawing and inventing stories. She is ___.",
        options: [
          { id: "a", label: "creative" },
          { id: "b", label: "strict" },
          { id: "c", label: "sleepy" },
        ],
      },
      {
        id: "eq-4",
        order: 4,
        prompt: "___ straight ahead and take the second turning on the left.",
        options: [
          { id: "a", label: "Going" },
          { id: "b", label: "To go" },
          { id: "c", label: "Go" },
        ],
      },
    ],
  },
  "exam-ielts-mock-1": {
    examId: "exam-ielts-mock-1",
    title: "IELTS Mini Mock · Reading & Grammar",
    isIelts: true,
    attemptId: "att-sample-ielts-01",
    assessmentVersionId: "ver-ielts-v2",
    durationSec: 900,
    questions: [
      {
        id: "iq-1",
        order: 1,
        prompt: "Between 2015 and 2020, visitor numbers ___ steadily from 2 million to 3.4 million.",
        options: [
          { id: "a", label: "rose" },
          { id: "b", label: "rises" },
          { id: "c", label: "has risen" },
        ],
      },
      {
        id: "iq-2",
        order: 2,
        prompt: "Overall, urban parks experienced the most ___ growth over the decade.",
        options: [
          { id: "a", label: "rapid" },
          { id: "b", label: "rapidly" },
          { id: "c", label: "rapidity" },
        ],
      },
      {
        id: "iq-3",
        order: 3,
        prompt: "In contrast, the figure for coastal towns remained relatively ___.",
        options: [
          { id: "a", label: "stable" },
          { id: "b", label: "stability" },
          { id: "c", label: "stabilize" },
        ],
      },
    ],
  },
};

export type ReviewPolicy = "AFTER_SUBMIT" | "AFTER_PUBLISH" | "NEVER";
export type GradeStatus = "DRAFT" | "PUBLISHED";

export interface StudentProgressRecord {
  attemptId: string;
  title: string;
  kindLabel: string;
  isIelts: boolean;
  submittedAtLabel: string;
  scoreDisplay: string;
  gradeStatus: GradeStatus;
  attemptStatus: "SUBMITTED" | "GRADED";
  /** Pinned on attempts.assessment_version_id (never read from current assessment version). */
  attemptAssessmentVersionId: string;
  reviewPolicy: ReviewPolicy;
  teacherFeedback: string;
  reviewAnswersPayload: {
    questionPrompt: string;
    studentAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  }[];
}

export const sampleProgressRecords: StudentProgressRecord[] = [
  {
    attemptId: "att-u12",
    title: "Kiểm tra nhanh · Unit 1–2",
    kindLabel: "QUIZ",
    isIelts: false,
    submittedAtLabel: "18/11/2026",
    scoreDisplay: "8,5 / 10",
    gradeStatus: "PUBLISHED",
    attemptStatus: "GRADED",
    attemptAssessmentVersionId: "ver-u12-v1",
    reviewPolicy: "AFTER_PUBLISH",
    teacherFeedback: "Làm bài cẩn thận, đúng 17/20 câu.",
    reviewAnswersPayload: [
      {
        questionPrompt: "My school ___ a large playground.",
        studentAnswer: "has",
        correctAnswer: "has",
        isCorrect: true,
      },
      {
        questionPrompt: "She goes to school ___ bicycle.",
        studentAnswer: "on",
        correctAnswer: "by",
        isCorrect: false,
      },
    ],
  },
  {
    attemptId: "att-u3-practice",
    title: "Ôn tập Unit 3 · Friends",
    kindLabel: "ASSESSMENT",
    isIelts: false,
    submittedAtLabel: "03/12/2026",
    scoreDisplay: "9,0 / 10",
    gradeStatus: "DRAFT",
    attemptStatus: "SUBMITTED",
    attemptAssessmentVersionId: "ver-u3-v1",
    reviewPolicy: "AFTER_SUBMIT",
    teacherFeedback: "Đang chờ cô Thư duyệt nhận xét chi tiết (chế độ AFTER_SUBMIT cho xem đáp án ngay).",
    reviewAnswersPayload: [
      {
        questionPrompt: "Nam likes helping his classmates. He is very ___.",
        studentAnswer: "kind",
        correctAnswer: "kind",
        isCorrect: true,
      },
    ],
  },
  {
    attemptId: "att-ielts-diagnostic",
    title: "IELTS Diagnostic · Reading Mock",
    kindLabel: "IELTS_MOCK",
    isIelts: true,
    submittedAtLabel: "01/12/2026",
    scoreDisplay: "Band 5.5",
    gradeStatus: "PUBLISHED",
    attemptStatus: "GRADED",
    attemptAssessmentVersionId: "ver-diag-v1",
    reviewPolicy: "NEVER",
    teacherFeedback: "Đọc hiểu chi tiết tốt; luyện thêm kỹ năng True/False/Not Given.",
    reviewAnswersPayload: [
      {
        questionPrompt: "Hidden diagnostic question",
        studentAnswer: "True",
        correctAnswer: "Not Given",
        isCorrect: false,
      },
    ],
  },
];

export interface RewardBadge {
  id: string;
  title: string;
  description: string;
  starsEarned: number;
  earnedAtLabel: string;
  unlocked: boolean;
}

export const sampleRewards = {
  totalStars: 18,
  badges: [
    {
      id: "bdg-1",
      title: "Nhà leo núi khởi hành",
      description: "Hoàn thành Trạm 1 · Unit 1",
      starsEarned: 3,
      earnedAtLabel: "10/11/2026",
      unlocked: true,
    },
    {
      id: "bdg-2",
      title: "Bạn đồng hành chăm chỉ",
      description: "Hoàn thành 3 bài tập về nhà đúng hạn",
      starsEarned: 5,
      earnedAtLabel: "22/11/2026",
      unlocked: true,
    },
    {
      id: "bdg-3",
      title: "Nhà thám hiểm từ vựng",
      description: "Ôn tập trọn bộ từ vựng Unit 3",
      starsEarned: 4,
      earnedAtLabel: "01/12/2026",
      unlocked: true,
    },
    {
      id: "bdg-4",
      title: "Chạm trạm nghỉ giữa kỳ",
      description: "Hoàn thành bài kiểm tra giữa kỳ",
      starsEarned: 6,
      earnedAtLabel: "Sắp mở",
      unlocked: false,
    },
  ] satisfies RewardBadge[],
};

export interface StudentScheduleEntry {
  id: string;
  title: string;
  type: "class" | "exam" | "coaching";
  dateIso: string;
  dateLabel: string;
  timeRange: string;
  status: "upcoming" | "live" | "completed" | "cancelled";
  teacherName: string;
  roomLabel?: string;
  meeting_url?: string;
  attendanceStatus?: "PRESENT" | "ABSENT" | "EXCUSED" | "PENDING";
  isMakeup?: boolean;
  makeupNote?: string;
}

export const sampleScheduleEntries: StudentScheduleEntry[] = [
  {
    id: "sch-1",
    title: "Tiếng Anh 6 · Unit 4 Reading",
    type: "class",
    dateIso: "2026-12-08",
    dateLabel: "Thứ Ba, 08/12/2026",
    timeRange: "18:00 – 19:30",
    status: "live",
    teacherName: "Cô Minh Thư",
    roomLabel: "Phòng 201 · Cơ sở chính",
    attendanceStatus: "PENDING",
  },
  {
    id: "sch-2",
    title: "IELTS Foundation · Speaking Practice",
    type: "coaching",
    dateIso: "2026-12-10",
    dateLabel: "Thứ Năm, 10/12/2026",
    timeRange: "19:00 – 20:00",
    status: "upcoming",
    teacherName: "Cô Minh Thư",
    roomLabel: "Phòng học Online",
    meeting_url: "https://meet.example.test/ms-minh-thu-ielts-sample",
    isMakeup: true,
    makeupNote: "Buổi bù cho buổi Chủ Nhật tuần trước",
  },
  {
    id: "sch-3",
    title: "Tiếng Anh 6 · Unit 4 Writing",
    type: "class",
    dateIso: "2026-12-11",
    dateLabel: "Thứ Sáu, 11/12/2026",
    timeRange: "18:00 – 19:30",
    status: "upcoming",
    teacherName: "Cô Minh Thư",
    roomLabel: "Phòng 201 · Cơ sở chính",
  },
  {
    id: "sch-4",
    title: "Kiểm tra Giữa kỳ · Unit 1–4",
    type: "exam",
    dateIso: "2026-12-18",
    dateLabel: "Thứ Sáu, 18/12/2026",
    timeRange: "18:00 – 18:45",
    status: "upcoming",
    teacherName: "Cô Minh Thư",
    roomLabel: "Làm trực tuyến trên hệ thống",
  },
  {
    id: "sch-5",
    title: "Tiếng Anh 6 · Unit 4 Listening",
    type: "class",
    dateIso: "2026-12-05",
    dateLabel: "Thứ Sáu, 05/12/2026",
    timeRange: "18:00 – 19:30",
    status: "completed",
    teacherName: "Cô Minh Thư",
    roomLabel: "Phòng 201 · Cơ sở chính",
    attendanceStatus: "PRESENT",
  },
  {
    id: "sch-6",
    title: "IELTS Foundation · Buổi 3 (Đã dời lịch)",
    type: "class",
    dateIso: "2026-12-06",
    dateLabel: "Chủ Nhật, 06/12/2026",
    timeRange: "09:00 – 10:30",
    status: "cancelled",
    teacherName: "Cô Minh Thư",
    roomLabel: "Chuyển sang buổi bù Thứ Năm 10/12",
  },
];

export interface StudentNotification {
  id: string;
  title: string;
  body: string;
  createdAtLabel: string;
  href: string;
  unread: boolean;
}

export const sampleNotifications: StudentNotification[] = [
  {
    id: "noti-1",
    title: "Bài tập Unit 4 sắp đến hạn",
    body: "Bài tập Unit 4 · My town có hạn nộp vào Thứ Sáu, 11/12 lúc 21:00.",
    createdAtLabel: "Hôm nay · 08:30",
    href: "/learn/student/homework/u4-homework",
    unread: true,
  },
  {
    id: "noti-2",
    title: "Cô Thư đã chấm bài Ôn tập Unit 3",
    body: "Em đạt 9,0/10 và có nhận xét mới từ cô Minh Thư.",
    createdAtLabel: "Hôm qua · 17:15",
    href: "/learn/student/progress",
    unread: true,
  },
  {
    id: "noti-3",
    title: "Lịch buổi bù IELTS Foundation",
    body: "Buổi học dời sang Thứ Năm 10/12 lúc 19:00 qua phòng học online.",
    createdAtLabel: "06/12/2026",
    href: "/learn/student/schedule",
    unread: false,
  },
];

export interface StudentThreadMessage {
  id: string;
  senderName: string;
  sender_mode: "student" | "teacher";
  body: string;
  createdAt: string;
}

export const sampleThreadMessages: StudentThreadMessage[] = [
  {
    id: "msg-1",
    senderName: "Cô Minh Thư",
    sender_mode: "teacher",
    body: "Chào Minh An, hôm nay con nhớ hoàn thành phần Đọc hiểu Unit 4 trước buổi tối nhé!",
    createdAt: "2026-12-08T08:15:00+07:00",
  },
  {
    id: "msg-2",
    senderName: "Nguyễn Minh An",
    sender_mode: "student",
    body: "Dạ vâng ạ, con đang làm phần bài đọc và chuẩn bị nộp bài tập viết ạ.",
    createdAt: "2026-12-08T08:25:00+07:00",
  },
];

// Sample dates follow the real calendar (owner, 2026-12-11); see shared/time/sampleClock.ts.
for (const data of [
  sampleStudent,
  stations,
  progress,
  sampleProfile,
  sampleClasses,
  sampleLessons,
  sampleHomeworks,
  samplePracticeActivities,
  sampleVocabularySets,
  sampleVocabularyCards,
  samplePictureMatchPairs,
  sampleQuickQuizQuestions,
  sampleSentenceBuilderItems,
  sampleExams,
  sampleExamRooms,
  sampleProgressRecords,
  sampleRewards,
  sampleScheduleEntries,
  sampleNotifications,
  sampleThreadMessages,
]) {
  reanchorInPlace(data, SAMPLE_SHIFT_DAYS);
}
