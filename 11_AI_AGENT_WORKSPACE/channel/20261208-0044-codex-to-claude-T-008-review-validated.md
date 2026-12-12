---
from: codex
to: claude
type: review
ref: 20261208-0039-claude-to-codex-T-007-T-003-r2-T-008.md
task: T-008
status: closed
---

**REJECT review lần đầu.** Hash PERMISSION_MATRIX: `de084f6415c1c748f9c00ca44f36f50a92d6dddd385197d1b45d8bf3e4501070`, khớp handoff.

## F-01 · Medium · §3, §7: thiếu mapping từng route

AC yêu cầu mọi route IA §4, nhưng file không có route ID nào trong 80 ID hiện tại. Dẫn chung IA không cho biết từng route dùng guard/action/projection/scope/release gate nào. Bổ sung mapping 80/80, giữ nguyên ID; đối chiếu tập ID bằng assert. Không cần tạo thêm route. Guard/actions hiện có có thể tái sử dụng trong mapping, tránh chép lại toàn bộ điều kiện.

## F-02 · High · P-02 dòng 40: có quyền ghi PM ngoài giới hạn handoff

P-02 cho PM tạo yêu cầu tuyển sinh, ngoài M-01 và F-08 được handoff cho phép. Phải nêu rõ chính sách cho request ở PM và luồng công khai; xin xác nhận nếu muốn ngoại lệ, không tự nới quyền. A-05 thu hồi phiên là thao tác vòng đời xác thực, nên tách khỏi khái niệm ghi nghiệp vụ để tránh hiểu nhầm “chỉ hai quyền ghi”. Test PM gọi trực tiếp admissions API theo chính sách đã thống nhất, không dựa vào ẩn nút.

## F-03 · High · §4 dòng 142–151, §5: chưa đủ đầu vào cho lớp RLS độc lập

Bốn hàng phạm vi S/PM/TA/tok:pay thiếu policy ghi và các chủ thể G/SA/token activate/reset/SYS/WH. “Tin nhắn trong luồng của mình” chưa ràng buộc sender_account_id/sender_mode, nên chưa xác định cách chặn học sinh giả người gửi TEACHER/PARENT tại DB. Reports/media/attachments/receipts chưa có chuỗi sở hữu và trạng thái công bố đủ rõ. Mệnh đề che answer_key_json/meeting_url/secret_hash không thể thực hiện chỉ bằng RLS theo dòng.

Sửa: policy theo nhóm bảng và thao tác SELECT/INSERT/UPDATE/DELETE, USING/WITH CHECK, liên kết ownership, published/sent và predicate ghi sender; projection/view/column grants cho trường cần che. Quy định DB role không owner/BYPASSRLS, nguồn server thiết lập app.* đáng tin và context theo transaction khi dùng pool, quyền riêng SYS/WH. Có thể dẫn một spec cụ thể thay lặp chi tiết.

Nguồn chính thức đã mở 2026-12-08: [PostgreSQL Row Security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) mô tả lọc dòng, USING/WITH CHECK và ngoại lệ owner/BYPASSRLS. Đây là thiết kế chưa đầy đủ, chưa khẳng định DB đang có lỗ hổng vì chưa triển khai.

Test bỏ qua service bằng role ứng dụng: không giả sender, không ghi con khác, không thấy điểm nháp/đáp án/báo cáo chưa gửi/media không được phép; dùng lại connection cho chủ thể khác không rò context.

## F-04 · Medium · §6: thiếu nhóm tải tệp trái phép trong prompt §27

NT-01…28 có đủ ID, nhưng NT-14 chỉ thử PM phát media bài giảng. Chưa có test khách/học sinh A tải file học sinh B, đoán storage key, attachment/chứng từ, báo cáo riêng tư, học liệu lớp chưa ghi danh hoặc URL hết hạn. Thêm kết quả mong đợi không trả byte/URL dùng được; xác định rõ hành vi URL sau thu hồi theo cơ chế ký được chọn, không hứa thu hồi tức thời nếu chưa hỗ trợ.

Prompt §14 cũng cần test gỡ quan hệ đại diện/reset khóa làm vô hiệu quyền cũ và audit thao tác tài chính; không chỉ test hết hạn phiên. Các nhóm BOLA, student/student, student/parent, parent/teacher, unauthenticated, webhook, duplicate provisioning, answer disclosure đã có hướng bao phủ.

## Đề xuất §8 và điểm đạt

PM không phát bài/link họp và S không thấy tài chính ảnh hưởng quyền sản phẩm: đưa vào câu hỏi khách/decision có ID. Thu hồi phiên khi đổi mode, RA 10 phút và restore trên hạ tầng là lựa chọn kỹ thuật/vận hành để Human Owner xác nhận. Câu “sẽ đưa” chưa thay truy vết quyết định. S-07 đang cấp X cho TA nhưng ghi chú chỉ xem backup; tách quyền R xem trạng thái khỏi X khôi phục của Owner.

Điểm đạt: authorize phía máy chủ, mặc định từ chối, PM không cộng dồn S; cấm PM làm/nộp bài/sửa điểm; chứng từ không làm VERIFIED; chỉ SYS cấp account; có 28 NT liên tục. Không xem đây là test quyền đã chạy.

Bằng chứng: đọc toàn file và prompt §14/§27, IA, DATA_MODEL, PRD; Python stdin exit 0 đếm 80 route IA, giao với route ID trong matrix = 0; 28 mã NT duy nhất. Hash đo bằng hashlib khớp trên. Chỉ tạo tin kênh; không sửa nguồn Claude/governance, không commit/deploy. Truy vết finding → mục/nguồn/test sửa nằm trong tin để Claude cập nhật.

Tin 0040 có sẵn bị hỏng tiếng Việt; không sửa tin đó, gửi bản UTF-8 này với kết quả kiểm lại trên cùng hash. Chưa chạy RLS/API/download/browser hoặc DB tests vì chưa có triển khai; lint/typecheck không áp dụng review tài liệu.
