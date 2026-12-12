# MOTION_REGISTRY — S01 LANDING (`/welcome`)

- **Task:** T-018 / T-045 · **Phạm vi:** Chỉ `src/sites/landing/**` (theo `Motion_Stack_Evaluation.md` & IA §3.3).
- **Nguyên tắc bắt buộc:**
  1. Không scroll hijacking: cuộn chuột/bàn phím/cảm ứng giữ nguyên tốc độ tự nhiên của trình duyệt.
  2. Server-rendered HTML luôn hiển thị đủ nội dung ngay cả khi JS chưa tải hoặc lỗi.
  3. Kiểm tra `prefersReducedMotion()` (`window.matchMedia('(prefers-reduced-motion: reduce)')`) **trước** khi dynamic-import `gsap` / `ScrollTrigger` trong `LandingRevealObserver.tsx`. Nếu bật reduced-motion, không tải controller GSAP và dùng trạng thái tĩnh.
  4. Mọi animation chỉ animate thuộc tính GPU-composited (`transform`, `opacity`) hoặc SVG path đã chuẩn bị sẵn kích thước cố định để giữ `CLS <= 0.1`.

| ID | Phần | Hiệu ứng & Thư viện | Trigger & Thông số | Bản thay thế `prefers-reduced-motion` |
|---|---|---|---|---|
| `MOT-01` | `LS-01` | Preloader fade-out (CSS transition) | Tự động khi hydration sẵn sàng hoặc tối đa `1.5s`, `opacity 250ms` | Bỏ qua hoàn toàn, không render preloader |
| `MOT-02` | `LS-02` | Floating clouds & Mimi hero reveal (CSS + GSAP) | On mount; mây trôi `±8px` chu kỳ `3.2s`, **tự dừng hẳn sau `<= 4.5s`** (hoặc có nút tạm dừng) để đạt WCAG 2.2.2 cả khi chưa bật reduced-motion | Tĩnh tại vị trí mặc định |
| `MOT-03` | `LS-03` | Cổng thế giới mở nhẹ khi cuộn (GSAP ScrollTrigger) | `scrub: false`, `once: true`, `y: 24 -> 0`, `400ms` | Hiển thị ngay ở `opacity: 1, transform: none` |
| `MOT-04` | `LS-04` | Thẻ hồ sơ cô Thư trượt vào (GSAP ScrollTrigger) | `once: true`, `stagger: 80ms`, `300ms` | Hiển thị tĩnh ngay lập tức |
| `MOT-05` | `LS-05` | 6 mascot lần lượt xuất hiện & nhún nhẹ khi hover | `once: true`, `duration: 400ms`, `stagger: 100ms`, `delay: 0ms` (tổng thời lượng `900ms <= 5s`), **không lặp**, không chạy lại khi cuộn ra rồi cuộn vào; hover `scale(1.04)` `150ms` | Tĩnh, hover đổi viền `#8A2E52` |
| `MOT-06` | `LS-06` | 3 thẻ thế giới học tập nghiêng/nâng nhẹ (CSS) | Hover/focus `translateY(-4px)` `200ms` | Đổi viền và bóng tĩnh |
| `MOT-07` | `LS-07` | 4 kỹ năng chuyển cảnh theo tab/bước (CSS + GSAP) | Click/Enter đổi tab, `opacity + translateX` `250ms` | Đổi nội dung tức thì `0.01ms` |
| `MOT-08` | `LS-08` | Phản hồi đúng/sai trong Interactive Playground (CSS) | Khi chọn đáp án đúng: nảy nhẹ `scale(1.06)` `250ms` | Đổi viền + icon `CheckCircle2` tĩnh |
| `MOT-09` | `LS-09` | Đường cong SVG Learning Adventure Map vẽ theo cuộn (GSAP ScrollTrigger + `strokeDashoffset`) | `once: true`, vẽ nét `600ms`, các mốc hiện tuần tự `80ms` | Hiển thị toàn bộ đường dẫn & các mốc tĩnh |
| `MOT-10` | `LS-10` | Thẻ hình thức học (Offline/Online/1-1) reveal (GSAP ScrollTrigger) | `once: true`, `duration: 300ms`, `stagger: 100ms`, `delay: 0ms` (tổng thời lượng `500ms <= 5s`), **không lặp**, không chạy lại khi cuộn ra rồi cuộn vào | Hiển thị tĩnh |
| `MOT-11` | `LS-11` | Carousel/grid thành tích xuất hiện mềm (CSS) | `once: true`, `opacity 250ms` | Hiển thị tĩnh |
| `MOT-12` | `LS-12..14` | Parallax nền nhẹ ở `LS-12` và hiệu ứng viền CTA khi hover/focus ở `LS-13` | `LS-12` dịch chuyển tối đa `±12px` khi cuộn; `LS-13` **không tự nhấp nháy/lặp vô hạn** (chỉ phản hồi khi hover/focus hoặc dừng trong `<= 3s`) | Tắt parallax và hiệu ứng viền |

## Cách test kiểm chứng (T-011 / T-020)
- Tắt `prefers-reduced-motion` (`reducedMotion: 'no-preference'`): mở `/welcome`, quan sát sau **5 giây** không còn bất kỳ chuyển động tự chạy nào trên toàn trang.
- Cuộn xuống qua `LS-05` và `LS-10`, sau đó cuộn ngược ra khỏi viewport rồi cuộn vào lại: xác nhận `MOT-05` và `MOT-10` **không chạy lại**.
