# Ma trận phân quyền

- **Task:** T-008 · **Agent:** Claude (AGENT-04) · **Reviewer:** Codex (AGENT-08) · **Trạng thái:** sửa theo review vòng 1, chờ review vòng 2
- **Nguồn:** Blueprint §18; BR-ACC-001…014; BR-PRO-005, BR-PRO-010; prompt v3.0 §14, §27; IA §3, §3.1, §4 (guard từng route); DATA_MODEL §4, §5, §9; T-013.
- **Phụ thuộc mở:** D-08 (cách xác thực Parent Mode), D-09 (xem nhiều con), D-23 (thêm giáo viên). Khi D-23 mở, ma trận thêm vai trò mới; hiện chỉ có một `teacher_admin`.

---

## 1. Chủ thể

| Mã | Chủ thể | Xác định ở máy chủ bằng |
|---|---|---|
| G | Khách (chưa đăng nhập) | Không có `auth_sessions` hợp lệ |
| T | Người cầm token (`tok:activate`, `tok:reset`, `tok:pay`) | `one_time_tokens` hợp lệ đúng mục đích (IA §3.1) |
| SA | Tài khoản học sinh, chưa chọn chế độ | `auth_sessions.active_mode='NONE'`, role `student_account` |
| S | Học sinh, chế độ Student | `auth_sessions.active_mode='STUDENT'` |
| PM | Phụ huynh, chế độ Parent | `parent_sessions` hợp lệ, gắn với `auth_session` còn hiệu lực |
| TA | Cô Thư | Role `teacher_admin`, tài khoản `ACTIVE` |
| SYS | Job nền (provisioning, nhắc lịch, báo cáo) | Chạy phía máy chủ, không có phiên người dùng |
| WH | Webhook nhà cung cấp thanh toán | Chữ ký hợp lệ theo T-010; **không** phải người dùng, không có quyền đọc |

S và PM loại trừ nhau trong một request: một request mang cookie PM hợp lệ được xử lý là PM, không bao giờ cộng dồn quyền S. Chuyển từ PM về S phải qua `/auth/choose-mode`, việc này thu hồi `parent_sessions` (D-37).

**Ghi nghiệp vụ và vòng đời phiên.** PM chỉ có **hai quyền ghi nghiệp vụ**: M-01 (tin nhắn, `sender_mode='PARENT'`) và F-08 (tải ảnh chứng từ). Các thao tác vòng đời phiên không phải ghi nghiệp vụ: rời Parent Mode, đăng xuất, phiên hết hạn. Chúng chỉ đổi `parent_sessions.revoked_at` hoặc `auth_sessions`, không chạm dữ liệu học tập, tài chính hay tuyển sinh.

## 2. Ký hiệu

- **R** đọc · **C** tạo · **U** sửa · **D** xóa/lưu trữ · **X** thực thi hành động · **—** cấm (trả 403, hoặc 404 khi việc trả 403 làm lộ sự tồn tại của tài nguyên).
- **own**: chỉ dữ liệu của học sinh gắn với tài khoản đang đăng nhập (`students.account_id = account_id` của phiên).
- **enrolled**: chỉ nội dung của lớp có enrollment hợp lệ theo `policy_settings.access.*` (BR-ACC-006).
- **pub**: chỉ bản đã xuất bản và được phép công khai.
- **A**: ghi `audit_events` bắt buộc.
- **RA**: TA phải xác thực lại (nhập mật khẩu trong 10 phút gần nhất, đề xuất) trước khi làm.

## 3. Ma trận hành động

### 3.1 Công khai và tuyển sinh

| # | Hành động | G | S | PM | TA | Điều kiện / ghi chú |
|---|---|---|---|---|---|---|
| P-01 | Xem trang S01/S02 | R pub | R pub | R pub | R pub + xem trước nháp | Xem trước chỉ qua draft mode (IA §4) |
| P-02 | Gửi form tuyển sinh | C | — | — | — | Hành động của **G**. Handler không đọc cookie phiên nào, không gắn `account_id` hay `student_id` từ phiên; người đã đăng nhập gửi form cũng được xử lý như khách, phiên S, PM, TA không cho thêm quyền gì. Giới hạn tần suất, đồng ý `P-ADM`; không tạo tài khoản (BR-ACC-002) |
| P-03 | Xem, xử lý yêu cầu tuyển sinh | — | — | — | R U A | |
| P-04 | Tạo, duyệt, hủy offer | — | — | — | C U X A | Duyệt tạo khoản thu đầu và `tok:pay` |
| P-05 | Mở trang thanh toán | T (`tok:pay`) | T | T | R | Chỉ thông tin tối thiểu của đúng một khoản thu |
| P-06 | Tạo tài khoản học sinh | — | — | — | — (chỉ qua SYS) | SYS theo DATA_MODEL §5.6. TA không tạo tay ngoài luồng này |

### 3.2 Tài khoản và chế độ

| # | Hành động | G/T | SA | S | PM | TA | Ghi chú |
|---|---|---|---|---|---|---|---|
| A-01 | Đăng nhập | X | — | — | — | — | |
| A-02 | Kích hoạt, đặt mật khẩu lần đầu | T (`tok:activate`) | — | — | — | — | Dùng một lần |
| A-03 | Quên, đặt lại mật khẩu | X / T (`tok:reset`) | — | — | — | — | Phản hồi đồng nhất |
| A-04 | Đổi mật khẩu của mình | — | X | X | — | X RA | PM không đổi được mật khẩu tài khoản của con |
| A-05 | Chọn chế độ Student | — | X | X | X | — | Vòng đời phiên, không phải ghi nghiệp vụ. Từ PM về S thì thu hồi `parent_sessions` (D-37) |
| A-06 | Vào Parent Mode | — | X (xác thực D-08) | X (xác thực D-08) | — | — | Sai 5 lần khóa 15 phút; không có đường tắt từ S |
| A-07 | Xem, thu hồi phiên của mình | — | R U | R U | R | R U | PM xem được, không thu hồi phiên của tài khoản |
| A-14 | Xem hồ sơ tài khoản của mình | — | R own | R own | R own | R own | Chỉ đọc; sửa hồ sơ học sinh theo A-08 |
| A-08 | Sửa hồ sơ học sinh (tên, ngày sinh) | — | — | — | — | U A | Học sinh và phụ huynh gửi yêu cầu qua tin nhắn |
| A-09 | Khóa, mở, vô hiệu hóa, khôi phục tài khoản | — | — | — | — | X A RA | Thu hồi mọi phiên trong cùng transaction |
| A-10 | Cấp lại link kích hoạt | — | — | — | — | X A | Link cũ mất hiệu lực |
| A-11 | Đặt lại khóa Parent Mode | — | — | — | — | X A RA | MVP chỉ TA làm (D-20a) |
| A-12 | Liên kết, gỡ phụ huynh | — | — | — | — | C U A | |
| A-13 | Đặt mật khẩu hộ học sinh | — | — | — | — | — | Cấm: TA chỉ gửi link đặt lại |

### 3.3 Học tập

