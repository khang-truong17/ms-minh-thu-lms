// T-108 / D-73: per-program learning roadmaps (content owned by Claude as BA; UI by Anti).
// DRAFT until cô Thư approves (D-73). Level targets and hour figures come only from the sources below;
// durations are derived from those hours at the class rhythm, never stated as a promise.
import type { ProgramSlug } from "../mock";

export type RoadmapSourceId =
  | "moet-2018"
  | "bc-yle"
  | "cam-glh"
  | "cam-blog-hours"
  | "ielts-cefr"
  | "ielts-format";

export interface RoadmapSource {
  id: RoadmapSourceId;
  label: string;
  url: string;
}

export interface RoadmapStep {
  id: string;
  /** short label on the step marker, e.g. "Pre A1" or "Lớp 6" */
  marker: string;
  title: string;
  /** who usually sits at this step (age, grade or current band) */
  forWho: string;
  /** level reached at the end of the step */
  target: string;
  /** approximate guided hours for this step alone: [min, max] */
  hours: readonly [number, number];
  /** what the learner can do at the end (from the cited can-do / curriculum text) */
  canDo: readonly string[];
  /** what class time focuses on (centre proposal, to be confirmed by cô Thư) */
  focus: readonly string[];
  /** how progress is checked before moving on */
  checkpoint: string;
  sources: readonly RoadmapSourceId[];
}

export interface RoadmapEntryOption {
  label: string;
  stepId: string;
}

export interface ProgramRoadmap {
  slug: ProgramSlug;
  intro: string;
  /** question for the "where is my child now?" picker */
  entryQuestion: string;
  entryOptions: readonly RoadmapEntryOption[];
  steps: readonly RoadmapStep[];
  /** where the roadmap continues after the last step */
  next?: { label: string; slug: ProgramSlug };
}

export const ROADMAP_SOURCES: Readonly<Record<RoadmapSourceId, RoadmapSource>> = {
  "moet-2018": {
    id: "moet-2018",
    label: "Chương trình GDPT môn Tiếng Anh 2018 (Thông tư 32/2018/TT-BGDĐT)",
    url: "https://thuvienphapluat.vn/van-ban/giao-duc/Circular-32-2018-TT-BGDDT-promulgating-general-education-program-519827.aspx",
  },
  "bc-yle": {
    id: "bc-yle",
    label: "British Council: Cambridge English Starters, Movers, Flyers",
    url: "https://www.britishcouncil.org.eg/en/exam/cambridge/which/general-english/young-learners",
  },
  "cam-glh": {
    id: "cam-glh",
    label: "Cambridge English: Guided learning hours",
    url: "https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours",
  },
  "cam-blog-hours": {
    id: "cam-blog-hours",
    label: "Cambridge University Press: How long does it take to learn a language?",
    url: "https://www.cambridge.org/elt/blog/2018/10/11/how-long-learn-language/",
  },
  "ielts-cefr": {
    id: "ielts-cefr",
    label: "IELTS: IELTS and the CEFR",
    url: "https://ielts.org/organisations/ielts-for-organisations/compare-ielts/ielts-and-the-cefr",
  },
  "ielts-format": {
    id: "ielts-format",
    label: "British Council: IELTS test format",
    url: "https://takeielts.britishcouncil.org/take-ielts/test-format",
  },
};

/** Fallback only: callers pass sessions × minutes / 60 from programFacts (today 2 buổi × 90 phút). */
export const HOURS_PER_WEEK = 3;

/** Months needed for a step's hours at a weekly rhythm (4.33 weeks per month), rounded. */
export function estimateMonths(
  hours: readonly [number, number],
  hoursPerWeek: number = HOURS_PER_WEEK,
): readonly [number, number] {
  if (hoursPerWeek <= 0) throw new RangeError("hoursPerWeek must be positive");
  const toMonths = (h: number) => Math.max(1, Math.round(h / (hoursPerWeek * 4.33)));
  return [toMonths(hours[0]), toMonths(hours[1])];
}

