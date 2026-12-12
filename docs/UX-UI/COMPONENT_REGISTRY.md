# COMPONENT_REGISTRY (TOÀN HỆ THỐNG V4.1) — MS. MINH THƯ

- **Task:** T-020 · **Mã yêu cầu:** V4.1 §08, E10 · **Reviewer:** Codex (a11y)
- **Nguồn chuẩn:** `INFORMATION_ARCHITECTURE.md` §3.3, §4, §6; `DESIGN_SYSTEM.md` (`tokens.json`); `S01_LANDING/*`; `S02_HOMEPAGE/*`.
- **Quy tắc phân tách mã nguồn:**
  - Component dùng chung đặt tại `src/shared/**` (KHÔNG được import `gsap`, `ScrollTrigger`, `MorphSVGPlugin`, `MotionPathPlugin` hay entry của `src/sites/landing/**`).
  - Component hiệu ứng Landing đặt riêng tại `src/sites/landing/**`.

---

## 1. Component dùng chung (`src/shared/components/**`)

| ID | Component | Vị trí đề xuất | Site dùng | Mô tả & Quy tắc A11y / Token |
|---|---|---|---|---|
| `CMP-01` | `Button` | `src/shared/components/ui/Button.tsx` | Tất cả 5 site | Biến thể `primary` (`#A64268` chữ `#FFFFFF` 5.83:1), `secondary` (`#F9DCE7`), `ghost`. Chiều cao tối thiểu theo theme (`52px` Kids, `44px` chuẩn, `40px` Studio) |
| `CMP-02` | `Card` | `src/shared/components/ui/Card.tsx` | Tất cả 5 site | Nền `#FFFFFF` hoặc pastel; tự động ép `textBrandStrong` (`#8A2E52`) khi nền là `Lavender`/`Blush Pink` |
| `CMP-03` | `Input` / `FormField` | `src/shared/components/ui/Input.tsx` | Tất cả 5 site | Viền `#947489` (4.10:1), label cố định phía trên, lỗi `#9B1C1C` kèm icon Lucide `AlertCircle` |
| `CMP-04` | `Tabs` | `src/shared/components/ui/Tabs.tsx` | S01, S02, S04-A, S05 | Pattern ARIA `tablist`/`tab`/`tabpanel`, phím mũi tên trái/phải |
| `CMP-05` | `Dialog` | `src/shared/components/ui/Dialog.tsx` | S02, S03, S04, S05 | Focus trap, đóng bằng `Escape`, trả focus về nút mở |
| `CMP-06` | `StatusBanner` | `src/shared/components/ui/StatusBanner.tsx` | Tất cả 5 site | 4 trạng thái (`success`, `warning`, `error`, `info`) từ `tokens.json` kèm icon Lucide (`CheckCircle2`, `AlertTriangle`, `XCircle`, `Info`) |
| `CMP-07` | `DataTable` | `src/shared/components/ui/DataTable.tsx` | S02, S04-B, S05 | Hàng cao ≥ `44px`, hỗ trợ cuộn ngang + card fallback trên mobile |
| `CMP-08` | `EmptyState` & `Skeleton` | `src/shared/components/ui/Feedback.tsx` | Tất cả 5 site | `EmptyState` dùng Mimi/Coco `DRAFT` + 1 câu + 1 CTA; `Skeleton` giữ đúng kích thước tránh CLS |
| `CMP-09` | `AdmissionForm` | `src/shared/components/admissions/AdmissionForm.tsx` | S01 (`LS-13`), S02 (`R-S02-10..13`) | **Một component duy nhất** cho cả S01 và S02; truyền `source_site` + `source_section` |
| `CMP-10` | `ProgramCard` | `src/shared/components/catalog/ProgramCard.tsx` | S01 (`LS-06`), S02 (`HS-02`, `/programs`) | Đọc `MOD-05`, link sang `/programs/[program]` |
| `CMP-11` | `MascotFigure` | `src/shared/components/brand/MascotFigure.tsx` | S01, S02, S04-A/B | Hiển thị 6 mascot (`DRAFT` tới D-18), hỗ trợ `alt` hoặc `aria-hidden`, tĩnh khi `reduced-motion` hoặc trong Exam Center |
| `CMP-12` | `SkipLink` & `FocusGuard` | `src/shared/components/a11y/SkipLink.tsx` | Tất cả 5 site | Link "Bỏ qua tới nội dung" ở đầu DOM mỗi layout |
| `CMP-13` | `ConfirmDialog` | `src/shared/components/ui/ConfirmDialog.tsx` | S04-A, S05 | Mở rộng `CMP-05` cho thao tác nhạy cảm (nộp bài, cấp/khóa tài khoản, `EnrollmentOffer`, xác nhận thanh toán, xuất bản, khôi phục dữ liệu) |
| `CMP-14` | `MediaPlayer` | `src/shared/components/media/MediaPlayer.tsx` | S04-A, S05 | Phát audio/video qua URL ký ngắn hạn (`app.media_url`), điều khiển bàn phím, tự làm mới khi URL hết hạn |
| `CMP-15` | `FileUploadBox` | `src/shared/components/media/FileUploadBox.tsx` | S04-A, S05 | Tải ảnh/tệp/Excel, báo lỗi dung lượng/định dạng rõ ràng, giữ danh sách tệp khi thử lại |
| `CMP-16` | `AudioRecorder` | `src/shared/components/media/AudioRecorder.tsx` | S04-A | Ghi âm trực tiếp + fallback tải tệp âm thanh; tắt nhấp nháy khi `reduced-motion` |
| `CMP-17` | `MessageThread` | `src/shared/components/comms/MessageThread.tsx` | S04-A, S04-B, S05 | Khung trao đổi 1–1 theo `message_threads` / `messages` (`sender_mode`) |
| `CMP-18` | `ScheduleListView` | `src/shared/components/schedule/ScheduleListView.tsx` | S04-A, S04-B, S05 | Hiển thị lịch học/kiểm tra (`parentReadOnly` ẩn `meeting_url` ở S04-B) |
| `CMP-19` | `ChildSelector` | `src/shared/components/parent/ChildSelector.tsx` | S04-B (chờ D-09) | Bộ chọn con cho phụ huynh có nhiều con (ẩn/chỉ đọc ở MVP theo A-09) |
| `CMP-20` | `ReorderControls` | `src/shared/components/ui/ReorderControls.tsx` | S04-A, S05 | Sắp xếp thứ tự bằng kéo thả + nút Lên/Xuống bằng bàn phím (WCAG 2.5.7) |