| # | Hành động | S | PM | TA | Ghi chú |
|---|---|---|---|---|---|
| L-01 | Xem khóa, bài, học liệu | R enrolled | R enrolled (chỉ tiêu đề, lịch, tiến độ; không phát media) | R C U D | PM không phát video/audio bài giảng (D-38) |
| L-02 | Soạn, xuất bản khóa học, sao chép bài | — | — | C U X A (xuất bản) | |
| L-03 | Tải media lên | — (trừ bài nộp, L-09) | — | C | Kiểm MIME thật, kích thước |
| L-04 | Xem danh sách bài tập, hạn nộp | R own | R own | R | |
| L-05 | Bắt đầu lượt làm bài | C own | **—** | — | BR-ACC-008 |
| L-06 | Lưu câu trả lời | U own (lượt IN_PROGRESS) | **—** | — | Từ chối sau `deadline_at` |
| L-07 | Nộp bài, nộp đề thi | X own | **—** | — | C-21 chặn thêm ở DB |
| L-08 | Xem đáp án, lời giải | R own, theo `review_policy` | R own, theo `review_policy` | R | Không bao giờ trước khi được phép |
| L-09 | Tải tệp, ảnh, ghi âm cho bài nộp | C own | **—** | R | Cần đồng ý `P-VOICE` cho ghi âm |
| L-10 | Chơi game, flashcard | X enrolled | — | X (xem trước) | |
| L-11 | Xem tiến độ, phần thưởng | R own | R own | R | |
| L-12 | Cộng phần thưởng | — | — | X (thủ công, A) | SYS cộng tự động (C-26) |
| L-13 | Đặt band mục tiêu IELTS | U own | — | R U | F-14.6; `students.ielts_target_band` |
| L-14 | Tạo, giao bài tập, đề cho lớp hoặc học sinh | — | — | C U X A | `assignments`, `assignment_targets` |

### 3.4 Chấm điểm

| # | Hành động | S | PM | TA | Ghi chú |
|---|---|---|---|---|---|
| G-01 | Chấm, nhập điểm nháp | — | — | C U | |
| G-02 | Công bố điểm | — | — | X A | |
| G-03 | Sửa điểm đã công bố | — | — | U A (bắt buộc lý do) | `grade_revisions` |
| G-04 | Xem điểm đã công bố | R own | R own | R | Điểm nháp: chỉ TA |
| G-05 | Xem nhận xét | R own | R own (chỉ mục `visible_to_parent`) | R C U | |

### 3.5 Lớp, lịch, điểm danh

| # | Hành động | S | PM | TA | Ghi chú |
|---|---|---|---|---|---|
| C-01 | Xem lớp của mình, link họp | R enrolled | R enrolled (lịch; **không** link họp) | R | Link họp chỉ S và TA (D-38) |
| C-02 | Tạo, sửa lớp, sĩ số, link họp | — | — | C U D A | |
| C-03 | Tạo, đổi, hủy buổi học, học bù | — | — | C U X A | C-24 chặn trùng giờ |
| C-04 | Điểm danh | — | — | C U A | C-25 |
| C-05 | Xem điểm danh | R own | R own | R | |
| C-06 | Gửi yêu cầu nghỉ, đổi lịch | — (MVP qua tin nhắn) | — (V1.5, D-20a) | R U | |

### 3.6 Học phí và thanh toán

| # | Hành động | G/T | S | PM | TA | WH | Ghi chú |
|---|---|---|---|---|---|---|---|
| F-01 | Xem học phí công khai | R pub | R pub | R pub | R | — | |
| F-02 | Xem khoản phải thu, lịch sử thanh toán | T (một khoản, tối thiểu) | — | R own | R | — | Học sinh không thấy thông tin tài chính (D-39) |
| F-03 | Tạo, hủy khoản thu, sửa gói học phí | — | — | — | C U X A | — | |
| F-04 | Ghi nhận thanh toán tay | — | — | — | C X A RA | — | Theo điều kiện ghi nhận tay ở DATA_MODEL §5.2b (biên nhận hoặc mã sao kê + ghi chú); thiếu thì từ chối |
| F-05 | Gửi sự kiện thanh toán | — | — | — | — | C | Chỉ ghi `provider_events`; mọi quyết định trạng thái do máy chủ |
| F-06 | Xử lý hàng REVIEW (duyệt, từ chối) | — | — | — | X A RA | — | Đối soát có bằng chứng (DATA_MODEL §5.2b); không bỏ qua V3–V6, V8 |
| F-07 | Đánh dấu hoàn tiền, đảo giao dịch | — | — | — | X A RA | — | D-12 |
| F-08 | Tải ảnh chứng từ chuyển khoản | T (`tok:pay`) | — | C own | R | — | Chỉ là chứng cứ để đối chiếu, không làm VERIFIED |
| F-09 | Xem, tải phiếu thu | — | — | R own | R C | — | |
| F-10 | Báo cáo doanh thu | — | — | — | R | — | |
| F-11 | Đổi `policy_settings` | — | — | — | — | — | **Chỉ Human Owner** qua quy trình triển khai, có nhật ký; không có giao diện trong Studio ở MVP |

### 3.7 Giao tiếp và báo cáo

| # | Hành động | S | PM | TA | Ghi chú |
|---|---|---|---|---|---|
| M-01 | Gửi, đọc tin nhắn với cô Thư | C R own (`sender_mode=STUDENT`) | C R own (`sender_mode=PARENT`) | C R | S và PM thấy cùng một luồng; mỗi tin ghi rõ ai gửi |
| M-02 | Gửi thông báo cho lớp, học sinh | — | — | C X | |
| M-03 | Xem thông báo | R own | R own | R | |
| M-04 | Tạo, gửi báo cáo học tập | — | R own (`status='SENT'`) | C X | |
| M-05 | Xuất dữ liệu (Excel, PDF) | — | — | X A RA | Làm sau, trừ khi D-20c duyệt |
| M-06 | Nhập học viên từ Excel | — | — | X A | Không tạo tài khoản |

### 3.8 CMS và quản trị hệ thống

| # | Hành động | TA | Còn lại | Ghi chú |
|---|---|---|---|---|
| S-01 | Sửa nháp Landing CMS, Homepage CMS | C U | — | Kiểm schema ở máy chủ |
| S-02 | Xem trước | X | — | Draft mode chỉ bật cho TA |
| S-03 | Xuất bản, khôi phục | X A | — | C-28 |
| S-04 | Xuất bản thành tích, ảnh lớp | X A | — | Chỉ khi đủ đồng ý `P-PUBLIC` (BR-PRO-005) |
| S-05 | Quản lý media dùng chung | C U D | — | Không xóa media đang được tham chiếu |
| S-06 | Xem nhật ký kiểm toán | R | — | Không sửa, không xóa |
| S-07a | Xem trạng thái sao lưu, cấu hình hiện hành | R | — | Studio chỉ hiển thị |
| S-07b | Khôi phục dữ liệu từ bản sao lưu | — | — | **Chỉ Human Owner** trên hạ tầng, có nhật ký; không có nút trong Studio (D-40) |
| S-08 | Ghi, thu hồi đồng ý thay người dùng | C A | — | Theo T-013; ghi phương thức xác minh |

### 3.9 Route → guard → hành động (đủ 80 route của IA §4)

Guard lấy nguyên từ IA §4. Chủ thể theo guard: `pub` = mọi chủ thể, xử lý như G; `tok:*` = T đúng mục đích; `auth` = SA, S, PM, TA; `auth:SA` = SA (và S, PM khi quay về chọn chế độ); `S`, `PM`, `TA` như §1. Route không có hành động trong bảng này bị từ chối (§5 mục 4). Cột "Mở" là release gate theo IA §4: route "Làm sau" trả 404 ở MVP; route có phần làm sau chỉ mở phần MVP.

