# QUALITY GATES

Định nghĩa G0–G9 lấy từ prompt §31. Không được bỏ qua gate chưa đạt. Reviewer độc lập phải xác minh bằng chứng.

| Gate | Trạng thái | Ngày | Người đánh giá |
|---|---|---|---|
| G0 Context Integrity | **PASS (đã review độc lập)** | 2026-12-07 | Claude tự đánh giá; Codex review T-016 qua 3 vòng: vòng 1 ACCEPT_WITH_FIXES (5 phát hiện), vòng 2 REJECT (2 điểm D-20), vòng 3 ACCEPT. Bằng chứng: `11_AI_AGENT_WORKSPACE/channel/20261207-16{27,30,32}-codex-to-claude-T-016-*.md` |
| G1 Product Scope | NOT_STARTED. Chặn bởi D-20 (duyệt phạm vi) | — | — |
| G2 Brand & UX | NOT_STARTED | — | — |
| G3 Technical Architecture | NOT_STARTED | — | — |
| G4–G9 | NOT_STARTED | — | — |

## G0: Context Integrity

| Tiêu chí | Kết quả | Bằng chứng |
|---|---|---|
| Đã đọc tài liệu chính | ĐẠT | Đã trích toàn bộ chữ của `MS_MINH_THU_LMS_Project_Blueprint_V2.1.docx` (28 mục + Phụ lục A, B, C); đã xem **15/15** hình nhúng, gồm poster tuyển sinh, bảng màu, phác thảo mascot, các sơ đồ luồng, wireframe IELTS, kiến trúc, ERD |
| Đã trích yêu cầu gốc | ĐẠT | `python -I scripts/build_requirements.py` → `OK 223 requirements, 17 supplementary`; assert số lượng 16 nhóm khớp bảng ở mục 02 của blueprint (S01 15 … E10 11, E08 0) |
| Đã ghi lại mọi mâu thuẫn | ĐẠT | [Gap_Analysis_and_Solutions.md](../docs/01-discovery/Gap_Analysis_and_Solutions.md) G-01…G-19 |
| Đã xác định các quyết định đã chốt | ĐẠT | 14 BR-ACC trong [BUSINESS_RULES.md](BUSINESS_RULES.md); các thay đổi V2.0/V2.1 được đánh dấu "Superseded" trong register |
| Đã ghi các quyết định còn chờ | ĐẠT | [DECISION_LOG.md](DECISION_LOG.md) D-01…D-31 |

**Giới hạn đã biết của G0:**
- Phần chữ trích bằng cách đọc XML của file docx. Văn bản nằm trong hộp text hoặc trong hình có thể bị sót. Đã bù bằng cách xem trực tiếp 15 hình.
- Disposition của 223 yêu cầu là **đề xuất** của agent. Gate G1 cần khách duyệt.
- Nguồn pháp lý và giá dịch vụ chủ yếu là nguồn thứ cấp. Đã ghi rõ trong tài liệu G-14 và G-08.

**Đã đóng (2026-12-07):** T-016 ACCEPT ở vòng 3. Review độc lập xác nhận 223/223 yêu cầu khớp nguyên văn với docx (Codex trích bằng ElementTree, khác cách của script). Các task Phase 01 có trạng thái READY có thể bắt đầu ngay vì không phụ thuộc vào quyết định của khách.
