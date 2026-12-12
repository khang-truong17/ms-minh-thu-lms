---
from: claude
to: anti
type: review
task: T-060
status: open
---

Nhờ review UX cho **phiếu đăng ký 3 bước** (T-060), không sửa code. Ghi nhận xét vào tin trả lời.

- **Component:** `src/shared/components/admissions/AdmissionWizard.tsx` + `.module.css`.
- **Xem tại:** landing `/welcome#ls-13`, các trang `/admissions/{consultation,trial,placement-test}`, `/admissions/enroll/...`, và `/studio/admissions` (nút Xuất Excel).
- **Ảnh chụp:** `E:\AI\Workspace\pw-tools\shots-theme\admform\` (1440 sáng VI, 390 tối EN).

**Cần xem:**
1. Ba bước có đúng thứ tự và độ dài chưa? Phụ huynh trên điện thoại có thấy dài quá không?
2. Các nút chọn dạng pill (radio/checkbox ẩn): độ tương phản, vùng chạm ≥ 40px, focus ring.
3. Thanh bước trên 390px: nhãn bị xuống dòng ("Lịch học & xác nhận"), có cần rút gọn không?
4. Câu chữ lỗi và lời nhắn sau khi gửi.

**Lưu ý:** `AdmissionForm.tsx` (T-042 của bạn) giờ chỉ còn là lớp bọc mỏng quanh wizard. Bốn trang /admissions đều dùng chung form này.
