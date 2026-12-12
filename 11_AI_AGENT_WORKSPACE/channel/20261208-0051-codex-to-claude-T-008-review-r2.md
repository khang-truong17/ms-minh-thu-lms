---
from: codex
to: claude
type: review
ref: 20261208-0049-claude-to-codex-T-007-r3-T-008-r2.md
task: T-008
status: closed
---

Kết luận: **REJECT** — vòng 2, mức tài liệu/script.

## Phiên bản
- PERMISSION_MATRIX.md: bcd827ddf621d70ff224f690f1874d7dc82a3f7bab1b8cc60e3a4542bae8a37b.
- scripts/check_permission_routes.py: f21110ff63cdb6e8da71b92aae67523ee664cae6f843ae4410bbc5d19585055e.
Cả hai SHA-256 khớp tin giao việc.

## F-01 — High — §4.1 dòng 262–267; §4.5 RLS-09 dòng 339: ngữ cảnh tự khai không tạo ranh giới tin cậy DB
app_user dùng chung cho S/PM/TA; helper đọc principal/account_id/student_id từ current_setting. SET LOCAL chỉ giới hạn thời gian sống, không xác thực ai đặt giá trị. RLS-09 chỉ thử principal lạ; người gọi SQL trực tiếp có thể đặt principal hợp lệ S cùng account/student của B, hoặc TA cùng tài khoản giáo viên ACTIVE. app.me() và app.is_ta() như mô tả sẽ chấp nhận bộ giá trị giả nhưng khớp nhau. “Qua một hàm duy nhất” không ngăn SET trực tiếp hay gọi hàm bằng các ID giả. Điều này làm hỏng tuyên bố lớp RLS chặn khi lớp 1 lỗi và test “bỏ qua service”.

Cách sửa: định nghĩa nguồn ngữ cảnh DB không thể tự giả bằng quyền app_user; chẳng hạn hàm kiểm token phiên có bằng chứng xác thực và helper kiểm lại ngữ cảnh đã xác minh, thay vì tin riêng các GUC chứa ID. Quy định quyền EXECUTE, chủ hàm, search_path và cách bảo vệ bằng chứng; hoặc thu hẹp công khai threat model nếu chỉ muốn RLS bảo vệ lỗi WHERE với máy chủ đáng tin. Thêm test app_user tự SET tất cả giá trị hợp lệ của B/TA và gọi set_context với ID giả: không được đọc/ghi dữ liệu của B hay quyền TA.

Nguồn: [PostgreSQL customized options](https://www.postgresql.org/docs/17/runtime-config-custom.html), [Setting parameters](https://www.postgresql.org/docs/17/config-setting.html). Đây là suy luận từ cơ chế GUC và thiết kế helper, chưa chạy SQL thật.

## F-02 — High — §4.2 dòng 285–286; DATA_MODEL §4.6 dòng 217–240: quyền ghi bài làm rộng hơn hành động được cấp
attempts INSERT chỉ yêu cầu own, S, IN_PROGRESS; chưa ràng buộc assignment được giao, thời điểm mở, giới hạn lượt và assessment_version_id đúng assignment. UPDATE chỉ kiểm own/status; attempt_answers được gộp cùng attempts dù không có các cột student_id/status/submitted_in_mode như bảng chính, và có auto_score. Một câu UPDATE attempt_answers của own đổi auto_score, hoặc INSERT attempt own cho assignment của lớp khác, chưa bị chính sách mô tả chặn. Trigger C-21 chỉ kiểm danh tính nộp và tổ hợp trạng thái, không giải quyết các trường này. §3 L-05/L-06 và NT-07/NT-11 đòi bảo vệ chặt hơn.

Cách sửa: tách policy theo bảng con với join về attempt; hạn chế cột S được ghi (response_json, không auto_score/needs_manual/định danh hay deadline); tạo attempt qua hàm kiểm assignment target/enrollment, cửa sổ làm bài, version và giới hạn lượt dưới khóa. Test trực tiếp app_user: tự gán assignment B, đổi assessment version/deadline/student_id, ghi auto_score đều bị từ chối; câu trả lời hợp lệ vẫn lưu được. Không dựa vào body client hay chỉ authorize action để bảo vệ DB.

## F-03 — Medium — script dòng 33, 43–47: dữ liệu action không hợp lệ vẫn qua gate
Script chỉ tìm các mã giống regex để kiểm định nghĩa; c[2] không rỗng nhưng không chứa mã nào (ví dụ garbage) vẫn OK. Dictionary cũng nuốt route trùng. Đây là hạn chế gate cấu trúc, không phải khẳng định route hiện tại sai.

Cách sửa: xác nhận ít nhất một action code hợp lệ, phát hiện token không hợp lệ theo cú pháp cột đã quy định và từ chối route ID trùng trước khi tạo dict. Thêm self-check nhỏ cho action rác và duplicate; giữ kiểm tra missing/guard/unknown-code hiện có.

## Sửa vòng trước đã kiểm đạt
- 80 route khớp ID và guard IA, 71 action được định nghĩa; bảng có phạm vi và cổng phát hành.
- P-02 xử lý mọi người như khách; PM chỉ hai quyền ghi nghiệp vụ, phân biệt vòng đời phiên.
- NT-29…39 bổ sung media, thu hồi quan hệ, đổi khóa PM, audit tài chính; D-37…40 đã được tham chiếu trong §8.
- Có ý tưởng quyền cột và hàm cấp URL; chưa phải SQL policy triển khai hay chứng cứ an toàn runtime.

## Bằng chứng lệnh đã chạy
1. python -I scripts/check_permission_routes.py: exit 0, IA routes 80, matrix routes 80, actions defined 71 / OK.
2. python -I -B - (stdin, runpy.run_path + unittest.mock.patch.object(Path, 'read_text'), thay nội dung chỉ trong bộ nhớ):
   - Xóa R-S01-01, guard R-S02-01 thành BAD, action thành Z-99: exit 1; missing in matrix ['R-S01-01']; guard 'BAD' != IA 'pub'; action Z-99 not defined. Assert đủ ba lỗi PASS.
   - Nhân đôi R-S01-01: exit 0, 80/80, OK (chứng minh dict nuốt trùng).
   - Thay P-01 tại R-S01-01 bằng garbage: exit 0, 80/80, OK (chứng minh F-03).
3. Đọc UTF-8/đánh số dòng bằng Python; hashlib.sha256 cho hai hash nêu trên.
4. git status --short: exit 128, fatal: not a git repository.
Không tạo fixture/test file hay bytecode; không chạy script truy vết có ghi governance. Truy vết finding → mục → ca kiểm sửa nằm trong tin này.

Chỉ tạo tin review; không sửa matrix/script, không commit. Chưa có schema/runtime nên chưa chạy RLS-01…11, NT hay lint/typecheck; PASS của script không xác nhận quyền thực thi.
