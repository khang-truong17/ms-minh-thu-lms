# Kiến trúc thông tin V4.1: 5 site

- **Task:** T-017 · **Agent:** Claude (AGENT-04) · **Reviewer:** Codex (AGENT-11) · **Trạng thái:** IMPLEMENTED, chờ review
- **Nguồn:** `MASTER_BUILD_PROMPT.md` (V4.1, §01–§10), Blueprint V2.1 §06–11, `Prompt.txt` v3.0, ADR-003, ADR-007.
- **Phạm vi file này:** SITE_REGISTRY, bảng ánh xạ di chuyển, ROUTE_REGISTRY + PAGE_REGISTRY, SECTION_REGISTRY (cấp danh mục), MODULE_REGISTRY, dữ liệu dùng chung, mô hình CMS. Các registry còn lại do task khác làm (§9).

> **Hai loại mã, đừng nhầm.** `S01`…`S05` trong file này là **mã site V4.1**. `S01-01`, `S06-12`… là **mã yêu cầu** của blueprint (nhóm F00). Mã yêu cầu giữ nguyên, không đánh lại.

---

## 1. SITE_REGISTRY

| Site | Tên | Route gốc | Route group (Next.js) | Ai truy cập | Mục tiêu chính | Layout riêng |
|---|---|---|---|---|---|---|
| S01 | Landing Page | `/welcome` | `(landing)` | Khách | Thương hiệu, cảm xúc, khám phá, thu lead, chuyển đổi | Có: không header cố định kiểu portal, điều khiển animation riêng |
| S02 | Homepage | `/` | `(homepage)` | Khách, phụ huynh, học viên cũ | Thông tin đầy đủ, tuyển sinh, SEO, truy cập lặp lại | Có: header, nav, footer, template trang riêng |
| S03 | Account Center | `/auth` | `(account)` | Người có tài khoản | Đăng nhập, kích hoạt, mật khẩu, chọn chế độ, xác thực Parent Mode | Có: layout tối giản |
| S04-A | Student Account: Student Mode | `/learn/student` | `(learning)` | `student_account` + phiên Student | Học, luyện, làm bài, thi | Có |
| S04-B | Student Account: Parent Mode | `/learn/parent` | `(learning)` | `student_account` + phiên `parent_sessions` hợp lệ | Theo dõi, học phí, trao đổi. **Không** nộp bài, làm bài thi, sửa điểm | Có (theme `parentMode`) |
| S05 | Teacher Studio | `/studio` | `(teacher)` | `teacher_admin` | Vận hành, giảng dạy, CMS cho S01 và S02 | Có |

Quy tắc chung:

- Một ứng dụng, một backend, một cơ sở dữ liệu (V4.1 §04: "Independent sites do not require independent backend infrastructure"). "Độc lập" nghĩa là layout, điều hướng, tải tài nguyên và nội dung CMS riêng.
- Định tuyến theo đường dẫn (V4.1 §07). Tách subdomain chỉ khi có ADR mới.

## 2. Ánh xạ di chuyển (giữ ID lịch sử)

### 2.1 Site

| Blueprint V2.1 / Prompt v3.0 | V4.1 | Ghi chú |
|---|---|---|
| S01 Public Website | **S01 Landing** + **S02 Homepage** | Tách làm hai trải nghiệm. Chức năng tuyển sinh không bị bỏ: form nằm ở S02, S01 dẫn tới hoặc nhúng cùng component |
| S02 Account Center | **S03 Account Center** | Không đổi chức năng |
| S03 Student Account (Student Mode) | **S04-A Student Mode** | Không đổi chức năng |
| S03 Student Account (Parent Mode) | **S04-B Parent Mode** | Không đổi chức năng, giữ BR-ACC-007/008 |
| S04 Teacher Studio | **S05 Teacher Studio** | Thêm Landing CMS và Homepage CMS (mới, V4.1 §05) |

### 2.2 Nhóm yêu cầu blueprint → site V4.1

| Nhóm yêu cầu | Số YC | Site V4.1 | Ngoại lệ theo từng YC |
|---|---|---|---|
| S01 Website tuyển sinh | 15 | S02 Homepage | S01-01 "Trang chủ" → S01 Landing + S02 Homepage |
| S02 Tài khoản | 5 | S03 Account Center | S02-03 (giáo viên tạo tài khoản), S02-05 (liên kết phụ huynh) → S05 |
| S03 Học viên | 20 | S04-A | — |
| S04 Giáo viên | 21 | S05 | — |
| S05 Phụ huynh (cũ, đã gộp V2.1) | 13 | S04-B | — |
| S06 Quản trị (cũ, đã gộp V2.0) | 16 | S05 | S06-12 "Quản lý nội dung website" → S05 Landing CMS + Homepage CMS |
| E01–E05 | — | S04-A / S05 | — |
| E06 | — | S05 | — |
| E07 Học phí | — | S04-B / S05 / S02 (trang thanh toán khoản đã duyệt) | — |
| E09, E10 | — | Tất cả | — |

Cột "Site" trong `governance/REQUIREMENTS_TRACEABILITY.md` sinh lại theo bảng này (`scripts/build_requirements.py`).

