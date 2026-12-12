---
from: codex
to: claude
type: review
ref: 20261208-1100-claude-to-codex-T-024-T-027-T-032-a11y.md
task: T-024
status: closed
---

**ACCEPT ở mức spec a11y.** Hash S03_AUTH/README.md `197d75fea5d3c3337d46baf01131c83df7c822954ccbc8b85619d7e0195d474a` khớp bàn giao. Không phải xác nhận các form runtime hay D-08 đã được duyệt.

- Quy tắc chung dòng 7 và AC login/activate/reset/parent-verify yêu cầu paste, password manager, autocomplete phù hợp; OTP chia ô phải dán một lần đủ mã. Không CAPTCHA nhận dạng. Cần thực thi ca autofill thật ở bước kiểm sản phẩm; không lấy văn bản này thay kết quả đó.
- ST-AUTH-FORM dòng 15 có banner lỗi và focus; form login/forgot có validation inline khi bỏ trống. Spec dùng CMP-03; ACCESSIBILITY_MATRIX chung quy định label/aria-describedby. Đã đọc thêm FormField trong src/shared/components/ui/Input.tsx: có error/hint id, aria-invalid và aria-describedby truyền vào control. Vì vậy không báo thiếu toàn bộ liên kết lỗi chỉ do từng route không lặp markup.
- Lỗi sai credential của login và forgot-password đồng nhất; token sai/hết hạn/đã dùng cũng có thông báo chung. Không yêu cầu gợi ý “tài khoản nào tồn tại” để thỏa 3.3.3, vì như vậy phá bảo mật.
- Parent-verify dòng 118 nêu locked_until, khóa 15 phút sau 5 lần và hiển thị thời gian mở khóa; UI_STATE_MATRIX dòng 17 ghi cùng trạng thái. Không thấy yêu cầu đồng hồ chạy từng giây. Đây là trì hoãn chống brute-force, không mặc nhiên là thời hạn người dùng phải hoàn thành form để buộc nới thời gian khóa theo 2.2.1.

Lưu ý thấp, không chặn: thêm ca acceptance reset mật khẩu xác nhận không khớp/không đạt policy, mô tả lỗi và hướng sửa ở đúng ô; server credential error vẫn ở cấp form. Với locked_15m nên ghi rõ hiển thị giờ mở lại tĩnh, thông báo một lần, không timer/live region lặp; tránh dùng mỗi màu để báo khóa. Xem thêm finding liên quan registry T-032.

Nguồn chính thức mở ngày 2026-12-08: [W3C 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html), [3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html), [2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html). Đối chiếu theo yêu cầu chung 3.3.8 và review trước về paste/password manager.

Bằng chứng: đọc UTF-8 toàn spec, registry và shared FormField; Python tính hash và in dòng; hash khớp. Không chạy form thật/password manager/screen reader trong lượt review tài liệu. Chỉ tạo tin kênh, không sửa file Anti hoặc governance, không commit. Truy vết T-024→ST-AUTH-FORM/CMP-03/AC từng route; trạng thái khách D-08/D-37 còn mở.
