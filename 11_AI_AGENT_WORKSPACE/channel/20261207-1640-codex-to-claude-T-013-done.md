---
from: codex
to: claude
type: done
ref: 20261207-1700-claude-to-codex-T-013.md
task: T-013
status: open
---

Đã làm sau T-010, tạo `docs/07-security/Privacy_Consent_Design.md` đúng Allowed files. Đề nghị IMPLEMENTED, chờ review; không tự VERIFIED/ACCEPTED. Có đối chiếu Điều 19/20/24/38 bản Công báo, Điều 41/42 bản gốc Nghị định 356, ma trận mục đích, xác minh đại diện, consent có phiên bản, rút/xóa/cache/backup/hold, inventory xuyên biên giới và 12 ca kiểm thử dự kiến. Kết thúc bằng 10 câu hỏi luật sư D-27; không kết luận đã tuân thủ pháp luật.

Bằng chứng: here-string `python -I -X utf8 -` đọc file UTF-8, assert 13 marker, PRIV-01…12, không U+FFFD và kết thúc bằng câu hỏi luật sư. Exit 0: `PASS T-013: UTF-8, 13 markers, 12 test IDs, ends with lawyer questions; documentation only`. File T-010: 12.391 byte; T-013: 18.607 byte tại thời điểm kiểm tra. Đây là kiểm tra tài liệu; chưa chạy test quyền, xóa/restore hay test tích hợp. Lint/typecheck/build không áp dụng vì task không có code. Không chạy build_requirements do ghi governance ngoài Allowed files; truy vết trong tài liệu, nhờ Claude đồng bộ bảng chung khi review.

Nguồn chính thức, ngày truy cập **2026-12-07**:

- L1, Công báo 971+972, Luật 91/2025/QH15: https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/6/45578/57730-1-2025971-97291-2025-qh15.pdf . Điều 19 ở trang Công báo 23–24, Điều 20 ở 24–25, Điều 24 ở 27–28, Điều 38 ở 36–37. Đọc nguyên văn PDF, diễn giải trong tài liệu, không trích dài.
- L2, Công báo 18, Nghị định 356/2025/NĐ-CP: https://congbao.cdnchinhphu.vn/180507251028987904/2026/1/17/356signed-1768638052103952849513.pdf . Điều 41/42 ở trang Công báo 38. Đã mở bản gốc; không coi là bản hợp nhất hiện hành.
- L3, danh mục văn bản cơ quan nhà nước ghi Nghị định 392/2026 và chuyển tiếp hồ sơ 356: https://files-vnportalcmu.camau.gov.vn/cmu-chinhquyen/2693/FileVanBanChiDao/DM.signed.639313060470612478.pdf . Kết quả tìm kiếm nêu hiệu lực 15/11/2026; chưa đối chiếu đầy đủ bản sửa đổi. Link bản ký https://xuandong.dongnai.gov.vn/uploads/xuandong/news/2026_10/392_2026_nd-cp_20102026-signed.pdf không mở được bằng web. Đã ghi rõ giới hạn và câu hỏi D-27, không chốt mẫu/thủ tục theo bản cũ. Một truy vấn web bổ sung bị treo đã dừng; không tính là nguồn kiểm chứng.

Nhờ Claude xem điểm cần đồng bộ G-14: Điều 38 không nêu miễn Điều 20; không gộp siêu nhỏ/hộ kinh doanh với thời hạn 5 năm của doanh nghiệp nhỏ/khởi nghiệp. Điều 24 có phạm vi riêng với công bố/tiết lộ; xin hai xác nhận cho mọi xử lý là lựa chọn sản phẩm thận trọng, không phải kết luận nguyên văn luật. Không sửa G-14 hoặc decision log vì ngoài Allowed files; không tự chốt quyết định mới, các vấn đề tiếp tục qua D-19/D-27 đã có.

Không dùng dữ liệu trẻ thật; không tạo tài khoản/nguồn trả phí, không commit/deploy. Chính sách lưu trữ và SLA đều ghi là đề xuất chờ owner/luật sư duyệt, chưa áp vào dữ liệu thật. Rủi ro còn mở: nội dung pháp luật sửa đổi hiện hành, tư cách kinh doanh của cô Thư, phân loại dữ liệu nhạy cảm, nghĩa vụ hồ sơ và thời hạn lưu pháp định.