`scripts/check_permission_routes.py` đối chiếu bảng này với IA §4: cùng tập route ID, cùng guard, mọi mã hành động đều có ở §3. Script còn bắt route trùng và ô hành động không đúng cú pháp. Lệnh: `python -I scripts/check_permission_routes.py`; thêm `--self-test` để kiểm chính script bằng 6 bản sao làm hỏng có chủ đích.

| Route | Guard | Hành động | Phạm vi | Mở |
|---|---|---|---|---|
| R-S01-01 | pub | P-01, P-02 | pub | MVP |
| R-S02-01 | pub | P-01 | pub | MVP |
| R-S02-02 | pub | P-01 | pub | MVP |
| R-S02-03 | pub | P-01 | pub | MVP |
| R-S02-04 | pub | P-01 | pub | MVP |
| R-S02-05 | pub | P-01 | pub (`classes.listed_publicly`) | MVP |
| R-S02-06 | pub | P-01 | pub | MVP |
| R-S02-07 | pub | P-01 | pub (`classes.listed_publicly`, không `meeting_url`) | MVP |
| R-S02-08 | pub | P-01, F-01 | pub | MVP |
| R-S02-09 | pub | P-01, P-02 | pub | MVP |
| R-S02-10 | pub | P-01, P-02 | pub | MVP |
| R-S02-11 | pub | P-01, P-02 | pub | MVP |
| R-S02-12 | pub | P-01, P-02 | pub | MVP |
| R-S02-13 | pub | P-01, P-02 | pub | MVP |
| R-S02-14 | tok:pay | P-05, F-02, F-08 | một khoản thu của token | MVP |
| R-S02-15 | pub | P-01 | pub, dữ liệu giả | MVP (D-33) |
| R-S02-16 | pub | P-01 | pub | Làm sau |
| R-S02-17 | pub | P-01 | pub | Làm sau |
| R-S02-18 | pub | P-01 | pub, chỉ mục đã xuất bản theo S-04 | Làm sau |
| R-S02-19 | pub | P-01 | pub, chỉ mục đã xuất bản theo S-04 | Làm sau |
| R-S02-20 | pub | P-01 | pub | MVP |
| R-S02-21 | pub | P-01 | pub | MVP |
| R-S02-22 | pub | P-01 | pub | MVP |
| R-S02-23 | pub | P-01 | pub | MVP |
| R-S03-01 | pub | A-01 | — | MVP |
| R-S03-02 | tok:activate | A-02 | tài khoản của token | MVP |
| R-S03-03 | pub | A-03 | — (phản hồi đồng nhất) | MVP |
| R-S03-04 | tok:reset | A-03 | tài khoản của token | MVP |
| R-S03-05 | auth:SA | A-05 | own | MVP |
| R-S03-06 | auth:SA | A-06 | own | MVP |
| R-S03-07 | auth | A-14, A-04 | own (PM chỉ A-14) | MVP |
| R-S03-08 | auth | A-07 | own | MVP |
| R-S04A-01 | S | L-04, L-11, C-01, M-03 | own, enrolled | MVP |
| R-S04A-02 | S | C-01 | enrolled | MVP |
| R-S04A-03 | S | L-01, L-11 | enrolled, own | MVP |
| R-S04A-04 | S | L-01 | enrolled | MVP |
| R-S04A-05 | S | L-01 | enrolled | MVP |
| R-S04A-06 | S | L-04 | own | MVP |
| R-S04A-07 | S | L-04, L-05, L-06, L-07, L-09 | own | MVP |
| R-S04A-08 | S | L-05, L-06, L-07, L-10 | own, enrolled | MVP |
| R-S04A-09 | S | L-10 | enrolled | MVP (sổ tay cá nhân làm sau) |
| R-S04A-10 | S | L-10 | enrolled | MVP |
| R-S04A-11 | S | L-04 | own | MVP |
| R-S04A-12 | S | L-05, L-06, L-07 | own | MVP |
| R-S04A-13 | S | G-04, G-05, L-08, L-11 | own | MVP |
| R-S04A-14 | S | L-11 | own | MVP (chứng nhận làm sau) |
| R-S04A-15 | S | C-01, C-05 | enrolled, own | MVP |
| R-S04A-16 | S | M-01, M-03 | own | MVP |
| R-S04A-17 | S | A-14, L-13 | own | MVP (mục tiêu chung làm sau) |
| R-S04B-01 | PM | L-04, L-11, G-04, C-05 | own | MVP |
| R-S04B-02 | PM | C-01 | enrolled, không `meeting_url` | MVP |
| R-S04B-03 | PM | C-05 | own | MVP |
| R-S04B-04 | PM | L-04 | own | MVP |
| R-S04B-05 | PM | G-04, G-05, L-08 | own | MVP |
| R-S04B-06 | PM | L-11 | own | MVP |
| R-S04B-07 | PM | M-04 | own, `status='SENT'` | MVP |
| R-S04B-08 | PM | F-02, F-08, F-09 | own | MVP |
| R-S04B-09 | PM | M-01, M-03 | own | MVP |
| R-S04B-10 | PM | C-06 | own | V1.5 (D-20a); 404 ở MVP |
| R-S05-01 | TA | P-03, G-01, F-02 | toàn bộ | MVP |
| R-S05-02 | TA | P-03, P-04 | toàn bộ | MVP |
| R-S05-03 | TA | A-08, A-09, A-10 | toàn bộ | MVP |
| R-S05-04 | TA | C-02 | toàn bộ | MVP |
| R-S05-05 | TA | C-03 | toàn bộ | MVP |
| R-S05-06 | TA | L-02 | toàn bộ | MVP |
| R-S05-07 | TA | L-02, L-03 | toàn bộ | MVP |
| R-S05-08 | TA | L-02, L-14 | toàn bộ | MVP |
| R-S05-09 | TA | L-02, L-14 | toàn bộ | MVP |
| R-S05-10 | TA | L-02, L-10 | toàn bộ | MVP |
| R-S05-11 | TA | G-01, G-02, G-03, G-05 | toàn bộ | MVP |
| R-S05-12 | TA | C-04 | toàn bộ | MVP |
| R-S05-13 | TA | F-02, F-03, F-04, F-06, F-07, F-09 | toàn bộ | MVP |
| R-S05-14 | TA | A-11, A-12, G-05 | toàn bộ | MVP |
| R-S05-15 | TA | M-02 | toàn bộ | MVP |
| R-S05-16 | TA | M-04, M-05, M-06, F-10 | toàn bộ | MVP (M-05 chờ D-20c) |
| R-S05-17 | TA | S-06, S-07a, S-08 | toàn bộ | MVP |
| R-S05-CMS-01 | TA | S-01, S-02, S-03 | toàn bộ | MVP |
| R-S05-CMS-02 | TA | S-01, S-02, S-03 | toàn bộ | MVP |
| R-S05-CMS-03 | TA | S-01, S-03, S-04 | toàn bộ | MVP |
| R-S05-CMS-04 | TA | S-05, L-03 | toàn bộ | MVP |

Test đại diện theo guard (T-014): mỗi guard một route, mỗi route gọi bằng mọi chủ thể không được phép.

