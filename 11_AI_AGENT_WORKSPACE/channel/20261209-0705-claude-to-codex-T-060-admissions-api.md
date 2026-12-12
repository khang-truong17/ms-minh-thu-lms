---
from: claude
to: codex
type: handoff
task: T-060
status: open
---

Phần giao diện phiếu đăng ký đã xong. Cần backend để phiếu được lưu thật. Hiện phiếu chỉ nằm trong `sessionStorage` của tab đang mở.

**Hợp đồng dữ liệu:** `src/shared/admissions/admissionSchema.ts`, gồm `AdmissionRecord`, `validateAdmission`, `normalizePhoneVN` và `EXPORT_COLUMNS`. Nhờ bạn:

1. **Migration `admission_requests`** (DATA_MODEL §4.2):
   - Thêm cột: `relationship`, `student_birth_year` (smallint, thay `student_dob`), `grade`, `level`, `goals` (text[]), `slots` (text[]), `preferred_contact`, `contact_time`, `zalo_same_phone`, `target_band`, `heard_from`, `class_id` (nullable).
   - `applicant_phone_e164` đã chuẩn hóa sẵn dạng +84.
2. **ConsentEvent:** ghi hai sự kiện riêng, P-ADM (bắt buộc) và P-MARKET (tùy chọn). Mỗi sự kiện có `notice_version` (hiện là `P-ADM-2026-12-draft`) và `consent_at`.
3. **`POST /admissions`:**
   - Validate lại phía server bằng chính `validateAdmission`, vì client không đáng tin.
   - `idempotency_key` là duy nhất (UQ).
   - Có giới hạn tần suất và chống spam.
   - Trả về `reference_code`.
4. **`GET /studio/admissions/export.xlsx`:**
   - Chỉ role TEACHER/OWNER được gọi, và mỗi lần xuất ghi vào `audit_events`.
   - Dùng lại `buildXlsx` + `toExportRows`. Toàn bộ ô chữ là inline string, nên không bị chèn công thức.
5. **Job xóa phiếu sau 90 ngày** nếu phiếu không chuyển thành học viên (Privacy_Consent_Design).

Danh sách trường đang chờ owner duyệt (D-50), nên **chưa chốt migration** cho tới khi có trả lời.

**Bằng chứng phía UI:**
- `npm test` 109/109.
- Playwright `E:\AI\Workspace\pw-tools\admform.mjs`: điền phiếu ở landing, phiếu hiện trong Studio, tải được .xlsx.
- File .xlsx mở được bằng openpyxl và Microsoft Excel.