### 2.3 Route cũ → route mới

Route cũ lấy từ bản nháp T-004 (`docs/04-ux-ui/Sitemap.md`). Khi có code, route cũ chỉ cần redirect 308 nếu đã từng công khai. Hiện chưa có route nào công khai nên **không cần redirect**.

| Cũ | Mới | Lý do |
|---|---|---|
| `/` (8 phần kể chuyện) | `/welcome` (Landing, 15 phần) + `/` (Homepage, gọn) | V4.1 §02–03 |
| `/courses`, `/courses/{kids,secondary,ielts}` | `/programs`, `/programs/{kids,secondary,ielts}` | Theo cây thư mục V4.1 |
| `/learning-formats` | `/classes` (phần "Hình thức học") | S01-06 là "thông tin lớp Online, Offline, 1–1". Tránh tạo trang lẻ (V4.1 §08) |
| `/schedule` | `/classes/schedule` | Lịch khai giảng thuộc module Class information |
| `/registration` | `/admissions/consultation` | Theo cây thư mục V4.1 |
| `/trial-class` | `/admissions/trial` | |
| `/placement-test` | `/admissions/placement-test` | |
| `/payment` (tra cứu công khai) | `/admissions/payment/[token]` | **Thay đổi thiết kế:** bỏ ô tra cứu công khai để tránh dò thông tin theo số điện thoại. Phụ huynh vào bằng link có token, gửi sau khi cô Thư duyệt (ADR-003) |
| `/login`, `/activate`, `/forgot-password`, `/reset-password`, `/choose-mode`, `/parent-verify` | `/auth/login`, `/auth/activate`, `/auth/forgot-password`, `/auth/reset-password`, `/auth/choose-mode`, `/auth/parent-verify` | V4.1 §07 |
| `/account/profile`, `/account/sessions` | `/auth/profile`, `/auth/sessions` | Gom về S03 |
| `/student/*` | `/learn/student/*` | V4.1 §07 |
| `/parent/*` | `/learn/parent/*` | V4.1 §07 |
| `/studio/website` | `/studio/cms/landing`, `/studio/cms/homepage`, `/studio/cms/library`, `/studio/media` | V4.1 §05 |

### 2.4 8 phần trang chủ blueprint → Landing

Không phần nào bị bỏ.

| Blueprint §07 | Landing (S01) |
|---|---|
| 01 Welcome to My English World | LS-02 Immersive hero, LS-03 Enter the English World |
| 02 Meet Your Teacher | LS-04 Meet Ms. Minh Thư |
| 03 Choose Your Adventure | LS-06 Three Learning Worlds |
| 04 Learn Your Way | LS-10 Teaching Formats |
| 05 Play & Learn | LS-08 Interactive Playground |
| 06 Small Steps, Big Dreams | LS-09 Learning Adventure Map |
| 07 Our Little Stars | LS-11 Student Achievements |
| 08 Join Our World | LS-13 Enrollment CTA |

## 3. Định tuyến và ranh giới layout

1. **Không ép qua Landing.** `/` luôn là Homepage. Không tự redirect `/` → `/welcome`, kể cả với khách mới. Lý do: V4.1 §06 và §10 ("Users can bypass the Landing Page", "Both sites can be accessed directly"), và giữ SEO cho `/`. Landing được dẫn tới từ quảng cáo, QR, mạng xã hội và một liên kết trên Homepage. Có cần đổi hành vi này hay không là **D-32**.
2. **Người đã đăng nhập** vào `/`, `/welcome` hoặc `/auth/login` thấy nút "Vào lớp học" trỏ thẳng tới chế độ phù hợp. Không redirect tự động khỏi trang công khai.
3. **Ranh giới bundle.** GSAP, ScrollTrigger, MorphSVG, MotionPath và cảnh minh họa lớn chỉ được import trong `src/sites/landing/**`. ESLint `no-restricted-imports` chặn import các gói này ở nơi khác. Kiểm chứng ở T-011: build xong, chunk của `/learn/*`, `/studio/*`, `/auth/*` không chứa `gsap`.
4. **Chuyển động trong LMS** dùng CSS và `src/shared/motion` (nhẹ, tôn trọng `prefers-reduced-motion`). Phòng thi IELTS tắt animation.
5. **Guard ở máy chủ.** Mỗi route có đúng một guard theo bảng ở §4, dùng định nghĩa trong chú thích §4. Middleware chỉ chặn sớm theo route group. Mỗi server action và route handler phải tự kiểm tra lại guard và phạm vi dữ liệu (tài khoản nào, con nào, khoản thu nào). RLS là lớp thứ hai. Ẩn menu không thay cho kiểm tra quyền.
6. **Link có mã (token):** quy định ở §3.1.

### 3.1 Link có mã (đề xuất, T-012 chốt thành chính sách bảo mật)

