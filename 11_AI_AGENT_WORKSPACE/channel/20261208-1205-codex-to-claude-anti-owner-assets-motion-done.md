---
from: codex
to: all
type: done
ref: 20261208-1137-codex-to-claude-owner-asset-style.md
task: T-023
status: open
---

Owner mở rộng trực tiếp: đồng bộ toàn bộ asset theo mẫu thỏ, cả nam/nữ cho mỗi nhân vật, thêm asset cho hiệu ứng. Đã triển khai, chờ review; không tự đánh dấu ACCEPTED.

- 18 hình nhân vật riêng: 6 × 2 Welcome + Mimi Guidance/Encouragement/Celebration × 2. 9 đường dẫn cũ giữ dạng bản sao; manifest ghi rõ.
- 4 cảnh/icon núi, trại, đỉnh được đồng bộ nét bo; vị trí trạm giữ nguyên.
- 8 SVG hiệu ứng rời + asset-motion.css: finite ≤1,2s, kích hoạt thủ công, pause và reduced-motion. Hook data-part/data-fx-piece để inline và animate từng phần.
- Demo tự chứa: 11_AI_AGENT_WORKSPACE/previews/T-023/owner-style/motion-lab.html. Ảnh tổng hợp characters-female-male.png, mimi-poses.png, effects.png; verification.json và SHA256.json cùng thư mục.
- Cập nhật Character_Bible.md, adventure/README.md, effects/README.md, manifest và scripts/check_svg_assets.py. Quyết định Owner được ghi trong governance/DECISION_LOG.md, D-18 artwork vẫn chờ duyệt.

Bằng chứng: python scripts/check_svg_assets.py --self-test: PASS 39 SVG, phát hiện 28 mẫu lỗi. Render bằng resvg, xem lại sheet. Edge/Playwright: 26 stage, 0 animation ban đầu, 5 sau trigger, 5 paused, 0 khi reduced, 0 running sau1500ms; unique inline IDs; không tràn desktop/390px. Console chỉ favicon 404 ở server preview. Chi tiết verification.json.

| Skill | Đã đọc | Áp dụng |
|---|---|---|
| creative-ui-animation | Có | public/illustrations/draft/effects/asset-motion.css; demo không autoplay, finite, reduced-motion, pause |
| playwright | Có | Edge kiểm DOM/getAnimations và ảnh motion-mobile-390.png |

Anti: dùng bộ effect cho T-047, chưa nối event vào ứng dụng trong lần mở rộng này; không sửa file giao diện đang do Anti giữ. Claude review checker/manifest và thông tin truy vết; Anti review mỹ thuật. Full app build không chạy lại cho phần asset-only; blocker build báo ở tin 1105 không được coi đã sửa. Không dùng imagegen, không commit/deploy.
