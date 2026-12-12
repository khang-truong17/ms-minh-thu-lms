# USER FLOWS CHÍNH (V4.1) — MS. MINH THƯ

- **Task:** T-004 · **Mã yêu cầu:** V4.1 §06–§10, ADR-003, ADR-007, BR-ACC-002..010, BR-PRO-001..005
- **Nguồn route chuẩn:** [`docs/05-architecture/INFORMATION_ARCHITECTURE.md`](../05-architecture/INFORMATION_ARCHITECTURE.md) §4.

---

## 1. Luồng điều hướng chéo site (V4.1 §06)

### 1.1. Khách mới: Landing → Homepage → Tuyển sinh
1. Khách bấm liên kết quảng cáo/QR/mạng xã hội vào **S01 Landing** (`/welcome`, `R-S01-01`).
2. Khách xem câu chuyện thương hiệu (`LS-02…LS-12`) hoặc bấm lối tắt **"Vào trang chính"** tại `LS-02` / `LS-14` để chuyển sang **S02 Homepage** (`/`, `R-S02-01`).
3. Tại `LS-13` (Landing) hoặc các trang `/programs/*` (`R-S02-03/04`), `/classes/*` (`R-S02-05..07`), `/admissions` (`R-S02-09`), khách điền form tư vấn/học thử/kiểm tra đầu vào/đăng ký học (`R-S02-10..13`) — mọi form đều dùng **cùng một component & API tuyển sinh** (`source_site: S01 | S02`).

### 1.2. Người dùng cũ: Vào thẳng `/` hoặc `/auth/login` (không qua Landing)
1. Học viên, phụ huynh hoặc cô Thư truy cập trực tiếp **S02 Homepage** (`/`, `R-S02-01`) hoặc **S03 Account Center** (`/auth/login`, `R-S03-01`).
2. **Không bao giờ tự động chuyển hướng `/` → `/welcome`**.
3. Nếu đã có phiên đăng nhập, `/` hiển thị nút **"Vào lớp học"** trỏ thẳng tới `/learn/student` (`R-S04A-01`), `/learn/parent` (`R-S04B-01`) hoặc `/studio` (`R-S05-01`). Nếu chưa đăng nhập, bấm **"Đăng nhập"** ở header S02 để vào `/auth/login` (`R-S03-01`) và đi thẳng vào lớp.

---

## 2. Luồng Tuyển sinh → Thanh toán token → Cấp tài khoản (ADR-003)

```mermaid
flowchart TD
  A["Khách gửi form ở S01 (LS-13) hoặc S02 (R-S02-10..13)"] --> B["Lưu admission_requests (source_site = S01|S02, status: NEW)"]
  B --> C["Cô Thư xử lý tại S05 /studio/admissions (R-S05-02)"]
  C --> D{"Duyệt & xếp lớp?"}
  D -- "Từ chối / Đóng" --> E["Chuyển CLOSED (close_reason) & phản hồi liên hệ"]
  D -- "Duyệt" --> F["Tạo enrollment_offers (APPROVED) + tuition_obligations + tok:pay"]
  F --> G["Gửi link thanh toán riêng: /admissions/payment/[token] (R-S02-14)"]
  G --> H["Phụ huynh mở link (hiển thị tối thiểu, Cache-Control: no-store) & thanh toán"]
  H --> I["Ghi nhận payment_transactions (UNIQUE provider, environment, merchant_account, provider_txn_id)"]
  I --> J{"Xác minh thanh toán phía máy chủ (BR-PRO-001)?"}
  J -- "Chưa khớp / Thiếu-Thừa (D-11)" --> K["Vào hàng REVIEW cô Thư tại /studio/tuition (R-S05-13)"]
  K --> J
  J -- "VERIFIED (Webhook chữ ký hợp lệ hoặc cô Thư xác nhận)" --> L{"provisioning_jobs (DATA_MODEL §5.6)"}
  L -- "Job đã SUCCEEDED" --> L0["Giữ SUCCEEDED, trả kết quả cũ (không lỗi)"]
  L -- "Thiếu (a) offer APPROVED" --> K2["NEEDS_REVIEW / OFFER_NOT_APPROVED"]
  L -- "Thiếu (b) hoặc (c) thanh toán" --> K3["NEEDS_REVIEW / PAYMENT_NOT_QUALIFIED (khi thanh toán lại hợp lệ → tự về PENDING)"]
  L -- "Đủ (a)(b)(c) & chưa SUCCEEDED" --> M{"students.account_id đã có?"}
  M -- "Đã có & ACTIVE" --> N["Dùng lại user_accounts cũ + tạo enrollments (ACTIVE)"]
  M -- "Đã có nhưng DEACTIVATED" --> K4["Chuyển NEEDS_REVIEW để cô Thư xử lý, không tự mở"]
  M -- "Chưa có" --> O["Tạo students + user_accounts (PENDING_ACTIVATION) + enrollments + tok:activate (72h, 1 lần)"]
  O --> P["Học sinh mở /auth/activate (R-S03-02) → đặt mật khẩu → /auth/login (R-S03-01)"]
```

