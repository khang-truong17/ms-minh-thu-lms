# SPEC TRANG HÀNH TRÌNH LEO NÚI (`/learn/student/adventure` · `R-S04A-03`)

- **Task:** T-022 · **Mã yêu cầu:** V4.1 §04, R-S04A-03, E01 (liên quan R-S04A-08, R-S04A-13, R-S04A-14, R-S04A-15, D-36)
- **Bản mẫu tham chiếu:** [`docs/UX-UI/S04_STUDENT/reference/adventure-climb.dc.html`](./reference/adventure-climb.dc.html) (không sửa thư mục `reference/`).
- **Quyền truy cập:** Guard **`S`** (`student_account` + phiên Student đang bật, `PERMISSION_MATRIX.md` §3.9). Nếu có bản xem cho phụ huynh (`S04-B` Parent Mode, Guard `PM`), chỉ được **xem** tiến độ/lộ trình, **không** hiển thị nút vào học, làm bài hay tự luyện (`BR-ACC-008`).
- **Nguyên tắc thương hiệu:** Chỉ mượn cách trình bày bố cục (điều kiện mở, mốc có ngày, tự luyện tách riêng, nút chính kèm link phụ); **tuyệt đối không** dùng tên, logo, linh vật, màu sắc hay câu chữ của IOE hoặc bất kỳ chương trình truyền hình nào. Toàn bộ dữ liệu minh họa trong tài liệu này là **dữ liệu mẫu giả định**.

---

## 1. Layout

- **Khung trang (`S04-A` Student Mode):**
  - Header Student Mode (`MS. MINH THƯ`, menu: `Tổng quan`, `Hành trình` [active], `Bài tập`, `Tin nhắn`, badge `Dữ liệu mẫu` khi xem demo, avatar + tên học viên).
  - Tiêu đề trang: Eyebrow tên chương trình/lớp (`Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu`), `<h1>` *"Hành trình leo lên đỉnh"*, mô tả ngắn 1 câu bên phải.
- **Bố cục nội dung chính (`max-width: 1280px`, 2 cột flex/grid):**
  1. **Cột trái — Bản đồ núi 9 trạm (`section[aria-label="Bản đồ hành trình"]`, desktop `flex: 999 1 560px`, cao `700px`):**
     - Nền trời `#D7EBFA`, dãy núi pastel (`#DED5F4`, `#F6C5D7`, đỉnh tuyết `#FFFFFF`, thảm cỏ `#D2EBDD`).
     - Đường leo nối 9 trạm từ chân núi lên đỉnh: đoạn đã leo nét liền `#A64268`, đoạn chưa leo nét đứt `#8A6B80`.
     - 9 nút trạm (`56×56px` trên desktop) kèm nhãn ngắn (`Unit 1 · School life`…`Đỉnh · Cuối kỳ 15/01`).
     - Mascot **Mimi** (`mimi-draft.svg`, `DRAFT` tới D-18) đứng cạnh trạm đang leo kèm bong bóng thoại ngắn (*"Em đang ở đây! Còn 3 hoạt động."*).
  2. **Cột phải — Aside thông tin (`flex: 1 1 320px`, xếp dọc 3 thẻ):**
     - **Thẻ 1: Panel chi tiết trạm (`AdventureStationPanel`)**: Eyebrow trạng thái, tiêu đề trạm, mô tả tiến độ trạm, (nếu là mốc kiểm tra) ngày thi + badge đếm ngược `"Còn N ngày"`, (nếu chưa mở) hộp `"Điều kiện mở"`, danh sách hoạt động + trạng thái từng hoạt động, nút CTA chính (`Tiếp tục: ...` / `Ôn lại trạm này`) kèm link phụ `"Xem lịch học và lịch kiểm tra"`. **Không** đặt `aria-live="polite"` trên toàn khối panel; dùng một vùng thông báo ngắn (`role="status"` / `aria-live="polite"` + `aria-atomic="true"`) chỉ đọc tên và trạng thái trạm vừa chọn.
     - **Thẻ 2: Tiến độ & Kết quả & Sao (`aria-label="Tiến độ và kết quả"`)**: Thanh `progressbar` (`14/30 hoạt động · 47%`) + 2 ô chỉ số cạnh nhau: **Kết quả** (`8,2/10`, `3 bài đã có điểm`) và **Sao thu được** (`8/9`, `ở 3 trạm đã qua` — liên kết tới `/learn/student/rewards`).
     - **Thẻ 3: Góc tự luyện (`aria-label="Góc tự luyện"`)**: Khối nền `#EFEAFB` tách biệt, giải thích *"Bài tự luyện không tính vào Tiến độ hay Kết quả"* + nút `"Vào tự luyện"` → `/learn/student/practice`.

