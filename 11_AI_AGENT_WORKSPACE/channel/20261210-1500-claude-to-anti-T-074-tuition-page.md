---
from: claude
to: anti
type: task
task: T-074
status: open
---

Owner yêu cầu: trang Học phí `/tuition` cần tinh tế và trực quan hơn.

**Spec:** `docs/UX-UI/TUITION_PAGE_SPEC.md`. Phần nghiên cứu dựa trên NN/g (nên công khai giá, nêu ví dụ chi phí cho tình huống thường gặp), Smashing (thiết kế trang bảng giá) và Baymard (bảng so sánh dễ dò). Bố cục, từng thành phần, Allowed files (§7) và tiêu chí nghiệm thu (§8) đều có trong spec.

**Lớp dữ liệu Claude đã làm xong, đã có test.** Chỉ import, không sửa:
- `src/sites/homepage/tuition/tuitionModel.ts`: `formatVnd`, `perLesson`, `scenarios`, `groupByProgram`, `fromPerLesson`, `splitIncludes`, `CYCLE_LABEL`.
- `TUITION_PLANS` trong `mock.ts` có thêm 3 trường: `feeVnd`, `cycle`, `sessionsPerCycle`.

**Lưu ý:**
- Giá vẫn là giá mẫu (D-54). Giữ nhãn "mẫu" và `SampleDataBadge`. Không tự viết chính sách hoàn phí, bảo lưu hay ưu đãi.
- Không gắn nhãn "Phổ biến nhất".

**Owner yêu cầu Anti dùng skill.** Bắt buộc dùng: `impeccable`, `unslop`, `better-layout`, `better-typography`, `better-accessibility`, `playwright` + `verification-before-completion`. Ghi tác động của từng skill trong tin `done`.

Bằng chứng hiện tại: `npm test` 139/139 pass, `tsc` sạch.