- **Quy tắc `provisioning_jobs` (DATA_MODEL §5.6 & §5.7):**
  1. **Job đã `SUCCEEDED`:** giữ nguyên `SUCCEEDED` và trả kết quả cũ (idempotent, không coi là lỗi).
  2. **Thiếu (a) (`enrollment_offers.status = APPROVED`):** chuyển `NEEDS_REVIEW` với mã `OFFER_NOT_APPROVED`.
  3. **Thiếu (b) (`tuition_obligations` `PAID` hoặc đạt chính sách `CONFIRMED`) hoặc thiếu (c) (≥ 1 `payment_transactions` `VERIFIED`):** chuyển `NEEDS_REVIEW` với mã `PAYMENT_NOT_QUALIFIED`; khi có thanh toán lại hợp lệ, job tự chuyển về `PENDING`.
  4. **Đảo giao dịch sau khi đã tạo tài khoản:** không tự khóa, không tự xóa `user_accounts`; gửi thông báo cho cô Thư xử lý theo **D-12**.
- **Chống dò thông tin:** Bỏ hoàn toàn ô tra cứu thanh toán công khai; chỉ truy cập thanh toán qua `/admissions/payment/[token]` (`tok:pay`, `Referrer-Policy: no-referrer`, không nhúng script bên thứ ba).
- **Học thử & Kiểm tra đầu vào (`BR-PRO-003`):** `/admissions/trial` (`R-S02-11`) và `/admissions/placement-test` (`R-S02-12`) chỉ tạo `admission_requests` (`NEW`), không tạo `user_accounts`.

---

## 3. Luồng Đăng nhập & Chuyển chế độ Student / Parent (S03 → S04-A / S04-B)

```mermaid
sequenceDiagram
  actor User as Học sinh / Phụ huynh
  participant S03 as S03 Account Center (/auth/*)
  participant API as Server Auth & Session
  participant S04A as S04-A Student Mode (/learn/student/*)
  participant S04B as S04-B Parent Mode (/learn/parent/*)

  User->>S03: Đăng nhập tại /auth/login (R-S03-01)
  S03->>API: POST /auth/login
  API-->>S03: Tạo phiên auth:SA → chuyển /auth/choose-mode (R-S03-05)

  alt Chọn Student Mode
    User->>S03: Chọn "Học sinh"
    S03->>API: POST /auth/select-mode (mode=student)
    API-->>S04A: Cấp phiên Guard S → vào /learn/student (R-S04A-01)
  else Chọn Parent Mode
    User->>S03: Chọn "Phụ huynh"
    S03-->>User: Chuyển /auth/parent-verify (R-S03-06)
    User->>S03: Nhập PIN/OTP (D-08)
    S03->>API: POST /auth/verify-parent (hash + rate limit 5 lần / 15 phút)
    alt Thành công
      API-->>S04B: Tạo ParentSession (20 phút, Guard PM) → vào /learn/parent (R-S04B-01)
      Note over S04B,API: Mọi API nộp bài/thi trả 403 Forbidden (BR-ACC-008)
    else Sai >= 5 lần
      API-->>S03: Khóa tạm 15 phút & ghi AuditLog
    end
  end
```

---

## 4. Luồng Học tập của Học sinh (S04-A `/learn/student/*`)

1. **Vào lớp & Hành trình:** `/learn/student` (`R-S04A-01`) → chọn lớp `/learn/student/classes` (`R-S04A-02`) hoặc bản đồ `/learn/student/adventure` (`R-S04A-03`).
2. **Học bài & Từ vựng:** `/learn/student/lessons/[lessonId]` (`R-S04A-05`) → ôn Flashcard tại `/learn/student/vocabulary` (`R-S04A-09`) hoặc chơi 4 mẫu game tại `/learn/student/games` (`R-S04A-10`).
3. **Nộp bài tập:** `/learn/student/homework/[assignmentId]` (`R-S04A-07`) → nộp ảnh, tệp, văn bản hoặc ghi âm (kiểm tra Guard `S` ở máy chủ).
4. **Kiểm tra & IELTS:** `/learn/student/exams/[examId]` (`R-S04A-12`) → đồng hồ ở máy chủ, tắt animation ở biến thể IELTS → xem kết quả ở `/learn/student/progress` (`R-S04A-13`) và sao/huy hiệu ở `/learn/student/rewards` (`R-S04A-14`, không phạt streak).

---

## 5. Luồng Phụ huynh & Cô Thư (S04-B & S05)

- **Phụ huynh (`/learn/parent/*`):** Đăng nhập qua `R-S03-06` → xem tổng quan (`R-S04B-01`), điểm danh (`R-S04B-03`), bài tập chỉ xem (`R-S04B-04`), kết quả (`R-S04B-05`), báo cáo (`R-S04B-07`), học phí (`R-S04B-08`, mở link `/admissions/payment/[token]`), và nhắn tin cho cô Thư (`R-S04B-09`).
- **Cô Thư (`/studio/*`):** Điều hành hằng ngày tại `/studio` (`R-S05-01`) → duyệt tuyển sinh (`R-S05-02`), xác nhận học phí (`R-S05-13`), soạn bài/đề (`R-S05-07..10`), chấm điểm (`R-S05-11`), và quản lý nội dung Landing/Homepage qua `/studio/cms/landing` (`R-S05-CMS-01`), `/studio/cms/homepage` (`R-S05-CMS-02`), `/studio/cms/library` (`R-S05-CMS-03`), `/studio/media` (`R-S05-CMS-04`) kèm chế độ xem trước Draft Mode.