---

## 2. Nội dung & Trạng thái 9 trạm (Dữ liệu mẫu)

| Trạm | Loại trạm | Nhãn mẫu | Trạng thái hiển thị (Màu + Icon + Chữ — không chỉ dùng màu) |
|---|---|---|---|
| 1–3 | `UNIT` | Unit 1–3 | **Đã qua:** nền `#E6F4EC`, viền `#2E7D52`, icon `Check`, chữ `"Đã qua"` |
| 4 | `UNIT` | Unit 4 · My town | **Đang leo:** nền `#A64268`, chữ trắng `#FFFFFF`, viền sáng `#A64268`, số `4`, chữ `"Đang leo"` |
| 5 | `MIDTERM_CAMP` | Giữa kỳ · 18/12 | **Trạm nghỉ / Khóa theo điều kiện:** nền `#FFFFFF`, viền `#947489`, icon `Tent` (lều trạm nghỉ) + icon `Lock` trong panel điều kiện mở, chữ `"Sắp tới · Trạm nghỉ"` |
| 6–8 | `UNIT` | Unit 5–7 | **Sắp tới / Khóa:** nền `#FFFFFF`, viền `#947489`, số `6..8`, chữ `"Sắp tới"` (kèm `"Điều kiện mở"` trong panel) |
| 9 | `SUMMIT_EXAM` | Đỉnh · Cuối kỳ 15/01 | **Đỉnh núi / Mốc thi cuối kỳ:** nền `#FFE0C7`, viền `#B25E09`, icon `Flag`, chữ `"Đỉnh núi · Sắp tới"` |

### Quy tắc nội dung & Các luật đang là giả định (Chưa chốt)
- **Đếm ngược mốc kiểm tra:** Chỉ tính từ ngày giờ máy chủ (`serverDate`) một lần khi tải trang, khi người dùng chủ động đổi trạm, hoặc khi bấm nút làm mới; hiển thị dạng `"Còn N ngày"` (ví dụ `Còn 10 ngày`). **Không dùng timer tự cập nhật DOM** khi đang xem (tuân thủ WCAG 2.2.2).
- **Tương phản nút & nhãn trạm trên nền núi:** Dùng nền nhãn opaque (`#FFFFFF`, `#E6F4EC`, `#FFE0C7`) kết hợp chữ `#493244` / `#8A2E52` và viền nhận diện trạng thái đạt `>= 3,0:1` theo `tokens.json` (tránh dựa vào viền `#947489` trực tiếp trên nền núi Blush/Lavender).
- **3 luật giả định (ghi rõ chờ cô Thư xác nhận):**
  1. *(Giả định — chờ D-36)* Bài ở **Góc tự luyện** không tính vào **Tiến độ** và **Kết quả**.
  2. *(Giả định)* Trạm kế tiếp chỉ mở khi học sinh hoàn thành toàn bộ hoạt động bắt buộc của trạm trước đó.
  3. *(Giả định)* Trạm kiểm tra (Giữa kỳ, Đỉnh Cuối kỳ) chỉ mở bài làm đúng ngày/giờ quy định (`opens_at`), ngay cả khi học sinh đã hoàn thành các Unit trước đó sớm hơn.

---

## 3. Component

- **Tái sử dụng từ `src/shared/components/**`:** `Button` (`CMP-01`), `Card` (`CMP-02`), `StatusBanner` (`CMP-06`), `EmptyState`/`Skeleton` (`CMP-08`), `MascotFigure` (`CMP-11`), `SkipLink` (`CMP-12`).
- **Component riêng của trang (`/learn/student/adventure`, thuộc `src/sites/learning/student/`):**
  - `AdventureClimbMap`: Bản đồ núi SVG (desktop) + bản đồ dọc (mobile `<= 480px`) + danh sách trạm chuẩn semantic cho trình đọc màn hình.
  - `AdventureStationNode`: Nút trạm `>= 52×52px` (`56px` desktop) với trạng thái `done | current | camp | next | summit` (đủ màu + icon Lucide + chữ).
  - `AdventureStationPanel`: Panel chi tiết trạm (không gắn `aria-live` toàn khối; dùng vùng `role="status"` ngắn chỉ tên và trạng thái trạm vừa chọn), hiển thị điều kiện mở, ngày thi, đếm ngược `"Còn N ngày"`, danh sách hoạt động, CTA chính, link lịch và lối quay lại nút trạm trên bản đồ.
  - `AdventureProgressCard`: Thẻ Tiến độ (`role="progressbar"`), Kết quả trung bình, Sao thu được.
  - `SelfPracticeCallout`: Thẻ Góc tự luyện tách biệt trỏ sang `/learn/student/practice`.

