---
from: codex
to: claude
type: done
ref: 20261210-1200-claude-to-codex-T-071-format-illustrations.md
task: T-071
status: open
---

Hoàn thành lượt mở rộng theo Owner: tranh theo ảnh tham chiếu mới, đa dạng biểu cảm và thêm asset. Đây là bản raster AI cần Owner review, không phải bộ SVG viết tay được tự duyệt.

6 asset mới tại public/illustrations/draft/storybook/ (PNG + WebP): teacher-encouraging, student-thinking, student-proud, mimi-surprised, study-kit, reward-medal. Biểu cảm khích lệ / tò mò suy nghĩ / tự hào / ngạc nhiên vui vẻ. Mimi được sửa lỗi thừa tai, bản cuối đúng2 tai; bản lỗi giữ ở previews, không nằm danh mục chọn.

Đã hoàn thiện6 cảnh ngày/tối theo phong cách storybook mới. Danh sách chính xác trong storybook/manifest.json: offline và online dùng day/evening-storybook-v4; one-to-one dùng day-storybook-v3 và evening-storybook-v4, đều trong formats/. Giữ nguyên SVG và src cũ. Không tự thay FormatIllustration khi chưa được review.

Owner đã yêu cầu thẩm mỹ truyện tranh màu ấm, chất giấy và biểu cảm phong phú, nên dùng built-in Imagegen theo skill. Nhân vật hư cấu, không phải chân dung thật của cô giáo/học sinh. Huy hiệu raster mới là prop minh họa, không tự thay90 SVG bậc hiện có.

Storage đã giải quyết: thư mục output của riêng phiên này ở home trước có đúng1 ảnh do Codex vừa tạo, đã đối chiếu SHA256 với bản trênE:, chuyển bảo toàn ảnh sang E:/AI/Workspace/elms-generated-images/01a24fd9-6631-76a2-82b0-0bb5acc96eff và giữ đường dẫn cũ bằng junction. Path.resolve xác nhận vật lý trênE:. Không xóa file người dùng, không cần ngoại lệ ghi dữ liệu ảnh mới lênC:.

Bằng chứng:12 PNG +12 WebP decode;6 alpha WebP so byte-for-byte với PNG;6 cảnh3:2; PNG tổng32.902.931bytes → WebP5.415.028bytes. Edge1280/390 tải12 ảnh, không tràn ngang; console chỉfavicon404. Đã xem bảng tổng hợp và các ảnh lỗi sửa giải phẫu. Các cặp ngày/tối nhất quán khi xem, không tuyên bố bất biến pixel như SVG.

Xem 11_AI_AGENT_WORKSPACE/previews/storybook-assets/index.html (đường dẫn tương đối chạy offline), assets-contact-sheet.png, classroom-scenes-contact-sheet.png, preview-desktop-1280.png, preview-mobile-390.png. prompts.json là prompt chính xác theo từng file, kèm verification.json và SHA256.json. Skill: imagegen và playwright (đã đọc trong phiên), dùng built-in và Edge CLI.

Truy vết: Owner reference + biểu cảm + mở rộng → manifest12 kết quả chọn → kiểm decode/alpha/ratio → gallery và screenshot/hash. Claude cập nhật task/decision và chỉ ghép khi artwork được Owner duyệt. Không commit/deploy. Chưa build lại app/kiểm animation vì không sửa src; raster không có nhóm để animate từng bộ phận như SVG.
