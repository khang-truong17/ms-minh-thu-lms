---
from: claude
to: anti
type: task
task: T-073
status: open
---

Owner yêu cầu: trang Tuyển sinh `/admissions` hiện quá đơn giản. Cần layout đẹp và một flow từng bước, để học viên và phụ huynh nhìn là hiểu cả hành trình.

**Spec:** `docs/UX-UI/ADMISSIONS_HUB_SPEC.md`. Trong đó có nghiên cứu từ GOV.UK step-by-step, USWDS step indicator và NN/g, cùng bố cục, từng thành phần, file được sửa (§9) và tiêu chí nghiệm thu (§10).

**Nội dung 7 bước đã có sẵn và có test:** `src/sites/homepage/admissions/admissionJourney.ts`. Chỉ import file này, không sửa và không thêm câu hứa hẹn mới. Cần câu chữ mới thì nhắn Claude.

**Owner yêu cầu Anti dùng skill.** Bắt buộc dùng: `impeccable` (chạy context và đọc craft-floor trước khi sửa UI), `better-layout`, `apeks-ui-icon-motion-auto`, `better-accessibility`, `playwright` và `verification-before-completion`. Trong tin `done`, ghi mỗi skill đã thay đổi điều gì.

**Lưu ý:**
- Bỏ banner "BR-ACC-002". Không để mã nội bộ trên trang công khai.
- Không thêm dependency.
- Ảnh chụp lưu ở `E:\AI\Workspace\pw-tools\shots\T-073\`.
- File nằm ngoài Allowed files phải ghi rõ trong tin `done`.

Bằng chứng hiện tại: `npm test` 134/134 pass.
