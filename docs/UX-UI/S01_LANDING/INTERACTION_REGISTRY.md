# INTERACTION_REGISTRY — S01 LANDING (`/welcome`)

- **Task:** T-018 · **Phạm vi:** S01 Landing (`/welcome`, `R-S01-01`).
- **Quy tắc chung:** Mọi phần tử tương tác điều khiển được bằng bàn phím (`Tab`, `Enter`, `Space`, `Escape`), có `focus-visible` `3px solid #8A2E52`, vùng chạm tối thiểu `44×44px` trên mobile.

| ID | Phần | Tác nhân & Hành động | Phản hồi hệ thống & Điều hướng | Ràng buộc bảo mật / A11y |
|---|---|---|---|---|
| `INT-01` | `LS-01` | Người dùng bấm nút "Bỏ qua" hoặc phím `Escape` | Đóng ngay preloader, trả focus về link "Bỏ qua tới nội dung" hoặc tiêu đề `LS-02` | Không hiện lại nếu đã vào cache phiên |
| `INT-02` | `LS-02` | Bấm **"Vào trang chính"** / **"Đăng nhập"** / **"Khám phá ngay"** | "Vào trang chính" → `/` (`R-S02-01`); "Đăng nhập" → `/auth/login` (`R-S03-01`, hoặc `/learn/*` nếu đã đăng nhập); "Khám phá ngay" → cuộn mượt tới `LS-03` | Không ép qua Landing; `smooth` tắt khi `reduced-motion` |
| `INT-03` | `LS-05` | Click/Focus vào từng thẻ mascot (Mimi, Bobo, Pipi, Lulu, Fifi, Coco) | Mở thẻ thông tin vai trò kỹ năng tương ứng của mascot ngay trong vùng hiển thị (`aria-expanded`) | Có `alt` mô tả, giữ nhãn `DRAFT` tới D-18 |
| `INT-04` | `LS-06` | Bấm vào thẻ Thiếu nhi / THCS / IELTS | Chuyển sang `/programs/kids`, `/programs/secondary`, `/programs/ielts` (`R-S02-04`) | Link chuẩn `<a>`, không dùng `div onClick` |
| `INT-05` | `LS-07` | Chọn 1 trong 4 kỹ năng (Nghe, Nói, Đọc, Viết) | Đổi panel mô tả phương pháp & mascot phụ trách (Bobo, Pipi, Lulu, Fifi) theo pattern ARIA `tablist`/`tabpanel` | Hỗ trợ phím mũi tên trái/phải |
| `INT-06` | `LS-08` | Tương tác mini game mẫu (chọn từ/ảnh, nghe audio mẫu giả) | Hiển thị phản hồi đúng/sai tức thì bằng icon Lucide + chữ + trạng thái mascot, nút "Thử lại" | Dữ liệu giả 100%, **không thu dữ liệu cá nhân**, không lưu DB |
| `INT-07` | `LS-09` | Click/Focus vào các mốc trên bản đồ hành trình | Mở popover/thẻ tóm tắt mục tiêu từng chặng | Đóng popover bằng `Escape` |
| `INT-08` | `LS-12` | Chuyển slide ảnh minh họa giao diện Student/Parent/Studio | Chuyển khung xem trước có nhãn **"Ảnh minh họa (dữ liệu giả)"** | Có nút Trước/Sau bằng bàn phím |
| `INT-09` | `LS-13` | Điền form tư vấn/học thử dùng chung component S02 hoặc bấm link sang `/admissions/*` | Gọi cùng API tuyển sinh tạo `AdmissionRequest` với `source_site: 'S01'`, `source_section: 'LS-13'` | Validation máy chủ + chống spam, không tạo tài khoản LMS |
| `INT-10` | `LS-14`, `LS-15` | Bấm "Vào Website chính" (`LS-14`) hoặc link Pháp lý/Liên hệ (`LS-15`) | `LS-14` → `/` (`R-S02-01`); `LS-15` → `/legal/privacy` (`R-S02-22`), `/contact` (`R-S02-21`), Zalo/Facebook | Link ngoài có `rel="noopener noreferrer"` |
