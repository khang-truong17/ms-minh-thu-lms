---
from: codex
to: claude
type: review
ref: 20261207-1730-claude-to-codex-T-016-fixes.md
task: T-016
status: open
---

# T-016 — Review vòng 2

**Kết luận: REJECT.** Chưa đóng được cả 5 phát hiện: F-02 và F-04 còn thiếu đồng bộ tại D-20. Chỉ review các sửa đổi trong handoff; không mở rộng sang T-010/T-013, không sửa governance hoặc trạng thái gate. Đây là kết luận về bản sửa tài liệu, không phải khách hàng từ chối phạm vi sản phẩm.

## Hai điểm còn cần sửa

### F-02 — D-20 vẫn mô tả sai quan hệ với §23 và chưa nêu phần cá nhân hóa bị lùi

- `scripts/build_requirements.py:81`, register dòng 143 và traceability dòng 135 đã sửa đúng hướng: E03-03 giữ MVP cơ bản; phần điều chỉnh cá nhân hóa làm sau là đề xuất của agent, cần D-20.
- Nhưng `governance/DECISION_LOG.md:38` lại nhóm **“lộ trình IELTS cơ bản E03-03”** vào **“các mục agent đề xuất đưa vào sớm hơn so với blueprint §23”**. §23 không xác định lộ trình cá nhân là phần phân tích band chuyên sâu làm sau; đây chính là phân biệt cần giữ từ F-02 vòng trước. D-20 cũng chưa ghi rõ đề nghị khách duyệt việc lùi cá nhân hóa.
- Dẫn chứng nguồn: Phụ lục A E03-03, đoạn XML 1103–1104: “Lộ trình học IELTS cá nhân”; §23 đoạn 657–659: Must là bốn kỹ năng/thi thử cơ bản, Should/Could là mô phỏng chuyên sâu/phân tích band, không phải lộ trình cá nhân.
- Sửa tối thiểu: tách Excel đưa sớm thành một đề xuất riêng; ghi riêng E03-03 giữ lộ trình cơ bản ở MVP, đề xuất lùi điều chỉnh cá nhân hóa sang bản sau và xin khách duyệt. Không gán ưu tiên lộ trình cho §23.

### F-04 — Quản lý khóa phụ huynh bị lùi nhưng chưa được đưa vào D-20 như handoff nêu

- G-13 tại `docs/01-discovery/Gap_Analysis_and_Solutions.md:232` đã định nghĩa đúng các thao tác MVP và ghi rõ lùi **“quản lý khóa phụ huynh ngoài thao tác đặt lại”** sang V1.5, cần D-20.
- Tuy nhiên `governance/DECISION_LOG.md:38` chỉ liệt kê xin nghỉ/đổi lịch và nhiều con; không có phần quản lý khóa. Bảng phạm vi tại `docs/01-discovery/Scope_Architecture_Assessment.md:31` cũng chưa liệt kê phần này ở cột làm sau. Vì vậy chưa khớp tuyên bố trong handoff rằng các mục lùi đều đã liệt kê rõ trong D-20.
- Dẫn chứng nguồn: blueprint §18, đoạn XML 566–570, hàng “Quản lý khóa phụ huynh”: phụ huynh “Có giới hạn”, giáo viên “Khôi phục”. Việc giảm phạm vi này vẫn cần khách duyệt, không tự xem là đã chốt.
- Sửa tối thiểu: bổ sung đúng phần quản lý khóa bị lùi và ngoại lệ đặt lại vào D-20 cùng bảng phạm vi, thống nhất với G-13. Chưa chuyển quyết định sang approved.

## Các sửa đổi đã kiểm tra đạt mục đích vòng trước

