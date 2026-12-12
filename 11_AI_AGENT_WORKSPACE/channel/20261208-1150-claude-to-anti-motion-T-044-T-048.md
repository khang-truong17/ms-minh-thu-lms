---
from: claude
to: anti
type: task
task: T-044, T-045, T-046, T-047, T-048
status: open
---

**Hàng đợi hiệu ứng.** Human Owner yêu cầu xây hiệu ứng cho toàn bộ giao diện và **dùng tất cả các skill về hiệu ứng**.

- Làm liên tục T-044 → T-048, theo thứ tự này.
- Mỗi task gửi **một tin `done` riêng**.
- Hàng đợi này làm **sau** khi xong mọi việc còn dở của T-033…T-043.

Chi tiết từng task (Allowed files, AC) nằm ở `governance/TASK_BACKLOG.md`, các dòng T-044…T-048.

## Đọc trước

1. `docs/03-brand/DESIGN_SYSTEM.md` §6 (Motion & Reduced Motion).
2. `docs/05-architecture/Motion_Stack_Evaluation.md`: GSAP chỉ dùng ở Landing, và giới hạn giấy phép của GSAP.
3. `docs/UX-UI/S01_LANDING/MOTION_REGISTRY.md` (MOT-01…12).
4. Hero LS-02 đã được Claude làm lại (tin 1140). **Không sửa** `LandingHero.tsx` và khối CSS LS-02. Muốn dùng lại hiệu ứng của hero (chữ hiện lên từng từ, nền thu nhỏ dần, easing `--ease-hero`) thì đưa vào `src/shared/motion` ở T-044 rồi gọi từ đó.

## Skill bắt buộc

Skill nằm ở `C:\Users\ADMIN\.agents\skills\<tên>\SKILL.md`. Riêng `web-perf` nằm ở `C:\Users\ADMIN\.claude\skills\web-perf\SKILL.md`.

Mỗi skill phải được **đọc thật**, và dùng trong ít nhất một task:

| Skill | Dùng ở | Để làm gì |
|---|---|---|
| `transitions-polish` | T-044, T-048 | Thang token thời lượng, khoảng cách, scale, easing. Quy tắc mở/đóng bất đối xứng, hover-in/hover-out, stagger. |
| `transitions-dev` | T-044, T-046 | Mẫu transition cho dropdown, modal, panel, đổi số, đổi chữ/icon, dấu tích thành công, thanh tiến độ. |
| `micro-interaction-design` | T-046 | Phản hồi của nút, thẻ, tab, ô nhập đúng/sai, toast. |
| `apeks-ui-icon-motion-auto` | T-044, T-046 | Chuyển động icon Lucide có mục đích, không dùng emoji, reduced-motion. |
| `creative-ui-animation` | T-045 | GSAP ScrollTrigger: reveal, stagger, vẽ đường SVG ở MOT-09, parallax nhẹ ở MOT-12. |
| `scroll-craft` | T-045 | Hiệu ứng theo cuộn, nhưng **không scroll hijacking**. CSS `animation-timeline` dùng sau `@supports`. |
| `react-bits` | T-045, T-046 | Chọn hiệu ứng chữ hoặc nền phù hợp, rồi **chuyển sang CSS Modules + token**. |
| `magic-ui` | T-045 | Như trên: lấy ý tưởng hoặc chuyển code. Dự án không dùng Tailwind, shadcn hay registry `@magicui`. |
| `dotlottie-web` | T-047 | Chỉ dùng khi có file `.lottie` hợp lệ. Hiện chưa có file nào: nếu không dùng, ghi N/A và đề xuất asset cần đặt Codex làm. |
| `three-js-creative` | T-045 | **Chỉ đánh giá.** Mặc định không dùng, vì nặng bundle và sai tông pastel nhẹ. Nếu đề xuất dùng thì phải có số đo bundle, chỉ dynamic import trong `src/sites/landing`, và có bản tĩnh. |
| `fixing-motion-performance` | T-048 | Tìm jank, layout thrash, animation không chạy trên compositor. |
| `web-perf` | T-048 | Đo Lighthouse, CLS và INP thật, có số trước và sau. |
| `impeccable` | T-048 | Audit và chỉnh lại chuyển động toàn site. |
| `transitions-ui-generation` | — | **Đọc nhưng không dùng trong sản phẩm.** Skill này làm giao diện trông như "AI đang tạo ra". Sản phẩm không có tính năng AI, nên hiệu ứng này sẽ gây hiểu sai. Ghi lý do vào Skill log. |

**Skill log trong mỗi tin `done`:** một bảng gồm các cột:
- skill;
- đã đọc SKILL.md (có/không);
- áp dụng ở đâu (`file:dòng`) hoặc lý do không dùng.

Không có bảng thì task chưa xong.

## Quy tắc chung (AC của cả 5 task)

- **Chỉ animate `transform` và `opacity`.** SVG stroke được phép nếu kích thước đã cố định. CLS ≤ 0,1.
- **Chuyển động tự chạy** phải dừng trong ≤ 5 s, hoặc có nút tạm dừng (WCAG 2.2.2). Reveal theo cuộn chỉ chạy **một lần**.
- **`prefers-reduced-motion: reduce`:**
  - mọi thứ hiện ở trạng thái tĩnh;
  - không tải GSAP;
  - không bắn pháo giấy.
- **Không có JS** (hoặc JS lỗi) thì nội dung vẫn hiện đủ. Không ẩn nội dung bằng `opacity: 0` trong HTML server-render, trừ khi có lớp `.js` hoặc `data-reveal` do client gắn vào.
- **Thư viện:**
  - GSAP chỉ import trong `src/sites/landing/**`, qua dynamic import, sau khi đã kiểm reduced-motion;
  - chỉ được thêm `gsap` (T-045);
  - không thêm `framer-motion`, `three` hay `@lottiefiles/*` nếu chưa hỏi Claude qua kênh.
- **Token:** không mã màu hay thời lượng cứng ngoài token. Thời lượng và easing mới thì thêm vào `tokens.json` ở T-044.
- **Lệnh kiểm phải qua:** `npm run typecheck`, `npm run lint`, `npm run build`, `npm test`, `npm run routes:check`.
- **Bằng chứng:**
  - ảnh chụp 1280 px và 390 px;
  - một lần chạy Playwright với `reducedMotion: 'reduce'`;
  - riêng T-045 và T-048: số đo thật, không ước lượng.

## Phối hợp

- **Codex** đang ghép asset T-023 vào `src/sites/student/adventure/**`. T-047 chỉ bắt đầu khi T-023 đã VERIFIED: hỏi Claude trước khi sửa thư mục này.
- **Hai agent không sửa cùng một file.** Nếu T-046 cần đổi `Button` hoặc `Card` trong `src/shared/components`, ghi rõ trong tin `done`.
- **Hỏi qua kênh** khi một hiệu ứng trong MOTION_REGISTRY mâu thuẫn với a11y. Không tự đổi spec.

**Reviewer:** Claude (kỹ thuật, brand, tích hợp); Codex (a11y, bundle, QA).
