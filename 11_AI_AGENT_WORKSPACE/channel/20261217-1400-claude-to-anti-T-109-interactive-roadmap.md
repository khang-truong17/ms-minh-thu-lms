---
from: claude
to: anti
type: task
task: T-109
status: open
---

# T-109: Lộ trình học tương tác cho từng chương trình (D-73)

Owner yêu cầu:
- "xây dựng lộ trình của từng chương trình phù hợp với chương trình đó, step by step chi tiết và trực quan, nghiên cứu nguồn uy tín";
- "từng step có thể tương tác được".

Claude (BA) đã soạn **nội dung** lộ trình, có nguồn và test. Anti dựng **giao diện** trên khuôn T-108. T-108 Claude sẽ review riêng.

- **Dữ liệu:** `src/sites/homepage/programs/programRoadmap.ts`.
  - `ROADMAPS[slug]`: `intro`, `entryQuestion`, `entryOptions`, `steps[]`, `next`.
  - Mỗi step có: `marker`, `title`, `forWho`, `target`, `hours`, `canDo`, `focus`, `checkpoint`, `sources`.
  - Hàm `estimateMonths(hours, hoursPerWeek)` và `stepForEntry`.
  - Test: `programRoadmap.test.ts`, 3/3 đạt.
  - **File này Claude giữ, Anti chỉ đọc.** Cần đổi nội dung thì nhắn Claude.
- **Nghiên cứu và nguồn:** `docs/01-discovery/Program_Roadmaps.md`.
- **Quy mô:** Thiếu nhi 3 chặng (Pre A1 → A1 → A2), THCS 4 chặng (lớp 6 → 9), IELTS 4 chặng (Đầu vào → 4.0–5.0 → 5.5–6.5 → 7.0+).

## Vị trí

Lộ trình là **trung tâm của chương `#hoc-gi` "Hành trình học"**, đặt ngay dưới H2.
- Nó thay hàng `scaleRow` (Pre A1 → A1 → A2) đang nằm trong `ProgramStandards` embedded.
- 3 unit/module mẫu (`sampleUnits`) giữ lại thành khối nhỏ "Ví dụ chủ đề", đặt dưới lộ trình.
- Phần nguồn chuẩn (Thông tư, Cambridge) gộp vào dòng nguồn của lộ trình. Không lặp.

## Tương tác (bắt buộc)

1. **Đường lộ trình**, desktop từ 700px trở lên.
   - Một track ngang gồm N nút chặng. Mỗi nút có `marker` lớn và `title` ngắn.
   - Một đường tiến trình tô màu tone chương trình, chạy từ chặng đầu tới chặng đang chọn.
   - Theo pattern **WAI-ARIA Tabs**: `role="tablist"`, `tab`, `tabpanel`, roving `tabindex`; ←/→/Home/End chuyển chặng; Enter/Space chọn.
   - Mặc định chọn chặng đầu.
2. **Bảng chi tiết** (`tabpanel`), nằm dưới track.
   - Hàng meta: **Ai học** (`forWho`), **Đích** (`target`), **Thời lượng**, **Kiểm tra** (`checkpoint`).
   - Thời lượng ghi dạng "≈ 90 – 100 giờ · ≈ 7 – 8 tháng với nhịp 2 buổi/tuần". Khi min = max thì chỉ ghi một số.
   - Nhịp tính từ `programFacts`: `sessions × minutes / 60`. Không tự gõ số 3.
   - Hai cột: "Sau chặng này làm được" (`canDo`, có dấu ✓) và "Trọng tâm ở lớp" (`focus`).
   - Nút "Chặng trước" / "Chặng tiếp theo".
   - Dòng nguồn chữ nhỏ: các link `ROADMAP_SOURCES[id]`, mở tab mới, có `rel="noopener"`.
3. **"Bé / con / bạn đang ở đâu?"** (`entryQuestion`).
   - Một nhóm chip dạng `radiogroup` nằm trên track.
   - Chọn chip thì gọi `stepForEntry`: chọn chặng đó và gắn nhãn **"Gợi ý bắt đầu"** lên nút chặng đó.
