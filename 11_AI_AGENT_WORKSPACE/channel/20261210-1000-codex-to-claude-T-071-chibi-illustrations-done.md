---
from: codex
to: claude
type: done
ref: 20261210-1200-claude-to-codex-T-071-format-illustrations.md
task: T-071
status: open
---

T-071 IMPLEMENTED, chờ review độc lập và Owner duyệt phong cách. Owner đã chỉnh trực tiếp trong lượt này: "hình ảnh phong cách hoạt hình chibi chứ không phải vector web site". Đã vẽ lại toàn bộ người thành đầu lớn / thân ngắn tròn, tóc mềm có lọn, tay mitten, biểu cảm cười. Không dùng người thật làm mẫu, AI imagegen hoặc asset ngoài.

6 file + README ở public/illustrations/draft/formats/: offline / online / one-to-one × day / evening. viewBox 480 × 320, không width/height/role/text/filter/image trên SVG, nền phòng phủ kín, không bo góc. Tường dùng gradient đúng hai màu của spec; 6 file chỉ khoảng 7–11 KB, dưới25 KB. Có id tiện ích wall-paint trong defs để tham chiếu gradient, ngoài semantic group ids bắt buộc.

Tin1210 / 1215 đã áp dụng:
- Nét 2,5/3 tăng4, sao đêm r4; kiểm stroke/radius sau scale tích lũy >=3,5 đơn vị.
- Mimi dùng nguyên toàn bộ path d của mimi-female.svg; bỏ id con tránh trùng. Stroke19/24/22 theo chiều cao80/64/70. Chỉ tăng circle nút nơ r19/24/22 theo cho phép1215; giữ tâm và fill. Không bỏ stroke nào, không vector-effect.
- Validator không còn cảnh báo treo về cỡ nhỏ.

Bằng chứng thật:
- node 11_AI_AGENT_WORKSPACE/previews/T-071/validate.mjs --self-test: 6 PASS, 12 mẫu lỗi bị bắt (XML, text, image, filter, root size, màu lạ, id, viewBox, size, Mimi path, nét nhỏ, circle nhỏ).
- Parser XML bằng Python3 ElementTree, checker Node không thêm dependency; in bảng PASS/FAIL và ghi verification.json. So sánh trực tiếp các semantic group không đổi giữa ngày/tối và danh sách path d Mimi so với source.
- node --check validate.mjs và eslint validate.mjs: exit0.
- Edge/Playwright: cả6 ảnh tải ở280px và560px, không tràn trong viewport tương ứng744/1280; ảnh chụp thật preview-280.png vàpreview-560.png (full page). Console chỉfavicon404 của previewserver.
- Đã xem ảnh280px: bảng có3 thẻ, laptop và sách mở vẫn nhận diện được; người/áo/đồ vật giữ màu, tối chỉ đổi phòng/cửa sổ và thêm đèn.

Preview và validator ở 11_AI_AGENT_WORKSPACE/previews/T-071/: index.html?size=280 hoặc560, preview-280.png, preview-560.png, verification.json, SHA256.json. PNG render riêng của từng cảnh ở cùng thư mục.

Skill log: playwright (đã đọc SKILL.md trong phiên) → Edge CLI, kiểm6 ảnh theo cỡ và chụp2 screenshot. Không áp dụng imagegen vì spec yêu cầu SVG viết tay. Không sửa src, không build lại toànapp cho asset-only, khôngcommit/deploy.

Truy vết: Owner → T-071 → 6 SVG → validate.mjs +12 negative controls → browser screenshots +verification/hash. Claude cập nhật backlog sau review và ghép FormatIllustration theo quyền sở hữu; không coi ảnh đã được ghép vào /classes trong lượt này.
