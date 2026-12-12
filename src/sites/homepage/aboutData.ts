/**
 * /about content (T-069). Every fact comes from one of:
 * - cô Thư's two tuyển sinh posters, sent by the owner 2026-12-10 (D-31 partly decided);
 * - consented class photos (galleryData.ts, D-52) and testimonials (testimonials.ts, D-51).
 * Her personal story is NOT written by the team: it waits for her own words (D-53).
 */
import { GALLERY_PHOTOS, getPublishablePhotos, type GalleryPhoto } from "../../shared/components/marketing/galleryData.ts";
import { getPublishableTestimonials, TESTIMONIALS, type Testimonial } from "./testimonials.ts";

export const ABOUT_SOURCE_NOTE = "Thông tin do cô Minh Thư cung cấp (poster tuyển sinh, 10/12/2026).";

export const ABOUT_HERO = {
  eyebrow: "Giáo viên phụ trách & sáng lập lớp học",
  name: "Cô Minh Thư",
  /** the speaker-poster name: the brand form, same in both languages (owner, 2026-12-12) */
  posterHonorific: "Ms.",
  posterName: "Minh Thu",
  motto: "Truyền cảm hứng học tập – Đào tạo bài bản – Tiến bộ mỗi ngày",
  lead: "Lớp tiếng Anh THCS, Thiếu nhi và IELTS tại Xã An Phước, Đồng Nai. Cô trực tiếp đứng lớp, dạy Offline, Online và kèm 1–1.",
  photoId: "doc-truyen-cung-co",
} as const;

export const CREDENTIAL_CHIPS: readonly { value: string; label: string }[] = [
  { value: "7.0", label: "IELTS" },
  { value: "TESOL", label: "Chứng chỉ giảng dạy tiếng Anh" },
  { value: "4 năm", label: "Kinh nghiệm giảng dạy" },
];

/** "Một buổi học cùng cô": one real photo per step; the words only describe what the photo shows or what the poster says. */
export const CLASS_DAY_STEPS: readonly { photoId: string; title: string; body: string }[] = [
  {
    photoId: "dap-tay-tu-vung",
    title: "Học qua trò chơi và hoạt động",
    body: "Từ vựng chủ đề phương tiện giao thông được ôn bằng thẻ hình trên bảng và trò chơi đập tay cùng cô.",
  },
  {
    photoId: "doc-truyen-cung-co",
    title: "Đọc sách tranh cùng cô",
    body: "Cô ngồi cùng các bạn nhỏ, đọc sách tranh tiếng Anh để bé làm quen tiếng Anh một cách tự nhiên.",
  },
  {
    photoId: "tieng-anh-1-1-to-mau",
    title: "Luyện tập trên giấy và trên máy",
    body: "Tô màu phiếu từ vựng song song với bài học trên máy tính, để bé luyện đủ nghe, nói, đọc, viết.",
  },
  {
    photoId: "chup-anh-cung-co",
    title: "Nhóm nhỏ, gần gũi",
    body: "Mỗi lớp 10–15 học sinh, nhóm nhỏ nhằm đảm bảo chất lượng dạy và học.",
  },
];

/** The three principles printed under "Tuyển sinh liên tục" on the poster, verbatim. */
export const TEACHING_PRINCIPLES: readonly string[] = [
  "Nhóm nhỏ nhằm đảm bảo chất lượng dạy - học",
  "Bám sát chương trình học theo sách giáo khoa",
  "Tập trung mở rộng kỹ năng cần thiết",
];

/** "Học tại đây bạn sẽ được", verbatim from the poster. */
export const LEARNER_OUTCOMES: readonly string[] = [
  "Nắm vững ngữ pháp và từ vựng theo chương trình",
  "Phát triển 4 kỹ năng Nghe – Nói – Đọc – Viết",
  "Tiến bộ rõ rệt qua từng giai đoạn",
  "Chuẩn bị tốt cho các bài kiểm tra và kỳ thi",
  "Tự tin sử dụng tiếng Anh trong học tập và cuộc sống",
];

export const CLASS_FACTS: readonly { label: string; value: string }[] = [
  { label: "Hình thức", value: "Offline · Online · Kèm 1–1" },
  { label: "Sĩ số", value: "10–15 học sinh/lớp" },
  { label: "Lịch học", value: "Sáng 8:00 – 9:30 và 9:30 – 11:00 · Thứ 3 – Thứ 5 hoặc Thứ 6 – Thứ 7" },
  { label: "Địa điểm", value: "Học trực tiếp tại Xã An Phước, Đồng Nai" },
];

/**
 * Her story, in her words. Empty until cô Thư sends it (D-53); the page then shows a draft-only frame
 * listing these questions, and hides the section at launch (same rule as DRAFT_SHOW_EMPTY_FRAMES).
 */
export const TEACHER_STORY: readonly string[] = [];
export const TEACHER_STORY_QUESTIONS: readonly string[] = [
  "Vì sao cô chọn dạy tiếng Anh cho các bạn nhỏ và học sinh THCS?",
  "Cô bắt đầu mở lớp từ khi nào, ở đâu?",
  "Một học sinh hay khoảnh khắc nào khiến cô nhớ nhất?",
  "Cô mong học sinh mang theo điều gì sau khi học cùng cô?",
];

export function getAboutPhoto(id: string): GalleryPhoto | undefined {
  return getPublishablePhotos(GALLERY_PHOTOS).find((p) => p.id === id);
}

/** The featured quote: the first publishable testimonial that has a verbatim pull line. */
export function getFeaturedTestimonial(): Testimonial | undefined {
  return getPublishableTestimonials(TESTIMONIALS).find((x) => Boolean(x.pull));
}
