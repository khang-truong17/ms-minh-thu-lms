# Mô hình miền và mô hình dữ liệu logic

- **Task:** T-007 · **Agent:** Claude (AGENT-04) · **Reviewer:** Codex · **Trạng thái:** IMPLEMENTED, chờ review
- **Nguồn:** Prompt v3.0 §13–15, §20, §22, §23, §26; ADR-003, ADR-004, ADR-005; BR-ACC-001…014; `INFORMATION_ARCHITECTURE.md` (V4.1); `Payment_Provider_Evaluation.md` (T-010); `Privacy_Consent_Design.md` (T-013); `IELTS_Assessment_Spec.md` (T-015).
- **Mức độ:** ERD khái niệm + mô hình logic (bảng, khóa, ràng buộc, máy trạng thái). Schema vật lý và migration làm ở T-011 khi stack đã chốt. Tên bảng và cột là đề xuất, viết theo PostgreSQL.

---

## 1. Quy ước

| Quy ước | Quy định |
|---|---|
| Khóa chính | `id uuid` (UUIDv7, sinh ở máy chủ) |
| Thời gian | `timestamptz`, lưu UTC; hiển thị theo `Asia/Ho_Chi_Minh` |
| Tiền | `bigint` đơn vị **đồng**, cột tên `*_vnd`, `CHECK (… >= 0)`. Không dùng `float`, `numeric` có phần thập phân hay `money` |
| Điểm | `numeric(6,2)` cho điểm thường. Band IELTS `numeric(2,1)`, `CHECK (band * 2 = floor(band * 2))` để chỉ cho phép bước 0,5 |
| Trạng thái | Cột `status` kiểu `text` + `CHECK (status IN (…))`. Chuyển trạng thái chỉ qua service của module sở hữu, theo bảng chuyển ở §5. Không dùng nhiều cờ boolean thay cho trạng thái (prompt §13) |
| Cột chung | `created_at`, `updated_at`, `created_by` (account id hoặc `system`) |
| Xóa | Không xóa cứng dữ liệu học tập, tài chính, đồng ý, nhật ký (BR-ACC-011, BR-ACC-014). Dùng trạng thái `ARCHIVED`/`CANCELLED`. Xóa theo yêu cầu quyền riêng tư làm theo T-013 (ẩn danh hóa, có nhật ký) |
| Bất biến | Ba mức, xem §1.1. Chặn bằng quyền DB (tài khoản ứng dụng không có UPDATE/DELETE trên bảng mức 1) và trigger (mức 2) |
| Đa ngôn ngữ | Nội dung giao diện qua i18n. Nội dung học liệu do cô Thư nhập: một ngôn ngữ mỗi bản ghi, có `locale` nếu cần |
| Phạm vi dữ liệu | Một giáo viên, một "trường". **Không** có cột `tenant_id` (không đa trường, prompt §04) |

### 1.1 Mức bất biến

| Mức | Bảng | Quy tắc |
|---|---|---|
| 1. Chỉ INSERT | `audit_events`, `consent_events`, `grade_revisions`, `provider_events`, `question_versions` | Không UPDATE, không DELETE |
| 1b. Cột liên kết không đổi sau khi tạo | `enrollment_offers.student_id`, `class_id`; `enrollments.student_id`, `class_id`, `offer_id`; `tuition_obligations.student_id`, `offer_id`, `enrollment_id`; `payment_intents.obligation_id`; `payment_transactions.obligation_id` (chỉ được gán một lần từ NULL, khi đối soát); `provisioning_jobs.offer_id`; `students.account_id` (chỉ gán một lần từ NULL) | Trigger `BEFORE UPDATE` từ chối mọi thay đổi cột này (trừ lần gán đầu từ NULL ở hai cột đã ghi). Muốn đổi học sinh hay lớp của offer thì hủy offer và tạo offer mới. Giao thức khóa §5.7 dựa vào quy tắc này |
| 2. Nội dung khóa sau khi xuất bản, chỉ cột vòng đời đổi được | `assessment_versions` + `assessment_items` (khóa khi `published_at` khác null); `course_versions` (nội dung con `units`, `lessons`, `activities` chỉ sửa khi version là `DRAFT`; sau đó chỉ đổi `status` sang `RETIRED`); `content_versions` (`snapshot_json` chỉ sửa khi `DRAFT`; sau đó chỉ đổi `status` `PUBLISHED → ARCHIVED`, `published_at`, `published_by`) | Trigger từ chối UPDATE cột nội dung khi bản ghi không còn `DRAFT`. Đổi trạng thái chỉ qua service của module, trong transaction |
| 3. Sửa được qua service | Các bảng còn lại | Theo máy trạng thái ở §5 và ma trận quyền T-008 |

Tiến độ xử lý của sự kiện thanh toán nằm ở bảng riêng `provider_event_processing` (§4.3), để `provider_events` giữ đúng mức 1.

## 2. 30 khái niệm của prompt §15 → thực thể

| # | Khái niệm (§15) | Thực thể / bảng | Module (IA §6) |
|---|---|---|---|
| 1 | Program | `programs` | MOD-05 |
| 2 | Curriculum | `curricula`, `curriculum_courses` | MOD-05 |
| 3 | Course | `courses`, `course_versions` | MOD-06 |
| 4 | Unit | `units` (thuộc `course_versions`) | MOD-06 |
| 5 | Lesson | `lessons` | MOD-07 |
| 6 | Activity | `activities` | MOD-07 |
| 7 | Learning Resource | `learning_resources` → `media_assets` | MOD-07 |
| 8 | Vocabulary Set | `vocabulary_sets`, `vocabulary_items` | MOD-07 |
| 9 | Question Bank | `question_banks` | MOD-08 |
| 10 | Question | `questions`, `question_versions` | MOD-08 |
| 11 | Assessment | `assessments`, `assessment_versions`, `assessment_items` | MOD-08 |
| 12 | Class | `classes` | MOD-10 |
| 13 | Session | `class_sessions` (buổi học). Phiên đăng nhập là `auth_sessions`, tên khác để không nhầm | MOD-11 |
| 14 | Student | `students` | MOD-04 |
| 15 | Enrollment | `enrollments` | MOD-03 |
| 16 | Assignment | `assignments`, `assignment_targets` | MOD-08 |
| 17 | Attempt | `attempts`, `attempt_answers` | MOD-08 |
| 18 | Submission | `submissions`, `submission_files` | MOD-13 |
| 19 | Grade | `grades`, `grade_revisions` | MOD-13 |
| 20 | Feedback | `feedback` | MOD-13 |
| 21 | Attendance | `attendance_records` | MOD-12 |
| 22 | Learning Progress | `progress_records` | MOD-14 |
| 23 | Reward | `reward_definitions`, `reward_grants` | MOD-14 |
| 24 | Tuition Obligation | `tuition_obligations` (+ `tuition_plans`) | MOD-15 |
| 25 | Payment Transaction | `payment_transactions` (+ `payment_intents`, `provider_events`) | MOD-16 |
| 26 | Admission Request | `admission_requests` | MOD-02 |
| 27 | Parent Access Relationship | `parent_access_relationships` (+ `guardians`) | MOD-01 |
| 28 | Notification | `notifications` (+ `message_threads`, `messages`) | MOD-17 |
| 29 | Report | `reports` | MOD-18 |
| 30 | Audit Event | `audit_events` | MOD-20 |

Thực thể thêm, không có trong §15 nhưng cần cho ADR-003, Parent Mode, V4.1 và T-013: `user_accounts`, `auth_sessions`, `parent_credentials`, `parent_sessions`, `one_time_tokens`, `enrollment_offers`, `provisioning_jobs`, `policy_settings`, `consent_events`, `media_assets`, các bảng CMS ở §4.9.

## 3. ERD khái niệm