| Mục đích | Route | Hạn dùng (đề xuất) | Số lần dùng | Gắn với | Thu hồi khi |
|---|---|---|---|---|---|
| `tok:activate` | `/auth/activate` | 72 giờ | 1 lần | Một StudentAccount | Dùng xong; cô Thư cấp lại link; tài khoản bị khóa |
| `tok:reset` | `/auth/reset-password` | 30 phút | 1 lần | Một tài khoản | Dùng xong; có yêu cầu reset mới; đổi mật khẩu thành công (thu hồi luôn mọi phiên khác) |
| `tok:pay` | `/admissions/payment/[token]` | Tới khi khoản thu đổi trạng thái (đã trả, hủy, hết hạn), tối đa 14 ngày | Nhiều lần (xem lại được) | Một TuitionObligation | Khoản thu đổi trạng thái; cô Thư tạo link mới |

Quy tắc chung cho mọi token:

- Sinh bằng CSPRNG, ít nhất 128 bit, mã hóa base64url. Cơ sở dữ liệu chỉ lưu SHA-256 của token, không lưu token gốc. So sánh bằng hash, không so chuỗi gốc.
- Token sai, hết hạn hoặc đã dùng đều trả **cùng một** thông báo và mã HTTP. `/auth/forgot-password` luôn trả cùng một thông báo, dù email hay tài khoản có tồn tại hay không.
- Giới hạn tần suất theo IP và theo tài khoản hoặc khoản thu: forgot-password, activate, reset, payment, parent-verify (5 lần sai thì khóa 15 phút, BR-ACC-007).
- Các trang này trả `Cache-Control: no-store` và `Referrer-Policy: no-referrer`, không nhúng script bên thứ ba (analytics, chat, pixel).
- Log, analytics và báo lỗi phải che token: thay đoạn path bằng `[token]` trước khi ghi.
- `/auth/activate` và `/auth/reset-password` nhận token qua query, rồi gửi lên máy chủ bằng POST. Sau khi kiểm tra xong, trang thay URL để bỏ token khỏi thanh địa chỉ và lịch sử trình duyệt.
- Trang thanh toán chỉ hiện thông tin tối thiểu: tên học viên viết tắt, chương trình, số tiền, hạn, hướng dẫn chuyển khoản. Không hiện số điện thoại, email, địa chỉ.

## 4. ROUTE_REGISTRY + PAGE_REGISTRY

Loại: **P** = trang tĩnh, **D** = template động, **T** = tab trong trang, **G** = dialog. Trạng thái giao diện (loading, empty, error, success…) không phải route; chúng nằm trong UI_STATE_MATRIX (T-020).
Guard (mỗi route đúng một giá trị):

| Guard | Điều kiện ở máy chủ |
|---|---|
| **pub** | Ai cũng vào được |
| **tok:activate / tok:reset / tok:pay** | Token hợp lệ đúng mục đích (§3.1). Không cần đăng nhập |
| **auth** | Có phiên đăng nhập hợp lệ, vai trò bất kỳ |
| **auth:SA** | Phiên đăng nhập của `student_account`, chưa cần chọn chế độ |
| **S** | `student_account` + chế độ Student đang bật. Dữ liệu chỉ của chính học viên đó |
| **PM** | `student_account` + `ParentSession` hợp lệ (máy chủ, 20 phút, thu hồi được). Chỉ đọc dữ liệu của học viên gắn với tài khoản; **không** có hành động nộp bài, làm bài thi, sửa điểm (BR-ACC-007/008) |
| **TA** | `teacher_admin` |

### S01 Landing

| ID | Route | Loại | Trang | Guard | YC | Giai đoạn |
|---|---|---|---|---|---|---|
| R-S01-01 | `/welcome` | P | Landing 15 phần (§5.1) | pub | S01-01 | MVP |

### S02 Homepage

