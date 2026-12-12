# RESPONSIVE_MATRIX (TOÀN HỆ THỐNG V4.1) — MS. MINH THƯ

- **Task:** T-020 · **Mã yêu cầu:** V4.1 §08, E10 · **Reviewer:** Codex (a11y)
- **Breakpoints chuẩn (`docs/03-brand/tokens.json`):** `xs: 320px`, `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1440px`.

## 1. Lưới, Container & Vùng chạm theo Breakpoint

| Breakpoint | Phạm vi | Cột lưới | Gutter | Vùng chạm tối thiểu | Quy tắc chống tràn ngang (`overflow-x`) |
|---|---|---|---|---|---|
| `xs`–`sm` | `320px – 767px` | 4 cột | `16px` | `44×44px` (`52px` Kids World) | Mọi container `min-w-0`, ảnh `max-w-full h-auto`, bảng bọc `overflow-x-auto` |
| `md` | `768px – 1023px` | 8 cột | `20px` | `44×44px` | Sidebar thu gọn thành drawer/bottom-bar |
| `lg`–`2xl` | `1024px – 1440px+` | 12 cột | `24px` | `40×40px` Studio, `44×44px` khác | `max-width: 1280px` căn giữa cho S01/S02; Studio dùng full-width tối đa `1440px` |

---

## 2. Hành vi Responsive theo từng Site

| Site | Mobile (`320px–767px`) | Tablet (`768px–1023px`) | Desktop (`1024px–1440px`) |
|---|---|---|---|
| **S01 Landing** (`/welcome`) | `LS-02` xếp dọc (h1 + 2 nút lối tắt nằm gọn màn đầu); `LS-05` 2 cột; `LS-09` timeline dọc; giảm parallax/floating | `LS-06/10/11` 2 cột; `LS-07` tab ngang | `LS-02` 2 cột; `LS-05` 3–6 cột; `LS-06/10/11` 3 cột; `LS-09` SVG path ngang |
| **S02 Homepage** (`/`…`/contact`) | `HomepageHeader` dùng hamburger drawer; `HS-02/03` xếp 1 cột; bảng lịch chuyển dạng card tóm tắt | 2 cột cho `ProgramCard` & `BlogCard`; bảng lịch cuộn ngang | Nav ngang 6 mục; `HS-02` 3 cột; `TPL-DETAIL` 2 cột (`8/4`); `HomepageFooter` 4 cột |
| **S03 Account Center** (`/auth/*`) | Card căn giữa `width: 100%`, padding `16px`, bàn phím số cho ô PIN | Card `max-width: 440px` căn giữa | Card `max-width: 440px` căn giữa trên nền `#FFF2F6` |
| **S04-A Student Mode** (`/learn/student/*`) | Bottom navigation 4–5 mục chính + nút "Thêm"; `AdventureClimbMap` (`<= 480px`) chuyển sang bản đồ dọc kèm đỉnh núi thu nhỏ, nút trạm `52×52px` chống chồng nhãn; Flashcard full-width; `ExamRoom` cố định đồng hồ trên cùng | Sidebar thu gọn icon + label; 2 cột dashboard | Sidebar trái cố định `240px`; nội dung 12 cột; biến thể `kidsWorld` giữ nút `52px`; `AdventureClimbMap` SVG `700px` + aside `320px` |
| **S04-B Parent Mode** (`/learn/parent/*`) | 4 thẻ chỉ số xếp 2×2 hoặc 1 cột; bảng điểm danh/học phí cuộn ngang có cột cố định | 2×2 thẻ chỉ số; biểu đồ co giãn theo khung | 4 thẻ chỉ số 1 hàng; báo cáo & tin nhắn dễ đọc (`16px` body) |
| **S05 Teacher Studio** (`/studio/*`) | Drawer điều hướng; bảng chuyển sang danh sách tóm tắt hoặc cuộn ngang; `QuickAttendanceBoard` (`320px–480px`) mỗi học sinh 1 thẻ gọn với 4 nút chạm `>= 44×44px` | Sidebar thu gọn `64px` (mở rộng khi cần) | Sidebar `240px`, bảng mật độ Studio (`40px` controls), CMS editor 2 cột (cấu hình + danh sách phần) |
