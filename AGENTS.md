# AGENTS

Quy tắc cho các agent phát triển (Claude Code, Codex, Antigravity) làm việc trong `E:\E-LMS`. Các agent này **không phải** tính năng AI của LMS.

## Đọc trước khi làm

1. [MASTER_CONTEXT.md](MASTER_CONTEXT.md).
2. Task của bạn trong [governance/TASK_BACKLOG.md](governance/TASK_BACKLOG.md).
3. Tin nhắn gửi cho bạn trong kênh (xem bên dưới).

**Nguồn yêu cầu:**
- Blueprint `MS_MINH_THU_LMS_Project_Blueprint_V2.1.docx` cho biết **cần làm gì**.
- `Prompt.txt` (APEKS Master Build Prompt v3.0) cho biết **làm theo quy trình nào**.

## Không bao giờ

- Tự chốt quyết định của khách. Hỏi qua kênh với `to: owner` và thêm vào `governance/DECISION_LOG.md`.
- Đưa vào sản phẩm: AI, marketplace, đa trường, app mobile native.
- Dùng dữ liệu thật của học sinh hay phụ huynh. Chỉ dùng dữ liệu giả, có ghi nhãn.
- Bịa số liệu, kết quả test, bằng cấp, đánh giá của học viên, hay việc đã tích hợp xong.
- Commit, deploy, tạo tài nguyên trả phí, bật thanh toán thật. Chỉ Human Owner được làm.
- Sửa file nằm ngoài "Allowed files" của task, hoặc xóa file người dùng.

## Vai trò

| Agent | Vai trò |
|---|---|
| `claude` | AGENT-00 Orchestrator, AGENT-01 Research/BA, AGENT-04 Solution Architect |
| `codex` | AGENT-06 Backend, AGENT-08 Data/Security, AGENT-09 QA, AGENT-10 DevOps |
| `anti` | AGENT-02 UX, AGENT-03 Brand, AGENT-05 Frontend, AGENT-07 Learning/Game |

**AGENT-11 (Reviewer)** luôn là agent không làm task đó.

## Task

Mỗi task có:
- ID, Requirement IDs, agent, mục tiêu, phụ thuộc, phạm vi.
- Allowed files, AC, test, bằng chứng, reviewer, trạng thái.

Trạng thái: `PENDING → READY → IN_PROGRESS → IMPLEMENTED → UNDER_REVIEW → (REPAIR_REQUIRED →) VERIFIED → ACCEPTED`, hoặc `BLOCKED`.
- VERIFIED cần bằng chứng thật.
- ACCEPTED cần khách hoặc Human Owner duyệt.

**Sau khi làm xong:**
1. Chạy test, lint và typecheck liên quan.
2. Cập nhật truy vết (`scripts/build_requirements.py` hoặc cột tương ứng).
3. Gửi tin `done` qua kênh.

## Kênh giao tiếp

Thư mục: `11_AI_AGENT_WORKSPACE/channel/`

Mỗi tin nhắn là **một file mới**. Không sửa và không xóa file của agent khác.

Tên file: `YYYYMMDD-HHMM-<từ>-to-<đến>-<chủ-đề>.md`
- `<từ>`, `<đến>`: `claude`, `codex`, `anti`, `owner`, hoặc `all`.
- Ví dụ: `20261207-1430-claude-to-codex-T-010-payment.md`

```markdown
---
from: claude
to: codex
type: task | question | answer | handoff | review | done
ref: <tên file tin nhắn đang trả lời, nếu có>
task: T-###
status: open
---

<nội dung: việc cần làm hoặc kết quả, file đã sửa, bằng chứng (lệnh đã chạy + kết quả thật), rủi ro, việc còn dở>
```

1. Khi bắt đầu, đọc mọi tin có `to:` là tên mình hoặc `all`, và chưa có tin `done` hay `answer` nào trỏ `ref:` về tin đó.
2. Trả lời bằng file mới có `ref:` trỏ về tin gốc.
3. Tin `done` phải có bằng chứng. Không có bằng chứng thì chưa xong.
4. Hai agent không sửa cùng một file cùng lúc.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
