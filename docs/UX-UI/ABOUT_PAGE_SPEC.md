# Trang Giới thiệu `/about` — spec (T-069)

Người viết: Claude (BA/Architect) · 2026-12-10 · Người dựng: Anti (UX + Frontend) · Reviewer: Claude

## 1. Mục tiêu

Phụ huynh vào `/about` đang quyết định **có nên tin và cho con học cô Thư không**. Trang phải trả lời, theo đúng thứ tự họ hỏi:

1. Cô là ai, trông thế nào, dạy gì, ở đâu? (5 giây đầu)
2. Cô có đủ chuyên môn không? (IELTS 7.0, TESOL, 4 năm)
3. Một buổi học thực sự diễn ra thế nào? (ảnh lớp thật)
4. Con tôi sẽ được gì? (5 kết quả trên poster)
5. Người khác nói gì? (lời nhắn thật)
6. Lớp ở đâu, giờ nào, liên hệ thế nào? (hành động)

## 2. Căn cứ nghiên cứu

- Nielsen Norman Group: người vào trang "About" đang cân nhắc có giao dịch không; trang chân thật, không "corporate" tạo tin cậy. https://www.nngroup.com/articles/about-us-information-on-websites/
- Phụ huynh VN: xin xem hồ sơ giáo viên, sĩ số, lộ trình, học thử trước khi đóng phí. https://vnexpress.net/lua-chon-moi-truong-hoc-tieng-anh-cho-tre-3280883.html
- Hồ sơ gia sư: ảnh thật, ấm áp; bằng cấp ghi đầy đủ; tránh câu "đam mê" chung chung không có dữ kiện; lời nhận xét là yếu tố được xem nhiều. https://www.tutopiya.com/blog/tutors/profile-and-approval/how-to-write-tutor-bio/
- Cẩm nang Web APEKS 10.5: SCR-029 Scrollytelling (sticky figure + step observer; **câu chuyện vẫn đọc tuyến tính khi không có JS**), FE-003 scroll-driven timeline (có fallback reduced motion), VIBE-016 Bento grid, VIBE-056 Single featured testimonial.

## 3. Nguồn nội dung (bắt buộc)

Mọi chữ và ảnh lấy từ `src/sites/homepage/aboutData.ts` (Claude sở hữu), `testimonials.ts`, `galleryData.ts`, `mock.ts` (`PROGRAMS`, `CONTACT_INFO`). **Không viết thêm dữ kiện**, không thêm số liệu, không viết câu chuyện thay cô Thư. Cần chữ mới → gửi Claude qua kênh.

## 4. Cấu trúc trang (thứ tự cố định)

| # | Mục | Nội dung | Mẫu |
|---|---|---|---|
| A1 | Hero chân dung | Ảnh thật `ABOUT_HERO.photoId` (cô đọc sách cùng bé) chiếm ≥ nửa chiều ngang desktop; eyebrow, tên (h1), motto, lead; 3 chip `CREDENTIAL_CHIPS` (số to, nhãn nhỏ); dòng nhỏ `ABOUT_SOURCE_NOTE`; CTA chính "Đặt lịch tư vấn" → `/admissions/consultation`, phụ "Nhắn Zalo" → `CONTACT_INFO.zaloUrl` | Split asymmetric |
| A2 | Một buổi học cùng cô | 4 bước `CLASS_DAY_STEPS`: ảnh dính (sticky) bên trái đổi theo bước bên phải; mobile: ảnh trên, chữ dưới, xếp dọc | SCR-029 |
| A3 | Câu chuyện của cô | Nếu `TEACHER_STORY` rỗng: chỉ khi `DRAFT_SHOW_EMPTY_FRAMES` = true thì hiện khung nháp "Chờ cô Thư viết" kèm `TEACHER_STORY_QUESTIONS`; false thì ẩn cả mục | — |
| A4 | Cách cô dạy | Bento: 3 `TEACHING_PRINCIPLES` + 5 `LEARNER_OUTCOMES` (một ô lớn cho kết quả, các ô nhỏ cho nguyên tắc) | VIBE-016 |
| A5 | Ba chương trình | 3 thẻ từ `PROGRAMS` (shortName, ageRange, 3 highlights), link `/programs/[slug]` | — |
| A6 | Chứng chỉ | Dùng lại `CredentialsSection` dữ liệu `CREDENTIALS` (đang rỗng → khung chờ, đúng luật D-31) | dùng lại |
| A7 | Lời nhắn thật | Một trích dẫn lớn `getFeaturedTestimonial()` (pull + quote, `lang="vi"`, nhãn `who`), link "Xem thêm lời nhắn" → `/welcome#ls-17` | VIBE-056 |
| A8 | Lớp ở đâu, khi nào | `CLASS_FACTS` dạng bảng định nghĩa + `ContactChannels` + nút "Đăng ký tư vấn & học thử" → `/contact` | — |

Bỏ khỏi trang: tiêu đề kiểu "HS-ABOUT-01 ·", khung mascot chờ ảnh, câu "Chờ xác minh D-31".

## 5. Thiết kế

- Giữ hệ token hiện có (`docs/03-brand/tokens.json`, CSS Modules). Không Tailwind, không thêm dependency (GSAP đã có nếu cần; ưu tiên CSS + IntersectionObserver).
- Ấn tượng = **ảnh thật lớn + chữ có nhịp**, không hiệu ứng thừa. Một điểm nhấn màu mỗi mục. Mascot chỉ là phụ (tối đa 1, nhỏ).
- Dark mode: ảnh giữ nguyên, nền chuyển bản tối; không đảo màu.
- Ảnh qua `next/image` có `sizes`; ảnh hero `priority`.

## 6. Tiêu chí nghiệm thu

1. Đúng 8 mục theo thứ tự; mọi chữ hiển thị có trong các file nguồn ở §3 (grep được).
2. h1 duy nhất; mục có `aria-labelledby`; ảnh có alt từ `galleryData`.
3. A2 không JS / `prefers-reduced-motion`: 4 bước đọc tuần tự, ảnh tĩnh, không mất nội dung.
4. Mọi chữ tiếng Việt có khóa EN (`i18n.test.ts` SCOPE thêm các file mới); trích dẫn giữ tiếng Việt `lang="vi"`.
5. 390 / 768 / 1440, sáng và tối: axe WCAG 2 A/AA = 0, tràn ngang = 0, lỗi console = 0.
6. `npm test`, `npx tsc --noEmit -p .`, `npx eslint src` sạch.
7. Ảnh chụp bằng chứng: `E:\AI\Workspace\pw-tools\shots-theme\about\`.

## 7. Phạm vi file cho Anti

Được sửa/tạo: `src/sites/homepage/AboutView.tsx`, `src/sites/homepage/about/**` (component + `*.module.css` mới), `src/app/(homepage)/about/page.tsx` (chỉ metadata), `src/shared/i18n/en/homepageSubpages.ts` (chỉ thêm khóa, khối `// T-069`), `src/shared/i18n/i18n.test.ts` (chỉ thêm file vào SCOPE), `E:\AI\Workspace\pw-tools\about.mjs`.
Không sửa: `aboutData.ts`, `testimonials.ts`, `galleryData.ts`, `mock.ts`, `ContactChannels.*`, `LandingTrust.tsx` (chỉ import).
