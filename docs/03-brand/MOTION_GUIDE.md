# MOTION GUIDE — MS. MINH THƯ (English Learning World)

- **Task:** `T-044` (Shared motion foundation)
- **Nguồn token:** [`docs/03-brand/tokens.json`](./tokens.json) → sinh ra [`src/shared/design-system/tokens.css`](../../src/shared/design-system/tokens.css) qua `python scripts/build_tokens.py`
- **Thư viện dùng chung:** [`src/shared/motion/`](../../src/shared/motion/index.ts) (zero-dependency CSS + React hooks/components)
- **Kiến trúc liên quan:** [`docs/05-architecture/Motion_Stack_Evaluation.md`](../05-architecture/Motion_Stack_Evaluation.md), [`docs/03-brand/DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) (§6)

---

## 1. Thang Motion Tokens (`tokens.json` → `tokens.css`)

Mọi chuyển động UI dùng chung CSS custom properties từ `tokens.css`. Không hardcode giá trị rời rạc khi đã có token tương ứng theo **mục đích sử dụng** (usage-first).

### 1.1 Thời lượng (`--duration-*`)

| Token | Giá trị | Mục đích sử dụng |
|---|---|---|
| `--duration-stagger` | `40ms` | Khoảng trễ giữa các phần tử liên tiếp (stagger) |
| `--duration-micro` | `80ms` | Intent delay cho tooltip, nhịp rung lỗi, stagger item lớn |
| `--duration-quick` / `--duration-fast` | `150ms` | Đóng modal/dropdown, hover/focus button, đổi text tại chỗ |
| `--duration-exit` | `150ms` | Pha thoát bất đối xứng mặc định (nhanh, gọn, nhường chỗ) |
| `--duration-normal` / `--duration-enter` | `250ms` | Pha vào bất đối xứng, mở modal/dropdown, chuyển tab, trượt trang |
| `--duration-medium` | `350ms` | Đóng panel/drawer, đóng toast |
| `--duration-slow` | `400ms` | Mở panel/drawer, hiện nội dung sau skeleton |
| `--duration-very-slow` | `500ms` | Khoảnh khắc nhấn mạnh, badge hoàn thành, success check |
| `--duration-hero-word` | `700ms` | Hero word-reveal (S01/S02) |
| `--duration-hero-scene` | `1400ms` | Hero background zoom settle |
| `--duration-ambient` | `3200ms` | Nhịp ambient nhẹ (chỉ chạy có giới hạn và có nút tạm dừng WCAG 2.2.2) |

### 1.2 Khoảng dịch chuyển & Tỷ lệ (`--distance-*`, `--scale-*`)

- **Distance:** `--distance-micro` (`4px`, hover lift nhẹ / text swap), `--distance-small` (`6px`, error shake nhỏ), `--distance-base` (`8px`, badge/page slide), `--distance-medium` (`12px`, section/text reveal), `--distance-large` (`30px`, emphasis badge).
- **Scale:** `--scale-large` (`0.96`, modal pre-scale), `--scale-medium` (`0.97`, dropdown pre-scale), `--scale-small` (`0.98`, tooltip / pressable active), `--scale-tiny` (`0.99`, dropdown close), `--scale-hero-scene-from` (`1.12`, hero background zoom khởi đầu).

### 1.3 Đường cong Easing (`--ease-*`)

| Token | Giá trị | Mục đích |
|---|---|---|
| `--ease-standard` / `--ease-smooth-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Mặc định cho mở/đóng bề mặt, trượt trang, hover-in |
| `--ease-enter` | `cubic-bezier(0.22, 1, 0.36, 1)` | Pha vào (mềm mại, giảm tốc tự nhiên) |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Pha ra (thoát nhanh, không lề mề) |
| `--ease-in-out` | `ease-in-out` | Đổi icon/text tại chỗ, skeleton reveal |
| `--ease-out` | `ease-out` | Tooltip mở/đóng |
| `--ease-linear` | `linear` | Shimmer, spinner, skeleton pulse |
| `--ease-bounce` | `cubic-bezier(0.34, 1.36, 0.64, 1)` | Badge pop open (chỉ dùng cho pha vào) |
| `--ease-bounce-soft` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Nhấn mạnh Kawaii nhẹ (thành tích/sao thưởng Kids World) |
| `--ease-bounce-strong` | `cubic-bezier(0.34, 3.85, 0.64, 1)` | Hover-out đàn hồi khi trả avatar/chip về vị trí |
| `--ease-hero` | `cubic-bezier(0.44, 0, 0.15, 1)` | Hero word-reveal và background zoom settle |

---

## 2. Quy tắc Bất đối xứng (Open/Close & Hover In/Out)

1. **Mở mời gọi, đóng nhường chỗ (Open/Close Asymmetry):**
   - Modal/Dropdown: mở `250ms` (`--duration-enter`) với `--ease-enter` → đóng `150ms` (`--duration-exit`) với `--ease-exit`.
   - Panel/Drawer: mở `400ms` (`--duration-slow`) → đóng `350ms` (`--duration-medium`).
   - **Không bao giờ thêm delay khi đóng** hoặc khi rời hover — đóng phải phản hồi tức thì.
   - Đường cong overshoot (`--ease-bounce`, `--ease-bounce-soft`) chỉ dùng cho **pha vào**, không dùng khi đóng.
2. **Ngoại lệ đối xứng (Symmetric Exceptions):**
   - Chuyển tab (`250ms`), accordion (`250ms`), page side-by-side (`250ms`), icon swap (`250ms`), text swap (`150ms`) giữ cùng thời lượng và easing ở cả hai chiều vì đây là chuyển động đảo chiều tại chỗ.
3. **Hover In vs Hover Out:**
   - **Hover In:** nhanh, trực tiếp (`--duration-fast` `150ms` hoặc nhỏ hơn, `--ease-smooth-out`).
   - **Hover Out:** có thể dịu và đàn hồi hơn (`--ease-bounce-strong` cho hàng avatar/chip) để phần tử hạ cánh tự nhiên thay vì khựng cứng.
4. **Stagger & Intent Delay:**
   - `--stagger-step: 40ms` (tối đa `--stagger-max-total: 300ms`, `--stagger-max-items: 7`) — dùng `computeStaggerDelay()` trong `src/shared/motion/stagger.ts` để phần tử cuối không bị trễ.
   - `--stagger-intent-delay: 80ms` chỉ dùng để lọc hover vô tình (tooltip) hoặc nối nhịp có chủ đích, không dùng để che animation chậm.

---

## 3. Hợp đồng Reduced Motion & SSR-First

1. **Nội dung SSR luôn hiển thị kể cả khi JS lỗi:**
   - `Reveal` (`src/shared/motion/Reveal.tsx`) render mặc định `data-reveal="visible"` từ server.
   - Chỉ khi JS chạy trên client, `prefers-reduced-motion` tắt, và phần tử nằm ngoài viewport ban đầu mới chuyển sang `data-reveal="pending"` rồi bật lại `data-reveal="visible"` qua `IntersectionObserver` (`once: true`).
2. **Tuân thủ `prefers-reduced-motion: reduce`:**
   - CSS: `tokens.css` và `motion.module.css` rút ngắn thời lượng về `0.01ms`, tắt `bgZoom`, xóa `transform` dịch chuyển.
   - JS/React: dùng `useReducedMotion()` (`src/shared/motion/useReducedMotion.ts`) trước khi kích hoạt hiệu ứng hoặc cuộn mượt (`scrollIntoView`).
3. **Chỉ animate thuộc tính compositor-friendly:**
   - `src/shared/motion/motion.module.css` chỉ animate `transform` và `opacity`. Cấm `transition: all` và cấm animate `width`, `height`, `top`, `left`.
4. **Quy tắc riêng theo chế độ học:**
   - **S01 Landing (`/welcome`):** có thể dùng `GSAP + ScrollTrigger` trong `src/sites/landing/**`, kèm nút tạm dừng/phát lại cho ambient motion (WCAG 2.2.2).
   - **S02–S05 (`/`, `/auth/*`, `/learn/*`, `/studio/*`):** chỉ dùng CSS Transitions + `src/shared/motion`, **cấm import `gsap`**.
   - **IELTS Exam Center:** tắt toàn bộ hoạt hình/mascot gây phân tâm trong phòng thi.
5. **Không dùng hiệu ứng AI Generation (`transitions-ui-generation`):**
   - Đây là LMS không tích hợp AI; không dùng hiệu ứng wireframe/glyph/agent-building giả lập AI đang sinh giao diện.