*(Chi tiết đề xuất bổ sung vào registry đặt ở §9 cuối file này; không sửa các file registry chung khi T-020 đang chờ duyệt.)*

---

## 4. Responsive (Desktop & Mobile `<= 480px`)

### Phương án cho Mobile (`<= 480px`): **Bản đồ dọc dạng hành trình leo núi kèm hình đỉnh núi thu nhỏ**
- **Lý do chọn:** Trên màn hình `<= 480px` (hoặc `320px`), bản đồ núi đặt tọa độ tuyệt đối `(x%, y%)` với nhãn `white-space: nowrap` sẽ bị chồng chéo nhãn và tràn ngang. Chọn **bản đồ dọc (vertical climb timeline)** có header hình đỉnh núi thu nhỏ (`height: 110px`) giúp:
  1. Giữ nguyên ẩn dụ "leo lên đỉnh" (hiển thị từ Đỉnh ở trên xuống Chân núi ở dưới, hoặc có nút đảo chiều, nối bằng đường dọc nét liền `#A64268` cho đoạn đã qua và nét đứt `#8A6B80` cho đoạn chưa mở).
  2. Nhãn tên trạm + trạng thái chữ hiển thị đầy đủ trên 2 dòng cạnh nút trạm `52×52px`, **không chồng nhãn**, **không tràn ngang tại `320px`**.
  3. Bấm chọn trạm trên mobile: khi `prefers-reduced-motion: no-preference` có thể cuộn mượt tới `AdventureStationPanel` (hoặc đặt panel ngay gần trạm đang chọn); khi `prefers-reduced-motion: reduce`, dùng cuộn tức thì (`scroll-behavior: auto`) hoặc không tự cuộn, đồng thời dùng `scroll-margin-top` để focus không bị header sticky/banner che khuất.

| Breakpoint | Bố cục bản đồ | Bố cục Aside (3 thẻ) |
|---|---|---|
| `xs` (`320px–480px`) | Header núi thu nhỏ + Timeline dọc 9 trạm (1 cột, nút `52×52px`) | Xếp dọc 1 cột dưới bản đồ; thẻ Tiến độ & Sao 2 cột nhỏ gọn (`min-w-0`) |
| `sm`–`md` (`481px–1023px`) | Bản đồ dọc hoặc bản đồ thu gọn `520px` (tắt `nowrap`, cho phép xuống dòng nhãn) | Xếp 1–2 cột dưới bản đồ |
| `lg`–`2xl` (`>= 1024px`) | Bản đồ núi SVG đầy đủ `700px` bên trái (`flex: 999 1 560px`) | Cột phải `>= 320px` gồm 3 thẻ xếp dọc |

---

## 5. Nguồn dữ liệu (`DATA_MODEL.md`) & Khoảng trống (Gaps)

### 5.1. Ánh xạ sang `DATA_MODEL.md`
| Thành phần trên màn hình | Bảng / Trường trong `DATA_MODEL.md` | Ghi chú |
|---|---|---|
| Tên khóa học & lớp (`Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu`) | `courses.title`, `classes.title`, `enrollments` | Lọc theo `student_id` đang đăng nhập (`Guard S`) |
| Danh sách trạm (Unit 1–7) | `units` (`course_version_id`, `position`, `title`) | Thứ tự trạm theo `units.position` |
| Hoạt động trong trạm (`Từ vựng`, `Nghe`, `Đọc`, `Viết`, `Bài tập`) | `lessons` (`unit_id`), `activities` (`lesson_id`, `kind`, `position`), `assignments` | Nút `Tiếp tục` trỏ tới `activity` hoặc `assignment` kế tiếp chưa `DONE` |
| Trạng thái từng hoạt động (`Xong`, `Đang làm`, `Chưa làm`) | `progress_records` (`student_id`, `activity_id`, `status`), `attempts.status`, `submissions.status` | `progress_records.status` ∈ `{NOT_STARTED, IN_PROGRESS, DONE}` |
| Tiến độ tổng (`14/30 hoạt động · 47%`) | Tổng hợp từ `progress_records` trên các `activities` bắt buộc của `course_version_id` | Chỉ tính hoạt động chính khóa (giả định chờ D-36) |
| Kết quả (`8,2/10 · 3 bài đã có điểm`) | `grades` (`score`, `max_score`, `status = 'PUBLISHED'`) | Chỉ tính điểm đã `PUBLISHED` |
| Sao thu được (`8/9 ở 3 trạm đã qua`) | `reward_definitions` (`kind = 'STAR'`), `reward_grants` (`student_id`, `source_type`, `source_id`) | Liên kết `/learn/student/rewards` (`R-S04A-14`) |
| Ngày thi & đếm ngược (`18/12/2026`, `Còn N ngày`) | `assignments.opens_at` / `class_sessions.starts_at` | Máy chủ tính `N = ceil/diff ngày theo múi giờ chuẩn` |
| Góc tự luyện | `activities` (`kind = 'PRACTICE'`) / `/learn/student/practice` (`R-S04A-08`) | Không ghi vào điểm/tiến độ chính khóa (giả định D-36) |