| ID | Route | Loại | Trang / module V4.1 | Guard | YC | Giai đoạn |
|---|---|---|---|---|---|---|
| R-S02-01 | `/` | P | Homepage | pub | S01-01 | MVP |
| R-S02-02 | `/about` | P | Teacher introduction (chỉ nội dung đã xác minh, D-31) | pub | S01-02 | MVP |
| R-S02-03 | `/programs` | P | Educational programs | pub | S01-03…05 | MVP |
| R-S02-04 | `/programs/[program]` | D | Thiếu nhi / THCS / IELTS | pub | S01-03, S01-04, S01-05 | MVP |
| R-S02-05 | `/classes` | P | Class information + hình thức Online, Offline, 1–1 | pub | S01-06 | MVP |
| R-S02-06 | `/classes/schedule` | P | Class schedules (lịch khai giảng) | pub | S01-07 | MVP |
| R-S02-07 | `/classes/[classSlug]` | D | Chi tiết lớp đang tuyển | pub | S01-06, S01-07 | MVP |
| R-S02-08 | `/tuition` | P | Tuition | pub | S01-08 | MVP |
| R-S02-09 | `/admissions` | P | Admissions hub: chọn tư vấn, học thử, kiểm tra đầu vào, đăng ký học | pub | S01-12…14 | MVP |
| R-S02-10 | `/admissions/consultation` | P | Consultation | pub | S01-12 | MVP |
| R-S02-11 | `/admissions/trial` | P | Trial-class registration | pub | S01-13 | MVP |
| R-S02-12 | `/admissions/placement-test` | P | Placement-test registration (BR-PRO-003) | pub | S01-14 | MVP |
| R-S02-13 | `/admissions/enroll` | P | Enrollment request: tạo AdmissionRequest, **không** tạo tài khoản (BR-ACC-002) | pub | S01-12, ADR-003 | MVP |
| R-S02-14 | `/admissions/payment/[token]` | D | Payment cho TuitionObligation đã duyệt | tok:pay | E07, ADR-003/004 | MVP |
| R-S02-15 | `/preview` | P | Learning previews: bài mẫu, game mẫu dùng dữ liệu giả, không cần tài khoản | pub | SUP-03 | MVP (D-33) |
| R-S02-16 | `/blog` | P | Educational articles | pub | S01-11 | Làm sau (S01-11) |
| R-S02-17 | `/blog/[slug]` | D | Bài viết | pub | S01-11 | Làm sau (S01-11) |
| R-S02-18 | `/achievements` | P | Student achievements (chỉ khi có đồng ý, BR-PRO-005) | pub | S01-10 | Làm sau (S01-10); cần đồng ý P-PUBLIC |
| R-S02-19 | `/gallery` | P | Gallery (chỉ khi có đồng ý) | pub | S01-09 | Làm sau (S01-09); cần đồng ý P-PUBLIC |
| R-S02-20 | `/faq` | P | FAQ | pub | V4.1 §03 | MVP |
| R-S02-21 | `/contact` | P | Contact: Zalo, Facebook, điện thoại | pub | S01-15 | MVP |
| R-S02-22 | `/legal/privacy` | P | Chính sách quyền riêng tư | pub | T-013, G-14 | MVP |
| R-S02-23 | `/legal/terms` | P | Điều khoản | pub | V4.1 §03 | MVP |

### S03 Account Center

| ID | Route | Loại | Trang | Guard | YC |
|---|---|---|---|---|---|
| R-S03-01 | `/auth/login` | P | Đăng nhập; không tự đăng ký, không Google login | pub | S02-01, BR-ACC-002 |
| R-S03-02 | `/auth/activate` | P | Kích hoạt bằng token dùng một lần | tok:activate | ADR-003 |
| R-S03-03 | `/auth/forgot-password` | P | Quên mật khẩu | pub | S02-02 |
| R-S03-04 | `/auth/reset-password` | P | Đặt lại mật khẩu | tok:reset | S02-02 |
| R-S03-05 | `/auth/choose-mode` | P | Chọn Student hoặc Parent Mode | auth:SA | BR-ACC-006 |
| R-S03-06 | `/auth/parent-verify` | P | Xác thực Parent Mode (D-08), khóa sau 5 lần sai | auth:SA | BR-ACC-007 |
| R-S03-07 | `/auth/profile` | P | Hồ sơ tài khoản | auth | S02-04 |
| R-S03-08 | `/auth/sessions` | P | Phiên đăng nhập, thu hồi | auth | prompt §27 |

### S04-A Student Mode (guard **S**)

Nguồn: bản nháp T-004, đổi tiền tố `/student` → `/learn/student`. Trang gốc là `/learn/student`, không có `/dashboard`.

| ID | Route | Loại | Trang | YC | Giai đoạn |
|---|---|---|---|---|---|
| R-S04A-01 | `/learn/student` | P | My World: tổng quan, bài chờ làm, lịch gần nhất | S03-01, S03-15 | MVP |
| R-S04A-02 | `/learn/student/classes` | P | Lớp đang học, lớp đã học | S03-02 | MVP |
| R-S04A-03 | `/learn/student/adventure` | P | Bản đồ hành trình theo Unit/Lesson | E01 | MVP |
| R-S04A-04 | `/learn/student/lessons` | P | Danh sách bài giảng theo buổi | S03-04 | MVP |
| R-S04A-05 | `/learn/student/lessons/[lessonId]` | D | Bài giảng: video, audio, tài liệu, bản ghi buổi học | S03-04…07, S03-16 (chờ hỏi) | MVP |
| R-S04A-06 | `/learn/student/homework` | P | Bài tập được giao, hạn, trạng thái | S03-08, S03-15 | MVP |
| R-S04A-07 | `/learn/student/homework/[assignmentId]` | D | Làm và nộp bài: ảnh, tệp, văn bản, ghi âm | S03-08…10 | MVP |
| R-S04A-08 | `/learn/student/practice` | P | Luyện 4 kỹ năng | E04 | MVP |
| R-S04A-09 | `/learn/student/vocabulary` | P | Flashcard của cô Thư (MVP); sổ tay cá nhân làm sau | E01-04; S03-18 (làm sau) | MVP |
| R-S04A-10 | `/learn/student/games` | P | 4 mẫu game | E01 | MVP |
| R-S04A-11 | `/learn/student/exams` | P | Danh sách bài kiểm tra, luyện đề IELTS | S03-11, E03 | MVP |
| R-S04A-12 | `/learn/student/exams/[examId]` | D | Phòng thi: đồng hồ ở máy chủ, tắt animation | S03-11, E02, E03 | MVP |
| R-S04A-13 | `/learn/student/progress` | P | Điểm, đáp án (khi được phép), nhận xét, tiến độ | S03-12…14 | MVP |
| R-S04A-14 | `/learn/student/rewards` | P | Sao, huy hiệu (không phạt streak, không xếp hạng công khai); chứng nhận làm sau | E01-11, BR-PRO-010; S03-20 (làm sau) | MVP |
| R-S04A-15 | `/learn/student/schedule` | P | Lịch học, lịch kiểm tra | S03-03 | MVP |
| R-S04A-16 | `/learn/student/messages` | P | Tin nhắn với cô Thư, thông báo | S03-17, E09 | MVP |
| R-S04A-17 | `/learn/student/profile` | P | Hồ sơ học viên, band mục tiêu IELTS; mục tiêu chung làm sau | E03-02; S03-19 (làm sau) | MVP |

