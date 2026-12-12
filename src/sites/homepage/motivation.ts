/**
 * Kid-safe motivation rules for the homepage demo (D-43, BR-PRO-010).
 * - Weekly streak: a week counts when the target is met; rest or short weeks pause the count, never reset it.
 * - Badges reward effort and skills, with the rule shown up front.
 * - No individual ranking: the class shares one goal.
 * Thresholds are samples until D-29 fixes the star/badge rules.
 */

export interface WeekRecord {
  label: string;
  sessions: number;
  /** excused rest (sick, holiday) */
  rest?: boolean;
  /** the week in progress */
  current?: boolean;
}

export type WeekState = "done" | "rest" | "short" | "current";

export function weekState(week: WeekRecord, target: number): WeekState {
  if (week.sessions >= target) return "done";
  if (week.current) return "current";
  return week.rest ? "rest" : "short";
}

/** Weeks that met the target. Other weeks pause the streak; nothing ever sends it back to zero. */
export function weeklyStreak(weeks: readonly WeekRecord[], target: number): number {
  return weeks.filter((w) => weekState(w, target) === "done").length;
}

export type BadgeMetric = "words" | "speaking" | "homework" | "weeks" | "questions" | "retries";

export interface BadgeRule {
  id: string;
  title: string;
  howTo: string;
  metric: BadgeMetric;
  target: number;
}

export function badgeProgress(rule: BadgeRule, stats: Record<BadgeMetric, number>) {
  const current = Math.max(0, stats[rule.metric] ?? 0);
  return { earned: current >= rule.target, current: Math.min(current, rule.target), target: rule.target };
}

export interface ClassGoal {
  className: string;
  target: number;
  collected: number;
  members: number;
  contributors: number;
  milestones: readonly { at: number; reward: string }[];
}

export function classGoalProgress(goal: ClassGoal) {
  const collected = Math.min(Math.max(0, goal.collected), goal.target);
  const percent = goal.target > 0 ? Math.round((collected / goal.target) * 100) : 0;
  const next = goal.milestones.find((m) => m.at > collected) ?? null;
  return { collected, percent, next, reached: goal.milestones.filter((m) => m.at <= collected) };
}

/* ---------- Sample data (Dữ liệu mẫu), not real students ---------- */

export const SAMPLE_WEEKLY_TARGET = 2;

export const SAMPLE_WEEKS: readonly WeekRecord[] = [
  { label: "T1", sessions: 2 },
  { label: "T2", sessions: 3 },
  { label: "T3", sessions: 2 },
  { label: "T4", sessions: 0, rest: true },
  { label: "T5", sessions: 2 },
  { label: "T6", sessions: 1 },
  { label: "T7", sessions: 3 },
  { label: "T8", sessions: 1, current: true },
];

export const SAMPLE_STATS: Record<BadgeMetric, number> = {
  words: 62,
  speaking: 7,
  homework: 8,
  weeks: weeklyStreak(SAMPLE_WEEKS, SAMPLE_WEEKLY_TARGET),
  questions: 2,
  retries: 14,
};

export const BADGE_RULES: readonly BadgeRule[] = [
  { id: "collector", title: "Nhà sưu tập từ", howTo: "Học 50 từ mới", metric: "words", target: 50 },
  { id: "retry", title: "Không ngại thử lại", howTo: "Thử lại 10 lần sau khi sai", metric: "retries", target: 10 },
  { id: "homework", title: "Chăm chỉ ở nhà", howTo: "Hoàn thành 8 bài về nhà", metric: "homework", target: 8 },
  { id: "voice", title: "Giọng đọc tự tin", howTo: "Ghi âm nói 10 lần", metric: "speaking", target: 10 },
  { id: "steady", title: "Bền bỉ 8 tuần", howTo: "Đủ buổi học trong 8 tuần", metric: "weeks", target: 8 },
  { id: "curious", title: "Người hỏi hay", howTo: "Đặt 5 câu hỏi cho cô", metric: "questions", target: 5 },
];

export const SAMPLE_CLASS_GOAL: ClassGoal = {
  className: "Lớp Little Steps (mẫu)",
  target: 600,
  collected: 438,
  members: 8,
  contributors: 7,
  milestones: [
    { at: 200, reward: "Cả lớp chọn bài hát tiếng Anh" },
    { at: 400, reward: "Buổi kể chuyện tiếng Anh" },
    { at: 600, reward: "Tiệc đọc truyện cuối tháng" },
  ],
};

