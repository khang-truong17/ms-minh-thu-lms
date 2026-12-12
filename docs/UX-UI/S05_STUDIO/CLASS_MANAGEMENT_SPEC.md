# CLASS_MANAGEMENT_SPEC — Quản lý lớp học (T-084)

- **Người làm:** Anti (AGENT-02 UX, AGENT-05 Frontend). **Reviewer:** Claude.
- **Yêu cầu:** owner, 2026-12-10:
  - Gộp `/studio/classes` (Danh sách lớp học) và `/studio/attendance` (Điểm danh nhanh) thành một mục "Quản lý lớp học", giữ đủ nội dung cũ.
  - Thêm quản lý từng lớp theo vòng đời, từ dự kiến đến chuẩn bị tốt nghiệp.
  - Xây hồ sơ lớp 360°, chia thành từng component riêng để dễ nhìn.
- **Thay cho:** mục `R-S05-04` và `R-S05-12` trong `PART1_OPERATIONS.md`. Yêu cầu mobile của `R-S05-12` vẫn giữ: 320–480px, nút ≥ 44×44px, không cuộn ngang.

---

## 0. Hiện trạng

| Trang | Đang có | Vấn đề |
|---|---|---|
| `/studio/classes` | Bộ lọc loại / hình thức / trạng thái, `DataTable` sắp xếp được, dialog "Tạo lớp mới" (mã, tên, chương trình, loại, sĩ số, hình thức, phòng/URL, hiển thị công khai) | Chỉ là bảng. Không mở được một lớp để xem học viên, buổi học, điểm danh hay học phí. Trạng thái hiện bằng mã tiếng Anh `RUNNING`, `OPEN`. Lộ mã nội bộ: "R-S05-04", "ONE_ON_ONE tự động khóa sĩ số = 1", "Công khai S01/S02", "(listed_publicly)". |
| `/studio/attendance` | Chọn buổi hôm nay, mỗi học viên có 4 nút trạng thái (màu theo trạng thái, đã làm ngày 2026-12-10), ghi chú nhanh, "Còn N buổi", nút "Lưu điểm danh", banner đã lưu | Tách khỏi lớp: điểm danh xong không thấy lớp đó còn bao nhiêu buổi, ai chưa đóng phí, bài nào chờ chấm. Lộ mã nội bộ: "R-S05-12", "Tối ưu cho điện thoại (320px–480px): 4 nút chọn ≥ 44×44px…". |

## 1. Nghiên cứu