| Guard | Route mẫu | Chủ thể bị chặn → kết quả |
|---|---|---|
| pub | R-S02-13 | Phiên PM gửi form → bản ghi không có `account_id`, `student_id` (như G) |
| tok:pay | R-S02-14 | Không token, token sai mục đích (`ACTIVATE`), token hết hạn → thông báo chung |
| tok:activate | R-S03-02 | Token `RESET` hoặc `PAY` → thông báo chung |
| tok:reset | R-S03-04 | Token đã dùng → thông báo chung |
| auth | R-S03-08 | G → 401; PM gọi thu hồi phiên → 403 |
| auth:SA | R-S03-06 | G → 401; TA → 403 |
| S | R-S04A-07 | G → 401; PM, TA → 403 |
| PM | R-S04B-08 | G → 401; S (không có phiên PM) → 403 |
| TA | R-S05-13 | G → 401; S, PM → 403 |

## 4. Phạm vi dữ liệu và chính sách RLS

### 4.1 Vai trò cơ sở dữ liệu và ngữ cảnh phiên

| Vai trò DB | Dùng cho | Quyền |
|---|---|---|
| `app_owner` | Migration (Human Owner chạy) | Sở hữu bảng. Không dùng lúc chạy |
| `app_user` | Request web của G, T, SA, S, PM, TA | Không phải chủ bảng, không `BYPASSRLS`. Mọi bảng bật `ENABLE` và `FORCE ROW LEVEL SECURITY` |
| `app_worker` | SYS (provisioning, nhắc lịch, chấm tự động, xử lý `provider_events`) | Vai trò riêng, có chính sách riêng ở §4.2; không đăng nhập từ web |
| `app_ctx_reader` | Chỉ là chủ của `app.ctx()` và các hàm trợ giúp đọc ngữ cảnh (§4.1 mục 3) | `NOLOGIN`, không phải chủ bảng, không `BYPASSRLS`. Không vai trò đăng nhập nào là thành viên (`app_user` không `SET ROLE` sang được). Quyền đọc riêng ở dưới |
| `app_webhook` | WH | Chỉ `INSERT` vào `provider_events`; không `SELECT` bảng nào khác |

**Mô hình đe dọa của lớp RLS.** RLS chặn lỗi của lớp 1 trong code ứng dụng: thiếu điều kiện `WHERE`, dùng nhầm `student_id` từ request, gọi nhầm handler. RLS cũng chặn người chạy được SQL bằng `app_user` nhưng không giữ token phiên của nạn nhân. RLS **không** chặn kẻ đã chiếm tiến trình máy chủ và đọc được token phiên đang xử lý; trường hợp đó thuộc threat model T-012.

**Ngữ cảnh lấy từ token phiên, không từ ID tự khai.** Giá trị ID trong biến phiên (GUC) do người gọi tự `SET` được, nên chính sách **không** tin GUC chứa `account_id`, `student_id` hay `principal`.

1. Đầu mỗi transaction, máy chủ gọi `SELECT app.set_context($1)`, với `$1` là token phiên thô lấy từ cookie (auth hoặc parent), hoặc token một lần (`tok:*`). Hàm chỉ lưu token vào GUC `app.session_token` bằng `set_config(..., true)` (`SET LOCAL`). Hàm không nhận ID.
2. `app.ctx()` là hàm `SECURITY DEFINER`, `STABLE`, chủ hàm là `app_ctx_reader`, `search_path = pg_catalog, app`. Hàm băm token, tra `auth_sessions`, `parent_sessions` hoặc `one_time_tokens` (còn hạn, chưa thu hồi, phiên cha còn hiệu lực), rồi trả `(principal, account_id, student_id, token_subject)`. Token sai hoặc rỗng thì trả principal NULL, tức là từ chối.
3. Các hàm trợ giúp đều đọc từ `app.ctx()`, không đọc GUC ID:
   - `app.principal()`, `app.account_id()`, `app.student_id()`.
   - `app.me()`: principal là S hoặc PM, và `students.id = app.student_id()` với `students.account_id = app.account_id()`.
   - `app.is_ta()`: principal là TA và tài khoản `ACTIVE`.
   - `app.enrolled(class_id)`: học sinh của ngữ cảnh có enrollment hợp lệ ở lớp đó theo `policy_settings.access.*`.
4. Muốn đóng vai học sinh B hay cô Thư, người gọi SQL phải có token phiên hợp lệ của B hay của cô Thư. Đó là cùng mức với đánh cắp cookie, không còn là việc tự khai.
5. **Đường đọc khởi đầu cho `app.ctx()`.** Mọi bảng bật `FORCE ROW LEVEL SECURITY`, nên kể cả chủ hàm cũng cần chính sách. Các bảng `auth_sessions`, `parent_sessions`, `one_time_tokens`, `user_accounts`, `students`, `parent_access_relationships` có thêm một chính sách riêng `FOR SELECT TO app_ctx_reader USING (true)`. Chính sách này không gọi `app.ctx()`, nên không có đệ quy. Các chính sách của `app_user` trên `students`, `user_accounts` gọi `app.ctx()`; hàm chạy với quyền `app_ctx_reader` và chỉ gặp chính sách `USING (true)` kể trên. `app_ctx_reader` chỉ được cấp `SELECT` các cột cần tra: `token_hash`, `expires_at`, `revoked_at`, `account_id`, `auth_session_id`, `active_mode`, `purpose`, `subject_type`, `subject_id`, `use_count`, `max_uses`; `user_accounts.status`, `role`; `students.id`, `account_id`; quan hệ `status`. Không cấp `password_hash`, `secret_hash`.
6. Quyền: `app_user` chỉ được `EXECUTE` các hàm `app.*` công khai; `REVOKE ALL` trên schema `app` cho `PUBLIC`; `app_user` không có `CREATE` trên schema `app`, nên không thay được hàm (chỉ chủ hàm hoặc `app_owner` khi migration).
7. **Chủ các hàm nghiệp vụ.** Mỗi nhóm hàm `SECURITY DEFINER` ở §4.3–4.5 có một vai trò chủ riêng. Các vai trò này đều `NOLOGIN`, không `BYPASSRLS`, không phải chủ bảng, và không có thành viên. Mỗi vai trò chỉ có đúng các quyền SQL và chính sách RLS liệt kê dưới đây. Chính sách của chúng **vẫn** dùng `app.ctx()`, nên kể cả khi thân hàm có lỗi, hàm cũng không ghi được dữ liệu của học sinh khác.