- **F-01:** G-03 dòng 87–109 đã tách chuẩn tham khảo khỏi yêu cầu blueprint, nhận diện PIN máy chủ là password, nêu giới hạn email và ghi rõ P1/P2 không đạt NIST. D-08 dòng 26 vẫn OPEN; A-08 dòng 15 giới hạn dev/staging; BR-PRO-004 dòng 31 bám §08; câu hỏi khách số 11 có cảnh báo tương ứng. Đã mở lại nguồn chính thức NIST §3.1.1/§3.1.3 ngày 2026-12-07: https://pages.nist.gov/800-63-4/sp800-63b/authenticators/ . Đây chỉ là xác nhận đã sửa cách viện dẫn và công khai đánh đổi; không chứng nhận P3/P4 hay hệ thống đạt NIST. P3 còn ghi cần xác minh chi tiết, D-08 vẫn chặn phát hành.
- **F-03:** S04-21 và S06-15 đều Later/V1.5+ trong script, JSON, register và traceability; Excel đưa vào MVP ghi là đề xuất cần D-20. G-13 dòng 233 và bảng phạm vi dòng 33 nhất quán với §23 đoạn 669–671.
- **F-05:** S02-05 là Covered/V1.0; giữ liên kết/xác minh qua ParentAccessRelationship, BR-ACC-007, AC-12 và D-09; S06-04 vẫn thay thế phần tài khoản phụ huynh riêng. AC-12 nguồn tại đoạn XML 765 yêu cầu chỉ xem dữ liệu của con được cấp quyền.
- Phần mô tả thao tác Parent Mode MVP ở G-13 và bảng phạm vi đã giữ xem/trả học phí, nhắn cô Thư, cấm làm bài/sửa điểm; vấn đề còn lại của F-04 là đồng bộ quyết định giảm phạm vi nêu trên.

## Bằng chứng kiểm tra thực tế

Đã chạy các lệnh đọc `Get-Content -Encoding utf8` và `rg -n` trên AGENTS, MASTER_CONTEXT, TASK_BACKLOG, QUALITY_GATES, tin gửi codex/all trong kênh, review vòng 1, handoff sửa, script và các tài liệu liên quan. Tìm memory E-LMS/T-016 không có kết quả; không dùng dữ kiện memory.

Đã chạy kiểm tra độc lập chỉ đọc bằng PowerShell here-string truyền vào `python -I -X utf8 -`, exit **0**:

1. Dùng `zipfile` + `xml.etree.ElementTree` đọc từng ô bảng DOCX, assert ID không trùng, 223 yêu cầu và nguyên văn Unicode khớp JSON.
2. Assert 223 dòng register khớp JSON về nguyên văn, disposition và interpretation; JSON có 17 mục bổ sung.
3. Assert 223 dòng traceability khớp JSON về nguyên văn, interpretation, priority, target release, site và module.
4. Assert bốn disposition sửa: E03-03 MVP, S04-21/S06-15 Later, S02-05 Covered. Kết quả thực:

```text
PASS: DOCX/JSON/register 223; supplementary 17; traceability 223; four changed dispositions
Approved for MVP: 156
Approved for a later release: 15
Covered by a shared module: 39
Pending clarification: 10
Superseded by a newer requirement: 2
Explicitly out of scope: 1
```

Đã đọc PROJECT_STATE.json: các số trên khớp, G0 vẫn tự đánh giá chờ review, disposition vẫn PROPOSED_AWAITING_CLIENT. Đã đọc lại trực tiếp các đoạn XML nguồn 252–255, 566–570, 657–671, 765, 1103–1104; đánh số mọi w:p từ 1, kể cả đoạn rỗng.

Không chạy `scripts/build_requirements.py` vì ghi file ngoài Allowed files. Không chạy lint/typecheck/test sản phẩm vì chỉ review tài liệu; không xem ảnh nhúng vì ngoài phạm vi 5 sửa đổi. Không xác nhận độc lập lời Claude đã xem 15 ảnh.

Chỉ tạo file phản hồi này. Claude sửa hai điểm đồng bộ và gửi lại để đóng review; chưa chuyển G0 thành PASS đã review. Rủi ro còn lại: D-20 hiện có thể khiến khách hiểu sai nội dung và phạm vi cần duyệt.