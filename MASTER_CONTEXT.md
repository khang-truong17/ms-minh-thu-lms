# MASTER CONTEXT: APEKS-ELMS-001

**Dự án:** MS. MINH THƯ, English Learning World. Một nền tảng tiếng Anh cho lớp dạy cá nhân.

**Nguồn và thứ tự ưu tiên khi mâu thuẫn:**
1. Quyết định mới nhất của khách.
2. Business rules V2.1.
3. Phiếu bổ sung.
4. 223 yêu cầu gốc.
5. Giải pháp đã đề xuất.
6. Giả định mới.

Tài liệu nguồn: [Blueprint V2.1](MS_MINH_THU_LMS_Project_Blueprint_V2.1.docx) (yêu cầu), [MASTER_BUILD_PROMPT.md](MASTER_BUILD_PROMPT.md) (V4.1: kiến trúc 5 site, ưu tiên hơn phần IA của v3.0) và `Prompt.txt` (APEKS Master Build Prompt v3.0, quy trình làm việc).

**Mô hình vận hành:**
- Cô Thư là giáo viên kiêm quản trị viên duy nhất.
- Lớp 1–1 và lớp nhóm 5–10 học sinh. Dạy offline, online, 1–1 (theo poster, chờ xác nhận D-06).
- Ba nhóm chương trình làm cùng lúc: Thiếu nhi; THCS lớp 6–9; IELTS Foundation, Academic, General Training.

**Năm site (V4.1, ADR-007):** chi tiết và ánh xạ mã cũ ở [INFORMATION_ARCHITECTURE.md](docs/05-architecture/INFORMATION_ARCHITECTURE.md).
- S01 Landing Page (`/welcome`): kể chuyện thương hiệu, cuộn có hiệu ứng, luôn có lối tắt sang Homepage và đăng nhập.
- S02 Homepage (`/`): cổng thông tin nhiều trang, tuyển sinh, SEO.
- S03 Account Center (`/auth`).
- S04 Student Account, hai chế độ: S04-A Student (`/learn/student`) và S04-B Parent (`/learn/parent`). Parent Mode xác thực riêng ở máy chủ.
- S05 Teacher Studio (`/studio`), có Landing CMS và Homepage CMS riêng.
- Mã yêu cầu `S01-01`… của blueprint là mã nhóm yêu cầu, **không** phải mã site.

**Quy tắc cốt lõi:**
- Không tự đăng ký tài khoản.
- Chỉ cấp tài khoản sau khi đăng ký đã được duyệt **và** thanh toán đã được xác minh.
- Học sinh đăng ký thêm lớp thì dùng lại tài khoản cũ.
- Phụ huynh không làm bài thay.
- Kiểm tra quyền ở máy chủ.

**Giao diện:** hồng pastel, phong cách kawaii/cartoon, 6 mascot tự thiết kế, song ngữ Việt–Anh, web responsive.

**Không làm:** AI, marketplace, đa trường, app iOS/Android riêng.

**Kiến trúc dự kiến:** modular monolith. Ứng viên là Next.js + TypeScript + PostgreSQL (chưa chốt, ADR-006).

**Trạng thái (2026-12-07):**
- Phase 00. G0 tự đánh giá PASS, chờ review độc lập.
- Mức trưởng thành **M2**: đã định nghĩa và tài liệu hóa. Chưa có code, chưa có test sản phẩm.

**Chưa biết:** ngân sách, thời hạn, số học viên, nhà cung cấp thanh toán, cơ chế xác thực phụ huynh, nơi lưu dữ liệu. Xem [DECISION_LOG.md](governance/DECISION_LOG.md).

**Ưu tiên khi thiết kế:**
1. Giảm việc cho cô Thư.
2. Bảo vệ dữ liệu trẻ em (Luật 91/2025/QH15).
3. Tái sử dụng module.
4. Trải nghiệm nguyên bản, không sao chép sản phẩm khác.
5. Mọi con số và trạng thái đều phải có bằng chứng.

**Bản đồ tài liệu:**

| Cần biết | Xem |
|---|---|
| Quy tắc cho agent, kênh giao tiếp | [AGENTS.md](AGENTS.md) |
| 223 yêu cầu + disposition | [governance/REQUIREMENTS_REGISTER.md](governance/REQUIREMENTS_REGISTER.md) |
| Truy vết yêu cầu → code → test | [governance/REQUIREMENTS_TRACEABILITY.md](governance/REQUIREMENTS_TRACEABILITY.md) |
| Lỗ hổng và giải pháp | [docs/01-discovery/Gap_Analysis_and_Solutions.md](docs/01-discovery/Gap_Analysis_and_Solutions.md) |
| Quyết định / giả định / rủi ro | [governance/DECISION_LOG.md](governance/DECISION_LOG.md), [ASSUMPTIONS.md](governance/ASSUMPTIONS.md), [RISK_REGISTER.md](governance/RISK_REGISTER.md) |
| Business rules | [governance/BUSINESS_RULES.md](governance/BUSINESS_RULES.md) |
| Task, gate | [governance/TASK_BACKLOG.md](governance/TASK_BACKLOG.md), [QUALITY_GATES.md](governance/QUALITY_GATES.md) |
| Trạng thái dạng máy đọc được | [PROJECT_STATE.json](PROJECT_STATE.json) |
