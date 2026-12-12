# SPEC S02 HOMEPAGE (`/`, `R-S02-01…23`)

- **Task:** T-019 · **Nguồn chuẩn:** `INFORMATION_ARCHITECTURE.md` §4, §5.2, §7; `DESIGN_SYSTEM.md` (`tokens.json`).
- **Định vị trải nghiệm:** S02 là **cổng thông tin & tuyển sinh đầy đủ, gọn, rõ ràng**, tối ưu cho SEO và người dùng quay lại (học viên, phụ huynh, cô Thư). **Không lặp lại** bố cục kể chuyện 15 phần hay hiệu ứng GSAP của S01 Landing. Dùng chung `tokens.json` nhưng layout, nav và chuyển động (chỉ CSS transitions) độc lập.

---

## 1. Khung giao diện dùng chung (Header, Navigation, Footer)

### 1.1. Header & Navigation (`HomepageHeader`)
- **Skip link:** `"Bỏ qua tới nội dung"` (ẩn trực quan, hiện khi focus bàn phím).
- **Bên trái:** Logo + tên `MS. MINH THƯ` liên kết về `/` (`R-S02-01`).
- **Menu chính (Desktop `>= 1024px`, 6 mục gọn):**
  1. `Giới thiệu` (`/about`)
  2. `Chương trình` (`/programs` — dropdown/mega nhẹ tới Thiếu nhi, THCS, IELTS)
  3. `Lớp & Lịch học` (`/classes`, `/classes/schedule`)
  4. `Học phí` (`/tuition`)
  5. `Tuyển sinh` (`/admissions`)
  6. `Liên hệ` (`/contact`)
- **Bên phải (CTA & Tài khoản):**
  - Link phụ: `Khám phá Landing` (`/welcome`, `prefetch={false}` theo `Motion_Stack_Evaluation.md` để không preload GSAP).
  - Nút chính: `Đăng nhập` (`/auth/login`). Nếu người dùng đã có phiên hợp lệ, đổi thành **"Vào lớp học"** trỏ thẳng tới `/learn/student`, `/learn/parent` hoặc `/studio`. **Không có nút "Đăng ký tài khoản"** (`BR-ACC-002`).
- **Mobile (`< 1024px`):** Nút mở menu drawer (`44×44px`, bẫy focus, đóng bằng `Escape`).

### 1.2. Footer (`HomepageFooter`)
- **4 cột trên desktop, xếp dọc trên mobile:**
  1. Thương hiệu & slogan đề xuất (*Little Steps, Big Dreams*).
  2. Chương trình & Lớp học (`/programs`, `/classes`, `/classes/schedule`, `/tuition`).
  3. Tuyển sinh & Hỗ trợ (`/admissions`, `/faq`, `/preview`, `/contact`).
  4. Liên hệ (`ContactInfo`: Zalo, Facebook, SĐT) & Pháp lý (`/legal/privacy`, `/legal/terms`).

---

## 2. Phân biệt Template trang, Tab, Dialog & Trạng thái

| Loại | Ký hiệu | Cách dùng trong S02 |
|---|---|---|
| **Trang tĩnh** | `P` | Route cố định (`/` , `/about`, `/tuition`, `/admissions`, `/faq`, `/contact`…) |
| **Template động** | `D` | Route theo slug/token (`/programs/[program]`, `/classes/[classSlug]`, `/blog/[slug]`, `/admissions/payment/[token]`) |
| **Tab trong trang** | `T` | Chuyển lọc trong cùng URL/query (ví dụ tab `Tất cả / Thiếu nhi / THCS / IELTS` ở `/classes/schedule`; tab `Nghe / Nói / Đọc / Viết` ở `/preview`) |
| **Dialog** | `G` | Hộp thoại xác nhận hoặc xem ảnh lớn (`/gallery` lightbox, dialog xác nhận trước khi gửi hoặc xem mã tham chiếu tuyển sinh) |
| **Trạng thái UI** | State | `loading` (skeleton), `empty` (ẩn có điều kiện hoặc empty state với Mimi), `error` (thông báo lỗi + nút thử lại), `success` (xác nhận sau gửi form), `preview` (CMS Draft Mode cho `TA` với `Cache-Control: no-store`, `X-Robots-Tag: noindex`) |

