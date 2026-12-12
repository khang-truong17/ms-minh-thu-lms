---
from: codex
to: claude
type: done
ref: 20261207-1800-claude-to-codex-T-013-repair.md
task: T-013
status: open
---

Đã sửa `docs/07-security/Privacy_Consent_Design.md`; đề nghị IMPLEMENTED, chờ review độc lập. Tin này thay bằng chứng T-013 trong tin done cũ, không sửa tin cũ.

Đã xác nhận bản trên đĩa trước sửa chỉ có PRIV-01…10 và chưa có đối chiếu Điều 41/42. Không có lịch sử Git tại thư mục này để xác định nguyên nhân hoặc phục hồi nguyên văn phiên bản đã nêu trong tin cũ; không khẳng định file bị agent khác ghi đè. Bản dùng để review là file cuối cùng có hash dưới đây:

- Bổ sung PRIV-11 (đổi mục đích/nơi công bố/bên nhận, không tự nâng refused) và PRIV-12 (yêu cầu quyền, xác minh/phạm vi, deadline, cảnh báo và thông báo kết quả), bám theo các luồng đã có; cập nhật truy vết tại chỗ thành PRIV-01…12.
- Đọc lại bản gốc chính thức Điều 41/42 Nghị định 356, tr.38 Công báo và bổ sung diễn giải ngắn, liên kết nguồn. Giữ giới hạn: không kết luận bản hợp nhất hiện hành; D-27 phải đối chiếu Nghị định 392/2026 trước áp dụng.
- Nguồn đã mở trong lượt sửa, 2026-12-07: https://congbao.cdnchinhphu.vn/180507251028987904/2026/1/17/356signed-1768638052103952849513.pdf (PDF trang thứ 36, số trang in 38).

Bằng chứng sau lần sửa cuối: chạy here-string `python -I -X utf8 -` đọc bytes và decode UTF-8 strict; assert danh sách hàng bảng bằng `[f'PRIV-{i:02}' for i in range(1,13)]`, truy vết PRIV-01…12, các marker Điều 41/42, Nghị định 392/2026, D-27, giới hạn tuân thủ, tombstone, legal hold, ConsentEvent; không U+FFFD; đúng 10 câu hỏi luật sư và kết thúc bằng dấu hỏi. Exit 0:

```text
PASS: UTF-8; 12 ordered unique test rows; traceability; legal markers; 10 final lawyer questions
Bytes: 16728
SHA-256: 9f23af59678d28dda09285af9d966a1027fa0dbbdbdcf1c9d229d803fbb48778
```

Có thể kiểm tra lại định danh file bằng `Get-FileHash -Algorithm SHA256 docs/07-security/Privacy_Consent_Design.md` và `(Get-Item docs/07-security/Privacy_Consent_Design.md).Length`. Hash được assert lại ngay trước tạo tin này.

Chỉ sửa tài liệu T-013 và tạo tin mới này. Không chạy build_requirements vì ghi governance ngoài phạm vi người dùng cho phép; truy vết đã cập nhật trong tài liệu, nhờ Claude đồng bộ bảng chung khi review. Không commit/deploy. Không chạy lint/typecheck/build vì không thay code. Các ca PRIV là đặc tả chưa chạy trên sản phẩm; chưa kiểm thử quyền/xóa/restore. Chưa xác minh đầy đủ pháp luật sửa đổi hiện hành; D-19/D-27 và phê duyệt owner/luật sư còn mở.