```mermaid
erDiagram
  PROGRAM ||--o{ CURRICULUM : has
  CURRICULUM }o--o{ COURSE : orders
  COURSE ||--o{ COURSE_VERSION : versions
  COURSE_VERSION ||--o{ UNIT : contains
  UNIT ||--o{ LESSON : contains
  LESSON ||--o{ ACTIVITY : contains
  LESSON }o--o{ LEARNING_RESOURCE : uses
  ACTIVITY }o--o| ASSESSMENT_VERSION : "may run"
  QUESTION_BANK ||--o{ QUESTION : groups
  QUESTION ||--o{ QUESTION_VERSION : versions
  ASSESSMENT ||--o{ ASSESSMENT_VERSION : versions
  ASSESSMENT_VERSION ||--o{ ASSESSMENT_ITEM : lists
  ASSESSMENT_ITEM }o--|| QUESTION_VERSION : pins

  PROGRAM ||--o{ CLASS : runs
  CLASS }o--|| COURSE_VERSION : "teaches (pinned)"
  CLASS ||--o{ CLASS_SESSION : schedules
  CLASS_SESSION ||--o{ ATTENDANCE_RECORD : records

  ADMISSION_REQUEST }o--o| STUDENT : "matched to"
  ADMISSION_REQUEST ||--o{ ENROLLMENT_OFFER : leads_to
  ENROLLMENT_OFFER }o--|| CLASS : for
  ENROLLMENT_OFFER ||--|| TUITION_OBLIGATION : "first bill"
  TUITION_OBLIGATION ||--o{ PAYMENT_INTENT : "pay via"
  TUITION_OBLIGATION ||--o{ PAYMENT_TRANSACTION : "settled by"
  ENROLLMENT_OFFER ||--o| PROVISIONING_JOB : "UNIQUE(offer_id)"
  PROVISIONING_JOB }o--o| USER_ACCOUNT : "creates or reuses"
  PROVISIONING_JOB ||--o| ENROLLMENT : "creates"
  STUDENT ||--o| USER_ACCOUNT : "student_account"
  STUDENT ||--o{ ENROLLMENT : has
  ENROLLMENT }o--|| CLASS : in

  STUDENT ||--o{ PARENT_ACCESS_RELATIONSHIP : "has"
  GUARDIAN ||--o{ PARENT_ACCESS_RELATIONSHIP : "has"
  USER_ACCOUNT ||--o| PARENT_CREDENTIAL : "parent factor"
  USER_ACCOUNT ||--o{ AUTH_SESSION : logs_in
  AUTH_SESSION ||--o{ PARENT_SESSION : "step-up"

  ASSIGNMENT }o--|| ASSESSMENT_VERSION : "pins"
  ASSIGNMENT ||--o{ ATTEMPT : receives
  STUDENT ||--o{ ATTEMPT : makes
  ATTEMPT ||--o{ ATTEMPT_ANSWER : contains
  ATTEMPT ||--o{ SUBMISSION : uploads
  ATTEMPT ||--o| GRADE : "graded as"
  GRADE ||--o{ GRADE_REVISION : "history"
  ATTEMPT ||--o{ FEEDBACK : receives
```

## 4. Mô hình logic theo module

Ký hiệu: **PK** khóa chính, **FK** khóa ngoại, **UQ** ràng buộc duy nhất, **CK** CHECK. Mã ràng buộc `C-xx` được dùng lại ở §6 và trong test.

### 4.1 Định danh và truy cập (MOD-01)

| Bảng | Cột chính | Ràng buộc |
|---|---|---|
| `user_accounts` | `role` (`teacher_admin`, `student_account`), `username`, `password_hash` (Argon2id), `status` (§5.3), `must_change_password`, `last_login_at` | UQ `lower(username)` (C-01). C-02: tối đa một `teacher_admin` ACTIVE (partial unique index trên `role` WHERE `role='teacher_admin' AND status='ACTIVE'`; D-23 mở thì bỏ). Việc luôn có ít nhất một quản trị được bảo đảm ở service: từ chối khóa hoặc vô hiệu hóa tài khoản quản trị cuối cùng |
| `students` | `full_name`, `date_of_birth`, `school_grade`, `ielts_target_band` null (học sinh tự đặt, F-14.6), `account_id` FK null, `status` (`ACTIVE`, `ARCHIVED`), `dedupe_key` | UQ `account_id` (C-03: một học sinh ↔ tối đa một tài khoản). `dedupe_key` = chuẩn hóa(họ tên + ngày sinh + SĐT người giám hộ chính) chỉ để **gợi ý** trùng cho cô Thư, không UQ (trùng tên là có thật) |
| `guardians` | `full_name`, `phone_e164`, `email`, `phone_verified_at`, `email_verified_at` | — |
| `parent_access_relationships` | `student_id` FK, `guardian_id` FK, `relation`, `is_primary`, `status` (`PENDING`, `VERIFIED`, `REVOKED`), `verified_by`, `verified_at` | UQ (`student_id`, `guardian_id`) (C-04). Partial UQ một `is_primary` cho mỗi `student_id` (C-05). Xem nhiều con: chưa có, chờ D-09 |
| `parent_credentials` | `account_id` FK, `method` (D-08: `PIN_EMAIL` …), `secret_hash` (Argon2id), `failed_count`, `locked_until`, `set_by`, `rotated_at` | UQ `account_id` (C-06). Không bao giờ trả `secret_hash` ra API |
| `auth_sessions` | `account_id`, `token_hash`, `active_mode` (`NONE`, `STUDENT`), `created_at`, `last_seen_at`, `expires_at`, `revoked_at`, `ip_prefix`, `user_agent_hash` | UQ `token_hash`. Chế độ Student nằm ở đây, không ở cookie phía client |
| `parent_sessions` | `auth_session_id` FK, `account_id`, `token_hash`, `created_at`, `expires_at` (= tạo + 20 phút), `revoked_at` | UQ `token_hash`. Hợp lệ khi chưa hết hạn, chưa thu hồi **và** `auth_sessions` cha còn hợp lệ. Thu hồi `auth_session` thì thu hồi mọi `parent_sessions` con trong cùng transaction |
| `one_time_tokens` | `purpose` (`ACTIVATE`, `RESET`, `PAY`), `token_hash`, `subject_type`, `subject_id`, `expires_at`, `max_uses`, `use_count`, `used_at`, `revoked_at` | UQ `token_hash` (C-07). CK `use_count <= max_uses`. Partial UQ một token ACTIVATE còn hiệu lực cho mỗi tài khoản (C-08). Vòng đời theo IA §3.1 |

### 4.2 Tuyển sinh, ghi danh, cấp tài khoản (MOD-02, MOD-03)

| Bảng | Cột chính | Ràng buộc |
|---|---|---|
| `admission_requests` | `type` (`CONSULTATION`, `TRIAL`, `PLACEMENT`, `ENROLLMENT`), `status` (§5.1), `applicant_name`, `applicant_phone_e164`, `applicant_email`, `student_name`, `student_dob`, `program_id` FK null, `preferred_format`, `message`, `source_site` (`S01`, `S02`, `STUDIO`), `source_section`, `student_id` FK null (gắn khi cô Thư xác định học sinh), `guardian_id` FK null, `placement_result_json`, `idempotency_key` | UQ `idempotency_key` (C-09: form gửi lại do mạng không tạo bản trùng). CK `source_site` hợp lệ |
| `enrollment_offers` | `admission_request_id` FK, `student_id` FK, `class_id` FK, `tuition_plan_id` FK, `status` (`DRAFT`, `APPROVED`, `CANCELLED`, `EXPIRED`, `FULFILLED`), `approved_by`, `approved_at`, `expires_at` | Partial UQ (`student_id`, `class_id`) WHERE `status IN ('DRAFT','APPROVED')` (C-10: không mở hai offer song song cho cùng lớp) |
| `provisioning_jobs` | `offer_id` FK, `status` (`PENDING`, `RUNNING`, `SUCCEEDED`, `FAILED`, `NEEDS_REVIEW`), `attempt_count`, `next_run_at`, `locked_until`, `last_error_code`, `result_account_id`, `result_enrollment_id`, `account_was_created` | **UQ `offer_id`** (C-11, ADR-003) |
| `enrollments` | `student_id` FK, `class_id` FK, `offer_id` FK null (null với ghi danh cô Thư tạo tay, có nhật ký), `status` (§5.4), `start_date`, `end_date`, `sessions_purchased`, `sessions_used` | Partial UQ (`student_id`, `class_id`) WHERE `status IN ('ACTIVE','PAUSED')` (C-12). UQ `offer_id` (C-13) |

### 4.3 Học phí và thanh toán (MOD-15, MOD-16)

| Bảng | Cột chính | Ràng buộc |
|---|---|---|
| `tuition_plans` | `program_id` FK null, `class_id` FK null, `model` (`MONTHLY`, `COURSE`, `SESSION`), `amount_vnd`, `session_count` null, `period_months` null, `status` (`ACTIVE`, `ARCHIVED`), `public` | CK: đúng một trong `program_id`, `class_id` khác null (giá theo lớp ghi đè giá chương trình, D-25). CK `model='SESSION'` ⇒ `session_count > 0`. **Đây là nguồn học phí duy nhất cho S01, S02 và Studio** (IA §7) |
| `tuition_obligations` | `student_id` FK, `offer_id` FK null, `enrollment_id` FK null, `tuition_plan_id` FK, `amount_vnd` (chốt tại thời điểm tạo), `paid_vnd`, `due_date`, `period_start`, `period_end`, `status` (§5.2a), `reference_code` | CK đúng một trong `offer_id` (khoản đầu) hoặc `enrollment_id` (kỳ tiếp) khác null. UQ `reference_code` (C-14: mã ghi trong nội dung chuyển khoản). UQ `offer_id` (C-15: mỗi offer đúng một khoản đầu). CK `amount_vnd > 0`, `paid_vnd >= 0` |
| `payment_intents` | `obligation_id` FK, `provider` (`MANUAL`, `SEPAY`, `PAYOS`), `environment` (`TEST`, `LIVE`), `merchant_account`, `provider_order_id`, `amount_vnd`, `status` (`CREATED`, `EXPIRED`, `CANCELLED`, `COMPLETED`), `expires_at` | UQ (`provider`, `environment`, `merchant_account`, `provider_order_id`) (C-16) |
| `provider_events` | `provider`, `environment`, `merchant_account`, `provider_txn_id`, `raw_digest`, `normalized_json` (theo sự kiện chuẩn hóa ở T-010), `signature_verified`, `freshness_verified`, `received_at` | UQ (`provider`, `environment`, `merchant_account`, `provider_txn_id`) (C-17). Chỉ INSERT. Cùng khóa, cùng `raw_digest`: retry an toàn, ACK thành công, không tạo gì mới. Cùng khóa, khác digest: không ghi đè; ghi vào `provider_event_conflicts` và đưa REVIEW |
| `provider_event_processing` | `event_id` PK/FK, `status` (`PENDING`, `MATCHED`, `REVIEW`, `REJECTED`, `DONE`), `reason_code`, `transaction_id`, `processed_at` | Sửa được; một dòng mỗi sự kiện |
| `provider_event_conflicts` | `provider`, `environment`, `merchant_account`, `provider_txn_id`, `raw_digest`, `normalized_json`, `received_at` | Chỉ INSERT. Giữ bằng chứng của bản gửi khác nội dung, vì UQ C-17 không cho chèn vào `provider_events` |
| `payment_transactions` | `provider`, `environment`, `merchant_account`, `provider_txn_id` (với MANUAL: số phiếu thu do hệ thống sinh), `obligation_id` FK null, `intent_id` FK null, `amount_vnd`, `currency` (`VND`), `direction` (`IN`, `OUT`), `status` (§5.2b), `match_reason`, `verified_by`, `verified_at`, `verification_kind` (`AUTO`, `RECONCILED`, `MANUAL`), `reconciliation_ref`, `note`, `reversed_at`, `reversal_reason`, `evidence_media_id` null | UQ (`provider`, `environment`, `merchant_account`, `provider_txn_id`) (C-18, ADR-004; chặt hơn BR-ACC-010 ở chỗ có tách môi trường TEST và LIVE). CK `currency='VND'`, `amount_vnd > 0`. CK: `status='VERIFIED'` ⇒ `obligation_id` khác null |
| `receipts` | `transaction_id` FK, `receipt_no`, `issued_at`, `pdf_media_id` | UQ `transaction_id`, UQ `receipt_no` |