| Vai trò chủ hàm | Hàm | GRANT (bảng: cột) | Chính sách RLS `TO` vai trò này |
|---|---|---|---|
| `app_fn_learning` | `start_attempt`, `save_answer`, `submit_attempt`, `save_submission`, `attach_submission_file`, `submit_submission` | `SELECT`: `assignments`, `assignment_targets`, `assessment_versions (id, assessment_id, version_no, time_limit_sec, attempt_limit, published_at)`, `assessment_items`, `question_versions (id, question_id, version_no)`, `enrollments`, `classes (id, status)`, `media_assets (id, owner_type, owner_id, scan_status, mime_type)`, `consent_events`. `SELECT, INSERT`: `attempts`, `attempt_answers`, `submissions`, `submission_files`. `UPDATE`: `assignment_targets (assignment_id)` chỉ để `start_attempt` khóa được dòng bằng `FOR NO KEY UPDATE` (PostgreSQL đòi quyền UPDATE ít nhất một cột cho SELECT có khóa), `attempts (status, submit_kind, submitted_at, submitted_by_account_id, submitted_in_mode)`, `attempt_answers (response_json)`, `submissions (text_body, status, submitted_at, submitted_by_account_id, submitted_in_mode)`. Không `DELETE` | `SELECT`, `INSERT … WITH CHECK`, `UPDATE USING … WITH CHECK` trên 4 bảng bài làm: `student_id = app.student_id() AND app.principal() = 'S'` (bảng con qua join tới dòng cha). `SELECT` trên các bảng tra cứu: `USING (true)` cho `assessment_items`, `question_versions`, `classes`; `assessment_versions`: `USING (published_at IS NOT NULL)`; còn lại giới hạn theo `app.student_id()`. `assignment_targets`: `FOR UPDATE USING (student_id = app.student_id() OR app.enrolled(class_id)) WITH CHECK (false)`, nên khóa được dòng của đích hợp lệ nhưng mọi UPDATE thật đều bị từ chối |
| `app_fn_secret` | `review_answers`, `meeting_link` (§4.3) | `SELECT`: `question_versions (answer_key_json, accepted_variants_json, explanation, id)`, `attempts (id, student_id, assessment_version_id, status, submitted_at)`, `attempt_answers (attempt_id, question_version_id, response_json)`, `assessment_items (assessment_version_id, question_version_id, position)`, `assessment_versions (id, review_policy)`, `grades (attempt_id, status)`, `classes (meeting_url, id)`, `class_sessions (meeting_url, class_id, id)`, `enrollments` | `SELECT USING (true)` trên các bảng này. Quyết định cho xem nằm trong thân hàm: principal, own, `review_policy` **của `assessment_versions` mà lượt làm bài ghim** (`attempts.assessment_version_id`, không lấy version hiện hành của đề), `app.enrolled`. Hàm chỉ đọc, không có quyền ghi |
| `app_fn_media` | `media_url`, các hàm tải lên (§4.5) | `SELECT`: `media_assets`, `learning_resources`, `submission_files`, `submissions (id, student_id)`, `messages (id, thread_id, attachments)`, `message_threads (id, student_id)`, `payment_transactions (id, obligation_id, evidence_media_id)`, `tuition_obligations (id, student_id)`, `reports (id, student_id, status, file_media_id)`, `receipts`. `INSERT`: `media_assets` | `SELECT USING (true)`. `INSERT WITH CHECK` gắn `owner_id` với `app.student_id()`, hoặc với khoản thu của token `tok:pay` |
| `app_ctx_reader` | `app.ctx()` và helper | Như mục 5 | Như mục 5 | Lệnh `app.set_context` không được ghi tham số vào log (`log_parameter_max_length = 0` cho vai trò `app_user`, `log_statement` không ở mức `all`).

`SET LOCAL` làm giá trị tự xóa khi commit hoặc rollback. Mỗi request chạy trong một transaction, nên kết nối trả về pool không mang token cũ.

shortcut: `app.ctx()` tra bảng phiên mỗi câu lệnh (hàm STABLE, PostgreSQL có thể gọi lại nhiều lần); đo ở T-014, chậm thì lưu kết quả đã kiểm vào bảng tạm `ON COMMIT DROP` do chính hàm `SECURITY DEFINER` sở hữu.

### 4.2 Chính sách theo nhóm bảng (`app_user` trừ khi ghi khác)

Ký hiệu: **own** = `student_id = app.student_id()` và `app.me()`. Ô trống = không có chính sách, tức là từ chối. Không có chính sách `DELETE` nào cho `app_user` ngoài các dòng ghi rõ; "xóa" nghiệp vụ là đổi trạng thái.

| Nhóm bảng | SELECT (USING) | INSERT (WITH CHECK) | UPDATE (USING / WITH CHECK) |
|---|---|---|---|
| `user_accounts`, `students`, `guardians`, `parent_access_relationships` | S, PM: dòng của mình (`id = app.account_id()` hoặc own; quan hệ `status='VERIFIED'`). TA: tất cả | TA: `guardians`, `parent_access_relationships`. Tài khoản và học sinh: chỉ `app_worker` (P-06) | S: `students.ielts_target_band` của own (L-13, cấp quyền cột riêng). TA: tất cả trừ cột bí mật |
| `parent_credentials`, `auth_sessions`, `parent_sessions`, `one_time_tokens` | Không có. Kiểm phiên, token qua hàm `SECURITY DEFINER` (`app.check_session`, `app.redeem_token(hash, purpose)`) trả số tối thiểu | Qua hàm đó | Qua hàm đó (thu hồi phiên A-07: chỉ `account_id = app.account_id()` và principal ≠ PM) |
| `admission_requests` | TA | G (mọi principal, xử lý như G): qua hàm `app.submit_admission()`; CHECK `status='NEW'`, `student_id IS NULL`, `guardian_id IS NULL` | TA |
| `enrollment_offers`, `enrollments`, `provisioning_jobs` | S, PM: `enrollments` own. TA: tất cả | `app_worker` (§5.6 DATA_MODEL). TA: offer | TA: offer; job `NEEDS_REVIEW → PENDING`. `app_worker`: theo §5.6 |
| `tuition_plans` | Mọi principal: gói công khai (view `public_tuition`). TA: tất cả | TA | TA |
| `tuition_obligations`, `payment_intents`, `payment_transactions`, `receipts` | PM: own (qua `obligation → offer → student`). T: chỉ qua `app.pay_view(token)`, một khoản, trường tối thiểu. S: không có (D-39). TA: tất cả | `app_worker`, TA qua hàm tài chính có RA (F-04) | `app_worker` và hàm tài chính theo DATA_MODEL §5.2b, §5.7. Không ghi trực tiếp |
| `provider_events` | `app_worker`. TA: view đã che `raw_payload` | `app_webhook` | `app_worker` (`provider_event_processing`) |
| Chương trình, khóa, bài, học liệu, `vocabulary_sets` | S: `app.enrolled(class)` và bản đã xuất bản. PM: như S nhưng không có `learning_resources` media (D-38). Mọi principal: phần công khai qua view CMS. TA: tất cả | TA | TA |
| `questions`, `question_versions`, `assessments`, `assessment_items` | S, PM: không đọc bảng gốc; đọc view `student_question_view` (không có cột bí mật, chỉ câu trong lượt của own). TA: tất cả | TA | TA (`question_versions` chỉ INSERT) |
| `assignments`, `assignment_targets` | S, PM: đích là own hoặc lớp `app.enrolled`. TA: tất cả | TA | TA |
| `attempts` | S, PM: own. TA: tất cả | Không có quyền INSERT trực tiếp. S gọi `app.start_attempt(assignment_id)` (§4.4) | Không có quyền UPDATE trực tiếp. S gọi `app.submit_attempt(attempt_id)`. `app_worker`: tự nộp khi hết giờ (C-21) |
| `attempt_answers` | S, PM: qua join `attempts` own; cột `auto_score`, `needs_manual` chỉ thấy sau khi chấm theo `review_policy`. TA: tất cả | Không trực tiếp. S gọi `app.save_answer(attempt_id, question_version_id, response_json)` | Không trực tiếp (cùng hàm). `auto_score`, `needs_manual`: chỉ `app_worker` và TA |
| `submissions`, `submission_files` | S, PM: own (tệp: qua join `submissions`). TA: tất cả | Không trực tiếp. S gọi `app.save_submission(assignment_id, text_body)`, `app.attach_submission_file(submission_id, media_id)` | Không trực tiếp. S gọi `app.submit_submission(submission_id)` |
| `grades`, `feedback`, `grade_revisions` | S: own, `status='PUBLISHED'`. PM: như S, `feedback.visible_to_parent`. TA: tất cả | TA. `grade_revisions`: chỉ INSERT | TA (`grades`) |
| `classes`, `class_sessions`, `schedule_rules` | S, PM: `app.enrolled(class)`, cột `meeting_url` không cấp (§4.3). TA: tất cả | TA | TA |
| `attendance_records`, `absence_requests` | S, PM: own. TA: tất cả | TA | TA |
| `progress_records`, `reward_grants`, `reward_definitions` | S, PM: own (định nghĩa: tất cả). TA: tất cả | `app_worker`, TA (L-12) | TA |
| `message_threads`, `messages` | S, PM: luồng có `student_id` own. TA: tất cả | S: luồng own, `sender_account_id = app.account_id()`, `sender_mode='STUDENT'`. PM: tương tự với `sender_mode='PARENT'`. TA: `sender_mode='TEACHER'` | `read_at` qua hàm `app.mark_read(id)`. Không sửa nội dung |
| `notifications` | Người nhận là tài khoản của ngữ cảnh. TA: tất cả | `app_worker`, TA (M-02) | `app_worker` |
| `reports` | PM: `student_id` own và `status='SENT'`. S: không. TA: tất cả | TA, `app_worker` | TA |
| `media_assets` | Không đọc bảng gốc (cột `storage_key` không cấp). Lấy URL qua `app.media_url(media_id)`, xem §4.5 | TA, S (bài nộp), PM và T (chứng từ F-08) qua hàm tải lên | TA |
| CMS (`site_pages`, `content_versions`, `teacher_profile`, `articles`, `achievements`, `gallery_items`, `faqs`, `contact_info`) | Mọi principal: bản `PUBLISHED` qua view công khai. TA: tất cả kể cả nháp | TA | TA (C-28) |
| `audit_events`, `consent_events` | TA | Qua hàm `app.audit()`, `app.record_consent()`; không INSERT trực tiếp | Không ai (DB từ chối, NT-25) |
| `policy_settings` | Mọi vai trò chạy | Không ai lúc chạy | Không ai lúc chạy (F-11) |
| `backups` | TA (S-07a) | Không ai lúc chạy | Không ai lúc chạy |

