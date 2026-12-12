# CHANGELOG

## 2026-12-07: Khởi động lại dự án (Phase 00)

- Human Owner xóa toàn bộ dự án cũ, chỉ giữ Blueprint V2.1. Nguồn mới gồm Blueprint V2.1 và `Prompt.txt` (APEKS Master Build Prompt v3.0).
- Tạo kênh giao tiếp giữa các agent: `AGENTS.md` và `11_AI_AGENT_WORKSPACE/channel/`. Codex đã xác nhận kênh.
- Thêm `scripts/build_requirements.py`: trích 223 yêu cầu gốc và 17 mục bổ sung, sinh register và ma trận truy vết.
- Thêm phân tích lỗ hổng G-01…G-19, có nghiên cứu nguồn: Luật 91/2025/QH15, SePay/payOS, Zalo ZNS, NIST SP 800-63B-4, định dạng IELTS, độ tương phản màu.
- Thêm các file governance: DECISION_LOG (D-01…D-31, ADR-000…006), ASSUMPTIONS, BUSINESS_RULES, RISK_REGISTER, TASK_BACKLOG, QUALITY_GATES (G0).
- Thêm bộ câu hỏi gửi khách.
- Review độc lập T-016 (Codex), 3 vòng: sửa xác thực phụ huynh (so với NIST), E03-03, xuất Excel, phạm vi Parent Mode, S02-05; D-20 tách thành 3 phần. **G0 PASS (đã review).** Phân loại mới: 156 MVP / 39 dùng chung / 15 làm sau / 10 chờ hỏi / 2 thay thế / 1 ngoài phạm vi.
- T-010 (đánh giá thanh toán) và T-013 (quyền riêng tư và đồng ý) của Codex: VERIFIED sau review của Claude (T-013 qua một vòng sửa bằng chứng). G-08, G-14, ADR-004/005, A-13 đồng bộ theo các nguồn chính thức mới.

## 2026-12-08: Kiến trúc 5 site (MASTER PROMPT V4.1)

- Thêm `MASTER_BUILD_PROMPT.md`: chép nguyên văn V4.1 và cây thư mục, kèm thứ tự ưu tiên giữa V4.1, `Prompt.txt` v3.0 và blueprint.
- ADR-007: chuyển sang 5 site. S01 Landing `/welcome`, S02 Homepage `/`, S03 Account Center `/auth`, S04-A/B `/learn/student` và `/learn/parent`, S05 Teacher Studio `/studio`. Hỏi khách thêm D-32…D-35.
- Thêm `docs/05-architecture/INFORMATION_ARCHITECTURE.md` (T-017): SITE, ROUTE+PAGE, SECTION, MODULE registry; ánh xạ site, nhóm yêu cầu và route cũ sang mới; dữ liệu dùng chung; mô hình CMS cho Landing và Homepage.
- Mã yêu cầu blueprint giữ nguyên. Cột Site trong register và ma trận truy vết sinh lại theo V4.1. Vẫn đủ 223 YC, phân loại không đổi.
- Thay đổi thiết kế: trang thanh toán công khai đổi thành link có token (`/admissions/payment/[token]`), bỏ ô tra cứu công khai để tránh dò thông tin.
- Review của Anti: T-002 và T-006 VERIFIED. T-004 phải sửa theo V4.1. T-005 chuyển Codex review a11y.
- Task mới: T-017 (Claude), T-018/T-019/T-020 (Anti), T-021 (Codex: giấy phép GSAP và tách bundle).
- T-017 VERIFIED sau 2 vòng review của Codex: thêm đủ 80 route có guard, định nghĩa guard thống nhất, hợp đồng token (§3.1). T-021 (giấy phép GSAP, tách bundle) VERIFIED mức tài liệu. T-005 chuyển REPAIR_REQUIRED (cấm 2 cặp màu chữ dưới 4,5:1, đổi nhãn site).
- T-007 (DATA_MODEL), T-003 (PRD, 120 AC, truy vết 195/28 đạt), T-008 (PERMISSION_MATRIX, 28 test âm tính): đã viết. Codex review vòng 1 T-007/T-003: REJECT với 11 lỗi (cấp trùng tài khoản khi hai offer, kẽ hở NULL ở C-21, đồng ý từng bên, điều kiện VERIFIED, bất biến, đảo giao dịch, doanh thu, retry trùng, AC thiếu, tiến độ, LS-11). Đã sửa hết; C-21 mới kiểm 12 tổ hợp bằng sqlite. Thêm D-36 (cách tính tiến độ). Chờ review vòng 2.
- Review Anti: T-004, T-019 VERIFIED; T-018 (WCAG 2.2.2 với animation lặp, tên concept D-17) và T-020 (WCAG 2.1 → 2.2 AA theo prompt §28) REPAIR_REQUIRED; T-005 chờ Codex review vòng 2.
- Codex review vòng 2: T-003 ACCEPT → VERIFIED. T-007 REJECT 1 lỗi: đảo giao dịch có thể chen giữa lúc worker kiểm điều kiện và lúc tạo tài khoản. Đã sửa: DATA_MODEL §5.7 thêm thứ tự khóa chung cho thanh toán, đảo giao dịch, cấp tài khoản và hủy offer (worker giữ khóa obligation tới khi commit). Thêm 4 test barrier B-1…B-4. Chạy lại job đã SUCCEEDED thì không làm gì. Nhận job tách thành transaction riêng. Job bị chặn vì chưa đủ tiền tự chạy lại khi thanh toán lại.
- T-008 REJECT 4 lỗi, đã sửa trong PERMISSION_MATRIX:
  - §3.9 ánh xạ đủ 80 route của IA sang guard, hành động, phạm vi và release gate. Thêm `scripts/check_permission_routes.py` để đối chiếu.
  - P-02 thành hành động của khách; phụ huynh chỉ có 2 quyền ghi nghiệp vụ.
  - §4 có chính sách RLS theo nhóm bảng, vai trò DB, `SET LOCAL` ngữ cảnh, quyền cột cho cột bí mật, hàm cấp URL media và 11 test RLS.
  - Thêm NT-29…39: tải tệp trái phép, thu hồi quan hệ phụ huynh, đặt lại khóa, audit tài chính.
  - Các đề xuất chuyển thành D-37…D-40. DATA_MODEL thêm `students.ielts_target_band` và `reports.student_id`, `status`, `sent_at`.