| Nguồn | Điều rút ra | Dùng ở đâu |
|---|---|---|
| SAP Fiori, [Object Page Floorplan](https://www.sap.com/design-system/fiori-design-web/v1-108/page-types/floorplans/object-page) | Hồ sơ một đối tượng gồm phần header (tiêu đề, thông tin chính, thao tác chính) và các section. Một thanh anchor dính trên đầu giúp nhảy tới từng section. Dùng anchor khi nội dung thuộc về nhau nhưng người dùng muốn nhảy thẳng tới một phần. | Hồ sơ lớp 360° (§4) |
| GOV.UK, [Task list](https://design-system.service.gov.uk/components/task-list/) và [Complete multiple tasks](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/) | Danh sách việc kèm trạng thái ngắn (Hoàn thành / Chưa xong / Chưa thể bắt đầu) cho biết còn bao nhiêu việc. Tag trạng thái không viết hoa. | Checklist theo giai đoạn (§3.3) |
| Carbon, [Status indicators](https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators) | Không chỉ dựa vào màu: trạng thái là màu + chữ + hình (icon). Màu nhạt như vàng hay cam cần viền để đủ tương phản. | Nhãn giai đoạn, nút điểm danh (§5) |
| Moodle, [Course settings](https://docs.moodle.org/en/Course_settings) | Khóa học có ngày bắt đầu và ngày kết thúc. Hết ngày kết thúc thì khóa chuyển sang "đã qua", nhưng dữ liệu vẫn còn. | Giai đoạn Đã kết thúc, giữ hồ sơ để xem lại |
| NN/g, [Tabs, Used Right](https://www.nngroup.com/articles/tabs-used-right/) | Tab dùng cho các khung nhìn song song, cùng cấp, và người dùng không cần so sánh giữa chúng. Không dùng tab cho các bước nối tiếp nhau. | Các khung nhìn của trang Quản lý lớp học (§3) |
| Lark Help Center, [Use views in Base](https://www.larksuite.com/hc/en-US/articles/360048488184-use-views-in-base) và [Introduction to tables and views](https://www.larksuite.com/hc/en-US/articles/360048488253-introduction-to-tables-and-views-in-base) | Cùng một bảng dữ liệu, xem được nhiều cách: Grid (bảng), Kanban, Gallery (thẻ). Đổi cách xem ở thanh view phía trên, dữ liệu giữ nguyên. | Thanh view: Ô lớp (Gallery) · Vòng đời (Kanban) · Bảng (Grid) |
| Lark Messenger (owner chọn, 2026-12-10) | Cột trái là danh sách hội thoại: avatar vuông bo góc, tên, một dòng phụ, nhãn bên phải, ô tìm kiếm trên cùng. Mục đang mở được tô nền. Bấm mục khác thì khung phải đổi ngay, không phải quay lại. | Màn hình chia đôi của hồ sơ lớp (§4.0) |

## 2. Cấu trúc mới

| Route | Nội dung |
|---|---|
| `/studio/classes` | **Quản lý lớp học**. Thanh view ghi vào `?view=`: `tiles` (mặc định), `today`, `lifecycle`, `list` |
| `/studio/classes/[classId]` | **Hồ sơ lớp 360°** trong màn hình chia đôi kiểu Lark: danh sách lớp bên trái, hồ sơ bên phải (§4.0) |

**Cấu trúc thư mục**, để danh sách bên trái **không render lại** khi đổi lớp (giữ vị trí cuộn và ô tìm kiếm):

```
src/app/(teacher)/studio/classes/
  page.tsx                      ← /studio/classes (các view)
  (detail)/layout.tsx           ← chứa ClassRail (danh sách trái) + {children}
  (detail)/[classId]/page.tsx   ← hồ sơ 360°
```

Route group `(detail)` không thêm đoạn nào vào URL. Đọc `node_modules/next/dist/docs/app/` về route groups và layouts trước khi làm.
| `/studio/attendance` | Không còn trang riêng. Dùng `redirect("/studio/classes?view=today")` từ `next/navigation` (đọc `node_modules/next/dist/docs/app/api-reference/functions/redirect.md`). Giữ route này để link cũ không bị hỏng. |

- **Menu** (`src/sites/teacher/Shell.tsx`): bỏ mục "Điểm danh nhanh". Đổi "Lớp học" thành "Quản lý lớp học", trỏ tới `/studio/classes`.
- **Dashboard** (`DashboardView.tsx`): 3 link `/studio/attendance` đổi thành `/studio/classes?view=today`.

## 3. `/studio/classes` — Quản lý lớp học

**Header:**
- H1 "Quản lý lớp học".
- Mô tả: "Điểm danh buổi hôm nay, theo dõi từng lớp từ lúc dự kiến tới khi tốt nghiệp."
- Nút chính "Tạo lớp mới", giữ dialog cũ.
- Không có eyebrow chứa mã nội bộ.

**Thanh view** (component `Tabs` sẵn có, kiểu thanh view của Lark Base): "Ô lớp" · "Hôm nay" · "Vòng đời" · "Bảng". Mỗi tab có icon lucide 16px: `LayoutGrid`, `CalendarCheck`, `Columns3`, `Table`.

### 3.0 View "Ô lớp" (mặc định, kiểu Gallery của Lark)
- Lưới ô **vuông**: `aspect-ratio: 1 / 1`, `grid-template-columns: repeat(auto-fill, minmax(220px, 1fr))`, gap 16px. Trên 390px là 2 cột; ô quá hẹp thì bỏ vuông, để cao theo nội dung.
- **Mỗi ô (component `ClassTile`) là một link duy nhất** tới `/studio/classes/{id}`. Toàn ô bấm được, có focus ring, hover nâng nhẹ 1 bậc nền. Nội dung từ trên xuống:
  1. **Avatar vuông bo góc 40px** (component `ClassAvatar`, dùng chung với cột trái §4.0): 2–4 ký tự đầu của mã lớp ("K02", "T7A", "I65"). Nền theo chương trình: KIDS hồng, SECONDARY mint, IELTS sky, lấy token `--color-semantic-bg-card-*`. Có `aria-hidden`, vì tên lớp đã nằm trong link.
  2. `StageTag` ở góc phải trên.
  3. Mã lớp (đậm) và tên lớp (tối đa 2 dòng, `line-clamp`).
  4. Dòng meta: chương trình · hình thức.
  5. Sĩ số dạng `<meter>` + "6/8".
  6. Một dòng theo giai đoạn, giống thẻ kanban §3.2: khai giảng / buổi x/y / còn n buổi / kết thúc.
  7. Chân ô: "Buổi kế tiếp {thứ, giờ}" nếu có, và "{x}/{y} việc".
- **Thanh lọc trên lưới:** ô tìm theo mã hoặc tên; chip lọc theo giai đoạn (`STAGE_LABEL`, kèm số lớp); chip lọc chương trình. Lọc chạy ngay, không có nút "Áp dụng". Có `aria-live` báo "{n} lớp".
- Sắp xếp mặc định theo `STAGE_ORDER`, rồi theo mã lớp. Lớp đã hủy chỉ hiện khi chọn chip "Đã hủy".
- Ô cuối cùng là ô "+ Tạo lớp mới" (nét đứt), mở dialog cũ.

### 3.1 Tab "Hôm nay" (thay cho trang Điểm danh nhanh)
- Giữ **toàn bộ** `QuickAttendanceBoard` hiện có: chọn buổi, 4 nút có màu, ghi chú nhanh, "Còn N buổi", "Lưu điểm danh", banner đã lưu, EmptyState khi không có buổi.
- Tách nó thành component nhúng được: `AttendanceBoard({ classId?: string })`.
  - Không có `classId`: liệt kê mọi buổi hôm nay.
  - Có `classId`: chỉ hiện buổi hôm nay của lớp đó. Hồ sơ lớp dùng cách này (§4.3).
- Trên đầu tab, mỗi buổi hôm nay là một dòng: giờ · mã lớp · tên bài · "Đã điểm danh" hoặc "Chưa điểm danh" (theo `session.status === "DONE"`), cùng link "Hồ sơ lớp".
- Bỏ eyebrow "R-S05-12…" và câu mô tả kỹ thuật về 320–480px.

### 3.2 Tab "Vòng đời lớp"
Bảng cột kiểu kanban, **chỉ để xem**, không kéo thả. Đổi giai đoạn bằng nút trong hồ sơ lớp, vì cần xác nhận.

- **6 cột** theo `STAGE_ORDER`: Dự kiến → Đang tuyển sinh → Sắp khai giảng → Đang học → Chuẩn bị tốt nghiệp → Đã kết thúc.
- "Đã hủy" là một bộ lọc riêng, không phải cột.
- **Tiêu đề cột:** tên giai đoạn kèm số lớp.
- **Thẻ lớp** (component `ClassStageCard`):
  - mã · tên lớp;
  - chương trình, hình thức;
  - sĩ số `enrolled/capacity` dạng `<meter>`;
  - một dòng theo giai đoạn: "Khai giảng {ngày}" (Dự kiến, Tuyển sinh, Sắp khai giảng), "Buổi {done}/{planned}" (Đang học), "Còn {n} buổi" (Chuẩn bị tốt nghiệp), "Kết thúc" (Đã kết thúc);
  - tiến độ checklist "{x}/{y} việc", tính các mục `done === true` trên các mục `done !== null`;
  - link "Mở hồ sơ" → `/studio/classes/{id}`.
- **Mobile (< 768px):** không cuộn ngang. Các cột thành nhóm xếp dọc, mỗi nhóm là `<details>`, mở sẵn các giai đoạn đang có lớp.

### 3.3 Tab "Danh sách"
- Giữ nguyên bảng cũ: bộ lọc, sắp xếp, dialog.
- Cột "Trạng thái" đổi từ mã tiếng Anh sang nhãn giai đoạn `STAGE_LABEL` (component `StageTag`, §5).
- Thêm cột "Tiến độ": `Buổi {done}/{planned}`.
- Tên lớp là link mở hồ sơ.

**Sửa chữ nội bộ trong dialog và bảng:**

| Hiện tại | Đổi thành |
|---|---|
| "Quản lý lớp nhóm & 1-1 (ONE_ON_ONE tự động khóa sĩ số = 1)." | Bỏ khỏi header. Trong dialog, khi chọn loại 1-1 thì ô sĩ số khóa ở 1 và có hint "Lớp 1-1 luôn có 1 học viên". |
| Cột "Công khai S01/S02" | "Hiện trên web" |
| "Hiển thị công khai trên S01 / S02 (listed_publicly)" | "Hiện lớp này trên trang Lịch khai giảng" |
| `OFFLINE` / `ONLINE` / `HYBRID` | Trực tiếp / Trực tuyến / Kết hợp |
| `GROUP` / `ONE_ON_ONE` | Nhóm / 1-1 |

## 4. `/studio/classes/[classId]` — Hồ sơ lớp 360°

### 4.0 Màn hình chia đôi kiểu Lark (`(detail)/layout.tsx`)

**≥ 1024px:** `grid-template-columns: 300px minmax(0, 1fr)`. Cột trái cao bằng viewport, tự cuộn riêng.

**Cột trái `ClassRail`** (danh sách lớp kiểu Lark Messenger):
- **Đầu cột:** link "← Tất cả lớp" (về `/studio/classes`), ô tìm "Tìm lớp", và một hàng chip giai đoạn thu gọn, cuộn ngang nếu thiếu chỗ.
- **Danh sách** `<nav aria-label="Danh sách lớp"><ul>`. Mỗi dòng (component `ClassRailItem`) là một `Link`, cao 64px:
  - bên trái: `ClassAvatar` 40px;
  - giữa: mã · tên lớp, 1 dòng cắt `…`; dòng phụ màu muted, là buổi kế tiếp ("Hôm nay 18:00", "T5 19:30") hoặc nhãn giai đoạn nếu không có buổi;
  - bên phải: chấm màu giai đoạn kèm tooltip/`title`, và số việc chưa xong dạng badge tròn nhỏ. Ẩn badge khi bằng 0.
- Dòng của lớp đang mở có nền `--color-semantic-bg-subtle-*`, thanh accent 3px bên trái, và `aria-current="page"`.
- **Nhóm dòng theo giai đoạn**, mỗi nhóm có tiêu đề nhỏ (vd "Đang học · 2"), giống nhóm ghim / nhóm thường trong Lark.
- Bấm dòng khác thì chỉ khung phải đổi. Cột trái giữ vị trí cuộn và nội dung ô tìm, vì nằm trong layout.
- Phím: `↑`/`↓` khi focus trong danh sách thì chuyển focus giữa các dòng (roving tabindex), `Enter` thì mở lớp.

**Cột phải:** hồ sơ 360° (§4.1 trở đi). Thanh anchor dính ở đầu cột phải, không dính đầu trang.

**< 1024px:** ẩn cột trái. Đầu hồ sơ có link "← Tất cả lớp" và một nút "Đổi lớp". Nút này mở `Dialog` chứa đúng `ClassRail`, chọn lớp thì đóng dialog.

---

- Bố cục phần hồ sơ theo **Object Page**: một header, rồi một thanh anchor dính bên dưới header, rồi các section.
- **Mỗi section là một component riêng** trong `src/sites/teacher/classes/profile/`, nhận `cls` và `facts` (`classFacts`), và có `id` để anchor nhảy tới.
- Lớp không tồn tại thì gọi `notFound()`.

### 4.1 `ClassProfileHeader`
- Breadcrumb "Quản lý lớp học / {mã lớp}".
- H1 "{mã} · {tên}", `StageTag`.
- Dòng meta: chương trình · nhóm/1-1 · hình thức · phòng/URL. Nếu là URL thì thành link mở tab mới.
- 4 ô số liệu:
  - Sĩ số `enrolled/capacity`;
  - Tiến độ `done/planned` buổi;
  - Chuyên cần `attendanceRate` dạng %, ẩn khi `null`;
  - Việc cần làm = số mục checklist chưa xong.
- Thao tác: "Điểm danh hôm nay" (chỉ hiện khi `todaySessions.length > 0`, nhảy tới §4.3), "Sửa lớp" (mở dialog cũ, điền sẵn dữ liệu).

### 4.2 `ClassLifecycle` — section "Vòng đời"
- Thanh bước ngang gồm 6 giai đoạn. Giai đoạn đã qua có dấu check, giai đoạn hiện tại có `aria-current="step"`, giai đoạn sau để xám. Trên mobile thanh bước chuyển thành dọc.
- Dưới thanh bước là **checklist** của giai đoạn hiện tại (`stageChecklist`), trình bày theo GOV.UK task list:
  - `done === true`: "Xong" (tag xanh lá + icon `Check`);
  - `done === false`: "Chưa xong" (tag vàng + icon `CircleAlert`);
  - `done === null`: "Tự đánh dấu", là checkbox giáo viên tự tick. Chỉ lưu trong state, ghi chú "Chưa lưu vào hệ thống" để giáo viên biết. Đây là bản đề xuất, chờ D-58.
- Nút chuyển giai đoạn tiếp theo, chỉ cho các chuyển đổi thật trong DB:
  - PLANNED → OPEN: "Mở tuyển sinh";
  - OPEN → RUNNING: "Bắt đầu lớp";
  - RUNNING → FINISHED: "Kết thúc lớp";
  - bất kỳ → CANCELLED: "Hủy lớp", nút nguy hiểm, có `ConfirmDialog`.
- Nút chuyển giai đoạn luôn bấm được, kể cả khi checklist chưa xong. Khi checklist còn mục chưa xong thì hiện cảnh báo "Còn {n} việc chưa xong" trong `ConfirmDialog`.
- "Sắp khai giảng" và "Chuẩn bị tốt nghiệp" là giai đoạn tự tính, **không có nút**. Có một dòng giải thích:
  - "Tự chuyển khi còn ≤ 14 ngày tới khai giảng";
  - "Tự chuyển khi còn ≤ 4 buổi".
  - Lấy số từ hằng `STARTING_SOON_DAYS` và `GRADUATING_LESSONS_LEFT`, không gõ cứng.
- Chuyển giai đoạn chỉ đổi state ở client (dữ liệu mẫu) và hiện `StatusBanner`. Không gọi API.

### 4.3 `ClassAttendanceSection` — section "Điểm danh"
- Phần trên: `AttendanceBoard classId={cls.id}` cho buổi hôm nay. Nếu không có buổi thì hiện EmptyState ngắn kèm buổi kế tiếp (`nextSession`).
- Phần dưới: lịch sử các buổi đã có điểm danh. Mỗi buổi một dòng: ngày · số có mặt / trễ / vắng / có phép, đếm từ `MOCK_ATTENDANCE_BY_SESSION`.

### 4.4 `ClassScheduleSection` — section "Lịch học"
Danh sách `facts.sessions`: ngày, giờ, bài, trạng thái buổi (Đã dạy / Sắp tới / Hủy / Dời), buổi bù (`makeupForSessionId`).

### 4.5 `ClassRosterSection` — section "Học viên"
- Bảng `facts.students`: họ tên, trạng thái tài khoản, số buổi đã dùng/tổng, phụ huynh, lần hoạt động gần nhất.
- Học viên còn ≤ 4 buổi được đánh dấu "Sắp hết buổi". Dùng tag trạng thái, không chỉ dùng màu.

### 4.6 `ClassCurriculumSection` — section "Chương trình học"
- Các unit của khóa học thuộc chương trình của lớp, lấy từ `MOCK_COURSES` (lọc theo `program`).
- Unit `SUMMIT_EXAM` gắn nhãn "Kiểm tra cuối khóa". Ở giai đoạn Chuẩn bị tốt nghiệp, unit này được làm nổi.
- **Không** đoán unit hiện tại từ số buổi, vì không có dữ liệu ánh xạ buổi → unit.

### 4.7 `ClassWorkSection` — section "Bài tập & chấm bài"
Số bài chờ chấm (`pendingGrading`) và danh sách bài nộp của lớp, lọc `MOCK_SUBMISSIONS` theo mã lớp. Kèm link "Mở trang chấm bài" → `/studio/grading`.

### 4.8 `ClassTuitionSection` — section "Học phí"
Các khoản `MOCK_OBLIGATIONS` của lớp: học viên, số tiền, trạng thái (Đã đóng / Đóng một phần / Chưa đóng). Kèm link → `/studio/tuition`.

### 4.9 `ClassParentsSection` — section "Phụ huynh"
- Phụ huynh của các học viên trong lớp: `MOCK_GUARDIANS`, ghép theo `studentName`.
- Nút "Gửi thông báo cho lớp" → `/studio/notifications`.

**Thứ tự anchor:** Vòng đời · Điểm danh · Lịch học · Học viên · Chương trình · Bài tập · Học phí · Phụ huynh.
- Giai đoạn Dự kiến và Tuyển sinh chưa có buổi học: ẩn section "Điểm danh" và anchor của nó.
- Section nào không có dữ liệu thì hiện một dòng "Chưa có …", không ẩn cả section, trừ trường hợp vừa nêu.

## 5. Component dùng chung

- **`StageTag`:** nhãn giai đoạn gồm chữ, icon lucide 14px và màu từ token `--color-status-*`, theo Carbon: không chỉ dựa vào màu.

  | Giai đoạn | Token | Icon |
  |---|---|---|
  | Dự kiến | `info` | `CalendarClock` |
  | Đang tuyển sinh | `info` | `UserPlus` |
  | Sắp khai giảng | `warning` | `Hourglass` |
  | Đang học | `success` | `BookOpen` |
  | Chuẩn bị tốt nghiệp | `warning` | `GraduationCap` |
  | Đã kết thúc | trung tính | `CircleCheck` |
  | Đã hủy | `error` | `CircleX` |

  Tag viết thường, không uppercase (GOV.UK 2023).
- **Nút điểm danh:** giữ 4 màu đã làm (xanh lá / vàng / đỏ / xanh dương). Thêm icon 16px theo Carbon: `Check`, `Clock`, `X`, `FileCheck`.

## 6. Dữ liệu — Claude đã viết, Anti không sửa

- **`src/sites/teacher/classes/classModel.ts`** (test `classModel.test.ts` 4/4 pass):
  - `lifecycleStage(cls, today)`, `lessonsLeft`;
  - `STAGE_ORDER`, `STAGE_LABEL`, `STARTING_SOON_DAYS`, `GRADUATING_LESSONS_LEFT`, `MIN_GROUP_SIZE`;
  - `classCodeOf`, `classFacts(cls, data, today)`, `stageChecklist(stage, cls, facts)`.
  - "Hôm nay" luôn là `SAMPLE_TODAY` (2026-12-08). Không dùng `new Date()`, vì dữ liệu mẫu cần cố định.
- **`src/sites/teacher/mock.ts`:**
  - `StudioClass` có thêm `startsOn?`, `sessionsPlanned?`, `sessionsDone?`;
  - thêm 3 lớp mẫu: `cls-05` dự kiến, `cls-06` đã kết thúc, `cls-07` đang tuyển sinh.
  - Như vậy mỗi giai đoạn có ít nhất một lớp, có test kiểm.

Cần thêm dữ liệu thì nhắn Claude.

## 7. Câu hỏi cho owner (D-58)

Anti không cần chờ: làm theo giả định trong cột "Chưa có thì".

| # | Câu hỏi | Chưa có thì |
|---|---|---|
| Q1 | Lớp được coi là "sắp khai giảng" khi còn bao nhiêu ngày? | 14 ngày |
| Q2 | "Chuẩn bị tốt nghiệp" bắt đầu khi còn bao nhiêu buổi, hay khi tới unit kiểm tra cuối khóa? | Còn ≤ 4 buổi |
| Q3 | Tốt nghiệp gồm những việc gì: kiểm tra cuối khóa, nhận xét cuối khóa gửi phụ huynh, giấy hoàn thành, tư vấn lớp tiếp theo? | 4 mục ở §4.2, đánh dấu "Tự đánh dấu" |
| Q4 | Lớp nhóm cần tối thiểu bao nhiêu học viên mới mở? Phiếu ghi 5–10, `DATA_MODEL` đang để 2. | 2 |

## 8. Allowed files

**Tạo mới:**
- `src/app/(teacher)/studio/classes/(detail)/layout.tsx` và `src/app/(teacher)/studio/classes/(detail)/[classId]/page.tsx`;
- trong `src/sites/teacher/classes/`: `ClassManagementView.tsx`, `ClassTilesView.tsx`, `ClassTile.tsx`, `ClassAvatar.tsx`, `ClassRail.tsx`, `ClassRailItem.tsx`, `TodayTab.tsx`, `LifecycleBoard.tsx`, `ClassStageCard.tsx`, `ClassListTab.tsx`, `StageTag.tsx`, `AttendanceBoard.tsx`, `ClassProfileView.tsx`, `profile/*.tsx`, `classes.module.css`, cùng file test cho logic mới, nếu có.

**Sửa:**
- `src/app/(teacher)/studio/classes/page.tsx` và `src/app/(teacher)/studio/attendance/page.tsx` (thành redirect);
- `src/sites/teacher/Shell.tsx`: chỉ mục menu;
- `src/sites/teacher/views/DashboardView.tsx`: chỉ 3 link;
- `src/sites/teacher/views/ClassesView.tsx` và `QuickAttendanceBoard.tsx`: chuyển nội dung sang file mới. Xóa hai file này khi không còn ai import, kèm grep chứng minh trong tin `done`;
- `src/sites/teacher/studio.module.css`: chỉ khi cần dùng lại class cũ;
- `src/shared/i18n/en/teacher.ts`: thêm block `// T-084`, không trùng key;
- `src/shared/i18n/i18n.test.ts`: thêm file mới vào SCOPE.

**Không sửa:** `classModel.ts`, `classModel.test.ts`, `mock.ts`.

Không thêm dependency. Mỗi file dưới khoảng 250 dòng.

## 9. Skill bắt buộc

Theo thứ tự. Ghi lại trong tin `done`.

1. `impeccable`: chạy `context` với `--target src/sites/teacher/classes`, chế độ **Operate**, đọc `craft-floor.md` trước khi sửa UI.
2. `better-layout`: header và thanh anchor dính, bảng kanban 6 cột, mobile xếp dọc.
3. `better-accessibility`: tab, anchor, thanh bước `aria-current="step"`, `<meter>`, checklist, focus sau khi chuyển giai đoạn.
4. `better-typography`: `tabular-nums` cho sĩ số, tiến độ, tiền, ngày.
5. `unslop` (polish): giữ khung yên tĩnh, màu chỉ dùng cho trạng thái.
6. `playwright` + `verification-before-completion`.

## 10. Nghiệm thu

1. `/studio/classes` mở sẵn view "Ô lớp": các ô vuông bằng nhau, đủ 7 lớp mẫu, ô cuối là "+ Tạo lớp mới". Bấm bất kỳ chỗ nào trên ô thì tới `/studio/classes/{id}`. Tìm "IELTS" thì còn 3 ô và `aria-live` báo "3 lớp".
1b. Ở 1440px, `/studio/classes/cls-01` có cột trái 300px gồm danh sách lớp chia nhóm theo giai đoạn, dòng KIDS-02 có `aria-current="page"`. Bấm dòng THCS-7A thì khung phải đổi, URL thành `/studio/classes/cls-02`. Cột trái giữ vị trí cuộn và ô tìm (kiểm bằng Playwright: gõ tìm, đổi lớp, ô tìm vẫn còn chữ). Phím `↓`/`↑` chuyển focus giữa các dòng.
1c. Ở 390px, cột trái ẩn. Nút "Đổi lớp" mở dialog danh sách, chọn lớp thì dialog đóng và hồ sơ đổi.
1d. Mở `/studio/attendance` thì về `/studio/classes?view=today`. Menu không còn mục "Điểm danh nhanh".
2. Tab "Hôm nay" làm được mọi thứ trang Điểm danh cũ làm được: chọn buổi, 4 nút, ghi chú, lưu, banner. Ở 320px nút ≥ 44×44 và không cuộn ngang.
3. Tab "Vòng đời lớp" có 6 cột, mỗi cột ≥ 1 lớp (dữ liệu mẫu). `THCS-7A` nằm ở "Chuẩn bị tốt nghiệp" (còn 3 buổi), `IELTS-65` ở "Sắp khai giảng", `IELTS-70` ở "Đang tuyển sinh".
4. Tab "Danh sách" giữ bộ lọc, sắp xếp và dialog tạo lớp. Không còn chuỗi nào trong: `R-S05`, `S01`, `S02`, `listed_publicly`, `ONE_ON_ONE`, `RUNNING`, `OPEN`, `OFFLINE`, `HYBRID`. Grep trên chữ hiển thị của các file mới phải rỗng; tên biến và giá trị enum trong code thì được phép.
5. `/studio/classes/cls-01` có header, thanh anchor dính, đủ 8 section theo thứ tự §4. Bấm anchor nhảy đúng section, anchor đang xem được làm nổi.
6. Checklist hiện đúng `stageChecklist`. Mục `done === null` là checkbox kèm chú thích "Chưa lưu vào hệ thống".
7. "Kết thúc lớp" khi checklist chưa xong thì `ConfirmDialog` báo số việc còn lại. Xác nhận thì giai đoạn đổi, kèm banner.
8. `/studio/classes/khong-co` trả về 404.
9. axe 0 vi phạm, không tràn ngang, không lỗi console. Kiểm ở 1440 và 390, sáng và tối, VI và EN.
10. `npm test`, `npx tsc --noEmit -p .`, `npx eslint src` sạch.

**Bằng chứng trong tin `done`:** lệnh đã chạy kèm kết quả thật, ảnh chụp ở `E:\AI\Workspace\pw-tools\shots\T-084\`, skill đã dùng, grep xóa file cũ.
