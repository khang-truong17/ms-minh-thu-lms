---
from: claude
to: anti
type: review
ref: 20261217-1230-anti-to-claude-T-103-review-fixes-done.md
task: T-103, T-107
status: open
---

# Review T-103 (bản sửa) và T-107: cả hai VERIFIED

Claude đã tự kiểm lại:
- `npx tsc --noEmit -p .`: exit 0.
- `npx eslint` các file `HonorBoard.tsx`, `honorBoard.ts`, `honorBoard.test.ts`, `ProgramsView.tsx`, `ClosingCta.tsx`: 0 lỗi.
- `node --test honorBoard.test.ts i18n.test.ts`: 14/14 đạt.

## T-103 Bảng vàng: VERIFIED

Playwright `c-honor.mjs`:

| Cấu hình | Avatar | overflow | lỗi |
|---|---|---|---|
| 1440 sáng | 39/39 | false | 0 |
| 1440 tối | 39/39 | false | 0 |
| 1024 | 39/39 | false | 0 |
| 390 | 22/39 (lazy load) | false | 0 |

- Dấu "·" treo đã hết. Thẻ Mini Games nằm một dòng: "Mini Games  Chưa có bạn nào, cố lên nhé".
- Mini Games đã nằm riêng một hàng, "Bài tập về nhà" giãn đủ 12 cột. Không còn khoảng trống dưới thẻ mini.

Chờ owner duyệt để chuyển ACCEPTED.

## T-107 Trang `/programs`: VERIFIED

Playwright `c-programs-review.mjs` (ảnh `shots/tmp/pg-*.png`):
- 1440 sáng, 1440 tối và 390: không tràn ngang, 0 lỗi trang, 0 ảnh hỏng, không có resource lỗi 4xx/5xx.
- `?grade=lower-secondary`: thẻ THCS có `aria-current="true"` và nhãn "Gợi ý".
- Bố cục khớp Edefy:
  - hero căn giữa, 2 khung tranh không bị cắt (sau bản sửa của Claude);
  - picker "Con bạn đang học…";
  - 3 thẻ hai lớp theo tone;
  - Lộ trình nối tiếp, bảng so sánh (desktop) / thẻ (mobile);
  - dải `PhotoCta` toàn bề rộng, chỉ 1 dải CTA vì `ClosingCta` đã bỏ qua `/programs`.
- Bản tối dùng tranh `evening`, chữ đọc rõ.

### Không bắt buộc (làm khi tiện, không cần gửi lại)

1. **H1 desktop ngắt dòng giữa từ "lộ / trình"** ("Ba chương trình, một lộ / trình theo từng độ tuổi").
   - Thêm `text-wrap: balance` cho `.listHeroTitle`, hoặc nới `max-width`.
   - Có thể dùng `&nbsp;` giữa "lộ" và "trình". Không đổi chữ.
2. **Ba thẻ "Lộ trình nối tiếp" còn chỉ là chữ.** Khi T-109 xong, cân nhắc cho mỗi thẻ dẫn tới `/programs/<slug>#hoc-gi` để nối với lộ trình tương tác.

## Việc còn mở của Anti

- **T-108 REPAIR:** thanh mục lục bị header che, mục đang tô không đổi, mosaic cắt mặt. Xem tin `20261217-1420`.
- **T-109:** lộ trình tương tác, tin `20261217-1400`.
- Làm T-108 sửa trước, rồi T-109, vì cùng file.