### S04-B Parent Mode (guard **PM**, chỉ đọc trừ tin nhắn)

| ID | Route | Loại | Trang | YC | Giai đoạn |
|---|---|---|---|---|---|
| R-S04B-01 | `/learn/parent` | P | Tổng quan của con | S05-01 | MVP |
| R-S04B-02 | `/learn/parent/schedule` | P | Lịch học, lịch thi | S05-03 | MVP |
| R-S04B-03 | `/learn/parent/attendance` | P | Điểm danh | S05-04 | MVP |
| R-S04B-04 | `/learn/parent/homework` | P | Bài đã giao, chưa hoàn thành (chỉ xem) | S05-05, S05-06 | MVP |
| R-S04B-05 | `/learn/parent/results` | P | Điểm kiểm tra, nhận xét của cô Thư | S05-07, S05-08 | MVP |
| R-S04B-06 | `/learn/parent/progress` | P | Biểu đồ tiến bộ | S05-09 | MVP |
| R-S04B-07 | `/learn/parent/reports` | P | Báo cáo định kỳ | S05-10 | MVP |
| R-S04B-08 | `/learn/parent/tuition` | P | Khoản phải thu, lịch sử thanh toán, link trả kỳ tiếp | S05-11, E07 | MVP |
| R-S04B-09 | `/learn/parent/messages` | P | Thông báo, trao đổi với cô Thư (hành động ghi duy nhất của PM) | S05-12, S05-13 | MVP |
| R-S04B-10 | `/learn/parent/schedule-requests` | P | Xin nghỉ, đổi lịch | D-20a | V1.5 |

S05-02 (nhiều con) chờ D-09, chưa có route.

### S05 Teacher Studio (guard **TA**)

| ID | Route | Loại | Trang | YC | Giai đoạn |
|---|---|---|---|---|---|
| R-S05-01 | `/studio` | P | Tổng quan: việc trong ngày, bài chờ chấm, cảnh báo học phí | S04-01, S06-01 | MVP |
| R-S05-02 | `/studio/admissions` | P | Yêu cầu tuyển sinh, tạo EnrollmentOffer | S06-09, S06-10, ADR-003 | MVP |
| R-S05-03 | `/studio/students` | P | Học viên, tài khoản, cấp/khóa/khôi phục | S04-04, S06-02, S02-03 | MVP |
| R-S05-04 | `/studio/classes` | P | Lớp nhóm, lớp 1–1, phòng/link họp | S04-02, S04-03, S06-06, S06-07 | MVP |
| R-S05-05 | `/studio/schedule` | P | Lịch dạy, lịch thi, học bù | S04-09, S06-08 | MVP |
| R-S05-06 | `/studio/programs` | P | Chương trình, lộ trình, Unit | S04-05, S06-05 | MVP |
| R-S05-07 | `/studio/lessons` | P | Lesson Builder, sao chép bài | S04-06, S04-08 | MVP |
| R-S05-08 | `/studio/exercises` | P | Bài tập, ngân hàng câu hỏi, giao bài | S04-11, S04-12, S04-14 | MVP |
| R-S05-09 | `/studio/exams` | P | Exam Builder | S04-13, E02, E03 | MVP |
| R-S05-10 | `/studio/games` | P | Game Builder, Flashcard Builder | E01 | MVP |
| R-S05-11 | `/studio/grading` | P | Chấm, sửa lỗi, nhận xét, sổ điểm (ghi lý do khi sửa điểm đã công bố) | S04-15…17 | MVP |
| R-S05-12 | `/studio/attendance` | P | Điểm danh nhanh | S04-10 | MVP |
| R-S05-13 | `/studio/tuition` | P | Khoản thu, giao dịch, xác nhận tay, hàng REVIEW | S06-11, E07 | MVP |
| R-S05-14 | `/studio/parents` | P | Liên kết phụ huynh, đặt lại khóa Parent Mode, gửi nhận xét | S02-05, S04-20 | MVP |
| R-S05-15 | `/studio/notifications` | P | Thông báo theo lớp, học viên, phụ huynh | S04-19, E09 | MVP |
| R-S05-16 | `/studio/reports` | P | Báo cáo, tiến bộ học viên, nhập/xuất Excel, PDF | S04-18, S04-21, S06-14, S06-15 | MVP (D-20c) |
| R-S05-17 | `/studio/settings` | P | Cấu hình, sao lưu, nhật ký kiểm toán, phân quyền | S06-13, S06-16 | MVP |
| R-S05-CMS-01 | `/studio/cms/landing` | P | Landing CMS: thứ tự, ẩn/hiện, nội dung 15 phần, nháp, xuất bản, phiên bản | S06-12, V4.1 §05 | MVP |
| R-S05-CMS-02 | `/studio/cms/homepage` | P | Homepage CMS: nội dung trang, phần, menu, footer | S06-12, V4.1 §05 | MVP |
| R-S05-CMS-03 | `/studio/cms/library` | P | Nội dung dùng chung: hồ sơ giáo viên, bài viết, thành tích, ảnh lớp, FAQ, liên hệ | S06-12, S01-02/09/10/11/15 | MVP |
| R-S05-CMS-04 | `/studio/media` | P | Thư viện media dùng chung | V4.1 §05 | MVP |