Ảnh chụp màn hình chuyển khoản phụ huynh gửi chỉ là `evidence_media_id` để cô Thư đối chiếu. Nó **không** làm giao dịch VERIFIED (prompt §13).

### 4.4 Chính sách chờ khách (prompt §13 "pending configurable policies")

| Bảng | Cột |
|---|---|
| `policy_settings` | `key` PK, `value_json`, `status` (`PENDING`, `CONFIRMED`), `decision_ref`, `confirmed_by`, `confirmed_at` |

| `key` | Giá trị khi còn `PENDING` (hành vi an toàn) | Quyết định |
|---|---|---|
| `provisioning.qualifying_payment` | `FULL_FIRST_OBLIGATION`: khoản đầu phải trả đủ chính xác | D-10 |
| `payment.underpayment` | `REVIEW`: vào hàng chờ cô Thư, không cấp tài khoản | D-11 |
| `payment.overpayment` | `REVIEW`: vào hàng chờ, không tự trừ sang kỳ sau | D-11 |
| `payment.refund` | `MANUAL_ONLY`: không có hoàn tiền tự động; hoàn tiền không xóa tài khoản hay lịch sử | D-12 |
| `access.after_tuition_expiry` | `READ_ONLY_HISTORY`: không vào buổi mới, vẫn xem lịch sử | D-14 |
| `access.during_pause` | `READ_ONLY_HISTORY` | D-14 |
| `access.history_after_completion` | `READ_ONLY_HISTORY` (BR-ACC-011) | D-14 |

Code đọc chính sách qua một service. Khi `status='PENDING'`, môi trường LIVE từ chối cấp tài khoản tự động và đưa vào REVIEW. Chỉ Human Owner đổi `status` thành `CONFIRMED`, có nhật ký.

### 4.5 Chương trình và nội dung (MOD-05, MOD-06, MOD-07)

| Bảng | Cột chính | Ràng buộc |
|---|---|---|
| `programs` | `code` (`KIDS`, `SECONDARY`, `IELTS`), `title`, `slug`, `audience`, `status`, `public` | UQ `code`, UQ `slug` |
| `curricula` | `program_id` FK, `title` (ví dụ "THCS lớp 6, bộ Global Success" khi D-03 chốt), `level`, `ielts_variant` (`FOUNDATION`, `ACADEMIC`, `GENERAL_TRAINING`, null) | — |
| `curriculum_courses` | `curriculum_id`, `course_id`, `position` | UQ (`curriculum_id`, `position`) |
| `courses` | `title`, `program_id`, `status` (`ACTIVE`, `ARCHIVED`) | — |
| `course_versions` | `course_id`, `version_no`, `status` (`DRAFT`, `PUBLISHED`, `RETIRED`), `published_at`, `copied_from_version_id` | UQ (`course_id`, `version_no`). Partial UQ một `DRAFT` cho mỗi `course_id` |
| `units` | `course_version_id`, `position`, `title` | UQ (`course_version_id`, `position`) |
| `lessons` | `unit_id`, `position`, `title`, `objectives`, `copied_from_lesson_id` | UQ (`unit_id`, `position`) |
| `activities` | `lesson_id`, `position`, `kind` (`READ`, `WATCH`, `LISTEN`, `PRACTICE`, `GAME`, `ASSESSMENT`), `assessment_version_id` null, `game_instance_id` null, `config_json` | CK `kind='ASSESSMENT'` ⇒ có `assessment_version_id` |
| `learning_resources` | `lesson_id`, `media_asset_id`, `kind`, `downloadable` | — |
| `vocabulary_sets` / `vocabulary_items` | set: `title`, `lesson_id` null; item: `term`, `meaning_vi`, `example`, `audio_media_id`, `image_media_id` | UQ (`set_id`, `lower(term)`) |
| `media_assets` | `storage_key`, `visibility` (`PUBLIC`, `PRIVATE`), `mime_type`, `size_bytes`, `sha256`, `duration_ms`, `owner_type`, `owner_id`, `scan_status` | UQ `storage_key`. Media học tập và bài nộp luôn `PRIVATE`, phát qua URL có chữ ký ngắn hạn (D-16) |

**Phiên bản và sao chép (prompt §15):**

- Lớp ghim một `course_version_id`. Cô Thư sửa khóa học trên bản `DRAFT`. Xuất bản tạo phiên bản mới; lớp đang chạy giữ phiên bản cũ cho tới khi cô Thư chủ động chuyển.
- Không nhân bản toàn bộ khóa học cho mỗi lớp. Nhiều lớp dùng chung một `course_version`.
- Sao chép bài giảng (S04-08) tạo `lessons` mới trong bản DRAFT đích, ghi `copied_from_lesson_id`. Media dùng chung, không sao chép file.
- Lịch trình bài theo buổi là bảng nối `session_lessons (class_session_id, lesson_id)`, nên hai lớp cùng khóa có thể đi nhịp khác nhau.

### 4.6 Câu hỏi, đề, bài làm, chấm điểm (MOD-08, MOD-13)

| Bảng | Cột chính | Ràng buộc |
|---|---|---|
| `question_banks` | `title`, `program_id` null, `tags` | — |
| `questions` | `bank_id`, `current_version_no`, `status` | — |
| `question_versions` | `question_id`, `version_no`, `type` (14 loại của prompt §20), `prompt_json`, `media_ids`, `answer_key_json`, `accepted_variants_json`, `scoring_json` (trọng số, điểm từng phần nếu cấu hình), `explanation` | UQ (`question_id`, `version_no`). Chỉ INSERT. `answer_key_json` chỉ đọc được bởi service chấm và giáo viên. Không bao giờ có trong payload gửi học sinh trước khi công bố đáp án (prompt §20) |
| `assessments` | `title`, `kind` (`EXERCISE`, `QUIZ`, `EXAM`, `IELTS_MOCK`, `PLACEMENT`), `current_version_no` | — |
| `assessment_versions` | `assessment_id`, `version_no`, `time_limit_sec`, `attempt_limit`, `shuffle_questions`, `shuffle_options`, `review_policy` (`AFTER_SUBMIT`, `AFTER_PUBLISH`, `NEVER`), `ielts_conversion_ref` null (T-015), `published_at` | UQ (`assessment_id`, `version_no`). Bất biến sau khi xuất bản |
| `assessment_items` | `assessment_version_id`, `section`, `position`, `question_version_id`, `weight` | UQ (`assessment_version_id`, `position`) |
| `assignments` | `assessment_version_id` null, `lesson_id` null, `kind` (`ASSESSMENT`, `UPLOAD`, `SPEAKING`, `WRITING`), `title`, `instructions`, `opens_at`, `due_at`, `late_policy`, `result_publication` (`AUTO`, `MANUAL`) | CK ít nhất một nguồn nội dung |
| `assignment_targets` | `assignment_id`, `class_id` null, `student_id` null | CK đúng một trong hai (S04-11 cả lớp, S04-12 từng học viên). UQ (`assignment_id`, `class_id`), UQ (`assignment_id`, `student_id`) |
| `attempts` | `assignment_id`, `student_id`, `attempt_no`, `assessment_version_id` (sao chép từ assignment khi bắt đầu), `seed` (xáo trộn), `started_at`, `deadline_at` (máy chủ tính), `submitted_at`, `status` (§5.5), `submit_kind` (`STUDENT`, `SYSTEM_EXPIRY`), `submitted_by_account_id`, `submitted_in_mode` | UQ (`assignment_id`, `student_id`, `attempt_no`) (C-19). Partial UQ một `IN_PROGRESS` cho mỗi (`assignment_id`, `student_id`) (C-20). Ràng buộc nộp bài C-21, xem khối SQL ngay dưới bảng |
| `attempt_answers` | `attempt_id`, `question_version_id`, `response_json`, `auto_score`, `needs_manual` | UQ (`attempt_id`, `question_version_id`) (C-22) |
| `submissions` | `attempt_id` null, `assignment_id`, `student_id`, `text_body`, `status`, `submitted_at`, `submitted_by_account_id`, `submitted_in_mode` | Bài nộp dạng tệp, ảnh, ghi âm, văn bản tự do. C-21b: `CHECK (submitted_at IS NULL AND submitted_by_account_id IS NULL AND submitted_in_mode IS NULL) OR (submitted_at IS NOT NULL AND submitted_by_account_id IS NOT NULL AND submitted_in_mode IS NOT NULL AND submitted_in_mode = 'STUDENT')`. Không có đường tự nộp cho bài dạng tệp |
| `submission_files` | `submission_id`, `media_asset_id`, `kind` (`IMAGE`, `FILE`, `AUDIO`) | Media luôn `PRIVATE` |
| `grades` | `attempt_id` null, `submission_id` null, `score`, `max_score`, `ielts_band` null, `status` (`DRAFT`, `PUBLISHED`), `published_at`, `graded_by` | CK đúng một trong hai đích. UQ `attempt_id`, UQ `submission_id` (C-23: mỗi bài một điểm hiện hành) |
| `grade_revisions` | `grade_id`, `old_score`, `new_score`, `old_band`, `new_band`, `reason`, `revised_by`, `revised_at` | Bắt buộc khi sửa điểm đã `PUBLISHED`; `reason` không rỗng. Chỉ INSERT |
| `feedback` | `target_type` (`ATTEMPT`, `ANSWER`, `SUBMISSION`, `STUDENT_PERIOD`), `target_id`, `body`, `audio_media_id`, `visible_to_parent`, `author_id` | — |

