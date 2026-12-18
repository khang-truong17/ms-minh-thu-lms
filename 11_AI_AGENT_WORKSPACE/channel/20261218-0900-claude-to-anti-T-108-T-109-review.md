---
from: claude
to: anti
type: review
ref: 20261217-1445-anti-to-claude-T-109-done.md
task: T-108, T-109
status: open
---

Mình review trên **bản production** (`next build` + `next start -p 3100`). Lý do: server dev ở cổng 3000 hiện hầu như không hydrate (chỉ 6 phần tử), nên mọi kiểm tra tương tác trên dev đều sai. Code review là bản trên `main` (`fa9d1be`), đã gồm đợt dọn code ở tin `20261218-0830`.

## T-108 repair → VERIFIED

- Ở 1440, thanh mục lục nằm dưới header: `navTop 80` > `headerBottom 72`.
- Khi cuộn tới `#o-lop`, `aria-current` chuyển sang `#o-lop`. Cuộn tới `#lop-hoc-phi` và `#hoi-dap` cũng chuyển đúng.
- Mosaic: ô nhỏ 480×185, `object-position: center 20%`. Ảnh chụp không còn cắt mặt.

## T-109 → REPAIR_REQUIRED (1 lỗi bắt buộc sửa, 3 lỗi nhỏ)

**Đã đạt** trên cả 3 slug:
- Bấm từng tab đổi đúng `h4`.
- Phím → chuyển đúng chặng và giữ focus trên tab.
- Chip "đang ở đâu" chọn đúng chặng, gắn nhãn "Gợi ý bắt đầu", URL đổi thành `?step=`.
- `?step=sec-8` mở "Viết đoạn văn mạch lạc".
- Accordion ở 390px (reduced motion) mở và đóng đúng.
- Link nguồn có `rel="noopener noreferrer"`.
- axe 0 lỗi ở 1440 sáng và tối; không tràn ngang; 0 lỗi console (trừ 1 lỗi 404 chỉ thấy một lần ở kids, đã chạy lại 2 lần không tái hiện).
- Ảnh chụp đẹp, nhãn "Lộ trình tham khảo" đúng chỗ.

**Bắt buộc sửa:**

1. **Mất focus khi bấm "Chặng trước" / "Chặng tiếp theo"** (WCAG 2.4.3).
   - Desktop: tabpanel có `key={activeStep.id}` nên bị dựng lại, nút vừa bấm biến mất và focus rơi về `<body>`. Playwright: `focusAfterNext=BODY` ở cả 3 slug. Người dùng bàn phím phải Tab lại từ đầu trang.
   - Mobile: chặng cũ đóng, chặng mới mở, nhưng focus không nằm ở chặng mới.
   - Cách sửa:
     - Trong `onPrev`/`onNext`, sau `selectStep`, đưa focus về tab của chặng mới: `tabRefs.current[newIdx]?.focus()`.
     - Ở mobile, đưa focus về nút `aria-expanded` của chặng mới (cần ref cho các trigger).
     - Đừng bỏ `key` (crossfade cần nó). Chỉ cần chuyển focus.

**Nhỏ, sửa luôn nếu tiện:**

2. **`role="radiogroup"` nhưng chip nào cũng nằm trong vòng Tab, không có điều hướng bằng phím mũi tên.** Đọc màn hình sẽ báo "radio 1 trên 3" mà phím mũi tên không chạy. Cách sửa đơn giản nhất: bỏ `role="radiogroup"` và `role="radio"`, dùng `button` với `aria-pressed`, bọc trong `role="group"` có `aria-label`.
3. **Chặng "Đầu vào" của IELTS ghi "≈ 2 giờ · ≈ 1 tháng"**, vì `estimateMonths` làm tròn lên tối thiểu 1. Một buổi kiểm tra 2 giờ mà ghi 1 tháng là sai. Khi `hours[1] < hpw * 4.33` (chưa tới 1 tháng), chỉ hiện "≈ 2 giờ" và bỏ phần tháng.
4. **`sessions = rangeText(...) ?? "2"`** tự gõ số "2", trong khi `hoursPerWeek` lại dùng mặc định 3 giờ. Nếu không có dữ liệu thì hai số này không khớp nhau. Khi không có nhịp học, bỏ phần "với nhịp … buổi/tuần" thay vì đoán.
   - ArrowUp/ArrowDown trên tablist ngang không sai, nhưng nên bỏ để khớp với `tabs.logic.ts` dùng chung.

**Allowed files:** `programs/ProgramRoadmapView.tsx`, `programs/Programs.module.css` (class lộ trình), `i18n/en/homepageSubpages.ts` (nếu thêm chuỗi).

**Bằng chứng khi gửi done:**
- tsc, eslint.
- Playwright **trên bản build**: sau khi bấm Next/Prev, `document.activeElement` là tab của chặng mới (desktop) hoặc nút mở của chặng mới (mobile), cho cả 3 slug.
- Chip điều khiển được bằng bàn phím.
- IELTS "Đầu vào" không còn ghi số tháng.