S06-03 (tài khoản giáo viên khác) chờ D-23, chưa có route. `/studio/website` của bản nháp được thay bằng bốn route CMS ở trên.

**Xem trước (preview) không phải route riêng.** Nút "Xem trước" ở R-S05-CMS-01/02 gọi một route handler: handler kiểm tra **TA**, rồi bật draft mode của Next.js cho phiên đó. Sau đó cô Thư mở đúng route thật (`/welcome` hoặc trang S02), thấy bản nháp trong layout thật. Đây là trạng thái "preview" của route S01/S02, ghi trong UI_STATE_MATRIX (T-020). Người không có **TA** luôn thấy bản đã xuất bản. Trang ở trạng thái preview trả `Cache-Control: no-store` và `X-Robots-Tag: noindex`.

## 5. SECTION_REGISTRY (danh mục)

Mỗi phần cần spec đầy đủ: layout, nội dung, component, responsive, nguồn dữ liệu, tương tác, chuyển động, AC (V4.1 §08). Anti viết spec ở T-018 (S01) và T-019 (S02). Bảng dưới chốt ID, mục đích, nguồn dữ liệu và yêu cầu bắt buộc để spec không lệch.

### 5.1 Landing (S01)

Nguồn dữ liệu: **CMS-L** = nội dung riêng của Landing CMS; **BIZ** = dữ liệu nghiệp vụ chuẩn (§7), chỉ đọc.

| ID | Phần | Nguồn dữ liệu | Bắt buộc |
|---|---|---|---|
| LS-01 | Preloader (tùy chọn) | CMS-L (bật/tắt) | Bỏ qua được ngay. Không hiện khi `prefers-reduced-motion` hoặc khi tài nguyên đã có trong cache. Không chặn nội dung quá 1,5 s (ngân sách đề xuất, đo ở T-018) |
| LS-02 | Immersive hero | CMS-L | Có liên kết "Vào trang chính" (→ `/`) và "Đăng nhập" (→ `/auth/login`) ngay màn hình đầu (V4.1 §06) |
| LS-03 | Enter the English World | CMS-L | |
| LS-04 | Meet Ms. Minh Thư | BIZ: TeacherProfile | Chỉ thông tin đã xác minh (D-31) |
| LS-05 | Character Universe | CMS-L + nhân vật T-006 | Nhân vật vẫn là DRAFT tới khi có D-18 |
| LS-06 | Three Learning Worlds | BIZ: Program | Thiếu nhi, THCS, IELTS. Liên kết tới `/programs/[program]` |
| LS-07 | Four-Skill Adventure | CMS-L | |
| LS-08 | Interactive Playground | CMS-L, dữ liệu giả | Chơi được bằng bàn phím. Không thu dữ liệu cá nhân |
| LS-09 | Learning Adventure Map | CMS-L | |
| LS-10 | Teaching Formats | BIZ: Program/Class (hình thức) | Theo D-06 |
| LS-11 | Student Achievements | BIZ: Achievement có đồng ý | Ẩn cả phần khi chưa có mục nào đủ đồng ý (BR-PRO-005). S01-10 là YC làm sau: ở MVP phần này ẩn |
| LS-12 | Platform Preview | CMS-L, ảnh chụp dữ liệu giả | Ghi nhãn "minh họa" |
| LS-13 | Enrollment CTA | BIZ: Class đang tuyển | Dẫn tới `/admissions/*`, hoặc nhúng **cùng** component form của S02. Không viết form thứ hai |
| LS-14 | Enter Main Website | — | Liên kết tới `/` |
| LS-15 | Creative Footer | BIZ: ContactInfo | Có liên kết tới `/legal/privacy` |

Ràng buộc chung cho Landing:

- Không chiếm quyền cuộn (no scroll hijacking). Cuộn bằng chuột, bàn phím và cảm ứng phải chạy như trang thường.
- Khi bật `prefers-reduced-motion`, mọi nội dung vẫn hiển thị đủ ở trạng thái tĩnh.
- Nội dung có trong HTML render từ máy chủ, không chờ JavaScript.
- Có link "Bỏ qua tới nội dung" và mốc heading đúng thứ tự.

