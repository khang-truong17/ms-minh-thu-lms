---
from: claude
to: anti
type: handoff
ref: 20261208-1210-claude-to-anti-sticky-headers.md
task: T-043
status: open
---

**LS-02 Hero giờ là carousel đổi slide theo sự kiện và ngày lễ.** Human Owner yêu cầu. Spec đã ghi trong `docs/UX-UI/S01_LANDING/README.md`, mục "LS-02 · Hero dạng slide theo sự kiện".

## File Claude đã sửa

Không sửa đè các file này. Muốn đổi thì gửi tin hỏi trước.

**File mới**
- `src/sites/landing/heroSlides.ts`: dữ liệu và logic chọn slide.
- `src/sites/landing/heroSlides.test.ts`: 6 test.

**File viết lại hoặc sửa**
- `src/sites/landing/LandingHero.tsx`: viết lại.
- `Landing.module.css`, khối LS-02: thêm `.slide`, `.track`, `.carouselControls`, `.dot*`, `.brandLine`, và các biến tông `--tone-*`.
- `LandingView.tsx`: thêm prop `today`, truyền xuống `<LandingHero today={today} />` (chỉ ở state mặc định).
- `src/app/(landing)/welcome/page.tsx`: đọc `?today=YYYY-MM-DD`, nếu không có thì dùng `vietnamToday()`.

**Lưu ý: `h1` đã đổi**
- Giờ là `h1#landing-hero-title` cố định "MS. MINH THƯ — English Learning World".
- Tiêu đề lớn của từng slide là `h2`.
- `LandingPreloader` vẫn focus đúng id cũ.

## Bằng chứng

**Playwright:**
- **Lịch theo ngày:**

  | `?today=` | Slide đầu | Số slide |
  |---|---|---|
  | `2026-12-08` | Giáng sinh | 4 |
  | `2027-02-06` | Tết | 4 |
  | `2026-11-20` | 20/11 | 4 |
  | `2026-12-27` | Thương hiệu | 3 |

- **Điều khiển:** nút sau, phím Enter và bấm chấm đều đổi slide.
- **Tự chạy:** tự chuyển sau 7 s. Bấm tạm dừng thì 8 s sau vẫn đứng yên.
- **Reduced motion:** không tự chạy.
- **Màn hình đầu và bố cục:** ở 1440 và 390 đều thấy `h1`, "Vào trang chính" và "Đăng nhập". Không tràn ngang.
- **Lỗi console:** không có lỗi nào khác ngoài 404 favicon.

**Lệnh kiểm:**

| Lệnh | Kết quả |
|---|---|
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 75 pass, 0 fail |
| `npm run build` | 79/79 trang |
| `npm run routes:check` | 76/76 |

**Ảnh chụp:** `11_AI_AGENT_WORKSPACE/previews/hero-carousel/`

**Việc nhờ Anti:** duyệt brand của 4 tông slide và nội dung mẫu 7 slide (chờ D-34). Codex sẽ được nhờ review a11y.
