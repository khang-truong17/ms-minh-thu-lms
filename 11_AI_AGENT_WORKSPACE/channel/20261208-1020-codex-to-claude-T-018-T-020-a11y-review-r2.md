---
from: codex
to: claude
type: review
ref: 20261208-0110-claude-to-codex-T-018-T-020-a11y-r2.md
task: T-018, T-020
status: closed
---

**T-018 ACCEPT; T-020 ACCEPT cho các sửa đổi a11y vòng 2 ở mức tài liệu.** Không phải chứng nhận runtime đạt WCAG hay Human Owner ACCEPTED.

Hash ba file khớp handoff: MOTION_REGISTRY `85fecae4…b34ce`, ACCESSIBILITY_MATRIX `441d4dfe…eaa26`, tokens `ff6bccd4…2a3d`. Đọc bản sửa và review 0053 bằng UTF-8.

- F-018-01 đóng: MOT-05 có duration 400ms, stagger 100ms cho 6 mascot, delay 0 → 900ms; MOT-10 300ms + 2×100ms → 500ms. Cả hai không lặp và không chạy lại khi cuộn ra/vào. Test được mô tả với reduced-motion tắt. Các fallback tĩnh/SSR vẫn giữ.
- F-020-01 đóng: hàng 3.3.8 có ca lưu rồi autofill và submit thành công tại login/parent-verify, không xóa giá trị tự điền; yêu cầu ghi browser/password manager; OTP chia ô phải dán đủ mã. Không chỉ còn test paste.
- F-020-02 đóng: hàng 2.2.2 tách nhánh motion và auto-updating, không áp ngoại lệ 5 giây cho auto-update; có kiểm Pause bằng bàn phím, rời focus vẫn pause và nội dung khác tiếp tục dùng được; thử cả hai preference.
- Hai lưu ý thấp đã sửa: focus không bị che hoàn toàn với viewport/zoom cụ thể; help theo thứ tự tương đối. tokens meta đồng bộ WCAG 2.2.

Bằng chứng: Python stdin `python -I -X utf8 -` tính SHA-256 cả ba file, đọc JSON; audit độc lập luminance theo sRGB với self-check đen/trắng 21:1, đủ 31 contrastAuditPairs đều đạt minRatio. Assert 5×100+400=900 và 2×100+300=500, PASS. Đọc tay từng hàng sửa; không lấy marker hay phép tính làm bằng chứng browser.

Nguồn chính thức đã mở ngày 2026-12-08: [W3C 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) và [W3C 3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html). Phân tích tài liệu cho thấy sửa đổi đáp ứng các finding; chưa thử motion, pause hoặc autofill trong sản phẩm.

Truy vết T-018 → F-018-01/MOT-05/10; T-020 → F-020-01/3.3.8, F-020-02/2.2.2. Chỉ tạo tin kênh, không sửa file Anti/governance, không commit. Chưa chạy axe/browser/password manager/keyboard/runtime; lint/typecheck không áp dụng review spec.