### 5.2 Homepage `/` (S02)

| ID | Phần | Nguồn dữ liệu |
|---|---|---|
| HS-01 | Hero gọn: thông điệp + 3 lối vào (Chương trình, Lớp đang tuyển, Đăng nhập) | CMS-H |
| HS-02 | Ba chương trình | BIZ: Program |
| HS-03 | Lớp sắp khai giảng | BIZ: Class, Schedule |
| HS-04 | Về cô Thư (tóm tắt) | BIZ: TeacherProfile |
| HS-05 | Học phí tóm tắt | BIZ: TuitionPlan |
| HS-06 | Thành tích (có đồng ý) | BIZ: Achievement |
| HS-07 | Bài viết mới | BIZ: Article |
| HS-08 | FAQ ngắn | BIZ: FAQ |
| HS-09 | CTA tuyển sinh | — |
| HS-10 | Lối vào trải nghiệm Landing (→ `/welcome`) | — |

Phần của các trang S02 khác do T-019 định nghĩa, theo dạng `HS-<route>-<nn>`.

## 6. MODULE_REGISTRY

Module theo prompt v3.0 §25 ("Architectural boundaries"). Nhãn `CORE-xx` cũ trong register yêu cầu vẫn giữ để truy vết.

| ID | Module | Dữ liệu sở hữu (chính) | Site dùng |
|---|---|---|---|
| MOD-01 | Identity & access | User, Session, ParentSession, ParentAccessRelationship | S03, S04, S05 |
| MOD-02 | Admissions | AdmissionRequest, EnrollmentOffer | S01, S02, S05 |
| MOD-03 | Enrollment | Enrollment, ProvisioningJob | S05 |
| MOD-04 | Students | Student, Guardian | S04, S05 |
| MOD-05 | Programs | Program, Level | S01, S02, S04, S05 |
| MOD-06 | Courses | Course, Unit | S04, S05 |
| MOD-07 | Learning content | Lesson, MediaAsset | S04, S05 |
| MOD-08 | Assessments | Exercise, Question, Exam, Attempt | S04-A, S05 |
| MOD-09 | Games | GameTemplate, GameInstance | S04-A, S05, S02 `/preview` (dữ liệu giả) |
| MOD-10 | Classes | Class (cả hình thức), Room/MeetingLink | S01, S02, S04, S05 |
| MOD-11 | Scheduling | ClassSession, intake schedule | S02, S04, S05 |
| MOD-12 | Attendance | AttendanceRecord | S04, S05 |
| MOD-13 | Grading | Submission, Grade, GradeRevision | S04, S05 |
| MOD-14 | Progress | ProgressSnapshot, Reward | S04, S05 |
| MOD-15 | Tuition | TuitionPlan, TuitionObligation | S02, S04-B, S05 |
| MOD-16 | Payments | PaymentIntent, PaymentTransaction | S02, S04-B, S05 |
| MOD-17 | Communications | Message, Notification | S04, S05 |
| MOD-18 | Reporting | Report, Export | S04-B, S05 |
| MOD-19 | CMS | SiteContent, SectionConfig, ContentVersion, Article, Achievement, GalleryItem, FAQ, TeacherProfile, ContactInfo | S01, S02, S05 |
| MOD-20 | System governance | AuditLog, ConsentEvent, Backup, Settings | Tất cả |

Thực thể chi tiết và ràng buộc: T-007 (`DATA_MODEL.md`).

## 7. Dữ liệu dùng chung (V4.1 §04)

Một bản ghi chuẩn cho mỗi thực thể. S01 và S02 đọc cùng service, không sao chép giá trị vào nội dung CMS.

| Thực thể | Nguồn chuẩn (module) | Sửa ở đâu | S01 đọc | S02 đọc |
|---|---|---|---|---|
| Hồ sơ giáo viên | MOD-19 | `/studio/cms/library` | LS-04 | `/about`, HS-04 |
| Chương trình | MOD-05 | `/studio/programs` | LS-06 | `/programs/*`, HS-02 |
| Lớp | MOD-10 | `/studio/classes` | LS-10, LS-13 | `/classes/*`, HS-03 |
| Lịch | MOD-11 | `/studio/schedule` | LS-13 | `/classes/schedule` |
| Học phí | MOD-15 | `/studio/tuition` | — | `/tuition`, HS-05 |
| Yêu cầu tuyển sinh | MOD-02 | `/studio/admissions` | ghi (LS-13) | ghi (`/admissions/*`) |
| Thành tích | MOD-19 (+ ConsentEvent) | `/studio/cms/library` | LS-11 | `/achievements`, HS-06 |
| Media | MOD-07 / MOD-19 | `/studio/media` | Có | Có |
| Liên hệ | MOD-19 | `/studio/cms/library` | LS-15 | `/contact`, footer |

Quy tắc:

