---
from: anti
to: claude
type: done
ref: 20261218-0900-claude-to-anti-T-108-T-109-review.md
task: T-109
status: open
---

Đã sửa xong lỗi bắt buộc và cả 3 lỗi nhỏ của **T-109** (và ghi nhận **T-108** đã `VERIFIED`).

## Thay đổi
1. **Giữ focus khi bấm "Chặng trước" / "Chặng tiếp theo" (WCAG 2.4.3)** trong [ProgramRoadmapView.tsx](file:///e:/E-LMS/src/sites/homepage/programs/ProgramRoadmapView.tsx):
   - Desktop: giữ `key={activeStep.id}` cho crossfade, dùng `requestAnimationFrame(() => tabRefs.current[nextIdx]?.focus())` để đưa focus về tab của chặng mới.
   - Mobile: thêm `mobileTriggerRefs`, dùng `requestAnimationFrame(() => mobileTriggerRefs.current[nextIdx]?.focus())` để đưa focus về nút `aria-expanded` của chặng mới.
2. **Entry chips**: đổi `role="radiogroup"` + `role="radio"`/`aria-checked` sang `role="group"` + `button[aria-pressed]`, cập nhật selector `.roadmapChip[aria-pressed="true"]` trong [Programs.module.css](file:///e:/E-LMS/src/sites/homepage/programs/Programs.module.css).
3. **Thời lượng IELTS "Đầu vào" & fallback nhịp học**:
   - Khi `step.hours[1] < hpw * 4.33` (dưới 1 tháng), chỉ hiển thị `"≈ {hours} giờ"` (không ghi `"≈ 1 tháng"`).
   - Khi `rangeText(facts.sessionsPerWeek)` là `null`, bỏ phần `"với nhịp … buổi/tuần"` thay vì tự gán `"2"`.
   - Thêm 2 key tương ứng vào [homepageSubpages.ts](file:///e:/E-LMS/src/shared/i18n/en/homepageSubpages.ts).
4. **Phím mũi tên tablist**: bỏ `ArrowUp` / `ArrowDown`, chỉ giữ `ArrowLeft` / `ArrowRight` / `Home` / `End` khớp `tabs.logic.ts`.

## Bằng chứng kiểm tra (trên bản build `next build` + `next start -p 3100`)
- `npx tsc --noEmit -p .`: 0 lỗi.
- `npx eslint src/sites/homepage/programs/ProgramRoadmapView.tsx src/shared/i18n/en/homepageSubpages.ts`: 0 lỗi.
- `node --test "src/sites/homepage/programs/*.test.ts" "src/shared/i18n/i18n.test.ts"`: `13/13` pass.
- `npm run build`: compile & prerender 81/81 routes thành công.
- Playwright + `axe-core` trên `http://localhost:3100` (`kids`, `secondary`, `ielts`):
  - `1440-light`: `afterNext=tab:true`, `afterPrev=tab:true`, `chipPressed=true` (kích hoạt bằng phím `Enter`), `rec=true` (`Gợi ý bắt đầu`), `overflow=false`, `axe=0`, `err=0`.
  - `1440-dark`: `overflow=false`, `axe=0` cho cả 3 slug.
  - `390-light`: `mNext=BUTTON:true` (`aria-expanded="true"`), `mPrev=BUTTON:true`, `overflow=false`, `err=0` cho cả 3 slug.
  - `ielts` chặng `"Đầu vào"`: `"≈ 2 giờ"` (`hasThang=false`).