---

## 2. Component riêng theo site (`src/sites/**`)

| Site | Thư mục | Mã & Component đặc trưng | Ràng buộc |
|---|---|---|---|
| **S01 Landing** | `src/sites/landing/` | `LandingPreloader`, `LandingHero`, `LandingMotionController`, `AdventureMapPreview`, `LandingMiniPlayground`, `LandingFooter` | Chỉ đây mới được import `gsap` / `ScrollTrigger`; kiểm tra `prefers-reduced-motion` trước khi tải |
| **S02 Homepage** | `src/sites/homepage/` | `HomepageHeader`, `HomepageFooter`, `ClassScheduleTable`, `TuitionSummary`, `TokenPaymentView` | Link sang `/welcome` đặt `prefetch={false}`; `TokenPaymentView` không nhúng script bên thứ 3 |
| **S03 Account Center** | `src/sites/account/` | `CMP-S03-01` `LoginForm`, `CMP-S03-02` `ActivateAccountForm`, `CMP-S03-03` `ForgotPasswordForm`, `CMP-S03-04` `ResetPasswordForm`, `CMP-S03-05` `ModeSelector`, `CMP-S03-06` `ParentVerifyForm`, `CMP-S03-07` `AccountProfileView`, `CMP-S03-08` `SessionList` | Không có form tự đăng ký; `ParentVerifyForm` khóa 15p sau 5 lần sai; WCAG 3.3.8 |
| **S04-A Student** | `src/sites/student/` | `CMP-S04A-01` `StudentShell`, `CMP-S04A-02` `AdventureClimbMap`, `CMP-S04A-03` `AdventureStationNode`, `CMP-S04A-04` `AdventureStationPanel`, `CMP-S04A-05` `AdventureProgressCard`, `CMP-S04A-06` `SelfPracticeCallout`, `CMP-S04A-07` `FlashcardDeck`, `CMP-S04A-08` `MiniGameRunner`, `CMP-S04A-09` `ExamRoom`, `CMP-S04A-10` `ExamTimer`, `CMP-S04A-11` `RewardBadgeGrid` | `ExamRoom` tắt animation, đồng hồ theo `attempts.deadline_at`, bản lưu tạm gắn `attempt_id` |
| **S04-B Parent** | `src/sites/parent/` | `CMP-S04B-01` `ParentShell`, `CMP-S04B-02` `ParentSummaryCards`, `CMP-S04B-03` `ProgressChart`, `CMP-S04B-04` `AbsenceRequestForm` (V1.5) | Tuyệt đối không có nút nộp bài / làm bài thi / sửa điểm (`BR-ACC-008`), không `meeting_url` |
| **S05 Teacher Studio** | `src/sites/teacher/` | `CMP-S05-01` `StudioShell`, `CMP-S05-02` `QuickAttendanceBoard`, `CMP-S05-03` `StudentPreviewDialog`, `CMP-S05-04` `CourseVersionTree`, `CMP-S05-05` `LessonBuilder`, `CMP-S05-06` `QuestionEditor`, `CMP-S05-07` `ExerciseBuilder`, `CMP-S05-08` `ExamBuilder`, `CMP-S05-09` `FlashcardBuilder`, `CMP-S05-10` `GameBuilder`, `CMP-S05-11` `GradingWorkspace`, `CMP-S05-12` `MediaPickerDialog`, `CMP-S05-13` `AuditLogTable` | Draft Mode preview cho S01/S02; `QuickAttendanceBoard` tối ưu 1 chạm trên mobile |
