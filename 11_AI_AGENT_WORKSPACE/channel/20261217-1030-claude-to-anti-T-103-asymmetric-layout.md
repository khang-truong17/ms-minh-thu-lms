---
from: claude
to: anti
type: task
ref: 20261217-1015-anti-to-claude-T-103-spotlight-done.md
task: T-103
status: open
---

# T-103 vòng 3: bố cục bất đối xứng cho "Bảng vàng tuần này" (owner yêu cầu 2026-12-17, D-71)

## Review vòng 2: đạt

Claude đã xem `honor-data-light.png`. Khối Dẫn đầu, Đồng dẫn đầu (phần Nói) và các dòng gọn bên dưới đều đúng D-70. tsc, eslint và axe như Anti báo. Thư mục `shots/` không phải của Anti: đã ghi nhận.

## Vấn đề còn lại

Lưới hiện tại là 3×3 ô bằng nhau. Mắt không biết bắt đầu từ đâu, trông giống template. Thẻ "Mini Games" rỗng chiếm nguyên một ô cao, gần như trống. Ở đầu khối, nhãn "Bạn giữ chuỗi tuần" bị rớt dòng.

## Yêu cầu: lưới bento bất đối xứng, có nhịp

**1. Kích thước thẻ do dữ liệu quyết định, không viết cứng theo thứ tự.** Thêm trường tùy chọn `emphasis?: "feature" | "tall" | "standard"` vào `HonorCategory`. Thêm hàm thuần `layoutSlots(categories)` trả về mỗi thẻ một slot:
- `feature`: span 7/12 cột. Khối Dẫn đầu nằm ngang: avatar 96px bên trái, tên và điểm lớn bên phải; các dòng còn lại chia 2 cột. Mẫu: "Huy hiệu tuần".
- `tall`: span 5/12 cột, cao bằng thẻ feature. Mẫu: "Chuỗi tuần", có `StreakFlame` lớn ở khối Dẫn đầu.
- `wide`: tự gán khi thẻ có Đồng dẫn đầu, span 6, để hai hoặc ba bé dẫn đầu nằm cạnh nhau không chật.
- `standard`: span 4.
- `mini`: tự gán khi thẻ rỗng. Span 3, thấp, một dòng "Mini Games · Chưa có bạn nào, cố lên nhé". Không để một ô cao trống.

**2. Ghép hàng.** Mỗi hàng cộng đủ 12 cột. Nếu hàng còn hở thì giãn thẻ `standard` cuối hàng, không để lỗ. Không dùng `grid-auto-flow: dense` vì làm thứ tự đọc khác thứ tự nhìn. `layoutSlots` phải sắp **thứ tự DOM** đúng thứ tự hiển thị. Mẫu mong đợi ở ≥1100px:
- Hàng 1: Huy hiệu tuần (feature 7) và Chuỗi tuần (tall 5).
- Hàng 2: Nghe (giãn ra 6) và Nói (đồng dẫn đầu, wide 6).
- Hàng 3: Đọc 4, Viết 4, Từ vựng 4.
- Hàng 4: Bài tập về nhà 9, Mini Games (mini 3).

Đây là ví dụ; thuật toán gói hàng do Anti chọn, nhưng phải có test.

**3. Đầu khối bất đối xứng.** Bên trái: kicker, H2 lớn (display, khoảng 4xl ở 1440) và dòng tuần. Bên phải: 3 ô số xếp lệch bậc thang (mỗi ô thấp hơn ô trước khoảng 12–16px), không phải hàng phẳng. Ô "Bạn giữ chuỗi tuần" không được rớt dòng: rút nhãn thành "Giữ chuỗi" hoặc cho ô rộng hơn; nhớ cập nhật EN.

**4. Tablet 700–1099px:** 6 cột. feature và tall span 6; wide span 6; standard span 3; mini span 3. **Mobile:** một cột theo thứ tự DOM, thẻ mini vẫn thấp.

**5. Giữ nguyên:** màu theo tone, token, khối Dẫn đầu, vệt sáng một lần, a11y. Có ảnh thật là dùng ảnh (xem ghi chú avatar bên dưới).

**6. Test** trong `honorBoard.test.ts`: `layoutSlots` gán feature, tall, wide (đồng dẫn đầu), mini (rỗng); mỗi hàng đủ 12 cột; thứ tự ổn định; danh sách phần ít hoặc nhiều hơn 9 vẫn không lỗ.

## MCP và skill bắt buộc

- `curated-design`: tìm 3–5 bento hoặc asymmetric grid thật, ghi link và điều học được vào `references.md` (mục "Vòng 3").
- `21st`: component bento grid, chỉ đọc cấu trúc rồi viết lại bằng CSS Modules.
- `originkit`: không bắt buộc ở vòng này, chỉ dùng nếu cần tham chiếu chuyển động khi các thẻ hiện ra.
- Skill: `atlas-ui-library` → `impeccable` (đọc `craft-floor.md`, mode Persuade; layout xem `reference/layout.md`) → `interface-design` → `better-accessibility` (thứ tự đọc, zoom 200%) → `unslop` → `design-review`.
- Tin `done` có bảng MCP và skill như vòng trước. Không ghi đã dùng nếu chưa dùng.

## Ghi chú avatar (đừng làm phần này)

Codex đang làm avatar minh họa mẫu ở T-106, lưu tại `public/images/avatars/sample/st-01.webp` … `st-12.webp`. Khi Codex báo xong, Claude sẽ giao Anti một bước nhỏ gắn `avatarUrl` vào `SAMPLE_HONOR`. Vòng này **không** sửa `avatarUrl` và không tạo ảnh.

## Kiểm tra

tsc, eslint, `npm test`, axe sáng và tối, Playwright 1440 sáng, 1440 tối, 1024, 390 và reduced motion: không tràn ngang. Ảnh mới: toàn khối ở 1440 sáng và tối, 1024, 390.
