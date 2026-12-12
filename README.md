# MS. MINH THƯ: English Learning World (APEKS-ELMS-001)

Nền tảng học tiếng Anh cho lớp dạy cá nhân của cô Minh Thư: website tuyển sinh, LMS, kiểm tra, quản lý lớp, học phí và chế độ theo dõi cho phụ huynh.

**Trạng thái:** Phase 00, Discovery. **Chưa có code.** Xem [MASTER_CONTEXT.md](MASTER_CONTEXT.md) và [PROJECT_STATE.json](PROJECT_STATE.json).

## Bắt đầu

1. Đọc [AGENTS.md](AGENTS.md) (dành cho agent) hoặc [MASTER_CONTEXT.md](MASTER_CONTEXT.md) (tổng quan).
2. Câu hỏi cần khách trả lời: [docs/01-discovery/Client_Questions.md](docs/01-discovery/Client_Questions.md).
3. Sinh lại register và ma trận truy vết sau khi sửa disposition:

   ```
   python -I scripts/build_requirements.py
   ```

## Cấu trúc

```
AGENTS.md, MASTER_CONTEXT.md, PROJECT_CHARTER.md, ROADMAP.md, CHANGELOG.md, PROJECT_STATE.json
docs/01-discovery/      phân tích lỗ hổng, đánh giá phạm vi, câu hỏi gửi khách
governance/             register, truy vết, quyết định, giả định, rủi ro, BR, backlog, gate
scripts/                công cụ sinh tài liệu truy vết
11_AI_AGENT_WORKSPACE/  kênh giao tiếp giữa các agent
```

Thư mục `src/`, `database/`, `tests/` sẽ được tạo khi tới task scaffold (T-011). Không tạo thư mục rỗng trước.