### 5.2. Các khoảng trống dữ liệu (Gaps — không tự sửa `DATA_MODEL.md`)
1. **Gap-01 (`station_kind`):** `units` chưa có trường phân loại trạm (`UNIT` vs `MIDTERM_CAMP` trạm nghỉ giữa kỳ vs `SUMMIT_EXAM` đỉnh cuối kỳ).
2. **Gap-02 (`unlock_rule`):** Chưa có bảng/cột lưu luật mở khóa trạm (xong trạm trước hay mở theo ngày `opens_at`).
3. **Gap-03 (`stars_per_unit` / luật tính sao):** `reward_definitions.rule_json` (D-29) chưa định nghĩa công thức cấp tối đa 3 sao/trạm trên bản đồ leo núi.
4. **Gap-04 (`counts_toward_progress`):** `activities` / `progress_records` chưa có cờ tách bạch bài tự luyện (`PRACTICE`) khỏi Tiến độ & Kết quả chính khóa (chờ D-36).
5. **Gap-05 (Công thức điểm trung bình khóa học):** Chưa có quy tắc tính trọng số cho ô `Kết quả` (`8,2/10`) từ bảng `grades`.

---

## 6. Tương tác & Điều hướng

- **Chọn trạm trên bản đồ & Hợp đồng focus:** Click hoặc `Tab` + `Enter`/`Space` vào nút trạm `1..9` → cập nhật `aria-pressed="true"` trên trạm được chọn, giữ **focus tại nút trạm đang chọn** (không tự đổi focus khi chỉ `Tab` đi qua). Vùng `role="status"` ngắn chỉ đọc tên và trạng thái trạm vừa chọn; khi người dùng đổi trạm nhanh liên tục thì gộp cập nhật để chỉ thông báo lựa chọn cuối cùng (trình đọc màn hình không đọc lại toàn bộ panel). Cung cấp lối đi tới `AdventureStationPanel` / nút CTA chính và lối quay lại đúng nút trạm trên bản đồ.
- **Thứ tự Tab & Screen reader:** Thứ tự DOM của 9 nút trạm xếp đúng theo trình tự leo `1 → 9` (không bị đảo lộn bởi `flex-direction: row-reverse`). Cung cấp kèm danh sách ngữ nghĩa (hoặc `role="list"` / các nút trạm có `aria-label` đầy đủ: *"Trạm 4: Unit 4 · My town, đang leo"*).
- **Các liên kết bắt buộc:**
  - Nút `"Tiếp tục: ..."` / `"Ôn lại trạm này"` → `/learn/student/lessons/[lessonId]` (`R-S04A-05`) hoặc `/learn/student/homework/[assignmentId]` (`R-S04A-07`).
  - Link `"Xem lịch học và lịch kiểm tra"` → `/learn/student/schedule` (`R-S04A-15`).
  - Thẻ `"Sao thu được"` (hoặc link xem chi tiết sao) → `/learn/student/rewards` (`R-S04A-14`).
  - Nút `"Vào tự luyện"` → `/learn/student/practice` (`R-S04A-08`).

---

## 7. Chuyển động & Reduced Motion

- **Công nghệ:** Chỉ dùng CSS transitions (`src/shared/motion` / CSS thuần). **Không** import `gsap`.
- **Hiệu ứng:** Hover/Focus nút trạm `transform: scale(1.06)` trong `250ms` (`cubic-bezier(0.34, 1.56, 0.64, 1)`). Mimi đứng tĩnh tại trạm hiện tại (không lặp chuyển động `> 5s`, đạt WCAG 2.2.2).
- **`prefers-reduced-motion: reduce`:** Tắt `transition` và `transform: scale(1.06)`, thay cuộn mượt bằng cuộn tức thì (`scroll-behavior: auto`) hoặc không tự cuộn. Kiểm tra `focus-visible` (`3px solid #8A2E52`, `outline-offset: 2px`) đầy đủ ở mọi chế độ preference (không chỉ trong nhánh `reduce`), bảo đảm focus không bị header sticky che khuất.

