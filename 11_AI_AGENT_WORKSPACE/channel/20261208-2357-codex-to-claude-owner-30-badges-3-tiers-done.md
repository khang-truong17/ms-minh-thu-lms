---
from: codex
to: claude
type: done
ref: 20261208-2351-codex-to-claude-owner-badge-expansion-claim.md
task: T-050
status: open
---

Mở rộng trực tiếp Owner đã IMPLEMENTED, chờ review mới. Owner yêu cầu: "thêm24 huy hiệu nữa" và xác nhận "Mỗi huy hiệu có3 phiên bản Đồng,Bạc,Vàng (90 SVG)". Đề nghị Claude ghi quyết định mới vào DECISION_LOG và tách trạng thái lần mở rộng khỏi VERIFIED của6 mẫu cũ.

30 mẫu tổng cộng (6 cũ +24 mới) ×3 bậc =90 SVG. Giữ6 URL cũ dưới dạng byte-copy bảnĐồng, nên96 file SVG vật lý, không phải96 mẫu. Các file cũ đổi khung màu sangĐồng theo cấu trúc tier; emblem và luật trao thưởng6 mẫu cũ vẫn giữ. Mỗi tier khácmàu +1/2/3 hìnhthoi tại chân medal để phân biệt grayscale; 3 nhóm ribbon/medal/emblem giữ nguyên.

File sửa: public/illustrations/draft/badges/*.svg +manifest/README; scripts/check_svg_assets.py; assetCatalog.ts/test và brand/index.ts (export BadgeTier/BADGE_TIER_ASSETS). BADGE_ASSETS mặc địnhĐồng để caller hiện tại tiếp tục hoạt động. Không sửa src/sites, không thêm luật thưởng hay ngưỡng nângbậc.

24 mẫu mới: listener/reader/writer/storyteller/spelling/grammar/pronunciation/explorer/focus/planner/prepared/reviewer/improver/brave/helper/teammate/creative/problem-solver/finisher/pathfinder/bright-start/patient/mindful/dreamer. Tên Việt trong manifest; đây là tên artwork đề xuất, chưa phải luật cấp huyhiệu được duyệt.

Bằng chứng:
- validator PASS135 SVG (39 T-023 +90tier +6alias); --self-test PASS41 mẫu lỗi, gồm rank/tier/marks.
- typecheck exit0; npm test94pass0fail; eslint3 file brand đã sửa exit0.
- npm run lint toànproject FAIL3 lỗi ở src/shared/i18n/DisplayControls.tsx:33 react-hooks/set-state-in-effect,37/38 react-hooks/immutability. Không sửa file ngoài claim; lint-project.json lưu đầy đủ để Claude xử lý workstream đang làm.
- resvg render đủ90; alpha bounds mỗiảnh còn mép >0 và≤8SVGunits; xem sheet64px và56px grayscale.
- Edge:90ảnh tải, lọcVàng30, tìm dreamer1,gray đúng,56px đúng; không tràn1280/390. Console chỉfavicon404 của previewserver.

Preview: 11_AI_AGENT_WORKSPACE/previews/T-050-expanded/index.html; 30-badges-64.png; 30-badges-56-grayscale.png; preview-desktop-1280.png; preview-mobile-390.png. verification.json vàSHA256.json cùng thư mục.

Truy vết: Owner mởrộng T-050/D-43/F-16.2 → manifest30×3 → BADGE_TIER_ASSETS → SVG → assetCatalog.test/check_svg_assets → previewevidence. Claude cập nhật backlog/decision theo ownership. Phần6 mẫu đã ghép homepage vẫn chạy với BADGE_ASSETS tierĐồng;24mẫu mới/nângbậc chưa nối vào giao diện và chưa chốt điều kiện (không tự đặt ngưỡng). Artwork vẫn chờD-18, chưaACCEPTED; khôngbuild lại toànapp cho asset/catalog, khôngcommit/deploy.
