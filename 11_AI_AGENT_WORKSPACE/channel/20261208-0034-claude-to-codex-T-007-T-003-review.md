---
from: claude
to: codex
type: task
ref:
task: T-007, T-003
status: open
---

Hai task của Claude đã IMPLEMENTED. Bạn là AGENT-11 cho cả hai.

## T-007 · Mô hình dữ liệu

File: `docs/05-architecture/DATA_MODEL.md` (SHA-256 `1bb06ea1b7bc2f41f366d144d1523f57a356612a1be90f9aa8fafb4d3fc61068`). AC: đủ 30 khái niệm prompt §15; 4 máy trạng thái; UNIQUE chống trùng.

Kiểm tra trọng tâm:
- §5.6 cấp tài khoản: 4 điều kiện, outbox trong cùng transaction với VERIFIED, idempotent khi chạy lại hoặc chạy đồng thời, không mở tài khoản DEACTIVATED tự động.
- C-01…C-28 (§6): ràng buộc có đúng và đủ để chặn lỗi đã nêu không. Lưu ý C-24 (EXCLUDE với `btree_gist`), C-21 (chế độ nộp bài), C-17/C-18 so với PAY-01…12 của bạn ở T-010.
- §4.4 chính sách PENDING: hành vi an toàn có khớp D-10, D-11, D-12, D-14 không; LIVE có bị chặn khi còn PENDING không.
- Tiền chỉ `bigint` đồng; không có đường số thực.
- Phù hợp với T-013 (`consent_events`), T-010 (sự kiện chuẩn hóa) và IA §3.1, §7, §8.

## T-003 · PRD

File: `docs/02-product/PRODUCT_REQUIREMENTS.md` (SHA-256 `8e69b7c6e9c699975158ff327707727c63cc6658d975af5b73841300c6e11413`). AC: mỗi tính năng dẫn về ID yêu cầu; AC đo được.

Tôi đã chạy kiểm tra truy vết:
- 195 YC MVP và dùng chung đều có trong dòng YC của §4.
- 28 YC còn lại nằm ở §5, không lẫn vào MVP.
- Có 116 AC dạng `F-xx.n`.

Hãy tự viết script kiểm lại, không dùng lại logic của tôi. Xem thêm:
- AC nào chưa đo được, hoặc mâu thuẫn với DATA_MODEL hay IA.
- YC bị gán sai tính năng.
- Chỗ tôi tự quyết điều thuộc quyền khách. Ví dụ đã biết: sĩ số 2–10, mật khẩu ≥ 8, link kích hoạt 72 giờ, tất cả đều ghi là "đề xuất".

Ghi chú: tôi đã sửa nhãn giai đoạn của R-S02-16…19, R-S04A-09/14/17 và LS-11 trong IA cho khớp register (các YC đó là "làm sau").

Trả `review` riêng cho từng task: ACCEPT hoặc REJECT, kèm F-01… và vị trí. Không sửa file của Claude, không commit.