**C-21 (attempts).** Ba tổ hợp hợp lệ, mọi cột đều kiểm tra NULL tường minh (vì `CHECK` của PostgreSQL chấp nhận kết quả NULL):

```sql
CHECK (
  (status = 'IN_PROGRESS' AND submit_kind IS NULL AND submitted_at IS NULL
     AND submitted_by_account_id IS NULL AND submitted_in_mode IS NULL)
  OR (status <> 'IN_PROGRESS' AND submit_kind IS NOT NULL AND submit_kind = 'STUDENT'
     AND submitted_at IS NOT NULL AND submitted_by_account_id IS NOT NULL
     AND submitted_in_mode IS NOT NULL AND submitted_in_mode = 'STUDENT')
  OR (status <> 'IN_PROGRESS' AND submit_kind IS NOT NULL AND submit_kind = 'SYSTEM_EXPIRY'
     AND submitted_at IS NOT NULL AND submitted_by_account_id IS NULL
     AND submitted_in_mode IS NULL)
)
```

Thêm trigger `BEFORE INSERT OR UPDATE` trên `attempts` và `submissions`: khi `submitted_by_account_id` khác null thì phải bằng `students.account_id` của `student_id`. `submitted_in_mode` do máy chủ ghi từ `auth_sessions.active_mode` của phiên; không bao giờ lấy từ dữ liệu client gửi. Lớp chặn chính vẫn là guard ở máy chủ (T-008 L-05…L-09). `SYSTEM_EXPIRY` chỉ do job hết giờ ghi.

**C-19 và giới hạn số lượt.** Bắt đầu lượt mới: khóa dòng `assignment_targets` tương ứng (`FOR NO KEY UPDATE`), đếm số lượt hiện có, từ chối nếu ≥ `attempt_limit`, rồi cấp `attempt_no = max + 1` trong cùng transaction. C-19 và C-20 chặn thêm nếu hai request cạnh tranh.

Điểm chính thức luôn tính hoặc kiểm lại ở máy chủ. Điểm do trình duyệt gửi lên bị bỏ qua (prompt §20). Bài làm cũ luôn trỏ tới `question_versions` và `assessment_versions` đúng phiên bản lúc làm (prompt §15).

### 4.7 Lớp, buổi học, điểm danh (MOD-10, MOD-11, MOD-12)

| Bảng | Cột chính | Ràng buộc |
|---|---|---|
| `classes` | `program_id`, `course_version_id`, `code`, `title`, `slug`, `type` (`GROUP`, `ONE_ON_ONE`), `format` (`OFFLINE`, `ONLINE`, `HYBRID`; D-06), `capacity`, `location_text`, `meeting_url`, `status` (`PLANNED`, `OPEN`, `RUNNING`, `FINISHED`, `CANCELLED`), `listed_publicly`, `starts_on` | UQ `code`, UQ `slug`. CK `type='ONE_ON_ONE'` ⇒ `capacity=1`; CK `type='GROUP'` ⇒ `capacity BETWEEN 2 AND 10` (đề xuất theo phiếu "5–10 học sinh/lớp", để 2 cho lớp nhỏ mới mở; chờ cô Thư xác nhận) |
| `schedule_rules` | `class_id`, `weekday`, `start_time`, `duration_min`, `valid_from`, `valid_to` | Sinh `class_sessions`, không thay thế chúng |
| `class_sessions` | `class_id`, `starts_at`, `ends_at`, `status` (`SCHEDULED`, `DONE`, `CANCELLED`, `MOVED`), `moved_to_session_id`, `makeup_for_session_id`, `location_text`, `meeting_url`, `counts_toward_quota` | CK `ends_at > starts_at`. **Ràng buộc loại trừ** (C-24): `EXCLUDE USING gist (tstzrange(starts_at, ends_at) WITH &&) WHERE (status IN ('SCHEDULED','DONE'))`. Một giáo viên nên mọi buổi không được chồng giờ (prompt §22). Range mặc định `[)` nên hai buổi nối tiếp nhau vẫn hợp lệ. Ràng buộc chỉ trên range không cần extension; khi mở D-23 thì thêm `teacher_id WITH =`, lúc đó cần `btree_gist` |
| `attendance_records` | `class_session_id`, `student_id`, `status` (`PRESENT`, `LATE`, `ABSENT`, `EXCUSED`), `note`, `recorded_by`, `recorded_at` | UQ (`class_session_id`, `student_id`) (C-25, prompt §22). Học viên phải có enrollment ACTIVE của lớp tại thời điểm buổi học (kiểm ở service) |
| `absence_requests` | `student_id`, `class_session_id`, `reason`, `status` | V1.5 (D-20a); bảng có sẵn nhưng chưa có giao diện phụ huynh |

Số buổi còn lại = `enrollments.sessions_purchased - sessions_used`. `sessions_used` tăng trong cùng transaction với điểm danh của buổi có `counts_toward_quota`.

### 4.8 Tiến độ, phần thưởng, giao tiếp, báo cáo (MOD-14, MOD-17, MOD-18)

| Bảng | Cột chính | Ràng buộc |
|---|---|---|
| `progress_records` | `student_id`, `activity_id`, `status` (`NOT_STARTED`, `IN_PROGRESS`, `DONE`), `best_score`, `last_activity_at` | UQ (`student_id`, `activity_id`) |
| `reward_definitions` | `code`, `kind` (`STAR`, `BADGE`, `CERTIFICATE`), `rule_json` (D-29) | UQ `code` |
| `reward_grants` | `student_id`, `definition_id`, `source_type`, `source_id`, `granted_at` | UQ (`student_id`, `definition_id`, `source_type`, `source_id`) (C-26: cộng thưởng idempotent). Không có bảng xếp hạng công khai, không trừ thưởng vì mất chuỗi (BR-PRO-010) |
| `message_threads` | `student_id`, `status` | Một luồng giáo viên ↔ học sinh; tin nhắn ghi chế độ người gửi |
| `messages` | `thread_id`, `sender_account_id`, `sender_mode` (`TEACHER`, `STUDENT`, `PARENT`), `body`, `attachments`, `read_at` | — |
| `notifications` | `recipient_type` (`ACCOUNT`, `GUARDIAN`), `recipient_id`, `channel` (`IN_APP`, `EMAIL`, `ZALO_ZNS`), `template_code`, `payload_json`, `status` (`QUEUED`, `SENT`, `FAILED`, `SUPPRESSED`), `dedupe_key`, `sent_at` | UQ `dedupe_key` (C-27: nhắc học phí chạy lại không gửi hai lần). ZNS chờ D-21 |
| `reports` | `kind` (`STUDENT_WEEKLY`, `STUDENT_MONTHLY`, `CLASS`, `REVENUE`, `EXPORT_XLSX`, `EXPORT_PDF`), `student_id` FK null (báo cáo học sinh), `scope_json`, `period_start`, `period_end`, `status` (`DRAFT`, `SENT`), `sent_at`, `file_media_id`, `requested_by` | File báo cáo là media `PRIVATE`. CK `kind IN ('STUDENT_WEEKLY','STUDENT_MONTHLY')` ⇔ `student_id IS NOT NULL`. RLS phụ huynh dùng `student_id` và `status='SENT'` (PERMISSION_MATRIX §4) |

### 4.9 CMS cho S01 và S02 (MOD-19, V4.1 §05)