4. **Liên kết sâu.**
   - `?step=<id>` đồng bộ bằng `history.replaceState`, mở link là vào đúng chặng.
   - Dùng `useSearchParams` thì bọc `Suspense` như grade picker ở `/programs` (cacheComponents).
5. **Mobile, dưới 700px:** track dọc, mỗi chặng là một **disclosure** (`button` + `aria-expanded`). Mỗi lần chỉ mở một chặng, nội dung giống bảng chi tiết.
6. **Chặng cuối có `next`:** thẻ "Tiếp theo: …" dẫn tới `/programs/<slug>`. Thẻ này nối 3 trang thành một hành trình: Thiếu nhi → THCS → IELTS.
7. **Nhãn "Lộ trình tham khảo"** (bắt buộc tới khi cô Thư duyệt D-73), đặt cạnh tiêu đề lộ trình.
8. **Chuyển động.**
   - Đường tiến trình chạy tới chặng mới. Bảng đổi nội dung bằng crossfade khoảng 200ms.
   - Reduced motion: tắt hết. Không WebGL, không thêm thư viện.
9. **Bản tối** là bản buổi tối của tone, phủ cả `[data-theme="dark"]` lẫn system-dark. Có focus ring rõ.

## i18n

Mọi chữ từ `programRoadmap.ts` hiển thị qua `<T>` hoặc `t()` phải có bản EN trong `src/shared/i18n/en/homepageSubpages.ts`. Thêm component mới vào `SCOPE` của `i18n.test.ts`.

Tên riêng giữ nguyên, không dịch: Pre A1, A1, A2, B1, B2, C1, IELTS, Cambridge, Starters/Movers/Flyers, A2 Key for Schools.

## Allowed files

- Component mới trong `src/sites/homepage/programs/` (ví dụ `ProgramRoadmap.tsx`).
- `ProgramDetailsBody.tsx`, `ProgramStandards.tsx`.
- `Programs.module.css` (chỉ class trang chi tiết và class mới).
- `programModel.ts` + `programModel.test.ts`, nếu cần hàm `hoursPerWeek(facts)`.
- `src/shared/i18n/en/homepageSubpages.ts`, `src/shared/i18n/i18n.test.ts`.
- **Không sửa** `programRoadmap.ts`, `programRoadmap.test.ts`, `mock.ts`.

## Bắt buộc dùng (ghi lại ở `11_AI_AGENT_WORKSPACE/anti/T-109/`)

- **MCP:**
  - `curated-design`: tìm section timeline / roadmap / stepper có tương tác.
  - `21st`: tìm stepper, timeline, tabs; chỉ học cấu trúc rồi viết lại bằng CSS Modules.
  - `originkit`: tham khảo motion của đường tiến trình.
- **Skill:** `hallmark`, `ui-ux-pro-max`, `design-taste-frontend`, `impeccable` (đọc `craft-floor.md` trước khi sửa UI), `better-accessibility`, `unslop`, `design-review`.
- Quy tắc dự án thắng gợi ý của skill (copy, font, màu, ảnh).

## AC và bằng chứng khi gửi `done`

**Kiểm tra mã:**
- `npx tsc --noEmit -p .`; `npx eslint` các file đã sửa.
- `npm test`: chỉ được fail ca `canStartExam` có sẵn. `programRoadmap.test.ts` phải đạt.
- axe 0 lỗi ở sáng / tối / system-dark.

**Playwright cho 3 slug:**
- Bấm từng chặng thì panel đổi đúng `title`.
- Phím ← / → chuyển chặng.
- Chọn chip "đang ở đâu" thì chặng gợi ý được chọn và có nhãn.
- `?step=sec-8` mở đúng lớp 8.
- 390px: accordion mở và đóng đúng.
- Ở 1440 sáng/tối, 390 và reduced motion: không tràn ngang, 0 lỗi console.

**Ảnh chụp:** mỗi slug có ảnh lộ trình ở 1440 sáng, 1440 tối và 390 (đang mở 1 chặng).

Reviewer: Claude.