---

## 8. Acceptance Criteria (AC)

1. Hiển thị đủ 9 trạm (Unit 1–3 đã qua, Unit 4 đang leo, Trạm nghỉ Giữa kỳ, Unit 5–7, Đỉnh Cuối kỳ), Mimi ở trạm hiện tại, `AdventureStationPanel` kèm vùng `role="status"` ngắn (không `aria-live` toàn khối), thẻ Tiến độ/Kết quả/Sao, và Góc tự luyện tách biệt.
2. Trên màn hình `320px`, `390px` (`<= 480px`) và zoom `200%`, chuyển sang bản đồ dọc, không chồng nhãn trạm, không tràn ngang (`scrollWidth <= clientWidth`); `Tab` chọn trạm rồi đi tới CTA luôn giữ phần tử focus nhìn thấy rõ (không bị header sticky che).
3. Cả 6 trạng thái trạm (đã qua, đang leo, sắp tới, khóa, trạm nghỉ, đỉnh) đều phân biệt bằng **Màu + Biểu tượng + Chữ**, đạt tương phản chữ `>= 4,5:1` và viền `>= 3,0:1` (`tokens.json`).
4. Điều khiển 100% bằng bàn phím theo thứ tự `Tab` trạm `1 → 9`; đổi nhanh `4 → 5 → 6` chỉ thông báo ngắn trạm `6`, trình đọc màn hình không đọc lại cả panel; giữ focus ở nút trạm và có lối đi tới panel/CTA rồi quay lại nút trạm.
5. Đếm ngược tính từ `serverDate` khi tải trang/đổi trạm/làm mới (`"Còn N ngày"`), không dùng timer tự cập nhật DOM/announcement và không đọc đếm ngược liên tục (WCAG 2.2.2); có `prefers-reduced-motion` cho cả hiệu ứng và cuộn.
6. Guard `S` ở máy chủ; nếu có chế độ xem cho phụ huynh (`PM`), ẩn toàn bộ nút vào học/nộp bài/tự luyện.
7. Không chứa tên, logo, linh vật, màu hay câu chữ của IOE hoặc chương trình truyền hình nào.

---

## 9. Câu hỏi cần cô Thư trả lời (D-36 & Luật bản đồ)

1. **D-36:** Bài làm ở **Góc tự luyện** có tính vào **Tiến độ (%)** hay **Kết quả (điểm trung bình)** của khóa học không? (Hiện tạm giả định là **Không**).
2. Điều kiện mở trạm tiếp theo: bắt buộc hoàn thành 100% hoạt động của trạm trước, hay cô Thư có quyền mở tay từng trạm cho lớp?
3. Trạm kiểm tra giữa kỳ và cuối kỳ: mở tự động đúng ngày giờ (`opens_at`) ngay cả khi học sinh chưa xong hết trạm trước, hay phải đạt cả hai điều kiện (xong trạm trước **và** đúng ngày)?
4. Quy tắc tính sao (`0–3 sao/trạm`): dựa trên số hoạt động hoàn thành hay dựa trên ngưỡng điểm bài kiểm tra trong trạm?

---

## 10. Đề xuất thêm vào registry (Chờ T-020 VERIFIED mới cập nhật)

- **`COMPONENT_REGISTRY.md` (thêm vào `src/sites/learning/student/`):**
  - `AdventureClimbMap`, `AdventureStationNode`, `AdventureStationPanel`, `AdventureProgressCard`, `SelfPracticeCallout`.
- **`UI_STATE_MATRIX.md` (thêm cho `R-S04A-03`):**
  - `empty`: Lớp chưa cấu hình Unit/Lộ trình → hiển thị `EmptyState` với Mimi (`DRAFT`) + nút quay về `/learn/student/classes`.
  - `locked_station`: Trạm chưa mở → hiện hộp `"Điều kiện mở"` + vô hiệu hóa nút học, giữ link `"Xem lịch học và lịch kiểm tra"`.
- **`RESPONSIVE_MATRIX.md` (thêm cho `R-S04A-03`):**
  - `<= 480px`: dùng bản đồ dọc (`AdventureClimbMap` vertical timeline) với nút trạm `52×52px` chống chồng nhãn.
