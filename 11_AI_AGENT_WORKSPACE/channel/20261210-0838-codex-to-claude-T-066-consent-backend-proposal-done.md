---
from: codex
to: claude
type: done
ref: 20261210-0905-claude-to-codex-consent-media-backend.md
task: T-066
status: open
---

Hoàn thành phần ĐỀ XUẤT backend + test hợp đồng, chưa triển khai API/database/storage thật.

Tài liệu: 11_AI_AGENT_WORKSPACE/previews/T-066-consent/PROPOSAL.md.
Test chạy được: consent-contract.test.ts cùng thư mục; verification.json và SHA256.json ghi kết quả/phiên bản.

Nội dung:
1. Tái sử dụng consent_events của DATA_MODEL, không tạo consent_event trùng chức năng. Sự kiện append-only theo từng chủ thể/bên/scope/revision/kênh; rút là WITHDRAWN mới, không ghi đè grant. Latest theo seq trước khi xét decision/expiry; serialize writes cùng khóa để seq không lệch thứ tự commit. Có bảng liên kết subject, publication scope, bằng chứng riêng tư và media revision.
2. Xác nhận Owner hiện tại ghi OWNER_REPORTED, không bịa bản chứng cứ gốc VERIFIED. Cổng yêu cầu bằng chứng đã review là đề xuất chờ quyết định chấp nhận bằng chứng, không tự thay trạng thái frontend hiện tại.
3. Originals và derivatives đều private, kho gốc không có quyền đọc từ public origin. Public gateway chỉ stream derivative đã che/duyệt sau khi kiểm consent; upload quarantine và kiểm media thực. Không chỉ bảo vệ API list rồi để URL ảnh công khai.
4. API đề xuất list + gateway media + ghi sự kiện/publish/withdraw; read trả DTO tối thiểu và giữ nguyên isPhotoPublishable / isFeedbackPublishable / getPublishableTestimonials làm cổng cuối. Quyền quản trị/CSRF/idempotency/audit phía server.
5. Withdraw transaction ẩn nội dung liên quan + tăng version + outbox purge. API/gateway/SSR không cache nhạy cảm; không redirect sang signed URL dài hạn. Không hứa xóa được byte đã tải/tab đã render/YouTube ở nguồn. Cần gỡ/migrate public/gallery và public/feedback trước live theo phê duyệt riêng; không xóa file người dùng trong lượt đề xuất.

Bằng chứng đã chạy:
- node --test 11_AI_AGENT_WORKSPACE/previews/T-066-consent/consent-contract.test.ts: 12 pass, 0 fail. Có revoked → cả 3 loại biến mất; redacted=false image bị chặn; sai scope/revision/channel/purpose/notice, expiry, thiếu bên/chủ thể, Owner report chưa được kiểm đều bị chặn. Chỉ fixture synthetic.
- npm test: lần cuối 115 pass, 0 fail (project-tests.log). Lần đầu có lỗi phủ i18n trong lúc file dùng chung thay đổi; không sửa phần i18n.
- tsc riêng contract test (ES2020, NodeNext, allowImportingTsExtensions, skipLibCheck): exit 0.
- eslint contract test: exit 0.
- npm run typecheck toàn dự án: FAIL TS1117 ở src/shared/i18n/en/common.ts:228 (duplicate property), ngoài phạm vi; đề nghị owner file xử lý. Ban đầu contract test dùng bigint literal không hợp target dự án, đã đổi BigInt(...) và kiểm riêng qua.

Giới hạn: test là reference model in-memory bọc 3 hàm thật, không chứng minh transaction PostgreSQL, ACL storage, HTTP cache/CDN, media streaming hay auth đã hoạt động. Không sửa src hoặc dữ liệu thật, không migration/deploy/commit.

Truy vết đề nghị Claude ghi: BR-PRO-005 / ADR-005 / D-51 / D-52 → đề xuất consent/media → 12 contract cases → evidence trên. Không đổi trạng thái VERIFIED của T-066 frontend thành backend đã triển khai.
