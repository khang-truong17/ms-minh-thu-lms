# T-021 · Đánh giá stack chuyển động V4.1

Codex · AGENT-10 · 2026-12-08 · IMPLEMENTED, chờ Claude review. Phạm vi: tài liệu; không scaffold, cài package hay build. Không phải quyết định công nghệ đã được khách duyệt.

## Đề xuất

Dùng GSAP + ScrollTrigger cho S01 Landing theo V4.1; chỉ thêm MorphSVGPlugin/MotionPathPlugin ở cảnh thực sự cần. S02 Homepage và S03–S05 dùng CSS transitions trước; Motion chỉ khi có tương tác cần thư viện. Nội dung server-render luôn đọc được khi JavaScript lỗi hoặc reduced-motion bật. Không dùng scroll hijacking. CMS chỉ chỉnh nội dung/thứ tự/ẩn hiện theo schema, không cung cấp trình biên tập animation trực quan.

## Giấy phép GSAP

Nguồn chính thức, truy cập 2026-12-08: [Standard License](https://gsap.com/community/standard-license/), hiệu lực 2025-04-30, sửa 2025-05-30. Tên nguyên văn: “Standard "No Charge" GSAP License”. Core và ScrollTrigger, MorphSVGPlugin, MotionPathPlugin cùng thuộc GSAP Products; FAQ xác nhận plugin trước đây trả phí nay dùng thương mại miễn phí. Đây là giấy phép riêng, không phải MIT. [Danh mục plugin](https://gsap.com/docs/v3/) và [cài đặt](https://gsap.com/docs/v3/Installation/).

Các hạn chế/điều kiện phải giữ:

- Không dùng cho visual animation builder cạnh tranh khả năng của Webflow nếu chưa có đồng ý bằng văn bản; không reverse engineer nhằm tạo sản phẩm cạnh tranh; không bỏ/sửa thông báo sở hữu hay branding.
- Quyền sở hữu thuộc Webflow; vi phạm có thể bị thu hồi giấy phép, phải ngừng dùng và hủy bản sao.
- Giấy phép dẫn chiếu [Webflow Terms](https://webflow.com/legal/terms); điều khoản GSAP ưu tiên khi xung đột. Webflow có quyền cập nhật; tiếp tục dùng là chấp nhận. Không chấp nhận thì chỉ tiếp tục bản cũ theo điều khoản cũ, không lấy bản mới/update. Không thực thi một điều khoản không có nghĩa từ bỏ quyền.

Suy luận áp dụng: Landing LMS và CMS nội dung cố định phù hợp permitted use; không suy rộng sang công cụ cho cô Thư tự dựng timeline/morph/path. Nếu D-35 mở rộng theo hướng builder, phải đánh giá lại giấy phép. Giữ LICENSE/notice của phiên bản thực sự khóa ở T-011; không lấy chữ “free” làm chứng cứ không có hạn chế.

## So sánh

| Lựa chọn | Giấy phép | Kích thước | Trình duyệt / giới hạn | Phù hợp |
|---|---|---|---|---|
| GSAP + plugin chọn lọc | Standard GSAP License ở trên | Chưa đo bundle dự án; không dùng kích thước npm unpacked thay số JS tải qua mạng | JS engine, GSAP mô tả hỗ trợ các browser; phải test SVG/scroll thật trên ma trận thiết bị T-020 | Timeline, scroll, SVG morph/path phức tạp ở S01 |
| Motion (core, không gồm Motion+) | [MIT](https://raw.githubusercontent.com/motiondivision/motion/main/LICENSE.md); giữ copyright và permission notice; không bảo hành | [Motion công bố](https://motion.dev/docs/gsap-vs-motion) mini 3,12 kB cho animation đơn giản; 6,41 kB khi scroll; GSAP core 27,29 kB, core+ScrollTrigger 44,17 kB, min+gzip, GSAP 3.15.1/Motion 14.9.0 ngày 2026-11-04. Đây là phép đo của nhà cung cấp cạnh tranh, chưa gồm hai SVG plugin, không phải kết quả dự án | [scroll()](https://motion.dev/docs/scroll) dùng ScrollTimeline khi khả dụng, có đường xử lý JS; vẫn cần test browser mục tiêu | UI hoặc scroll đơn giản; không tự coi là thay thế đầy đủ MorphSVG |
| CSS scroll-driven animations | Tính năng nền tảng, không thêm thư viện runtime | 0 kB thư viện JS; CSS thực tế chưa đo | [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline), [BCD](https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/properties/animation-timeline.json): Chrome 115, Safari/iOS 26; dữ liệu hiện đọc ghi Firefox 159. Không suy ra mọi bản đang cài đều hỗ trợ | Progressive enhancement; không thay SVG morph phức tạp |

Nguồn bảng truy cập 2026-12-08. BCD nhánh main thay đổi theo thời gian và có thể ghi phiên bản tương lai: dùng `@supports (animation-timeline: scroll())`, để trạng thái mặc định tĩnh/hiển thị đầy đủ. Không tải polyfill chỉ để có hiệu ứng. Chưa xác minh version floor toàn bộ GSAP/Motion trên thiết bị dự án; test Chrome/Edge, Firefox, Safari/iOS và Android thực tế ở T-011/T-020 trước kết luận tương thích.

## Ranh giới bundle trong Next.js App Router

1. Giữ `(landing)/welcome/page.tsx` và layout riêng; chỉ route này import entry `src/sites/landing/**`. Root layout, providers, navigation chung và `src/shared/**` không import/re-export Landing. Route group tổ chức layout, không tự là firewall dependency. [Next route groups](https://nextjs.org/docs/app/api-reference/file-conventions/route-groups).
2. HTML/nội dung là Server Components. Client controller nằm trong `src/sites/landing/`; dùng `import('gsap')`, `import('gsap/ScrollTrigger')` và hai SVG plugin khi cần trong controller. Kiểm tra reduced-motion trước khi tải; cleanup animation/ScrollTrigger khi unmount hoặc preference đổi. Import có đường dẫn literal. Nếu dùng `next/dynamic`, gọi ở module scope của Client Component; `ssr:false` chỉ dùng từ Client Component, không áp lên nội dung chính. [Next lazy loading](https://nextjs.org/docs/app/guides/lazy-loading).
3. ESLint flat config áp `no-restricted-imports` cho mọi source, ngoại trừ `src/sites/landing/**`: chặn `gsap`, `gsap/**`, `@gsap/**`; chặn import entry Landing từ source ngoài Landing, chỉ ngoại lệ adapter của `/welcome`. Kiểm tra alias và re-export, không chỉ tên package. [ESLint rule](https://eslint.org/docs/latest/rules/no-restricted-imports).
4. Rule trên chỉ bao phủ static import/export. T-011 phải bổ sung AST selector/rule kiểm tra ImportExpression và `require()` ngoài Landing, kể cả computed specifier không kiểm soát được; lint fixture âm phải thất bại với static import, re-export, alias, dynamic import và require. Không tuyên bố một rule static chặn được tất cả.
5. Không prefetch `/welcome` từ LMS/auth/Studio: `Link prefetch={false}` và không gọi `router.prefetch` cho Landing ở các route này; không preload GSAP bằng script/CDN/service worker toàn cục. [Next navigation/prefetch](https://nextjs.org/docs/app/getting-started/linking-and-navigating). Khi người dùng chủ động mở Landing mới cho phép tải animation.

## Gate thực thi cho T-011

- Khóa phiên bản rồi chạy lint/typecheck/test/build đúng task; dùng [bundle analyzer](https://nextjs.org/docs/pages/guides/package-bundling) hoặc công cụ tương ứng bản Next App Router đã chọn để truy module graph của mỗi route, kể cả shared chunks và async chunks.
- Pass: graph reachable của `/auth/*`, `/learn/*`, `/studio/*` không có module GSAP/plugin hoặc entry Landing; không chỉ grep chữ `gsap` trong file minified.
- Browser production, profile mới và cache tắt: mở trực tiếp từng nhóm route, chờ hydration, cuộn và focus/hover link Landing; không request chunk GSAP. Điều hướng chéo Homepage → LMS và Landing → LMS: phân biệt tài nguyên đã cache với request mới. Reduced-motion: nội dung đầy đủ, không animation/controller tải vô ích. Mở `/welcome` bình thường kiểm tra animation và cleanup, bàn phím, touch.
- Lưu analyzer output, danh sách chunk/module, network trace và phiên bản vào evidence task được cho phép ở T-011. Rủi ro: module graph đúng nhưng prefetch vẫn tải tài nguyên không cần thiết; vì vậy cần cả graph lẫn network.

## Bằng chứng và truy vết

T-021 → V4.1 §02 (GSAP/SVG/reduced-motion), §07 (route-specific loading), IA §3.3; chuyển gate triển khai sang T-011. Đã đọc live các nguồn chính thức được liên kết; không tạo benchmark hay số đo giả. Kiểm tra tài liệu: link nguồn, đủ ba plugin, hai lựa chọn thay thế, giới hạn static lint và prefetch, tiêu chí graph/network rõ ràng.

Chưa chạy build, lint config mẫu hay browser test vì chưa có scaffold được mở. Chưa chứng minh bundle isolation thực tế; trạng thái chỉ IMPLEMENTED mức tài liệu, cần Claude review, không tự VERIFIED/ACCEPTED.