/** All 30 badge artworks (D-47) in collection order. Only the 6 in BADGE_RULES can be earned yet; the rest show draft requirements until D-29. */
export const BADGE_COLLECTION: readonly { id: string; title: string; requirement: string }[] = [
  { id: "collector", title: "Nhà sưu tập từ", requirement: "Học 50 từ mới" },
  { id: "retry", title: "Không ngại thử lại", requirement: "Thử lại 10 lần sau khi sai" },
  { id: "homework", title: "Chăm chỉ ở nhà", requirement: "Hoàn thành 8 bài về nhà" },
  { id: "voice", title: "Giọng đọc tự tin", requirement: "Ghi âm nói 10 lần" },
  { id: "steady", title: "Bền bỉ 8 tuần", requirement: "Đủ buổi học trong 8 tuần" },
  { id: "curious", title: "Người hỏi hay", requirement: "Đặt 5 câu hỏi cho cô" },
  { id: "listener", title: "Đôi tai chăm chú", requirement: "Hoàn thành 10 bài luyện nghe không tua vội" },
  { id: "reader", title: "Bạn nhỏ mê đọc", requirement: "Đọc trọn vẹn 8 bài đọc hiểu" },
  { id: "writer", title: "Cây bút chăm chỉ", requirement: "Hoàn thành 6 bài tập viết câu hoặc đoạn ngắn" },
  { id: "storyteller", title: "Người kể chuyện", requirement: "Kể lại 4 đoạn truyện ngắn bằng tiếng Anh" },
  { id: "spelling", title: "Ghép từ khéo léo", requirement: "Đạt 90% chính xác ở 5 lượt ghép từ" },
  { id: "grammar", title: "Mảnh ghép câu hay", requirement: "Hoàn thành 8 bài sắp xếp câu đúng ngữ pháp" },
  { id: "pronunciation", title: "Phát âm rõ ràng", requirement: "Luyện phát âm đạt mốc khuyến khích 8 lần" },
  { id: "explorer", title: "Nhà khám phá", requirement: "Hoàn thành đủ 1 chặng mới trên bản đồ hành trình" },
  { id: "focus", title: "Tập trung từng bước", requirement: "Hoàn thành liền mạch 5 hoạt động trong một buổi" },
  { id: "planner", title: "Kế hoạch nhỏ mỗi ngày", requirement: "Hoàn thành mục tiêu ôn tập 5 ngày trong tuần" },
  { id: "prepared", title: "Sẵn sàng đến lớp", requirement: "Xem trước bài mới trước giờ học 3 lần" },
  { id: "reviewer", title: "Ôn tập vững vàng", requirement: "Ôn lại thẻ từ vựng đã học đủ 5 lần" },
  { id: "improver", title: "Tiến bộ từng ngày", requirement: "Nâng kết quả bài luyện sau cao hơn lần trước 3 lần" },
  { id: "brave", title: "Dũng cảm thử sức", requirement: "Hoàn thành bài luyện tập mức thử thách đầu tiên" },
  { id: "helper", title: "Sẵn lòng giúp bạn", requirement: "Đóng góp tích cực vào mục tiêu chung của lớp 3 tuần" },
  { id: "teammate", title: "Bạn đồng hành", requirement: "Tham gia đủ hoạt động nhóm cùng lớp 4 buổi" },
  { id: "creative", title: "Ý tưởng sắc màu", requirement: "Tự đặt 5 câu ví dụ sáng tạo theo từ vựng mới" },
  { id: "problem-solver", title: "Mở khóa bài khó", requirement: "Hoàn thành 3 bài tập tổng hợp sau khi ôn lại" },
  { id: "finisher", title: "Về đích vui vẻ", requirement: "Hoàn thành trọn vẹn 1 Unit không bỏ sót mục" },
  { id: "pathfinder", title: "Tìm đường học mới", requirement: "Mở khóa và thử đủ 4 góc kỹ năng Nghe, Nói, Đọc, Viết" },
  { id: "bright-start", title: "Khởi đầu rạng rỡ", requirement: "Hoàn thành bài học đầu tiên trong tuần khai giảng" },
  { id: "patient", title: "Kiên nhẫn luyện tập", requirement: "Kiên trì sửa lại bài sai tới khi đạt trong 5 bài" },
  { id: "mindful", title: "Bình tĩnh tự tin", requirement: "Hoàn thành 2 bài kiểm tra thử đủ thời gian quy định" },
  { id: "dreamer", title: "Ước mơ bay xa", requirement: "Chạm mốc cuối kỳ trên bản đồ hành trình leo núi" },
];

export type CollectionStatus = "earned" | "progress" | "pending";

export interface CollectionEntry {
  id: string;
  title: string;
  requirement: string;
  status: CollectionStatus;
  rule?: BadgeRule;
  current: number;
  target: number;
}

/** earned = rule met; progress = rule exists, not met yet; pending = draft requirement until D-29. */
export function badgeCollection(
  rules: readonly BadgeRule[],
  stats: Record<BadgeMetric, number>,
  all: readonly { id: string; title: string; requirement?: string }[] = BADGE_COLLECTION,
): CollectionEntry[] {
  return all.map(({ id, title, requirement }) => {
    const rule = rules.find((r) => r.id === id);
    const reqText = rule?.howTo ?? requirement ?? "Cô Thư sẽ chốt cách nhận huy hiệu này (D-29).";
    if (!rule) return { id, title, requirement: reqText, status: "pending", current: 0, target: 0 };
    const p = badgeProgress(rule, stats);
    return {
      id,
      title: rule.title,
      requirement: reqText,
      status: p.earned ? "earned" : "progress",
      rule,
      current: p.current,
      target: p.target,
    };
  });
}