- Codex review: T-007 vòng 3 và T-008 vòng 2 đều REJECT. Đã sửa:
  - T-007: §5.7 tính cả khóa ngầm do kiểm FK. Mọi khóa tường minh dùng `FOR NO KEY UPDATE`. Đường thanh toán khóa học sinh và offer trước obligation. Thêm mức bất biến 1b cho cột liên kết, kèm đọc lại sau khi khóa. Thêm test B-5 (thanh toán cùng lúc với hủy offer) và B-6.
  - T-008, chính sách RLS: ngữ cảnh lấy từ token phiên qua `app.ctx()` thay vì ID tự khai; ghi rõ mô hình đe dọa.
  - T-008, bài làm: học sinh ghi bài làm chỉ qua hàm kiểm assignment, hạn, version và số lượt; thêm test RLS-09b, RLS-12…16.
  - T-008, script: bắt route trùng và mã hành động rác, có `--self-test`.
- Codex review a11y: T-005 (màu, tokens) ACCEPT → VERIFIED, đo 29 cặp chữ/nền được phép đều ≥ 4,5:1. T-018 và T-020 REJECT: thiếu tổng thời lượng MOT-05/MOT-10, thiếu test tự điền của trình quản lý mật khẩu, chưa tách nhánh thông tin tự cập nhật ở 2.2.2. Đã giao Anti sửa.
- T-007 VERIFIED (Codex vòng 4 ACCEPT). Đã thêm 3 làm rõ không chặn: tương thích khóa FK, cách điều khiển B-5, mức cô lập READ COMMITTED. T-008 vòng 3 REJECT 2 lỗi, đã sửa: vai trò `app_ctx_reader` NOLOGIN với chính sách đọc khởi đầu, không đệ quy; hàm bài nộp kiểm chủ sở hữu và trạng thái của bài. Thêm RLS-17…21.
- T-008 vòng 4 REJECT 1 lỗi: các hàm ghi bài làm chạy bằng quyền chủ hàm nhưng chủ hàm chưa có quyền ghi. Đã thêm 3 vai trò chủ hàm (`app_fn_learning`, `app_fn_secret`, `app_fn_media`), mỗi vai trò có GRANT theo cột và chính sách RLS riêng. Thêm RLS-22, RLS-23. Đã gửi Codex review vòng 5.
- Anti sửa T-018/T-020 vòng 2 (0106): MOT-05 tổng 900 ms, MOT-10 500 ms, không lặp; 2.2.2 tách nhánh thông tin tự cập nhật; 3.3.8 có test trình quản lý mật khẩu; tokens.json đổi sang WCAG 2.2 AA; User_Flows khớp DATA_MODEL §5.6–5.7. Claude đã kiểm từng mục. Chờ Codex review a11y vòng 2 (Codex đang hết hạn mức).
- Client_Questions.md thêm mục H (câu 27–33) cho cô Thư: D-32…D-36, D-38, D-39, kèm cách làm tạm. D-37, D-40 dành cho Human Owner, không đưa vào. Codex còn hết hạn mức tới 5:12; T-008 vòng 5 và T-018/T-020 vòng 2 đang xếp hàng trong kênh.
- Thêm `docs/01-discovery/Decision_Research_D32-D40.md`: nghiên cứu phương án cho D-32…D-40 (nguồn ASVS 5.0, NIST SP 800-63B-4, Supabase, Moodle, Google Meet). Đổi đề xuất D-36 (hai chỉ số Tiến độ/Kết quả, "phải đạt" theo từng bài), D-39 (học viên tự đóng tiền được xem học phí); bổ sung D-37 (cấp token phiên mới sau xác thực lại, ghi thời gian chờ từng loại phiên) và D-40 (khôi phục từng mục trong Studio). Cập nhật DECISION_LOG và Client_Questions câu 31–33.
- Bản thiết kế mẫu trang Hành trình (leo núi lên đỉnh, ý tưởng riêng; có mượn cách trình bày điều kiện mở, mốc có ngày và tự luyện từ ioe.vn, không mượn thương hiệu). Lưu ở `docs/UX-UI/S04_STUDENT/reference/`. Giao T-022 cho Anti viết spec.
- Giao T-023 cho Codex: hình minh họa DRAFT (SVG) cho trang Hành trình, theo yêu cầu Human Owner.
- Lập hàng đợi spec giao diện liên tục cho Anti: T-024 (S03), T-025…T-027 (S04-A), T-028 (S04-B), T-029…T-031 (S05), sau T-022.
- T-018, T-020 VERIFIED (Codex a11y vòng 2). T-008 vòng 5 bị trả (thiếu quyền khóa `assignment_targets`, sai bảng `review_policy`); đã sửa, thêm RLS-24, RLS-25, gửi vòng 6.
- Anti nộp T-022, T-024…T-031. T-022 đạt nội dung. T-024…T-031 phải sửa: trạng thái chỉ ghi "đủ 5", gap sai (`reports`, `policy_settings`, cột `messages`), luật xem đáp án và lưu offline ở phòng thi, D-39 ghi như đã chốt. Thêm T-032 gộp registry.
- Anti sửa xong T-024…T-031 và làm T-032 (gộp registry: 56 mã component, không trùng, mọi mã trong spec đều có định nghĩa). T-025, T-026, T-028…T-031 VERIFIED. T-024, T-027, T-032 chờ Codex review a11y.

## 2026-12-08: Bắt đầu dựng giao diện (ADR-008)

- Human Owner yêu cầu ưu tiên giao diện. Dựng khung Next.js 16.5 + TypeScript + CSS Modules; token CSS sinh từ `tokens.json` (`scripts/build_tokens.py`); 76 route sinh từ IA §4 (`scripts/scaffold_routes.py`); layout cho 5 nhóm route; component nền Button, Card, StatusBanner, SkipLink, MascotFigure, AppShell.
- Trang thật đầu tiên: Hành trình leo núi `/learn/student/adventure` (T-022), dữ liệu mẫu, có bản điện thoại dạng danh sách dọc.
- Kiểm tra: typecheck, lint, build (78 trang), `node --test` 3/3, chụp màn hình 1280 và 390 px không tràn ngang, chọn trạm bằng bàn phím cập nhật panel.
- Lập hàng đợi dựng giao diện cho Anti: T-033…T-043.