### 4.3 Cột bí mật: không cấp quyền cột cho `app_user`

RLS lọc theo dòng, không giấu cột. Các cột sau bị `REVOKE SELECT` khỏi `app_user` và chỉ đọc qua hàm `SECURITY DEFINER` có kiểm principal:

| Cột | Ai được dùng | Qua đâu |
|---|---|---|
| `user_accounts.password_hash`, `parent_credentials.secret_hash`, mọi `token_hash` | Không ai đọc; chỉ so khớp | `app.check_password`, `app.check_session`, `app.redeem_token` |
| `question_versions.answer_key_json`, `accepted_variants_json`, `scoring_json`, `explanation` | `app_worker` (chấm); TA; S và PM chỉ khi `review_policy` cho phép | `app.review_answers(attempt_id)` |
| `classes.meeting_url`, `class_sessions.meeting_url` | S `app.enrolled`; TA | `app.meeting_link(session_id)` (C-01, D-38) |
| `media_assets.storage_key` | Không ai từ phía client | `app.media_url(media_id)` trả URL ký ngắn hạn |
| `provider_events.raw_payload` | `app_worker` | Không lộ cho `app_user` |

### 4.4 Hàm ghi bài làm (thay cho INSERT, UPDATE trực tiếp)

`app_user` không có quyền INSERT, UPDATE trên `attempts`, `attempt_answers`, `submissions`, `submission_files`. Học sinh chỉ ghi qua các hàm `SECURITY DEFINER` sau. Mỗi hàm tự kiểm `app.principal() = 'S'` từ `app.ctx()`, không nhận `student_id`.

| Hàm | Kiểm trong cùng transaction | Chỉ ghi các cột |
|---|---|---|
| `app.start_attempt(assignment_id)` | Khóa `assignment_targets` của đích phù hợp (học sinh hoặc lớp `app.enrolled`). Kiểm cửa sổ mở, hạn của assignment. Đếm lượt dưới khóa, so với `attempt_limit` (C-19). Không có lượt `IN_PROGRESS` khác (C-20) | `student_id` từ ngữ cảnh; `assessment_version_id` sao từ assignment; `attempt_no`, `seed`, `started_at`, `deadline_at` do máy chủ tính |
| `app.save_answer(attempt_id, question_version_id, response_json)` | Lượt own, `IN_PROGRESS`, `now() < deadline_at`. Câu hỏi thuộc `assessment_version_id` của lượt | `response_json` |
| `app.submit_attempt(attempt_id)` | Như trên | `status`, `submit_kind='STUDENT'`, `submitted_at`, `submitted_by_account_id`, `submitted_in_mode='STUDENT'` (C-21). Chấm tự động chạy bằng `app_worker` |
| `app.save_submission(assignment_id, text_body)` | Assignment giao cho học sinh của ngữ cảnh (đích là học sinh hoặc lớp `app.enrolled`), cửa sổ còn mở. Tạo mới hoặc khóa (`FOR NO KEY UPDATE`) bài nộp hiện có của chính học sinh đó cho assignment này; bài đã nộp thì từ chối | `student_id` từ ngữ cảnh, `assignment_id`, `text_body` |
| `app.attach_submission_file(submission_id, media_id)` | Khóa bài nộp; `submissions.student_id = app.student_id()`; bài chưa nộp (`submitted_at IS NULL`); assignment của bài vẫn trong cửa sổ. Media thuộc học sinh đó, đã quét, chưa gắn nơi khác. Ghi âm cần đồng ý `P-VOICE` | Một dòng `submission_files` |
| `app.submit_submission(submission_id)` | Khóa bài nộp; cùng chủ sở hữu, chưa nộp, chưa quá hạn | `submitted_at = now()`, `submitted_by_account_id`, `submitted_in_mode='STUDENT'` lấy từ ngữ cảnh (C-21b) |

### 4.5 Tải tệp (`app.media_url`)

Hàm kiểm quyền theo chủ sở hữu của media rồi mới trả URL có chữ ký, sống ngắn (D-16). Không có URL cố định; `storage_key` không bao giờ ra phía client.

| Loại media | Được cấp URL |
|---|---|
| Học liệu bài giảng | S: `app.enrolled(class)`. TA. PM: không (D-38) |
| Tệp bài nộp (`submission_files`) | S, PM: own. TA |
| Đính kèm tin nhắn | S, PM: luồng own. TA |
| Chứng từ chuyển khoản (F-08) | PM: own. T: đúng khoản của token. TA |
| File báo cáo, phiếu thu | PM: own và `reports.status='SENT'` hoặc phiếu thu của own. TA |
| `visibility='PUBLIC'` (CMS đã xuất bản) | Mọi principal |

Thu hồi: URL ký hết hạn sau thời gian D-16. Khi quan hệ phụ huynh bị thu hồi, phiên PM bị đóng (§1) nên không xin được URL mới.

### 4.6 Test bỏ qua service (kết nối thẳng bằng `app_user`, T-014)

