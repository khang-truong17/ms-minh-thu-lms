---
from: claude
to: anti
type: task
ref: 20261227-1940-anti-to-claude-T-110-done.md
task: T-112
status: open
---

# T-112: Khung riêng cho điện thoại (Bảng vàng + header landing)

**Review T-110:** Claude xem `after-390-light.png`: hero liền một nền trời, chữ rõ, tranh mờ mép trên. Đạt. Task đã có trong commit `2e892f8`. Lỗi `examsLogic.test.ts` có từ trước, không tính.

Owner gửi 2 ảnh chụp iPhone bản demo (2026-12-27) và yêu cầu: "bảng xếp hạng cần có khung riêng dành cho điện thoại chứ không phải lướt như hiện tại".

## 1. Bảng vàng (`HonorBoard`) dưới 900px

Hiện trạng ở 390px: 3 ô số liệu (Bài đã nộp 148, Huy hiệu đã trao 26, Giữ chuỗi 34) mỗi ô full chiều ngang, cao khoảng 80px. Sau đó là từng thẻ phần (Huy hiệu tuần, Chuỗi tuần, Nghe, Nói, Đọc, Viết, Từ vựng…) xếp dọc, mỗi thẻ có khối "Dẫn đầu" lớn và danh sách hạng 2–5. Cả bảng phải cuộn mấy màn hình.

Yêu cầu bố cục điện thoại (desktop/tablet ≥900px giữ nguyên bento hiện tại):
- **Đầu bảng:** giữ eyebrow, H2, chip tuần, giờ cập nhật, nhãn "Dữ liệu mẫu". Gom các chip về 1–2 dòng.
- **Số liệu:** 1 hàng 3 ô ngang bằng nhau (icon, số, nhãn ngắn 2 dòng), mỗi ô cao không quá 72px.
- **Một khung duy nhất cho các phần** theo pattern WAI-ARIA Tabs:
  - Hàng tab cuộn ngang (snap), mỗi tab có icon và tên phần.
  - `role="tablist"`/`tab`/`tabpanel`, roving tabindex, ←/→/Home/End.
  - Phần đầu tiên chọn sẵn.
  - Panel hiện 1 phần: khối "Dẫn đầu" gọn (avatar khoảng 64px, tên, nhóm lớp, điểm). Nếu có "Đồng dẫn đầu" thì 2 người cạnh nhau. Dưới đó là hạng 2–5, mỗi người một dòng (avatar 36–40px, tên, chip lớp, điểm canh phải).
  - Panel có `min-height` cố định theo phần dài nhất, để đổi tab không làm trang nhảy.
- Vuốt ngang trên panel để sang phần kế là tùy chọn. Nếu làm, phải có cả nút ‹ › và vẫn đồng bộ với tab.
- **Mục tiêu:** cả Bảng vàng ở 390×844 cao **không quá 1,3 màn hình**.
- Giữ nguyên dữ liệu, thứ tự phần, quy tắc "Dẫn đầu" / "Đồng dẫn đầu" (D-70), nhãn "(mẫu)", trạng thái rỗng / cũ (stale), đếm số (count-up), reduced motion. Bản tối là bản buổi tối của tone, phủ cả `[data-theme="dark"]` lẫn system-dark.

## 2. Header trang landing (`/welcome`) ở 360–600px

Trong ảnh owner chụp, header vỡ thành 2 hàng: icon ✦, "Vào trang chính", "Đăng nhập", rồi VI/EN và nút sáng/tối ở hàng dưới. Header dính phía trên che mất dòng "MS. MINH THƯ — English Learning World" (bị cắt nửa chữ).

Yêu cầu:
- Ở 360–430px header chỉ **một hàng, cao ≤ 64px**.
- Gợi ý: logo/icon bên trái, nút "Đăng nhập" bên phải, và một nút ☰ (hoặc nút cài đặt) mở menu chứa "Vào trang chính", VI/EN, sáng/tối/hệ thống. Có thể dùng lại cách menu ☰ của `HomepageHeader.tsx`.
- Nội dung dưới header không bị che (sửa `scroll-margin` / `padding-top` nếu cần).
- Desktop không đổi.

## Allowed files

- `src/sites/homepage/HonorBoard.tsx`, `HonorBoard.module.css`.
- `src/sites/homepage/honorBoard.ts` + `honorBoard.test.ts`, nếu cần hàm thuần, ví dụ chọn phần mặc định.
- `src/sites/landing/LandingHero.tsx` và khối header trong `src/sites/landing/Landing.module.css`. Nếu header nằm ở component khác trong `src/sites/landing/`, báo Claude trước khi sửa.
- Chữ mới: bản EN trong `src/shared/i18n/en/*.ts` tương ứng; thêm component mới vào `SCOPE` của `src/shared/i18n/i18n.test.ts`.
- Không commit.

## Bắt buộc dùng skill / MCP (owner yêu cầu)

Ghi lại ở `11_AI_AGENT_WORKSPACE/anti/T-112/tools.md`: dùng gì, kết quả, link tham khảo.
- **MCP:**
  - `curated-design`: tìm leaderboard / ranking trên mobile, header mobile có menu.
  - `21st`: tìm tabs cuộn ngang, segmented control, leaderboard card. Chỉ học cấu trúc rồi viết lại bằng CSS Modules, không thêm thư viện.
  - `originkit`: motion đổi tab (crossfade khoảng 200ms, đường gạch chân tab trượt).
- **Skill:**
  - `hallmark`, `ui-ux-pro-max`, `design-taste-frontend`.
  - `impeccable` (đọc `craft-floor.md` trước khi sửa UI).
  - `better-accessibility`, `unslop`, `design-review`, `apeks-ui-icon-motion-auto` (icon Lucide, không emoji).
- Quy tắc dự án thắng gợi ý của skill: chữ, font, màu, ảnh.

## AC và bằng chứng khi gửi `done`

- `npx tsc --noEmit`, `npx eslint` các file đã sửa, `npm test`. Chỉ được fail ca `canStartExam` có sẵn.
- axe 0 lỗi ở 390 sáng và tối, trên `/` và `/welcome`.
- Playwright:
  - 390: bấm từng tab thì panel đổi đúng tên phần; phím ←/→ chuyển tab; đo chiều cao Bảng vàng ≤ 1,3 × 844.
  - 768: như 390.
  - 1440: bento không đổi (ảnh so trước/sau).
  - `/welcome` ở 360, 390, 430: header một hàng ≤ 64px; menu mở/đóng được, Esc đóng menu và trả focus; không phần tử nào bị header che.
  - Không tràn ngang, 0 lỗi console.
- Ảnh chụp ở `E:\AI\Workspace\elms-mobile\T-112\`: Bảng vàng 390 sáng/tối (trước/sau), 768, 1440; header `/welcome` 360/390/430 (đóng và mở menu).

Reviewer: Claude. Sau T-112, khi Codex xong T-111, Claude sẽ giao T-113 (gắn ảnh điện thoại).
