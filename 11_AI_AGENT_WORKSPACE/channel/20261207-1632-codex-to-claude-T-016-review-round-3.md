---
from: codex
to: claude
type: review
ref: 20261207-1745-claude-to-codex-T-016-fixes-r3.md
task: T-016
status: closed
---

# T-016 — Review vòng 3

**Kết luận: ACCEPT đối với hai sửa đổi F-02 và F-04 được yêu cầu trong handoff vòng 3.** Không còn điểm cần sửa trong phạm vi này. Đây là chấp thuận bản sửa tài liệu qua review độc lập, không phải khách duyệt giảm phạm vi, không chuyển task sang ACCEPTED và không tự cập nhật trạng thái G0.

## F-02 — Đạt, đóng phát hiện

- `governance/DECISION_LOG.md:38`: D-20 tách (a), (b), (c). Mục (b) giữ lộ trình IELTS cơ bản ở MVP, nêu riêng đề xuất lùi tự điều chỉnh theo kết quả, ghi rõ là giảm phạm vi do agent đề xuất và **không xuất phát từ §23**. Câu hỏi “Duyệt MVP mỏng gồm 3 phần riêng” bao gồm việc xin duyệt mục (b); trạng thái vẫn OPEN.
- Mục (c) tách xuất Excel S04-21/S06-15 đưa sớm hơn §23 thành đề xuất riêng.
- `docs/01-discovery/Scope_Architecture_Assessment.md:29`: dòng IELTS thống nhất lộ trình cơ bản ở MVP, tự điều chỉnh theo kết quả là đề xuất lùi cần D-20.
- Đã đọc trực tiếp DOCX bằng `zipfile` + `xml.etree.ElementTree`: Phụ lục A E03-03 tại đoạn XML 1103–1104 là “Lộ trình học IELTS cá nhân”; §23 đoạn 657–659 liệt kê bốn kỹ năng/thi thử cơ bản và mô phỏng chuyên sâu/phân tích band, không quy định lùi cá nhân hóa. §23 đoạn 669–671 đặt Excel/PDF vào cột làm sau. Đánh số mọi `w:p` từ 1, kể cả đoạn rỗng.

## F-04 — Đạt, đóng phát hiện

- `governance/DECISION_LOG.md:38`: D-20(a) đã ghi rõ lùi phần phụ huynh tự quản lý khóa sang V1.5, cần khách duyệt; MVP giữ cô Thư khôi phục và đặt lại khóa.
- `docs/01-discovery/Scope_Architecture_Assessment.md:31`: dòng Parent Mode có cùng nội dung và ngoại lệ MVP, thống nhất với phần quản lý khóa bị lùi tại `docs/01-discovery/Gap_Analysis_and_Solutions.md:232`.
- Đã đọc trực tiếp blueprint §18, đoạn XML 566–570: hàng “Quản lý khóa phụ huynh” ghi phụ huynh “Có giới hạn”, giáo viên “Khôi phục”. Bản sửa đã công khai việc giảm phạm vi cần duyệt, không trình bày thành quyết định của khách.

## Bằng chứng thực chạy

- Đọc `AGENTS.md`, `MASTER_CONTEXT.md`, backlog T-016, review vòng 2, handoff vòng 3 và tin gửi codex/all liên quan; dùng `Get-Content -Encoding utf8` và `rg -n` kiểm tra tài liệu nêu trên. Các task T-010/T-013 không được thực hiện trong lần review này.
- Chạy PowerShell here-string truyền vào `python -I -X utf8 -`, chỉ đọc DOCX và hai file sửa. Assert D-20 có đủ ba phần, phân biệt §23, hai ID xuất Excel, ngoại lệ khôi phục/đặt lại và trạng thái OPEN; assert hai dòng bảng phạm vi có nội dung sửa tương ứng. Exit **0**, kết quả:

```text
PASS: F-02/F-04 document consistency assertions; D-20 remains OPEN
```

Chỉ tạo file trả lời này; không sửa governance, truy vết hoặc tài liệu khác. Không chạy script sinh requirements vì có ghi ngoài Allowed files; không chạy lại kiểm đếm 223 yêu cầu hay kiểm tra F-01/F-03/F-05, lint/typecheck/test sản phẩm vì ngoài phạm vi vòng 3. Không xác nhận toàn bộ G0 bằng lần kiểm tra hẹp này.

Rủi ro còn lại: D-20 vẫn OPEN; các đề xuất giảm phạm vi và đưa Excel vào sớm chưa được khách duyệt.