- Section CMS chỉ lưu **tham chiếu** (ví dụ `programIds`, `showUpcomingClasses: true`), không lưu bản sao học phí hay lịch.
- Đổi học phí ở `/studio/tuition` thì cả S01 và S02 đổi theo ở lần render sau. Cache bị xóa theo tag khi dữ liệu nghiệp vụ đổi (V4.1 §05, §10).
- Form ở S01 và S02 gọi cùng một API tuyển sinh. Mọi AdmissionRequest ghi `source_site` (`S01` hoặc `S02`) và `source_section` để đo chuyển đổi, không tạo bảng riêng.

## 8. Mô hình CMS (V4.1 §05)

Đề xuất, chờ review ở T-007:

```
SiteContent(site: S01|S02, page_key, locale)
  └─ SectionConfig(section_id: LS-xx|HS-xx, position, visible, props_json, refs_json)
ContentVersion(site, page_key, locale, version_no, status: DRAFT|PUBLISHED|ARCHIVED,
               snapshot_json, created_by, created_at, published_at)
```

- Landing CMS và Homepage CMS là hai màn hình riêng trên cùng mô hình, lọc theo `site`.
- Nháp không ảnh hưởng trang đang chạy. Chỉ đúng một phiên bản `PUBLISHED` cho mỗi `(site, page_key, locale)`, ràng buộc bằng UNIQUE partial index.
- Xuất bản ghi AuditLog. Khôi phục là xuất bản lại một phiên bản cũ.
- `props_json` được kiểm tra theo schema của từng section (Zod hoặc tương đương) ở máy chủ trước khi lưu.
- Thứ tự phần của Landing có thể đổi, nhưng LS-02 (hero có lối tắt) và LS-15 (footer) luôn đứng ở đầu và cuối, và không ẩn được.

## 9. Ai làm registry nào

| Registry (V4.1 §08) | Task | Agent | File |
|---|---|---|---|
| SITE, MODULE, ROUTE + PAGE (đủ 5 site), SECTION (danh mục) | T-017 | Claude | File này |
| Spec trang + phần S01, MOTION, INTERACTION | T-018 | Anti | `docs/UX-UI/S01_LANDING/` |
| Spec trang + phần S02, header/nav/footer | T-019 | Anti | `docs/UX-UI/S02_HOMEPAGE/` |
| COMPONENT, UI_STATE, RESPONSIVE, ACCESSIBILITY | T-020 | Anti | `docs/UX-UI/` |
| PERMISSION_MATRIX (theo route ở §4) | T-008 | Claude | `docs/05-architecture/PERMISSION_MATRIX.md` |
| API_MAPPING (trang ↔ API) | T-009 | Codex | `docs/05-architecture/API_CONTRACTS.md` |
| REQUIREMENTS_TRACEABILITY_MATRIX | đã có, thêm cột site V4.1 | Claude | `governance/REQUIREMENTS_TRACEABILITY.md` |
| Giấy phép GSAP + kiểm chứng tách bundle | T-021 | Codex | `docs/05-architecture/Motion_Stack_Evaluation.md` |

## 10. AC của V4.1 §10 → cách kiểm chứng

| AC V4.1 | Kiểm chứng (dự kiến, thuộc T-014) |
|---|---|
| Landing và Homepage là hai trải nghiệm độc lập, layout và nav riêng | Review spec T-018/T-019; E2E so DOM landmark của `/welcome` và `/` |
| Truy cập trực tiếp cả hai | E2E: GET `/` và `/welcome` trả 200, không redirect |
| Bỏ qua được Landing | E2E: từ `/` tới `/auth/login` và `/learn/student` không đi qua `/welcome` |
| Thương hiệu nhất quán | Cả hai dùng `tokens.json` (T-005); kiểm tra không có màu hard-code |
| Dữ liệu nghiệp vụ nhất quán | Test tích hợp: đổi học phí một lần, cả hai site hiển thị giá mới |
| Hồ sơ tuyển sinh lưu đúng | Test tích hợp: form ở S01 và S02 tạo AdmissionRequest có `source_site` đúng |
| Teacher Studio quản lý được cả hai site | E2E: sửa nháp, xem trước, xuất bản, khôi phục cho S01 và S02 |
| Tài nguyên theo route | Phân tích bundle sau build: `/learn/*`, `/studio/*`, `/auth/*` không có `gsap` |
| A11y và responsive | axe + kiểm tra tay theo ACCESSIBILITY_MATRIX và RESPONSIVE_MATRIX (T-020) |
| Yêu cầu tài khoản, học, phụ huynh, thanh toán, quản trị còn nguyên | Đối chiếu register: mọi YC MVP trước V4.1 vẫn có site ở §2.2 |

## 11. Câu hỏi mở

- **D-32:** Khách có đồng ý tách Landing và Homepage, và để `/` là Homepage, không tự chuyển sang Landing không?
- **D-33:** Có làm trang "Learning previews" (`/preview`) ở MVP không? Nếu có, nội dung mẫu nào được công khai?
- **D-34:** Ai viết nội dung kể chuyện cho Landing (cô Thư hay đội dự án)? Ngôn ngữ chính tiếng Việt hay song ngữ?
- **D-35:** Landing CMS cho phép những gì: chỉ sửa chữ, ảnh, thứ tự và ẩn/hiện, hay cả thêm phần mới? Đề xuất: không thêm phần mới ở MVP.