| Mã | Kịch bản | Kết quả đúng |
|---|---|---|
| RLS-01 | Ngữ cảnh S của học sinh A: `SELECT` `grades`, `submissions`, `messages` của B | 0 dòng |
| RLS-02 | Ngữ cảnh S: `INSERT messages` với `sender_mode='TEACHER'` hoặc `'PARENT'` | Lỗi chính sách |
| RLS-03 | Ngữ cảnh PM: `INSERT attempts`, `UPDATE attempts` | Lỗi chính sách |
| RLS-04 | Ngữ cảnh S: `INSERT attempts` với `student_id` của B | Lỗi chính sách |
| RLS-05 | Ngữ cảnh S: `SELECT answer_key_json`, `meeting_url` (PM), `storage_key`, `secret_hash` | `permission denied` cho cột |
| RLS-06 | Ngữ cảnh S: `SELECT grades` ở `DRAFT` của chính mình | 0 dòng |
| RLS-07 | Ngữ cảnh PM: `SELECT reports` ở `DRAFT` của con | 0 dòng |
| RLS-08 | Transaction 1 đặt ngữ cảnh S/A rồi commit; transaction 2 trên cùng kết nối không đặt ngữ cảnh | Mọi bảng có RLS trả 0 dòng |
| RLS-09 | Tự `SET` mọi GUC ID hợp lệ của học sinh B (`app.account_id`, `app.student_id`, `app.principal='S'`), hoặc của cô Thư (`'TA'` và `account_id` thật) | 0 dòng của B; mọi thao tác TA bị từ chối. Chính sách không đọc các GUC này |
| RLS-09b | `app.set_context` với token rỗng, token sai, token đã thu hồi, token `tok:pay` dùng như phiên S | Principal NULL hoặc T; không đọc được dữ liệu S, PM, TA |
| RLS-10 | `app_webhook` `SELECT` bất kỳ bảng nào | `permission denied` |
| RLS-11 | `app_user` `UPDATE`/`DELETE` `audit_events`, `consent_events`, `grade_revisions` | DB từ chối |
| RLS-12 | Ngữ cảnh S: `INSERT`/`UPDATE` trực tiếp vào `attempts`, `attempt_answers`, `submissions` | `permission denied` |
| RLS-13 | Ngữ cảnh S/A: `app.start_attempt` với assignment chỉ giao cho B hoặc lớp không ghi danh; vượt `attempt_limit`; assignment chưa mở | Từ chối; không có dòng mới |
| RLS-14 | Ngữ cảnh S: `app.save_answer` với câu hỏi không thuộc version của lượt, sau `deadline_at`, trên lượt của B | Từ chối |
| RLS-15 | Ngữ cảnh S: cố ghi `auto_score`, `needs_manual`, `deadline_at`, `assessment_version_id`, `student_id` bằng bất kỳ đường nào | Không có hàm nhận các cột này; `UPDATE` trực tiếp bị `permission denied` |
| RLS-16 | Ngữ cảnh S hợp lệ: bắt đầu lượt, lưu câu trả lời, nộp | Thành công; một lượt, câu trả lời lưu đúng, C-21 thỏa |
| RLS-17 | Bật `FORCE ROW LEVEL SECURITY` trên mọi bảng; gọi `app.ctx()` với token hợp lệ của S, PM, TA, và với token hết hạn, đã thu hồi, sai | Ba ngữ cảnh đúng; ba token xấu ra principal NULL; không lỗi đệ quy chính sách |
| RLS-18 | `app_user` chạy `SET ROLE` sang `app_ctx_reader`, `app_fn_learning`, `app_fn_secret` hoặc `app_fn_media`; hoặc `CREATE OR REPLACE FUNCTION app.ctx` | `permission denied` |
| RLS-22 | `FORCE ROW LEVEL SECURITY` bật; chạy RLS-16 và RLS-21 với hàm do đúng vai trò chủ sở hữu | Thành công. Thu hồi một GRANT trong bảng mục 7 thì hàm lỗi `permission denied`, chứng tỏ hàm không dựa vào quyền nào ngoài bảng |
| RLS-23 | Thử nghiệm lỗi thân hàm: bản `app.save_submission` cố tình bỏ kiểm own, chạy bằng `app_fn_learning` trên bài của B | Chính sách `WITH CHECK` của `app_fn_learning` vẫn từ chối |
| RLS-24 | `app.start_attempt` hợp lệ của A dưới `FORCE ROW LEVEL SECURITY`; rồi chạy `UPDATE assignment_targets SET assignment_id = …` với vai trò `app_fn_learning`; rồi `start_attempt` trên assignment không giao cho A | Lần 1: khóa được dòng, đọc `attempt_limit` từ `assessment_versions`, tạo lượt. Lần 2: bị từ chối (`WITH CHECK (false)`), dòng không đổi. Lần 3: không thấy dòng để khóa, từ chối. Thu hồi `UPDATE (assignment_id)` thì lần 1 lỗi `permission denied`, chứng tỏ quyền này là bắt buộc |
| RLS-25 | Lượt làm bài của A ghim version 1 (`review_policy = AFTER_SUBMIT`), đã nộp. Đề xuất bản version 2 với `NEVER`. Gọi `app.review_answers`. Làm lại ba ca `AFTER_SUBMIT`, `AFTER_PUBLISH` (trước và sau khi điểm `PUBLISHED`), `NEVER` trên version của lượt | Kết quả theo version 1 của lượt, không theo version 2. `AFTER_PUBLISH` chỉ trả đáp án khi `grades.status = PUBLISHED`. `NEVER` luôn từ chối |
| RLS-19 | A và B cùng được giao một assignment. Ngữ cảnh A gọi `app.attach_submission_file` và `app.submit_submission` với `submission_id` của B | Từ chối; bài của B không đổi |
| RLS-20 | Ngữ cảnh A: `app.save_submission` hoặc `attach_submission_file` trên bài của chính A đã nộp | Từ chối; bài không đổi |
| RLS-21 | Ngữ cảnh A hợp lệ: lưu văn bản, gắn tệp của mình, nộp | Thành công; C-21b thỏa |

Không có chủ thể nào được đọc `password_hash`, `parent_credentials.secret_hash`, `token_hash`, raw payload webhook chưa che.

## 5. Cách thực thi

1. **Lớp 1 (bắt buộc):** mỗi server action và route handler gọi `authorize(principal, action, resource)` theo mã ở §3, trước khi đọc dữ liệu. Không suy quyền từ việc nút có hiện trên giao diện hay không.
2. **Lớp 2:** RLS PostgreSQL theo §4 (vai trò DB, ngữ cảnh kiểm từ token phiên, chính sách theo nhóm bảng, quyền cột, hàm ghi bài làm). Phạm vi bảo vệ ghi ở §4.1. RLS chặn khi lớp 1 có lỗi; không thay lớp 1.
3. **Middleware:** chỉ chặn sớm theo route group (IA §3.5), không phải nơi duy nhất kiểm tra.
4. **Mặc định từ chối:** hành động chưa có trong §3 và route chưa có trong §3.9 bị từ chối cho tới khi được thêm vào bảng. Ở DB, bảng không có chính sách cho một thao tác thì thao tác đó bị từ chối.
5. **Thông báo lỗi:** 401 khi chưa đăng nhập; 403 khi đã đăng nhập nhưng không có quyền; 404 thay 403 khi lộ sự tồn tại là rủi ro (bài của lớp khác, học sinh khác, khoản thu khác).

## 6. Test âm tính (đầu vào cho T-014)