### 4 Page Templates của S02
1. `TPL-HOME`: Trang chủ `/` (`HS-01…HS-10`).
2. `TPL-CATALOG`: Danh sách & lọc chương trình/lớp/bài viết (`/programs`, `/classes`, `/classes/schedule`, `/blog`, `/achievements`, `/gallery`).
3. `TPL-DETAIL`: Trang chi tiết 2 cột (`/programs/[program]`, `/classes/[classSlug]`, `/blog/[slug]`, `/about`).
4. `TPL-FORM-SECURE`: Trang biểu mẫu tập trung & thanh toán token (`/admissions/*`, `/admissions/payment/[token]`, `/contact`).

---

## 3. Spec 10 phần trang chủ `/` (`R-S02-01` · `HS-01…HS-10`)

| ID | Phần | Nguồn dữ liệu | Layout & Nội dung | Tương tác & AC |
|---|---|---|---|---|
| `HS-01` | Hero gọn | `CMS-H` | 2 cột nhẹ: thông điệp chính + **3 lối vào**: `Xem chương trình` (`/programs`), `Lớp đang tuyển` (`/classes/schedule`), `Đăng nhập` (`/auth/login` hoặc `Vào lớp học`) | Không parallax/GSAP; thấy đủ 3 lối vào ở `1440×900` và `390×844` |
| `HS-02` | Ba chương trình | `BIZ: Program` | 3 thẻ ngang (Thiếu nhi, THCS 6–9, IELTS) kèm link `/programs/[program]` | Link trên nền Lavender dùng `#8A2E52` (`5.76:1`) |
| `HS-03` | Lớp sắp khai giảng | `BIZ: Class, Schedule` | Bảng/danh sách tối đa 4–6 lớp sắp mở (tên lớp, hình thức, lịch, sĩ số) + nút `Đăng ký` | Khi không có lớp mở, hiển thị CTA `Đăng ký tư vấn` (`/admissions/consultation`) |
| `HS-04` | Về cô Thư (tóm tắt) | `BIZ: TeacherProfile` | Ảnh & tóm tắt **đã xác minh (D-31)** + link `Xem chi tiết` (`/about`) | Không hiển thị chứng chỉ/số liệu chưa xác minh |
| `HS-05` | Học phí tóm tắt | `BIZ: TuitionPlan` | 3 mức tóm tắt theo chương trình + link `/tuition` | Đọc trực tiếp từ `MOD-15`, không lưu bản sao ở CMS |
| `HS-06` | Thành tích (có đồng ý) | `BIZ: Achievement` | Lưới tối đa 3 thành tích có `ConsentEvent` (`BR-PRO-005`) | **Ẩn cả phần** nếu chưa có mục nào đủ đồng ý |
| `HS-07` | Bài viết mới | `BIZ: Article` | Tối đa 3 bài viết mới nhất + link `/blog` | Ẩn phần nếu chưa có bài xuất bản |
| `HS-08` | FAQ ngắn | `BIZ: FAQ` | Accordion 4–5 câu hỏi thường gặp nhất + link `/faq` | Hỗ trợ mở/đóng bằng `Enter`/`Space` (`aria-expanded`) |
| `HS-09` | CTA tuyển sinh | Tĩnh / `CMS-H` | Dải kêu gọi đặt lịch tư vấn / học thử / kiểm tra đầu vào → `/admissions` | Dẫn về hub `/admissions` |
| `HS-10` | Lối vào Landing | Tĩnh | Thẻ nhỏ cuối trang: *"Muốn khám phá câu chuyện tương tác? → Khám phá English World"* (`/welcome`) | `prefetch={false}` để không tải GSAP ở `/` |