| Bảng | Cột chính | Ràng buộc |
|---|---|---|
| `site_pages` | `site` (`S01`, `S02`), `page_key`, `locale` | UQ (`site`, `page_key`, `locale`) |
| `content_versions` | `page_id`, `version_no`, `status` (`DRAFT`, `PUBLISHED`, `ARCHIVED`), `snapshot_json` (danh sách section: `section_id`, `position`, `visible`, `props_json`, `refs_json`), `created_by`, `published_by`, `published_at` | UQ (`page_id`, `version_no`). Partial UQ một `PUBLISHED` cho mỗi `page_id` (C-28). Partial UQ một `DRAFT` cho mỗi `page_id` |
| `teacher_profile` | `display_name`, `bio`, `credentials_json` (mỗi mục có `verified_by_owner_at`), `photo_media_id`, `photo_consent_event_id` | Một dòng. Chỉ hiển thị mục đã xác minh (D-31) |
| `articles` | `slug`, `title`, `body`, `status` (`DRAFT`, `PUBLISHED`, `ARCHIVED`), `published_at`, `cover_media_id` | UQ `slug` |
| `achievements` | `student_id` null, `display_name`, `body`, `media_id`, `consent_event_ids`, `status` | CK `status='PUBLISHED'` ⇒ có đủ đồng ý theo BR-PRO-005 (kiểm ở service: đồng ý `P-PUBLIC` của người đại diện, và của trẻ từ đủ 7 tuổi, còn hiệu lực) |
| `gallery_items` | `media_id`, `caption`, `consent_event_ids`, `status` | Như `achievements` |
| `faqs` | `question`, `answer`, `position`, `sites` (`S01`, `S02`) | — |
| `contact_info` | `channels_json` (Zalo, Facebook, điện thoại, địa chỉ) | Một dòng |

Quy tắc (IA §7–§8):

- `props_json` chỉ chứa nội dung riêng của section. Dữ liệu nghiệp vụ (học phí, lịch, chương trình) chỉ được lưu dưới dạng tham chiếu trong `refs_json`, không sao chép giá trị.
- Lưu nháp và xuất bản đều kiểm tra schema của từng `section_id` ở máy chủ.
- Xuất bản là một transaction: bản `PUBLISHED` cũ chuyển `ARCHIVED`, bản mới chuyển `PUBLISHED`, ghi `audit_events`, rồi xóa cache theo tag `site:S01` hoặc `site:S02`.
- Khôi phục là tạo bản DRAFT mới từ `snapshot_json` cũ, kiểm tra lại schema hiện hành, rồi mới xuất bản.

### 4.10 Quản trị hệ thống (MOD-20)

| Bảng | Cột chính | Ràng buộc |
|---|---|---|
| `audit_events` | `occurred_at`, `actor_account_id` null (`system` cho job), `actor_mode` (`TEACHER`, `STUDENT`, `PARENT`, `SYSTEM`, `PROVIDER`), `action`, `entity_type`, `entity_id`, `before_digest`, `after_json` (đã che dữ liệu nhạy cảm), `request_id`, `ip_prefix` | Chỉ INSERT (BR-ACC-014) |
| `consent_events` | theo T-013: `seq` (bigserial, thứ tự toàn cục), `subject_student_id`, `party_role` (`CHILD`, `REPRESENTATIVE`, `SELF`), `party_id`, `representative_guardian_id`, `purpose` (`P-ADM`, `P-LEARN`, `P-VOICE`, `P-BILL`, `P-NOTICE`, `P-PUBLIC`, `P-MARKET`, `P-RECORD`), `scope_json`, `notice_version`, `notice_digest`, `actor`, `verification_method`, `decision` (`GRANTED`, `REFUSED`, `WITHDRAWN`), `occurred_at`, `expires_at` | Chỉ INSERT. Trạng thái hiện hành tính **riêng cho từng bên**, xem quy tắc dưới bảng |
| `backups` | `started_at`, `finished_at`, `status`, `location_ref`, `checksum` | S06-16 |

**Quyết định đồng ý hiện hành (T-013 luồng 3, PRIV-02, PRIV-03).**

1. Với mỗi bên (`party_role`, `party_id`), trạng thái hiện hành theo (`subject_student_id`, `purpose`, `scope`) là sự kiện có `seq` lớn nhất. Không so bằng `occurred_at`, vì hai sự kiện có thể trùng thời điểm.
2. Một bên được tính là đồng ý khi sự kiện hiện hành là `GRANTED`, chưa quá `expires_at`, và `notice_version` vẫn được chấp nhận (đổi mục đích hoặc nơi công bố thì phải xin lại, T-013 luồng 6).
3. Hành động được phép khi **mọi** bên bắt buộc đều đồng ý (phép AND). Bên nào có `REFUSED` hoặc `WITHDRAWN` hiện hành thì chặn, kể cả khi bên kia đồng ý sau.
4. Bên bắt buộc cho từng mục đích và nhóm tuổi lấy theo T-013. Ví dụ `P-PUBLIC` với trẻ từ đủ 7 tuổi cần cả `CHILD` và `REPRESENTATIVE` đã xác minh. Mô hình này không tự chốt mốc tuổi hay ngoại lệ pháp lý (D-27).
5. Chưa rõ tuổi, chưa xác minh đại diện, hoặc đại diện bị thay: chặn (PRIV-03). Đồng ý của đại diện cũ không chuyển sang đại diện mới.
6. Kiểm tra lại ngay lúc thực thi (job xuất bản, gửi chiến dịch), không dùng kết quả đã cache lúc xếp hàng.

Test: GRANTED rồi REFUSED, REFUSED rồi GRANTED của cùng bên; trẻ REFUSED và đại diện GRANTED sau đó; hết hạn; đổi đại diện; hai sự kiện cùng `occurred_at`.

Các hành động bắt buộc ghi `audit_events`: mọi chuyển trạng thái ở §5; xác nhận thanh toán tay; sửa điểm đã công bố; khóa, mở, đặt lại mật khẩu hoặc khóa Parent Mode; xuất dữ liệu; xuất bản CMS; đổi `policy_settings`.

## 5. Bốn máy trạng thái chính (và các máy phụ)

Admission, Payment, Account và Enrollment là bốn máy riêng (prompt §13, BR-ACC-013). Không máy nào đọc cờ của máy khác để tự đổi trạng thái; chỉ `provisioning_jobs` nối chúng lại, theo §5.6.

### 5.1 Admission (`admission_requests.status`)

```mermaid
stateDiagram-v2
  [*] --> NEW : form S01/S02 hoặc cô Thư nhập
  NEW --> CONTACTED : cô Thư liên hệ
  CONTACTED --> SCHEDULED : hẹn học thử / kiểm tra đầu vào
  SCHEDULED --> ASSESSED : có kết quả (A-07: cô Thư nhập)
  CONTACTED --> ASSESSED : không cần kiểm tra
  ASSESSED --> OFFERED : tạo EnrollmentOffer APPROVED
  OFFERED --> CONVERTED : offer FULFILLED
  NEW --> CLOSED
  CONTACTED --> CLOSED
  SCHEDULED --> CLOSED
  ASSESSED --> CLOSED
  OFFERED --> CLOSED : offer CANCELLED/EXPIRED
  CLOSED --> [*]
  CONVERTED --> [*]
```

`CLOSED` có `close_reason` (`NO_RESPONSE`, `DECLINED`, `NOT_SUITABLE`, `DUPLICATE`, `SPAM`). Loại `CONSULTATION` có thể dừng ở `CLOSED` mà không qua đánh giá.

### 5.2a Tuition Obligation (`tuition_obligations.status`)

| Từ | Sang | Khi |
|---|---|---|
| `OPEN` | `PAID` | Tổng giao dịch VERIFIED = `amount_vnd` (chính xác) |
| `OPEN` | `PARTIALLY_PAID` | Tổng VERIFIED < `amount_vnd`. Chỉ khi D-10/D-11 cho phép; khi còn PENDING thì giao dịch thiếu vào REVIEW, obligation giữ `OPEN` |
| `PARTIALLY_PAID` | `PAID` | Đủ tiền |
| `OPEN`, `PARTIALLY_PAID` | `CANCELLED` | Cô Thư hủy (offer bị hủy) |
| `OPEN` | `OVERDUE` | Qua `due_date` (job) |
| `OVERDUE` | `PAID` | Trả đủ sau hạn |
| `PAID`, `PARTIALLY_PAID` | `OPEN`, `OVERDUE`, `PARTIALLY_PAID` | Một giao dịch VERIFIED bị đảo (§5.2b); tính lại theo `paid_vnd` |

`paid_vnd` chỉ đổi trong cùng transaction với việc một `payment_transactions` chuyển sang `VERIFIED` hoặc `REVERSED`, có khóa dòng obligation (`SELECT … FOR NO KEY UPDATE`) theo thứ tự khóa chung ở §5.7.

### 5.2b Payment Transaction (`payment_transactions.status`)

**Điều kiện VERIFIED tự động (`verification_kind='AUTO'`).** Đủ tất cả, theo T-010 pipeline bước 1–6:

| # | Điều kiện | PAY |
|---|---|---|
| V1 | `signature_verified = true` với provider và môi trường đã cấu hình | PAY-01 |
| V2 | `freshness_verified = true` (SePay: timestamp lệch ≤ 300 s). payOS chưa chứng minh được độ mới → không VERIFIED tự động | PAY-02, PAY-03 |
| V3 | `environment` và `merchant_account` đúng cấu hình; `provider_txn_id` không rỗng | PAY-04 |
| V4 | `currency = 'VND'` được nguồn bảo đảm (SePay: theo cấu hình tài khoản và hợp đồng; chưa xác minh thì REVIEW) | PAY-04 |
| V5 | `direction = 'IN'` và trạng thái nguồn là thành công | PAY-06 |
| V6 | Mã đơn hoặc `reference_code` thuộc một intent `CREATED`, chưa hết hạn, chưa hủy, của một obligation ở `OPEN` hoặc `OVERDUE` | PAY-04, PAY-06 |
| V7 | `amount_vnd` = số còn phải trả của obligation, chính xác tới từng đồng (khi D-10, D-11 còn PENDING) | PAY-05 |
| V8 | Obligation chưa có giao dịch VERIFIED khác (khóa dòng obligation trong transaction) | PAY-07, PAY-08 |

Thiếu bất kỳ điều kiện nào → `REVIEW` (hoặc `REJECTED` khi sai V1, V3).

**Đối soát có bằng chứng (`REVIEW → VERIFIED`, `verification_kind='RECONCILED'`).** Cô Thư phải xác thực lại (T-008 RA), chọn obligation, nhập `reconciliation_ref` (dòng sao kê hoặc mã đối soát với nhà cung cấp) và `note`. Đối soát thay được V1 và V2 bằng bằng chứng. Đối soát **không** bỏ qua được V3, V4, V5, V6, V8. V7 sai (thiếu hoặc thừa tiền) không VERIFIED được khi D-11 còn PENDING; giao dịch giữ ở REVIEW hoặc REJECTED và xử lý ngoài hệ thống. Ảnh chụp do người trả gửi không phải bằng chứng đối soát.

**Ghi nhận tay (`provider='MANUAL'`, `verification_kind='MANUAL'`).** Cô Thư phải xác thực lại, chọn obligation, chọn hình thức (`CASH`, `TRANSFER`), nhập `reconciliation_ref` (số biên nhận tiền mặt hoặc mã dòng sao kê) và `note`; V6, V7, V8 vẫn áp dụng. Thiếu một trường → từ chối (PAY-11).

```mermaid
stateDiagram-v2
  [*] --> RECEIVED : provider_event đã lưu / cô Thư nhập phiếu thu
  RECEIVED --> VERIFIED : đủ V1–V8
  RECEIVED --> REVIEW : thiếu bất kỳ điều kiện nào, thiếu/thừa tiền, payOS chưa chứng minh độ mới, obligation đã trả
  RECEIVED --> REJECTED : sai chữ ký, sai môi trường/tài khoản
  REVIEW --> VERIFIED : đối soát có bằng chứng (không bỏ qua V3–V6, V8)
  REVIEW --> REJECTED : cô Thư từ chối (ghi lý do)
  VERIFIED --> REVERSED : hoàn tiền / ngân hàng đảo giao dịch (D-12)
```

`MANUAL` đi `RECEIVED → VERIFIED` trong cùng thao tác khi đủ điều kiện ghi nhận tay ở trên; `verified_by` là cô Thư, có nhật ký.

**Đảo giao dịch (`VERIFIED → REVERSED`).** MVP chỉ hỗ trợ đảo **toàn phần** một giao dịch. Hoàn một phần làm ngoài hệ thống, ghi chú vào REVIEW, chờ D-12. Trong một transaction, khóa theo §5.7 (học sinh, offer nếu là khoản đầu, obligation, rồi giao dịch):

1. Giao dịch chuyển `REVERSED`, ghi `reversed_at`, `reversal_reason`, người thao tác (RA, audit).
2. `paid_vnd` của obligation giảm đúng `amount_vnd`. Trạng thái obligation tính lại: `paid_vnd = 0` → `OPEN` (hoặc `OVERDUE` nếu quá hạn); `0 < paid_vnd < amount_vnd` → `PARTIALLY_PAID`.
3. Đọc trạng thái provisioning job của offer **sau khi** đã giữ khóa obligation. Worker cũng phải giữ khóa obligation suốt lúc kiểm điều kiện và tạo tài khoản (§5.6, §5.7), nên lúc này worker hoặc đã commit, hoặc chưa quyết định:
   - Job chưa `SUCCEEDED`: không làm gì thêm. Worker chạy sau sẽ khóa obligation, thấy (b), (c) không còn đúng, chuyển job `NEEDS_REVIEW` với `last_error_code = 'PAYMENT_NOT_QUALIFIED'` và không tạo gì.
   - Job đã `SUCCEEDED`: không tự khóa tài khoản, không tự hủy ghi danh, không xóa lịch sử. Tạo `notifications` cho cô Thư với `dedupe_key = 'reversal-review:' || payment_transaction_id` và ghi `audit_events`. Cô Thư xử lý theo D-12 và `policy_settings.access.*`; hệ thống không tự áp dụng khi D-12 chưa quyết.

Test (T-014):
- đảo một trong hai giao dịch của cùng obligation;
- thanh toán lại sau khi đảo không bị coi là trả hai lần, và đưa job `NEEDS_REVIEW` / `PAYMENT_NOT_QUALIFIED` về `PENDING` (§5.6);
- các test barrier ở §5.7.

### 5.3 Account (`user_accounts.status`)

| Từ | Sang | Ai / khi |
|---|---|---|
| (không có) | `PENDING_ACTIVATION` | Provisioning job tạo tài khoản mới |
| `PENDING_ACTIVATION` | `ACTIVE` | Học sinh dùng `tok:activate` và đặt mật khẩu |
| `PENDING_ACTIVATION` | `PENDING_ACTIVATION` | Cô Thư cấp lại link kích hoạt (token cũ bị thu hồi) |
| `ACTIVE` | `LOCKED` | Cô Thư khóa (BR-ACC-012), hoặc quá số lần đăng nhập sai (tự mở sau thời gian quy định) |
| `LOCKED` | `ACTIVE` | Cô Thư mở khóa, hoặc hết thời gian khóa tự động |
| `ACTIVE`, `LOCKED` | `DEACTIVATED` | Cô Thư vô hiệu hóa (thôi học hẳn). Dữ liệu học tập giữ nguyên |
| `DEACTIVATED` | `ACTIVE` | Cô Thư khôi phục (khi học lại; tài khoản cũ được dùng lại, BR-ACC-009) |

Đổi trạng thái tài khoản **không** đổi trạng thái enrollment và ngược lại (BR-ACC-013). Khóa hoặc vô hiệu hóa tài khoản thu hồi mọi `auth_sessions` và `parent_sessions` trong cùng transaction.

### 5.4 Enrollment (`enrollments.status`)

| Từ | Sang | Ai / khi |
|---|---|---|
| (không có) | `ACTIVE` | Provisioning job, hoặc cô Thư tạo tay cho học sinh đã có tài khoản |
| `ACTIVE` | `PAUSED` | Cô Thư bảo lưu |
| `PAUSED` | `ACTIVE` | Cô Thư mở lại |
| `ACTIVE`, `PAUSED` | `COMPLETED` | Hết khóa/kỳ |
| `ACTIVE`, `PAUSED` | `WITHDRAWN` | Thôi học |
| `ACTIVE`, `PAUSED` | `TRANSFERRED` | Chuyển lớp: tạo enrollment mới ở lớp đích trong cùng transaction, ghi `transferred_to_enrollment_id` |

Quyền học sinh trong lớp tính từ enrollment, kèm `policy_settings.access.*` cho `PAUSED`, `COMPLETED` và trường hợp học phí quá hạn.

### 5.5 Attempt (`attempts.status`)

`IN_PROGRESS → SUBMITTED → (AUTO_GRADED | NEEDS_GRADING) → GRADED`. `IN_PROGRESS → EXPIRED` khi quá `deadline_at` (máy chủ tự nộp phần đã lưu). Câu trả lời gửi sau `deadline_at` bị từ chối ở máy chủ, không dựa vào đồng hồ trình duyệt.

### 5.6 Cấp tài khoản: nối các máy (ADR-003, BR-ACC-005)

Khi một `payment_transactions` chuyển `VERIFIED` và obligation của nó chuyển `PAID` (hoặc đạt mức `provisioning.qualifying_payment` khi chính sách đã CONFIRMED), **cùng transaction** đó (đang giữ khóa obligation) chèn job theo mẫu outbox:

```sql
INSERT INTO provisioning_jobs (offer_id, status, next_run_at) VALUES ($offer, 'PENDING', now())
ON CONFLICT (offer_id) DO UPDATE SET status = 'PENDING', next_run_at = now(), last_error_code = NULL
WHERE provisioning_jobs.status = 'NEEDS_REVIEW'
  AND provisioning_jobs.last_error_code = 'PAYMENT_NOT_QUALIFIED';
```

Job đã `SUCCEEDED` hoặc đang chờ thì giữ nguyên. Job `NEEDS_REVIEW` vì lý do khác (trùng ghi danh, tài khoản `DEACTIVATED`) chờ cô Thư, không tự chạy lại.

**Nhận job** là một transaction ngắn riêng. Nó chỉ chạm `provisioning_jobs` và commit ngay, nên không giữ khóa nào khi bước xử lý bắt đầu:

```sql
UPDATE provisioning_jobs SET status = 'RUNNING', locked_until = now() + interval '5 minutes',
       attempt_count = attempt_count + 1
WHERE id = (SELECT id FROM provisioning_jobs
            WHERE status IN ('PENDING','FAILED','RUNNING') AND next_run_at <= now()
              AND (locked_until IS NULL OR locked_until < now())
            ORDER BY next_run_at FOR NO KEY UPDATE SKIP LOCKED LIMIT 1)
RETURNING id, offer_id;
```

**Xử lý job** chạy trong **một transaction**, khóa theo thứ tự chung §5.7: `students` → `enrollment_offers` → `tuition_obligations` (khoản đầu của offer) → `provisioning_jobs`, đều bằng `SELECT … FOR NO KEY UPDATE`. `student_id` và `obligation_id` lấy từ offer; đây là cột mức 1b (§1.1) nên đọc trước khi khóa được, và sau khi khóa vẫn đọc lại để kiểm (§5.7). Khóa dòng học sinh trước để hai offer của cùng học sinh không cùng tạo tài khoản. Khóa obligation được giữ tới khi commit, nên một lần đảo giao dịch không thể chen vào giữa lúc kiểm điều kiện và lúc tạo tài khoản:

1. Kiểm tra (đọc dữ liệu **sau khi** đã giữ đủ khóa):
   - (d) Job đã `SUCCEEDED` → **không làm gì**, commit, trả kết quả cũ (`result_account_id`, `result_enrollment_id`). Job giữ `SUCCEEDED`. Đây là đường chạy lại bình thường, không phải lỗi.
   - (a) Offer ở `APPROVED`.
   - (b) Obligation ở `PAID` hoặc đạt chính sách đã CONFIRMED.
   - (c) Có ít nhất một giao dịch `VERIFIED` (chưa `REVERSED`) gắn với obligation đó.

   Thiếu (a) → job `NEEDS_REVIEW` / `OFFER_NOT_APPROVED`. Thiếu (b) hoặc (c) → job `NEEDS_REVIEW` / `PAYMENT_NOT_QUALIFIED`. Không tạo gì.
2. Đọc lại `students.account_id` **sau khi** đã khóa dòng học sinh (worker phải chờ khóa sẽ thấy tài khoản worker trước vừa tạo). Nếu đã có `account_id` thì **dùng lại** (BR-ACC-009). Nếu tài khoản đang `DEACTIVATED` thì chuyển `NEEDS_REVIEW` để cô Thư quyết định, không tự mở.
3. Nếu chưa có tài khoản: tạo `user_accounts` ở `PENDING_ACTIVATION`, gắn `students.account_id` (C-03 chặn gắn hai lần), tạo `one_time_tokens` ACTIVATE.
4. Tạo `enrollments` ở `ACTIVE`. C-12 và C-13 chặn ghi danh trùng; xung đột thì job sang `NEEDS_REVIEW`.
5. Offer chuyển `FULFILLED`, admission chuyển `CONVERTED`. Ghi `audit_events`. Tạo `notifications` gửi link kích hoạt (chỉ khi tài khoản mới) với `dedupe_key = 'activate:' || offer_id`.
6. Job chuyển `SUCCEEDED`.

Test cạnh tranh (bắt buộc ở T-014): hai offer đã duyệt và đã trả của **cùng học sinh cho hai lớp**, hai worker chạy đồng thời → một tài khoản, hai ghi danh, một token kích hoạt, không có tài khoản hay token mồ côi.

Lỗi giữa chừng thì rollback toàn bộ. Một transaction ngắn riêng ghi `FAILED`, `last_error_code` và `next_run_at` (backoff). Chạy lại an toàn nhờ UQ `offer_id`, C-03, C-12, C-13, `dedupe_key` và bước 1(d). Nếu hai worker cùng xử lý một job (ví dụ `locked_until` hết hạn), worker sau chờ khóa `students`, rồi thấy `SUCCEEDED` ở bước 1(d) và dừng.

Test chạy lại (T-014): chạy lại job đã `SUCCEEDED` → không đổi trạng thái, không tạo thêm tài khoản, ghi danh, token hay thông báo.

### 5.7 Thứ tự khóa chung (xác nhận thanh toán, đảo giao dịch, cấp tài khoản, hủy offer)

Mọi transaction chạm các bảng dưới đây khóa dòng theo **đúng thứ tự này**. Được bỏ qua bậc không cần, nhưng đã giữ một bậc sau thì không bao giờ xin khóa một bậc trước:

| Bậc | Bảng |
|---|---|
| 1 | `students` |
| 2 | `enrollment_offers` |
| 2b | `enrollments` (nhiều dòng thì theo `id` tăng dần) |
| 3 | `tuition_obligations` |
| 4 | `payment_intents`, rồi `payment_transactions` |
| 5 | `provisioning_jobs` |
| 6 | Các dòng tạo mới (`user_accounts`, `enrollments`, `one_time_tokens`, `notifications`, `audit_events`) |

| Đường | Khóa |
|---|---|
| Xác nhận thanh toán (AUTO, RECONCILED, MANUAL) | 1 → 2 (nếu là khoản đầu) → 3 → 4 → 5 (upsert job outbox) |
| Đảo giao dịch | 1 → 2 (nếu là khoản đầu) → 3 → 4; đọc job (không khóa) sau khi giữ bậc 3 |
| Cấp tài khoản (worker) | 1 → 2 → 3 → 5 |
| Hủy offer (cô Thư) | 1 → 2 → 3 |
| Tạo, duyệt offer và khoản đầu | 1 → 2 → 3 (tạo) |
| Chuyển lớp (§5.4) | 1 → 2b (enrollment cũ) → tạo enrollment mới |
| Tạo khoản thu kỳ tiếp | 1 → 2b → 3 (tạo) |
| Nhận job | chỉ 5, transaction riêng, commit trước khi xử lý |

**Loại khóa.** Mọi khóa tường minh dùng `SELECT … FOR NO KEY UPDATE`, không dùng `FOR UPDATE`. Không đường nào sửa khóa chính hay cột có UNIQUE mà FK tham chiếu tới (§1.1 mức 1b cấm sửa cột liên kết). Vì vậy kiểm FK của transaction khác (PostgreSQL lấy `FOR KEY SHARE` trên dòng cha) không bị khóa của ta chặn, và ngược lại.

**Khóa ngầm.** Các lệnh INSERT, UPDATE trong các đường trên tạo khóa ngầm:
- `INSERT provisioning_jobs` kiểm FK lấy `FOR KEY SHARE` trên offer;
- `INSERT payment_transactions` lấy khóa đó trên obligation và intent;
- `INSERT enrollments` lấy khóa đó trên student, class, offer;
- UNIQUE (C-03, C-11, C-12, C-13) chờ transaction đang chèn cùng khóa.

Mỗi khóa ngầm này rơi vào một dòng mà transaction đó đã giữ khóa tường minh, hoặc vào một bậc sau bậc nó đang giữ. Với các dòng cha của kiểm FK, điều chặn chu trình chủ yếu là **tương thích khóa**: `FOR KEY SHARE` tương thích với `FOR NO KEY UPDATE`, nên khóa ngầm này không phải chờ, chứ không chỉ nhờ thứ bậc. Không đường nào ở đây khóa tường minh `classes`. Nhờ vậy không đường nào giữ bậc cao rồi chờ bậc thấp, kể cả qua khóa ngầm, nên không có chu trình chờ (deadlock).

**Đọc trước, khóa, đọc lại.** Đường thanh toán tra `student_id` và `offer_id` bằng đọc thường trước khi khóa (cột mức 1b). Sau khi giữ khóa, transaction đọc lại các cột đó; nếu khác giá trị đã đọc (lẽ ra trigger 1b chặn) thì rollback và thử lại từ đầu, không xử lý tiếp.

**Test barrier bắt buộc (T-014, PostgreSQL thật, hai kết nối, điểm dừng có kiểm soát, mức cô lập `READ COMMITTED` mặc định; mỗi câu đọc sau khi lấy khóa thấy dữ liệu đã commit mới nhất):**

| # | Kịch bản | Kết quả đúng |
|---|---|---|
| B-1 | Đảo giao dịch giữ khóa obligation và commit trước khi worker tới bước 1 | Worker chờ, rồi thấy obligation `OPEN`; job `NEEDS_REVIEW` / `PAYMENT_NOT_QUALIFIED`; không có tài khoản, ghi danh hay token mới |
| B-2 | Worker giữ khóa obligation, tạo tài khoản và commit trước; đảo giao dịch chờ rồi chạy | Giao dịch `REVERSED`, `paid_vnd` giảm; tài khoản, ghi danh, lịch sử còn nguyên; có đúng một thông báo `reversal-review:<id>` cho cô Thư; D-12 không bị áp dụng tự động |
| B-3 | Xác nhận thanh toán và worker chạy đồng thời trên cùng offer, lặp 200 lần | Không có lỗi deadlock `40P01`; một tài khoản, một ghi danh |
| B-4 | Hai worker cho hai offer của cùng học sinh | Như test cạnh tranh ở §5.6 |
| B-5 | Thanh toán khoản đầu và cô Thư hủy offer cùng lúc, lặp 200 lần. Bộ điều khiển: một bên lấy khóa `students` và dừng; bên kia bắt đầu và phải đang chờ (kiểm qua `pg_locks`); rồi thả bên giữ. Không chờ hai bên cùng lấy được khóa đầu | Không có `40P01`. Hai kết quả hợp lệ: offer hủy trước thì giao dịch vào REVIEW (V6 sai), không có job; thanh toán trước thì offer hủy sau có giao dịch VERIFIED, vào hàng việc của cô Thư |
| B-6 | `UPDATE enrollment_offers SET student_id = …` hoặc `tuition_obligations SET offer_id = …` khi worker đang chạy | Trigger 1b từ chối; worker xong bình thường |