export const ROADMAPS: Readonly<Record<ProgramSlug, ProgramRoadmap>> = {
  kids: {
    slug: "kids",
    intro:
      "Ba chặng theo khung Cambridge cho thiếu nhi (Pre A1 → A1 → A2), khớp mục tiêu Bậc 1 cuối tiểu học của Bộ GD&ĐT.",
    entryQuestion: "Bé đang ở đâu?",
    entryOptions: [
      { label: "Bé chưa học tiếng Anh", stepId: "kids-starters" },
      { label: "Bé đã biết chào hỏi, màu sắc, con vật", stepId: "kids-movers" },
      { label: "Bé đọc được câu chuyện ngắn", stepId: "kids-flyers" },
    ],
    steps: [
      {
        id: "kids-starters",
        marker: "Pre A1",
        title: "Làm quen: nghe, nhận biết và nói câu đầu tiên",
        forWho: "Thường 6 – 8 tuổi, chưa học hoặc mới làm quen",
        target: "Pre A1 (tương đương Cambridge Starters)",
        hours: [90, 100],
        canDo: [
          "Nhận biết màu sắc, đồ vật, con vật quen thuộc",
          "Trả lời câu hỏi rất đơn giản về bản thân",
          "Viết câu trả lời một từ cho câu hỏi cơ bản",
        ],
        focus: [
          "Phát âm và ngữ âm qua bài hát, hình ảnh",
          "Từ vựng chủ đề lớp học, gia đình, con vật",
          "Phản xạ nghe – làm theo chỉ dẫn trong lớp",
        ],
        checkpoint: "Cô Thư đánh giá nghe – nói cuối chặng trước khi lên chặng tiếp theo",
        sources: ["bc-yle", "cam-glh"],
      },
      {
        id: "kids-movers",
        marker: "A1",
        title: "Giao tiếp trong tình huống quen thuộc",
        forWho: "Thường 8 – 11 tuổi",
        target: "A1 (tương đương Cambridge Movers, Bậc 1 Việt Nam)",
        hours: [75, 75],
        canDo: [
          "Hiểu chỉ dẫn cơ bản bằng tiếng Anh",
          "Điền mẫu đơn đơn giản, trả lời câu hỏi về bản thân",
          "Nghe hoặc đọc truyện thiếu nhi và ghi lại thông tin đơn giản (ngày, giờ, tên)",
        ],
        focus: [
          "Câu đơn hoàn chỉnh, thì hiện tại đơn và hiện tại tiếp diễn",
          "Kể về gia đình, trường lớp, hoạt động hằng ngày",
          "Đọc truyện tranh ngắn, viết câu ngắn",
        ],
        checkpoint: "Bài đánh giá 4 kỹ năng cuối chặng, báo kết quả cho phụ huynh",
        sources: ["bc-yle", "moet-2018"],
      },
      {
        id: "kids-flyers",
        marker: "A2",
        title: "Kể chuyện, so sánh và dùng thì quá khứ",
        forWho: "Thường 9 – 12 tuổi, đã học khoảng 2 – 3 năm",
        target: "A2 (tương đương Cambridge Flyers)",
        hours: [75, 75],
        canDo: [
          "Nêu điểm khác nhau giữa hai câu chuyện hoặc hai bức tranh",
          "Viết hoặc kể một câu chuyện ngắn",
          "Đặt câu hỏi và dùng thì quá khứ",
        ],
        focus: [
          "Thì quá khứ đơn, so sánh tính từ",
          "Viết đoạn kể chuyện ngắn theo tranh",
          "Chuẩn bị chuyển cấp lên chương trình THCS",
        ],
        checkpoint: "Đánh giá cuối chặng và tư vấn lộ trình THCS cho phụ huynh",
        sources: ["bc-yle", "cam-glh"],
      },
    ],
    next: { label: "Tiếp theo: Tiếng Anh THCS", slug: "secondary" },
  },
  secondary: {
    slug: "secondary",
    intro:
      "Bốn chặng theo từng lớp, bám chủ điểm của chương trình Tiếng Anh 2018, hướng tới Bậc 2 (A2) khi hết lớp 9.",
    entryQuestion: "Con đang học lớp mấy?",
    entryOptions: [
      { label: "Lớp 6", stepId: "sec-6" },
      { label: "Lớp 7", stepId: "sec-7" },
      { label: "Lớp 8", stepId: "sec-8" },
      { label: "Lớp 9", stepId: "sec-9" },
    ],
    steps: [
      {
        id: "sec-6",
        marker: "Lớp 6",
        title: "Nối tiếp tiểu học, vững nền câu và thì",
        forWho: "Học sinh lớp 6",
        target: "Củng cố Bậc 1, bắt đầu hướng tới Bậc 2",
        hours: [105, 105],
        canDo: [
          "Nói và viết về trường, nơi sinh sống, bạn bè",
          "Dùng đúng các thì cơ bản trong câu đơn",
        ],
        focus: [
          "Chủ đề gợi ý: Ngôi trường của tôi, Nơi tôi sinh sống, Lễ hội, Các thành phố trên thế giới",
          "Phân biệt và vận dụng các thì cơ bản",
        ],
        checkpoint: "Đối chiếu điểm kiểm tra trên lớp và bài đánh giá của cô mỗi học kỳ",
        sources: ["moet-2018"],
      },
      {
        id: "sec-7",
        marker: "Lớp 7",
        title: "Đọc hiểu có chiến lược",
        forWho: "Học sinh lớp 7",
        target: "Hướng tới A2",
        hours: [105, 105],
        canDo: [
          "Đọc lướt tìm ý chính, trả lời câu hỏi suy luận",
          "Trao đổi thông tin về sở thích, sức khoẻ, ăn uống",
        ],
        focus: [
          "Chủ đề gợi ý: Sở thích, Những vấn đề về sức khoẻ, Âm nhạc và nghệ thuật, Các quốc gia nói tiếng Anh",
          "Chiến lược đọc: đọc lướt, đọc tìm chi tiết",
        ],
        checkpoint: "Đối chiếu điểm kiểm tra trên lớp và bài đánh giá của cô mỗi học kỳ",
        sources: ["moet-2018"],
      },
      {
        id: "sec-8",
        marker: "Lớp 8",
        title: "Viết đoạn văn mạch lạc",
        forWho: "Học sinh lớp 8",
        target: "A2 vững (mốc tham khảo: A2 Key for Schools)",
        hours: [105, 105],
        canDo: [
          "Viết đoạn văn 100 – 120 từ mạch lạc, đúng ngữ pháp",
          "Mô tả đơn giản bản thân, môi trường xung quanh",
        ],
        focus: [
          "Chủ đề gợi ý: Tuổi thiếu niên, Phong tục và tập quán, Bảo vệ môi trường, Khoa học và công nghệ",
          "Câu ghép, câu điều kiện loại 1, mệnh đề quan hệ",
        ],
        checkpoint: "Đối chiếu điểm kiểm tra trên lớp và bài đánh giá của cô mỗi học kỳ",
        sources: ["moet-2018", "cam-glh"],
      },
      {
        id: "sec-9",
        marker: "Lớp 9",
        title: "Tổng ôn và sẵn sàng thi chuyển cấp",
        forWho: "Học sinh lớp 9",
        target: "Bậc 2 (A2) theo chương trình 2018",
        hours: [105, 105],
        canDo: [
          "Hiểu câu và cấu trúc thường dùng trong giao tiếp cơ bản",
          "Trao đổi thông tin về chủ đề đơn giản, quen thuộc hằng ngày",
        ],
        focus: [
          "Chủ đề gợi ý: Cuộc sống đô thị, Việt Nam – xưa và nay, Nghề nghiệp tương lai, Tiếng Anh trên thế giới",
          "Ôn theo cấu trúc đề tuyển sinh lớp 10 do Sở GD&ĐT công bố hằng năm",
        ],
        checkpoint: "Thi thử theo cấu trúc đề tuyển sinh, tư vấn hướng tiếp theo",
        sources: ["moet-2018"],
      },
    ],
    next: { label: "Tiếp theo: Luyện thi IELTS", slug: "ielts" },
  },
  ielts: {
    slug: "ielts",
    intro:
      "Bốn chặng theo band mục tiêu, quy đổi sang khung CEFR theo IELTS. Mỗi bậc CEFR thường cần khoảng 100 – 200 giờ học có hướng dẫn.",
    entryQuestion: "Bạn đang ở band nào?",
    entryOptions: [
      { label: "Chưa biết / chưa thi", stepId: "ielts-entry" },
      { label: "Dưới 4.0", stepId: "ielts-foundation" },
      { label: "4.0 – 5.0", stepId: "ielts-intermediate" },
      { label: "5.5 – 6.5", stepId: "ielts-advanced" },
    ],
    steps: [
      {
        id: "ielts-entry",
        marker: "Đầu vào",
        title: "Kiểm tra đầu vào và chốt band mục tiêu",
        forWho: "Mọi học viên mới",
        target: "Biết band hiện tại và chặng bắt đầu",
        hours: [2, 2],
        canDo: [
          "Biết điểm mạnh, điểm yếu theo từng kỹ năng",
          "Có mục tiêu band và thời hạn rõ ràng",
        ],
        focus: [
          "Bài kiểm tra Nghe, Đọc, Viết và trao đổi ngắn",
          "Làm quen 4 phần thi: Listening 30 phút, Reading 60 phút, Writing 60 phút, Speaking 11 – 14 phút",
        ],
        checkpoint: "Cô Thư tư vấn chặng phù hợp sau buổi kiểm tra",
        sources: ["ielts-format"],
      },
      {
        id: "ielts-foundation",
        marker: "4.0 – 5.0",
        title: "Nền tảng: ngữ pháp, từ vựng và dạng bài",
        forWho: "Band dưới 4.0 hoặc mất gốc",
        target: "B1 (khoảng band 4.0 – 5.0)",
        hours: [100, 200],
        canDo: [
          "Nắm chắc dạng bài Gap-fill, Matching, True/False/Not Given",
          "Viết câu và đoạn đúng ngữ pháp",
        ],
        focus: [
          "Ngữ pháp và từ vựng nền tảng",
          "Phát âm và phản xạ Speaking Part 1",
        ],
        checkpoint: "Thi thử Listening và Reading cuối chặng",
        sources: ["ielts-cefr", "cam-glh", "cam-blog-hours"],
      },
      {
        id: "ielts-intermediate",
        marker: "5.5 – 6.5",
        title: "Tăng tốc: chiến lược làm bài và Writing",
        forWho: "Band 4.0 – 5.0",
        target: "B2 (khoảng band 5.5 – 6.5)",
        hours: [100, 200],
        canDo: [
          "Lập dàn ý logic và triển khai luận điểm rõ ràng",
          "Phản xạ tự nhiên cho Part 1, Part 2 và Part 3",
        ],
        focus: [
          "Writing Task 1 và Task 2 (Task 2 tính gấp đôi Task 1)",
          "Chấm chữa Writing/Speaking theo tiêu chí chấm của IELTS",
        ],
        checkpoint: "Thi thử 4 kỹ năng, chấm Writing/Speaking chi tiết",
        sources: ["ielts-cefr", "ielts-format", "cam-blog-hours"],
      },
      {
        id: "ielts-advanced",
        marker: "7.0+",
        title: "Về đích: band 7.0 trở lên",
        forWho: "Band 5.5 – 6.5, cần 7.0+",
        target: "C1 (band 7.0 – 8.0)",
        hours: [100, 200],
        canDo: [
          "Viết và nói với lập luận chặt, từ vựng chính xác",
          "Làm trọn đề thi trong thời gian thật (khoảng 2 giờ 45 phút)",
        ],
        focus: [
          "Nâng độ chính xác ngữ pháp và độ rộng từ vựng",
          "Thi thử trọn đề theo thời gian thật",
        ],
        checkpoint: "Thi thử trọn đề, tư vấn thời điểm đăng ký thi",
        sources: ["ielts-cefr", "ielts-format", "cam-blog-hours"],
      },
    ],
  },
};

/** Step the entry picker should highlight; falls back to the first step. */
export function stepForEntry(roadmap: ProgramRoadmap, optionLabel: string): RoadmapStep {
  const id = roadmap.entryOptions.find((o) => o.label === optionLabel)?.stepId;
  return roadmap.steps.find((s) => s.id === id) ?? roadmap.steps[0];
}
