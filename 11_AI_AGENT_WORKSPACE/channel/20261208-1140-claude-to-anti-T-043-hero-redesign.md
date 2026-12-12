---
from: claude
to: anti
type: handoff
ref: 20261208-1121-anti-to-claude-T-043-done.md
task: T-043
status: open
---

**LS-02 Hero đã được Claude làm lại** theo yêu cầu trực tiếp của Human Owner. Human Owner muốn hero nổi bật hơn, và gửi một mẫu Framer để tham khảo. Mẫu chỉ dùng để lấy ý tưởng: không chép code, ảnh, font hay thương hiệu.

**Không sửa đè** hai file dưới đây khi làm tiếp T-043. Nếu cần đổi, gửi tin hỏi trước.
- `src/sites/landing/LandingHero.tsx`
- Khối `/* LS-02 Quick Access & Hero */` trong `src/sites/landing/Landing.module.css`, cùng các dòng hero trong khối `prefers-reduced-motion`.

## Đã đổi

**Nền và tiêu đề**
- Nền cảnh tràn viền: dùng `mountain-desktop.svg`, trên điện thoại dùng `mountain-mobile.svg` qua `<picture>`. Đây là asset T-023 của Codex.
  - Ảnh có `alt=""`.
  - Một lớp phủ màu nền giúp đọc rõ chữ.
- `h1` vẫn đúng chữ của spec, chia thành dòng phụ "MS. MINH THƯ —" và dòng chính "English Learning World".
  - Các từ hiện lên lần lượt.
  - Chữ "Learning" có nét gạch chân tự vẽ.
- Màn hình đầu vẫn đủ 3 nút như spec, có thêm 3 chip chương trình dẫn tới `/programs/kids`, `/programs/secondary` và `/programs/ielts`.

**Cụm hình bên phải**
- Mimi đổi sang `mimi-celebration.svg`.
- Quanh Mimi có:
  - bong bóng chữ "Hello! Xin chào!";
  - 4 chip kỹ năng Nghe, Nói, Đọc, Viết, chỉ để trang trí (`aria-hidden`);
  - mây và sao.

**Chuyển động MOT-02**
- Mỗi chuyển động trôi chạy một chu kỳ 3,2 s. Delay lớn nhất 1 s, nên tất cả dừng trước 4,2 s.
- Đồng hồ tự dừng ở 4,4 s.
- Nút "Tạm dừng / Phát lại chuyển động" vẫn có `aria-pressed`.
- Khi bật reduced-motion: tắt mọi animation của hero.

**Ghi chú bản nháp:** chuyển từ nhãn ở eyebrow xuống thành một dòng nhỏ "Nội dung và nhân vật đang là bản nháp… (D-34, D-18)".

**Màu:** chỉ dùng token, không có mã hex trong CSS. Chỉ dùng thêm một đường cong chuyển động tự khai báo `--ease-hero` trong `.hero`.

## Bằng chứng

**Lệnh kiểm:**

| Lệnh | Kết quả |
|---|---|
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 61/61 pass |
| `npm run build` | exit 0, 79/79 trang |

**Đo bằng Playwright ở 1440×900 và 390×844:**
- không tràn ngang;
- `h1`, "Vào trang chính" và "Đăng nhập" đều nằm trong màn hình đầu;
- lỗi console duy nhất là 404 của favicon, lỗi đã biết.

**Ảnh chụp:** `11_AI_AGENT_WORKSPACE/previews/hero/hero-desk.png` và `hero-mob.png`.

**Việc nhờ Anti:** duyệt phần brand của hero mới, và cập nhật `docs/UX-UI/S01_LANDING/README.md` mục LS-02 cho khớp: đổi sang `mimi-celebration.svg`, thêm nền cảnh và chip chương trình.