## 6. Danh mục ràng buộc toàn vẹn (dùng cho test T-014)

| Mã | Ràng buộc | Chặn lỗi gì | Test âm tính gợi ý |
|---|---|---|---|
| C-01 | UQ `lower(username)` | Trùng tên đăng nhập | Tạo hai tài khoản khác hoa/thường |
| C-02 | Một `teacher_admin` ACTIVE | Tạo thêm quản trị | Chèn quản trị thứ hai |
| C-03 | UQ `students.account_id` | Hai học sinh một tài khoản | Hai job gắn cùng tài khoản |
| C-04, C-05 | UQ quan hệ phụ huynh, một người giám hộ chính | Trùng quan hệ | Thêm lại cùng cặp |
| C-06 | UQ `parent_credentials.account_id` | Hai khóa phụ huynh | — |
| C-07, C-08 | UQ `token_hash`; một token kích hoạt còn hiệu lực | Dùng lại token | Dùng token ACTIVATE lần 2 |
| C-09 | UQ `admission_requests.idempotency_key` | Gửi form hai lần | Gửi lặp cùng khóa |
| C-10 | Một offer mở mỗi (học sinh, lớp) | Offer trùng | Tạo offer thứ hai |
| C-11 | UQ `provisioning_jobs.offer_id` | Cấp tài khoản hai lần | Hai webhook VERIFIED cho một offer |
| C-12 | Một enrollment ACTIVE/PAUSED mỗi (học sinh, lớp) | Ghi danh trùng | Job chạy lại |
| C-13 | UQ `enrollments.offer_id` | Một offer hai ghi danh | — |
| C-14, C-15 | UQ `reference_code`; một khoản đầu mỗi offer | Đối soát sai | — |
| C-16 | UQ intent theo provider/môi trường/tài khoản/order | Trùng intent | — |
| C-17, C-18 | UQ (`provider`, `environment`, `merchant_account`, `provider_txn_id`) ở inbox và giao dịch | Webhook lặp, replay | Gửi lại cùng sự kiện → ACK thành công, không tạo gì mới; cùng ID khác nội dung → `provider_event_conflicts` + REVIEW; hai ID cho cùng obligation → REVIEW |
| C-19, C-20 | Số lần làm; một lượt đang làm | Làm song song | Mở hai tab bắt đầu cùng lúc |
| C-21, C-21b | Ba tổ hợp nộp hợp lệ, kiểm NULL tường minh; trigger khớp tài khoản | Phụ huynh nộp bài; nộp hộ tài khoản khác | Các tổ hợp (`account`, NULL), (NULL, `PARENT`), (`account`, `PARENT`), tài khoản không phải của học sinh, tự nộp sai cột → DB từ chối |
| C-22 | Một câu trả lời mỗi câu hỏi mỗi lượt | Ghi đè, trùng | — |
| C-23 | Một điểm hiện hành mỗi bài | Hai điểm | — |
| C-24 | Không chồng giờ buổi học | Trùng lịch dạy | Tạo buổi chồng 15 phút |
| C-25 | Một bản ghi điểm danh mỗi (buổi, học sinh) | Điểm danh trùng | Gửi điểm danh hai lần |
| C-26 | Phần thưởng idempotent | Cộng sao hai lần | Chạy lại job thưởng |
| C-27 | UQ `notifications.dedupe_key` | Gửi nhắc trùng | Chạy lại job nhắc |
| C-28 | Một bản CMS PUBLISHED mỗi trang | Hai bản cùng chạy | Hai lần xuất bản đồng thời |

## 7. Transaction bắt buộc (prompt §26)

| Nghiệp vụ | Trong cùng một transaction |
|---|---|
| Ghi danh | Tạo enrollment + kiểm C-12 + audit (+ tạo enrollment mới và đóng enrollment cũ khi chuyển lớp) |
| Xác nhận thanh toán | Giao dịch → VERIFIED + khóa và cập nhật obligation (`paid_vnd`, `status`) + chèn provisioning job (outbox) + audit |
| Cấp tài khoản | Toàn bộ §5.6 bước 1–6, khóa theo §5.7 |
| Nộp bài | Khóa attempt + kiểm `deadline_at` và chế độ + lưu câu trả lời + chuyển SUBMITTED + chấm tự động (hoặc xếp hàng chấm) |
| Công bố điểm | Grade → PUBLISHED (+ `grade_revisions` khi sửa) + tạo thông báo + audit |
| Điểm danh | Ghi `attendance_records` + cập nhật `sessions_used` + audit |
| Cập nhật công nợ | Mọi thay đổi `paid_vnd` đi cùng thay đổi trạng thái giao dịch tương ứng (VERIFIED hoặc REVERSED), không cập nhật rời |
| Đảo giao dịch | §5.2b: giao dịch → REVERSED + giảm `paid_vnd` + tính lại trạng thái obligation + thông báo cô Thư nếu job đã SUCCEEDED + audit, khóa theo §5.7 |

Thông báo và email gửi **sau** commit qua outbox (`notifications.status='QUEUED'`), không gửi trong transaction.

## 8. Chỉ mục chính (đề xuất, đo lại khi có dữ liệu)

- `enrollments (student_id) WHERE status IN ('ACTIVE','PAUSED')`: kiểm quyền học sinh trong mọi request.
- `class_sessions (class_id, starts_at)`: lịch.
- `assignments`/`assignment_targets (class_id)`, `(student_id)`: danh sách bài tập.
- `attempts (student_id, assignment_id)`.
- `tuition_obligations (status, due_date)`: nhắc học phí, hàng quá hạn.
- `payment_transactions (status) WHERE status='REVIEW'`: hàng chờ của cô Thư.
- `admission_requests (status, created_at DESC)`.
- `audit_events (entity_type, entity_id, occurred_at DESC)`.

## 9. Phân quyền dữ liệu (đầu vào cho T-008)

- Học sinh (chế độ S) chỉ đọc dữ liệu có `student_id` = chính mình, và nội dung lớp mà mình có enrollment hợp lệ theo `policy_settings.access.*` (BR-ACC-006).
- Parent Mode (PM) đọc cùng phạm vi học sinh đó, **trừ** `answer_key_json` chưa công bố, nháp điểm và tin nhắn nội bộ của giáo viên. Không có quyền ghi vào `attempts`, `attempt_answers`, `submissions` (C-21). Được ghi `messages` với `sender_mode='PARENT'`.
- `teacher_admin` đọc/ghi toàn bộ, trừ: không sửa bảng chỉ-INSERT, không đọc `secret_hash`, `password_hash`, `token_hash`.
- RLS là lớp thứ hai. Lớp thứ nhất là kiểm tra trong service theo guard ở IA §4.

## 10. Vòng đời dữ liệu

Thời hạn lưu, xóa và ẩn danh hóa theo `Privacy_Consent_Design.md` (T-013). Riêng mô hình này:

- `provider_events.normalized_json` giữ theo hạn chứng từ kế toán (D-27 xác nhận). Không lưu số tài khoản ngân hàng đầy đủ.
- `auth_sessions`, `parent_sessions`, `one_time_tokens` hết hạn được xóa định kỳ sau 30 ngày (đề xuất). Nhật ký liên quan vẫn nằm trong `audit_events`.
- Media bài nộp và ghi âm (`P-VOICE`) theo hạn của mục đích tương ứng ở T-013.

## 11. Câu hỏi mở và rủi ro

- **Học sinh trùng:** không có định danh duy nhất tự nhiên (trẻ em thường chưa có CCCD). `dedupe_key` chỉ gợi ý; cô Thư quyết định gắn học sinh cũ ở bước tạo offer. Rủi ro: tạo hai hồ sơ cho một học sinh. Giảm bằng màn hình gợi ý trùng trong `/studio/admissions`.
- **Sĩ số lớp nhóm:** CK 2–10 là đề xuất. Cần cô Thư xác nhận mức tối thiểu.
- **Một giáo viên:** C-02 và C-24 dựa trên giả định một giáo viên (D-23). Mở D-23 thì thêm `teacher_id` vào `classes`, `class_sessions` và C-24.
- **Xem nhiều con (D-09):** schema đã có `guardians` và quan hệ nhiều-nhiều; chưa có phiên phụ huynh xem nhiều con.
- **Biến thể IELTS và bảng quy đổi:** `ielts_conversion_ref` trỏ tới cấu hình theo T-015, chưa có bảng riêng. Sẽ thêm khi T-015 chốt định dạng cấu hình.
- **Mô hình CMS** là đề xuất ở IA §8, cụ thể hóa ở §4.9. Codex kiểm khi review.