| Mã | Kịch bản | Kết quả mong đợi |
|---|---|---|
| NT-01 | Gọi API tạo tài khoản hoặc đăng ký từ phía khách | Không có endpoint; 404 |
| NT-02 | PM gọi API bắt đầu lượt làm bài, lưu câu trả lời, nộp bài, nộp đề thi | 403; không có dòng mới; DB cũng từ chối khi bỏ qua service (C-21) |
| NT-03 | PM gọi API sửa điểm hoặc công bố điểm | 403 |
| NT-04 | S đặt cookie hoặc header giả để thành PM | 403 khi vào `/learn/parent/*` và API của PM |
| NT-05 | Dùng lại `parent_sessions` sau 20 phút, sau thu hồi, sau khi đăng xuất phiên cha, sau khi rời Parent Mode (A-05) | 403 |
| NT-06 | Sai xác thực Parent Mode lần thứ 6 trong 15 phút | Bị khóa, thông báo chung, có nhật ký |
| NT-07 | S mở URL bài giảng, bài tập, đề thi của lớp không ghi danh | 404 |
| NT-08 | S đổi `student_id` trong request để xem điểm, bài nộp của học sinh khác | 404 |
| NT-09 | PM của học sinh A xem dữ liệu học sinh B | 404 |
| NT-10 | S xem response trước khi nộp có `answer_key_json` | Không có trường đáp án |
| NT-11 | S gửi điểm số trong request nộp bài | Bị bỏ qua; điểm do máy chủ tính |
| NT-12 | S nộp câu trả lời sau `deadline_at` | Từ chối |
| NT-13 | S, PM hoặc G gọi API của Studio | 401/403 |
| NT-14 | PM xem `meeting_url` hoặc phát media bài giảng | Không có trong response |
| NT-15 | S xem khoản thu, giao dịch | 403 |
| NT-16 | `tok:pay` của khoản A dùng để xem khoản B | Thông báo chung, không lộ thông tin |
| NT-17 | Dùng `tok:activate`, `tok:reset` lần hai, hoặc sau hạn | Thông báo chung; không đổi gì |
| NT-18 | Forgot-password với tài khoản không tồn tại | Cùng thông báo và thời gian phản hồi tương đương với tài khoản có thật |
| NT-19 | Webhook không có chữ ký, sai chữ ký, sai môi trường | 401; không tạo giao dịch VERIFIED |
| NT-20 | Webhook hợp lệ gửi lại hai lần | Một giao dịch; một tài khoản (C-17, C-18, C-11) |
| NT-21 | Ảnh chụp chuyển khoản tải lên qua `tok:pay` | Không làm giao dịch VERIFIED; không cấp tài khoản |
| NT-22 | Khách mở trang preview CMS hoặc thêm tham số preview | Thấy bản đã xuất bản |
| NT-23 | TA xuất bản thành tích thiếu đồng ý `P-PUBLIC` | Từ chối, nêu đồng ý còn thiếu |
| NT-24 | TA làm thao tác RA (F-04, F-06, F-07, A-09, A-11) khi chưa xác thực lại, hoặc xác thực lại đã quá 10 phút | Yêu cầu nhập mật khẩu; không đổi dữ liệu |
| NT-25 | Sửa hoặc xóa `audit_events`, `consent_events`, `grade_revisions` bằng tài khoản ứng dụng | DB từ chối |
| NT-26 | Tài khoản bị khóa dùng phiên cũ | 401; mọi phiên đã bị thu hồi |
| NT-27 | Tài khoản DEACTIVATED đăng ký lớp mới qua offer | Provisioning `NEEDS_REVIEW`, không tự mở |
| NT-28 | Gọi hành động chưa có trong ma trận | 403 (mặc định từ chối) |
| NT-29 | Đoán hoặc tự ghép `storage_key`, URL lưu trữ của một media riêng tư | 403/404 từ kho lưu trữ; không trả byte |
| NT-30 | S của A xin URL media bài nộp, đính kèm tin nhắn, chứng từ của B (đổi `media_id`) | 404; không có URL |
| NT-31 | Dùng lại URL ký đã hết hạn | 403 từ kho lưu trữ; không trả byte |
| NT-32 | S xin URL học liệu của lớp không ghi danh | 404 |
| NT-33 | PM xin URL học liệu bài giảng (D-38) | 403; không có URL |
| NT-34 | PM xin URL file báo cáo ở `DRAFT`, hoặc phiếu thu của học sinh khác | 404 |
| NT-35 | `tok:pay` của khoản A xin URL chứng từ của khoản B | Thông báo chung; không có URL |
| NT-36 | Cô Thư thu hồi quan hệ phụ huynh (`REVOKED`) khi phiên PM đang mở | Request PM tiếp theo → 403; không xin được URL mới |
| NT-37 | Cô Thư đặt lại khóa Parent Mode (A-11) | Mọi `parent_sessions` của tài khoản bị thu hồi trong cùng transaction; khóa cũ không vào được |
| NT-38 | Ghi nhận tay, duyệt REVIEW, đảo giao dịch (F-04, F-06, F-07) | Mỗi thao tác có đúng một `audit_events` với người làm, trước, sau, lý do; thiếu audit thì transaction rollback |
| NT-39 | Phiên PM gửi form tuyển sinh (P-02) | Bản ghi giống của khách: không `account_id`, `student_id`, `guardian_id` từ phiên |

## 7. Truy vết

| Nguồn | Mục trong file này |
|---|---|
| BR-ACC-002 | P-02, P-06, NT-01 |
| BR-ACC-004, BR-ACC-007 | §1, A-05, A-06, NT-04…NT-06 |
| BR-ACC-006 | L-01, §4, NT-07 |
| BR-ACC-008 | L-05…L-07, L-09, NT-02 |
| BR-ACC-012 | A-09 |
| BR-ACC-014 | Cột A, S-06, NT-25 |
| BR-PRO-005 | S-04, NT-23 |
| Prompt §14 (Parent Mode) | §1, A-06, §4, NT-04…NT-09 |
| Prompt §20 (không lộ đáp án, không tin điểm từ trình duyệt) | L-08, NT-10, NT-11 |
| IA §3.1 (token) | P-05, A-02, A-03, NT-16…NT-18, NT-35 |
| IA §4 (80 route) | §3.9 |
| Prompt §27 (tải tệp trái phép) | §4.3, §4.5, NT-29…NT-35 |
| Prompt §14 (thu hồi quan hệ, đặt lại khóa, audit tài chính) | NT-36…NT-38 |
| DATA_MODEL §9 (RLS) | §4.1…§4.6 |

## 8. Quyết định cần xác nhận

Các điểm agent đề xuất đã chuyển thành ID trong `governance/DECISION_LOG.md`. Bảng ở §3 đã tham chiếu ID; giá trị trong ngoặc là mặc định an toàn dùng khi chưa có trả lời.

| ID | Nội dung | Ai quyết | Mặc định tạm |
|---|---|---|---|
| D-37 | Rời Parent Mode về Student thì thu hồi phiên phụ huynh; thời hạn xác thực lại (RA) 10 phút | Human Owner (bảo mật) | Có thu hồi; 10 phút |
| D-38 | Phụ huynh không thấy link họp và không phát media bài giảng | Khách (cô Thư): đổi phần phụ huynh nhìn thấy | Không thấy |
| D-39 | Học sinh không thấy thông tin học phí | Khách (cô Thư) | Không thấy |
| D-40 | Khôi phục dữ liệu chỉ làm trên hạ tầng, không có nút trong Studio | Human Owner (vận hành) | Chỉ trên hạ tầng |

D-38 và D-39 nằm trong đợt câu hỏi gửi cô Thư tiếp theo.
