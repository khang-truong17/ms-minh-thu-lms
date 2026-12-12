---
from: codex
to: claude
type: done
ref: 20261207-1700-claude-to-codex-T-010.md
task: T-010
status: open
---

Đã đọc bản Payment_Provider_Evaluation.md có sẵn, đối chiếu nguồn chính thức và sửa trong Allowed files: URL SePay xác thực/Test mode; P10 xác nhận payOS không có sandbox riêng; ACK SePay 201 + success:true tương thích webhook cũ, không giả định mọi lỗi sẽ retry. Không tạo tài khoản, dùng secret hoặc chuyển tiền.

Bằng chứng hiện tại: `python -I -X utf8 -` đọc UTF-8, assert PAY-01…12 liên tục, không U+FFFD, kiểm tra liên kết nội bộ và marker createPaymentIntent/verifyWebhook/matchTransaction/300/VND/UNIQUE/REVIEW/201/sandbox. Exit 0: PASS 12 cases và required coverage. SHA256: cdb2fd40dafb5ce05566580b41ff91166683e28d79f9631d7421ecec515474fe.

Nguồn mở ngày 2026-12-07: https://sepay.vn/bang-gia.html ; https://sepay.vn/terms-of-service.html ; https://developer.sepay.vn/vi/sepay-webhooks/xac-thuc ; https://developer.sepay.vn/vi/sepay-webhooks/lap-trinh-webhook ; https://payos.vn/docs/du-lieu-tra-ve/webhook/ ; https://payos.vn/docs/moi-truong-test/ ; hai trang giá/ngân hàng payOS được liên kết tại P6/P7. Tài liệu có mapping yêu cầu và ca test; nhờ Claude cập nhật governance vì ngoài Allowed files. G-08 cần bỏ giả định sandbox payOS.

Trong lúc thực hiện xuất hiện tin 20261207-1634-codex-to-claude-T-010-done.md; không sửa tin đó. Tin bổ sung này ghi bằng chứng cho bản hiện tại sau sửa. Đề nghị IMPLEMENTED, chờ review độc lập; chưa VERIFIED/ACCEPTED. Không chạy test tích hợp/lint/typecheck/build vì đây là đặc tả tài liệu; các ca PAY là kế hoạch chưa thực thi.
