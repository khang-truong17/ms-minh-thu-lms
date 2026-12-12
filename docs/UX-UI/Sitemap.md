# SITEMAP 5 SITE (V4.1) — MS. MINH THƯ

- **Task:** T-004 · **Mã yêu cầu:** V4.1 §01–§07, ADR-003, ADR-007
- **Nguồn chuẩn route (Single Source of Truth):** [`docs/05-architecture/INFORMATION_ARCHITECTURE.md`](../05-architecture/INFORMATION_ARCHITECTURE.md) (§4 `ROUTE_REGISTRY + PAGE_REGISTRY`).
- **Quy tắc:** Tài liệu này chỉ mô tả sơ đồ 5 site và nhóm route theo ID (`R-Sxx-yy`), **không nhân bản bảng route thứ hai**. Khi cần thêm hoặc đổi route, gửi `question` để cập nhật `INFORMATION_ARCHITECTURE.md`.

---

## 1. Sơ đồ kiến trúc 5 site & Ranh giới điều hướng

```mermaid
flowchart TB
  User["Người truy cập"]

  subgraph Public["Không gian công khai (Layout & Nav độc lập)"]
    S01["S01 · Landing Page<br/>/welcome (R-S01-01)<br/>Layout riêng, GSAP/ScrollTrigger"]
    S02["S02 · Homepage & Portal<br/>/ (R-S02-01..23)<br/>Header + Nav + Footer đầy đủ"]
  end

  S03["S03 · Account Center<br/>/auth/* (R-S03-01..08)<br/>Layout tối giản, không tự đăng ký"]

  subgraph S04["S04 · Student Account (2 chế độ độc lập phía máy chủ)"]
    S04A["S04-A · Student Mode<br/>/learn/student/* (R-S04A-01..17)<br/>Guard: S"]
    S04B["S04-B · Parent Mode<br/>/learn/parent/* (R-S04B-01..10)<br/>Guard: PM (chỉ đọc trừ nhắn tin)"]
  end

  S05["S05 · Teacher Studio<br/>/studio/* (R-S05-01..17, R-S05-CMS-01..04)<br/>Guard: TA (cô Thư)"]

  User -->|Quảng cáo / QR / link khám phá| S01
  User -->|Truy cập trực tiếp / SEO| S02
  S01 -->|Lối tắt đầu trang LS-02 hoặc LS-14| S02
  S01 -->|LS-02 / LS-13| S03
  S02 -->|HS-10| S01
  S02 -->|Đăng nhập| S03
  S03 -->|Guard S| S04A
  S03 -->|Guard PM via /auth/parent-verify| S04B
  S03 -->|Guard TA| S05
  S05 -->|CMS Draft Mode Preview| S01
  S05 -->|CMS Draft Mode Preview| S02
```

---

## 2. Cấu trúc phân nhóm theo Route ID (tham chiếu IA §4)

### S01 · Landing Page (`/welcome`)
- **Route ID:** `R-S01-01` (`pub`, 15 phần `LS-01…LS-15`).
- Không dùng header cố định kiểu portal; luôn có lối tắt tới `/` (`R-S02-01`) và `/auth/login` (`R-S03-01`) ngay tại `LS-02`.

### S02 · Homepage (`/`)
- **Trang thông tin & điều hướng chính:** `R-S02-01` (`/`), `R-S02-02` (`/about`), `R-S02-03` (`/programs`), `R-S02-04` (`/programs/[program]`), `R-S02-05` (`/classes`), `R-S02-06` (`/classes/schedule`), `R-S02-07` (`/classes/[classSlug]`), `R-S02-08` (`/tuition`).
- **Nhóm tuyển sinh & thanh toán token:** `R-S02-09` (`/admissions`), `R-S02-10` (`/admissions/consultation`), `R-S02-11` (`/admissions/trial`), `R-S02-12` (`/admissions/placement-test`), `R-S02-13` (`/admissions/enroll`), `R-S02-14` (`/admissions/payment/[token]`, guard `tok:pay`).
- **Nhóm học thử, nội dung & pháp lý:** `R-S02-15` (`/preview`, chờ D-33), `R-S02-16` (`/blog`), `R-S02-17` (`/blog/[slug]`), `R-S02-18` (`/achievements`), `R-S02-19` (`/gallery`), `R-S02-20` (`/faq`), `R-S02-21` (`/contact`), `R-S02-22` (`/legal/privacy`), `R-S02-23` (`/legal/terms`).

### S03 · Account Center (`/auth/*`)
- **Xác thực & Kích hoạt:** `R-S03-01` (`/auth/login`), `R-S03-02` (`/auth/activate`, `tok:activate`), `R-S03-03` (`/auth/forgot-password`), `R-S03-04` (`/auth/reset-password`, `tok:reset`).
- **Chuyển chế độ & Quản lý tài khoản:** `R-S03-05` (`/auth/choose-mode`, `auth:SA`), `R-S03-06` (`/auth/parent-verify`, `auth:SA`), `R-S03-07` (`/auth/profile`, `auth`), `R-S03-08` (`/auth/sessions`, `auth`).

### S04-A · Student Mode (`/learn/student/*`, guard `S`)
- **Tổng quan & Lớp học:** `R-S04A-01` (`/learn/student`), `R-S04A-02` (`/learn/student/classes`), `R-S04A-15` (`/learn/student/schedule`).
- **Học tập, Luyện tập & Kiểm tra:** `R-S04A-03` (`/learn/student/adventure`), `R-S04A-04` (`/learn/student/lessons`), `R-S04A-05` (`/learn/student/lessons/[lessonId]`), `R-S04A-06` (`/learn/student/homework`), `R-S04A-07` (`/learn/student/homework/[assignmentId]`), `R-S04A-08` (`/learn/student/practice`), `R-S04A-09` (`/learn/student/vocabulary`), `R-S04A-10` (`/learn/student/games`), `R-S04A-11` (`/learn/student/exams`), `R-S04A-12` (`/learn/student/exams/[examId]`).
- **Tiến độ, Phần thưởng & Trao đổi:** `R-S04A-13` (`/learn/student/progress`), `R-S04A-14` (`/learn/student/rewards`), `R-S04A-16` (`/learn/student/messages`), `R-S04A-17` (`/learn/student/profile`).

### S04-B · Parent Mode (`/learn/parent/*`, guard `PM`)
- **Theo dõi học tập (chỉ đọc):** `R-S04B-01` (`/learn/parent`), `R-S04B-02` (`/learn/parent/schedule`), `R-S04B-03` (`/learn/parent/attendance`), `R-S04B-04` (`/learn/parent/homework`), `R-S04B-05` (`/learn/parent/results`), `R-S04B-06` (`/learn/parent/progress`), `R-S04B-07` (`/learn/parent/reports`).
- **Học phí & Trao đổi:** `R-S04B-08` (`/learn/parent/tuition`), `R-S04B-09` (`/learn/parent/messages`).
- **Mở rộng V1.5 (D-20a):** `R-S04B-10` (`/learn/parent/schedule-requests`).

### S05 · Teacher Studio (`/studio/*`, guard `TA`)
- **Vận hành & Giảng dạy:** `R-S05-01`…`R-S05-17` (`/studio` → `/studio/settings`).
- **Quản trị nội dung & Media (CMS V4.1):** `R-S05-CMS-01` (`/studio/cms/landing`), `R-S05-CMS-02` (`/studio/cms/homepage`), `R-S05-CMS-03` (`/studio/cms/library`), `R-S05-CMS-04` (`/studio/media`).
