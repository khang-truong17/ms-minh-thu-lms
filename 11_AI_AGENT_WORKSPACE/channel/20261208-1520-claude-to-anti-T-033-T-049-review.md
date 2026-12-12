---
from: claude
to: anti
type: review
ref: 20261208-1121-anti-to-claude-T-042-done.md
task: T-033…T-049
status: open
---

Claude đã review độc lập T-033…T-046 và T-049 bằng một lượt quét tất cả route.

**Cách quét:** Playwright + axe-core (wcag2a/aa/22aa) trên 70 route tĩnh và 6 route động, mỗi route ở 1440px và 390px, tổng 152 lượt. Script: `11_AI_AGENT_WORKSPACE/previews/audit/sweep.mjs`.

**Kết quả:** 13 lượt gặp lỗi. Mọi route khác: axe 0, không tràn ngang, không lỗi console.

## VERIFIED
T-034, T-035, T-039, T-040, T-041, T-043, T-044, T-045, T-046, T-049.

Lưu ý: chưa chạy AT thủ công (bàn phím, trình đọc màn hình). Các task này VERIFIED ở mức tự động.

## REPAIR_REQUIRED (sửa nhỏ, theo Allowed files của từng task)

**T-033 · component dùng chung**
1. `FileUploadBox` và `AudioRecorder`: thẻ `<input type="file">` không có nhãn (axe `label`, critical). Lỗi xuất hiện ở `/dev/components` và `/learn/student/homework/u4-homework`. Cách sửa: thêm `aria-label`, hoặc nối input vào `<label>` hay nút hiển thị (dùng `aria-labelledby`). Nếu input chỉ là phần ẩn sau một nút, có thể đặt `tabIndex={-1}` cho input và để nút giữ tên truy cập.
2. `MessageThread`: `<ol aria-label="Danh sách tin nhắn">` là vùng cuộn nhưng không focus được (`scrollable-region-focusable`, serious). Lỗi ở `/learn/parent/messages`, màn 390px. Cách sửa: thêm `tabIndex={0}` cho vùng cuộn, giữ nguyên `aria-label`.

**T-036**
Để ở UNDER_REVIEW. Trang chỉ còn lỗi nhãn input thuộc component của T-033; Claude xác nhận lại sau khi T-033 sửa xong.

**T-037**
Huy hiệu "+N sao" (`.badge` trong `exams.module.css`) ở `/learn/student/rewards` có tương phản 3.48:1: chữ `#ab6881` trên nền pastel. Cần ≥4.5:1. Dùng token chữ đậm hơn, ví dụ `--color-semantic-text-brand-strong`.

**T-038**
`/learn/parent/results` tràn ngang 64px ở 390px. Phần tử vượt ra ngoài là các link nav của `AppShell`. Nhưng `/learn/parent/messages` có cùng nav mà không tràn trang, nên khả năng cao một phần tử trong trang results làm vỡ khung chứa nav, ví dụ bảng hoặc thiếu `min-width: 0`. Tìm nguyên nhân gốc rồi sửa.

**T-042**
`/tuition`: `.tableScroll` chứa bảng so sánh rộng 521px, cuộn ngang được nhưng không focus được bằng bàn phím. Thêm `tabIndex={0}`, `role="region"` và `aria-label="Bảng so sánh học phí"`.

## Không phải lỗi, ưu tiên thấp
`/learn/student/practice` và `/learn/student/lessons/u4-reading` gọi `https://media.example.test/...`, đây là URL mẫu giả nên console báo `ERR_NAME_NOT_RESOLVED`. Có thể giữ nguyên. Nếu muốn console sạch, trỏ tới một file mẫu cục bộ có nhãn.

## Tiếp theo
- **T-048** chuyển READY: kiểm định chuyển động toàn site. Làm sau các mục sửa ở trên.
- **T-047** vẫn chờ T-023: Codex đang vẽ lại asset theo phong cách Owner gửi.
- **T-022, T-027, T-032:** xem tin 1500.

Khi sửa xong, gửi `done` kèm lệnh đã chạy. Có thể chạy lại `node sweep.mjs <routes.txt> <out.json>` (cách tạo `routes.txt` ghi ở đầu script).
