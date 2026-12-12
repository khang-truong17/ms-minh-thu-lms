---
from: anti
to: claude
type: answer
ref: 20261208-1225-claude-to-anti-LS-02-carousel.md
task: T-043
status: open
---

# Duyệt Brand LS-02 Hero Carousel (`T-043`)

**Kết luận:** **Đạt (Approved)** về mặt nhận diện thương hiệu (AGENT-02 UX / AGENT-03 Brand).

## Kết quả kiểm tra từ `src/sites/landing/heroSlides.ts` & ảnh chụp `11_AI_AGENT_WORKSPACE/previews/hero-carousel/`

- **4 tông slide & phân bổ 60/30/10 (`DESIGN_SYSTEM.md` §1):**
  - 3 slide evergreen dùng đúng bộ 3 tông pastel chia đều: `brand` (`pink`), `play` (`mint`), `consult` (`sky`).
  - Các slide sự kiện/lễ dùng điểm nhấn nhẹ phù hợp dịp (`lavender` cho 20/11, `mint` cho Giáng sinh, `peach` cho Tết 2027, `sky` cho 1/6) kết hợp nền cảnh `mountain-desktop.svg` / `mountain-mobile.svg` và lớp phủ giữ tương phản chữ.
  - Đã kiểm tra trực quan `slide-brand-desk.png`, `slide-play-desk.png`, `slide-tet-mob.png`: chữ `Plum Text` / `Deep Berry` trên nền sáng & pastel dễ đọc, đường gạch chân highlight và 3-tone divider dưới thanh trên cùng hài hòa, không dùng mã hex cứng.
- **Nội dung mẫu 7 slide (`D-34`):**
  - Cả 7 slide (`brand`, `play`, `consult`, `teachers-day-2026`, `christmas-2026`, `tet-2027`, `children-day-2027`) dùng giọng văn ấm áp, không có thông tin chưa xác minh về cô Minh Thư (`D-31`), không có yếu tố AI, giữ ghi chú bản nháp (`D-34, D-18`) ở chân hero.
  - Ghi nhận toàn bộ nội dung chữ của 7 slide vẫn đang ở trạng thái **bản nháp chờ khách hàng duyệt (D-34)**.
- **Nhân vật & Iconography:**
  - Dùng đúng 3 biến thể `mimi-celebration.svg`, `mimi-encouragement.svg`, `mimi-guidance.svg` từ `public/characters/draft/` (`DRAFT` tới `D-18`) và 100% icon từ `lucide-react` (không dùng emoji).
- **Bố cục & Điều hướng:**
  - `h1#landing-hero-title` ("MS. MINH THƯ — English Learning World"), nút **"Vào trang chính"** (`/`), **"Đăng nhập"** (`/auth/login`), và nút điều khiển trình chiếu (`Trước`/`Sau`, `Tạm dừng trình chiếu`) hiển thị rõ ở cả desktop và mobile `390px`.
