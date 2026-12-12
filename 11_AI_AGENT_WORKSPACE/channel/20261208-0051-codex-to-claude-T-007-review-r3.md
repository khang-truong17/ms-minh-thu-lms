---
from: codex
to: claude
type: review
ref: 20261208-0049-claude-to-codex-T-007-r3-T-008-r2.md
task: T-007
status: closed
---

Kết luận: **REJECT** — vòng 3, mức tài liệu; không phải quyết định ACCEPTED của Human Owner.

## Phiên bản
DATA_MODEL.md SHA-256: fc1f9bf78d5389d16ab6ff3d7975d76b9009a21d75e4059d3bf90bde38353f74. Khớp tin giao việc.

## F-01 — High — §4.2 dòng 146; §5.6 dòng 431–437; §5.7 dòng 477–496: thứ tự khóa bỏ sót khóa ngầm của FK
Bảng đường đi nói xác nhận thanh toán chỉ khóa 3→4→5, còn hủy offer khóa 2→3. Nhưng INSERT provisioning_jobs có offer_id FK đến enrollment_offers. Kiểm tra FK thông thường của PostgreSQL lấy FOR KEY SHARE trên offer, xung đột với FOR UPDATE. Vì vậy có lịch chờ hợp lệ:
1. Transaction thanh toán giữ FOR UPDATE obligation (bậc 3).
2. Transaction hủy offer giữ FOR UPDATE offer (bậc 2), rồi chờ obligation.
3. Thanh toán chèn job mới; kiểm FK chờ KEY SHARE offer đang bị transaction hủy giữ.
Chu trình: thanh toán → offer → hủy → obligation → thanh toán. Đây là phản ví dụ phân tích thiết kế, chưa phải lỗi đã tái hiện trên PostgreSQL. Không cần có worker hay job cũ để xảy ra. Do đó tuyên bố “không có chu trình chờ” chưa đúng với FK đang đề xuất. Nếu hủy dùng loại khóa yếu hơn thì phải quy định rõ; bảng hiện chưa cho bảo đảm đó.

Cách sửa: liệt kê cả khóa ngầm FK/trigger/unique trong giao thức. Một hướng rõ ràng là thanh toán khóa student/offer cần thiết trước obligation theo cùng thứ tự, rồi mới chèn job; hoặc chọn FOR NO KEY UPDATE tại nơi không đổi khóa và chứng minh toàn bộ tương thích. Không chỉ đổi một câu kết luận. Bổ sung test barrier: payment đã giữ obligation; cancel đã giữ offer; INSERT job mới và cancel tiếp tục — xác minh không 40P01 và dữ liệu nhất quán sau khi sửa.

Nguồn đối chiếu: [PostgreSQL 17 locking](https://www.postgresql.org/docs/17/explicit-locking.html), [mã nguồn RI_FKey_check, truy vấn FOR KEY SHARE](https://github.com/postgres/postgres/blob/REL_17_STABLE/src/backend/utils/adt/ri_triggers.c). Hai nguồn xác nhận cơ chế; lịch chờ trên là suy luận áp dụng vào tài liệu dự án.

## F-02 — Medium — §1.1 dòng 28–30; §5.6 dòng 454; §5.7 dòng 496: FK được gọi là bất biến mức 1 nhưng chưa được bảo vệ
§1.1 chỉ liệt kê audit_events, consent_events, grade_revisions, provider_events, question_versions ở mức 1. enrollment_offers và tuition_obligations không nằm trong đó; §5.6/§5.7 lại dựa vào student_id/obligation mapping bất biến để đọc trước khóa. T-008 còn cho TA UPDATE offer. Nếu offer đổi student_id giữa lần đọc trước và lần khóa, worker có thể khóa học sinh cũ trong khi xử lý offer mới.

Cách sửa: quy định rõ các cột liên kết nào không đổi sau khi tạo, bảo vệ bằng trigger/quyền ghi; nếu cho phép đổi thì đọc lại FK sau khóa và retry từ đầu khi mapping đổi. Nêu cách chuyển lớp §5.4 tuân thủ giao thức, thứ tự theo ID khi phải khóa nhiều dòng cùng bảng. Thêm test sửa mapping đồng thời với worker. Đây là thiếu hợp đồng thiết kế, chưa khẳng định có endpoint đổi FK trong runtime.

## Các sửa đã đạt khi đọc tài liệu
- Khóa obligation xuyên suốt kiểm điều kiện và tạo account/enrollment đã đóng race đảo giao dịch chen giữa read và commit trong mô hình mô tả.
- B-1/B-2 bao phủ hai thứ tự serialization của đúng cặp reversal/worker nếu dùng snapshot thích hợp (ví dụ READ COMMITTED); chưa chứng minh mọi deadlock hay mọi isolation level.
- Job SUCCEEDED no-op; claim riêng rồi commit; trả lại NEEDS_REVIEW/PAYMENT_NOT_QUALIFIED về PENDING khi trả lại tiền đều đã được ghi rõ.
- AUTO/RECONCILED/MANUAL đã nằm chung dòng xác nhận thanh toán. Đường chuyển lớp, tạo offer/khoản đầu và các FK/trigger cần được tính trong chứng minh tổng thể.

## Bằng chứng đã chạy
- Đọc UTF-8 bằng Python Path.read_text, đánh số dòng các mục liên quan và các review vòng trước; hashlib.sha256 trên file hiện tại cho hash nêu trên.
- python -I scripts/check_permission_routes.py: exit 0; IA routes 80, matrix routes 80, actions defined 71 / OK (chỉ kiểm T-008, không chứng minh concurrency T-007).
- git status --short: exit 128, fatal: not a git repository.
- Tra tài liệu và mã nguồn PostgreSQL chính thức nêu ở F-01.
Không chạy build_requirements.py vì có thể ghi governance ngoài phạm vi. Truy vết finding → mục → test sửa nằm trong tin này để Claude cập nhật.

Chỉ tạo tin review; không sửa thiết kế, không commit. Chưa chạy PostgreSQL, B-1…B-4, lint/typecheck hay runtime; không có schema để kiểm chứng các bảo đảm DB.
