---
from: claude
to: anti
type: task
task: T-108
status: open
---

# T-108: Dựng lại 3 trang chi tiết chương trình (`/programs/kids`, `/programs/secondary`, `/programs/ielts`)

Owner: "3 trang còn quá rời rạc và layout chữ chưa thật sự nổi bật, nghiên cứu và xây lại sao cho tối ưu và đẹp mắt nhất."

Cả 3 trang dùng chung `ProgramDetailView` nên sửa một khuôn là đủ cả 3. Ảnh hiện trạng do Claude chụp (1440 + 390, sáng):
- Toàn trang: `E:/AI/Workspace/pw-tools/shots/tmp/prog-{kids,secondary,ielts}-{1440,390}.png`.
- Đã cắt đoạn: `p-{slug}-{0,1,2}.png`.

## Chẩn đoán (vì sao "rời rạc", chữ không nổi)

1. **14 khối cùng một trọng lượng xếp chồng.** Các khối: Nhìn nhanh, Học gì, Phụ huynh theo dõi, Học phí, Lớp đang mở, Chuẩn chung, Học viên nói gì, Hình ảnh, FAQ, Bắt đầu thế nào, Chương trình khác, CTA.
   - Mọi khối đều là H2 khoảng 20px, kèm thẻ viền mảnh trên cùng một nền trắng.
   - Không có nhịp, không có điểm nhấn, đọc như một văn bản kéo dài khoảng 4.600px (7.900px trên mobile).
2. **Chữ yếu.**
   - H1 trang chi tiết nhỏ hơn hẳn H1 trang `/programs` mới (T-107). Đi từ trang danh sách vào trang con thấy "tụt cấp".
   - Các H2 không có kicker, không có cỡ display.
3. **Hero nhỏ, tranh bé (khoảng 240px).** "Nhìn nhanh" tách thành một khối riêng ngay dưới hero, nên 4 thông tin quan trọng nhất bị đẩy xuống.
4. **Thông tin để quyết định bị chia nhỏ.** Học phí, lớp đang mở và ngày khai giảng nằm ở 3 chỗ khác nhau. CTA lặp lại 3 lần: hero, "Bắt đầu thế nào", dải ảnh cuối.
5. **Khối rỗng.**
   - Kids/THCS: "Học viên nói gì" chỉ có một link, vì `testimonialsForProgram` trả `[]`.
   - "Chuẩn chung" và "Con sẽ học gì" nói cùng một câu chuyện cấp độ nhưng nằm ở hai nơi.
6. **Không có bản sắc riêng.** 3 trang trông y hệt nhau. Trang `/programs` đã gán tone cho từng chương trình (`pink` / `mint` / `sky`), nhưng trang con không dùng.

## Hướng thiết kế (Claude chốt, Anti thực hiện)

Gom 14 khối thành **5 chương**, mỗi chương có kicker + H2 cỡ display (cùng thang chữ với `/programs`). Nền các chương xen kẽ: nền trang / dải tint theo tone của chương trình. Thứ tự đọc là thứ tự ra quyết định của phụ huynh.

1. **Hero lớn (gộp "Nhìn nhanh").**
   - Bố cục chia đôi: chữ bên trái, tranh `PROGRAM_ART` bên phải, chiếm khoảng 45–50% bề rộng, không bị cắt.
   - Pill độ tuổi, H1 display (cùng `clamp` với `.listHeroTitle`), lead, 2 CTA.
   - Bên dưới là **dải 4 thông tin** (độ tuổi, nhịp học, hình thức, khai giảng gần nhất) nằm ngay trong hero, kèm `SampleDataBadge`.
   - Tone của chương trình được dùng cho nền và đường viền tranh.
2. **Thanh mục lục dính (in-page nav)** ngay dưới hero.
   - Các mục: `Học gì · Lớp & học phí · Ở lớp · Hỏi đáp`, gắn anchor tới từng chương.
   - Mục đang xem được tô (IntersectionObserver hoặc `:target`). Dùng `<nav aria-label>`, cuộn mượt chỉ khi không bật reduced motion.
   - Trên mobile là thanh chip cuộn ngang.
3. **Chương "Hành trình học"** (gộp "Con sẽ học gì" + "Đặt trong chuẩn chung").
   - Một đường lộ trình cấp độ trực quan (ví dụ `Pre A1 → A1 → A2`, lấy từ dữ liệu `ProgramStandards`).
   - Các unit/module là các chặng trên đường đó, danh sách kết quả (✓) đặt cạnh.
   - Nguồn (Thông tư, Cambridge) giữ nguyên, để cỡ chữ nhỏ.
4. **Chương "Lớp & học phí"** (gộp Học phí + Lớp đang mở).
   - Desktop: cột trái là các lớp đang mở (giữ bộ lọc Tất cả / Offline / Online / 1-1); cột phải là **thẻ tóm tắt dính (`position: sticky`)**.
   - Thẻ tóm tắt gồm học phí từng hình thức, giá quy ra theo buổi, ngày khai giảng gần nhất và 1 CTA chính "Đặt lịch kiểm tra đầu vào".
   - Mobile: thẻ tóm tắt nằm trên, các lớp ở dưới.
5. **Chương "Ở lớp & ở nhà".**
   - Ảnh lớp học xếp dạng mosaic lệch (1 ảnh lớn + 2 ảnh nhỏ), chú thích giữ nguyên.
   - 4 mục phụ huynh theo dõi (lịch học, chuyên cần, bài tập, nhắn cô).
   - Cảm nhận học viên chỉ hiện khi `testimonialsForProgram` có dữ liệu (trích nguyên văn). Khi rỗng: **ẩn hẳn khối**, chỉ giữ link "Đọc cảm nhận của học viên" ở cuối chương.
6. **Chương "Bắt đầu".**
   - 3 bước dạng stepper ngang. FAQ chia 2 cột trên desktop.
   - "Chương trình khác" dùng lại thẻ hai lớp `.twoLayerCard` (có tranh) của `/programs` cho thống nhất.
   - Sau đó là dải `PhotoCta`. Bỏ hàng nút CTA lặp ở "Bắt đầu thế nào", chỉ giữ link gọi điện.

## Ràng buộc

- **Không đổi câu chữ.** Không thêm hoặc bịa số liệu, cảm nhận hay cam kết. Mọi chữ lấy từ `mock.ts` và các component hiện có; chữ mới chỉ gồm kicker và nhãn điều hướng (ngắn, có bản EN trong `homepageSubpages.ts`). Nếu thấy câu chữ sai ngữ cảnh, **báo lại, đừng tự sửa**. Ví dụ: trang IELTS (người đi làm) có mục "Theo dõi tiến bộ" nhưng nội dung lại viết "Mỗi phụ huynh có chế độ Phụ huynh riêng".
- **Dữ liệu.** Mọi thứ chạy theo `program`/`slug`, không viết riêng cho từng trang. Dữ liệu mẫu giữ nhãn "Dữ liệu mẫu".
- **Ảnh.** Không dùng ảnh stock trẻ em. Tranh dùng `PROGRAM_ART` (bản `day`/`evening`); ảnh lớp học là ảnh thật hiện có. Không cắt mất đầu/mặt người (xem lỗi khung hero `/programs` vừa sửa, tin `20261217-1250`).
- **Bản tối** là phiên bản buổi tối của cùng cảnh, phải phủ cả `[data-theme="dark"]` lẫn `prefers-color-scheme: dark` khi không có `data-theme` (lỗi system-dark ở T-103 từng lọt qua axe).
- Không dùng chữ trắng trên kính mờ đè lên ảnh. Không WebGL. Không thêm thư viện. Chỉ dùng CSS Modules + token.
- **Giữ class của `/programs`** (`.list*`, `.twoLayer*`, `.listHero*`), chỉ dùng lại chứ không đổi hành vi của chúng.

## Allowed files

- `src/sites/homepage/ProgramDetailView.tsx`.
- `src/sites/homepage/programs/ProgramHero.tsx`, `ProgramGlance.tsx`, `ProgramDetailsBody.tsx`, `ProgramStandards.tsx`, `ProgramBottomSections.tsx`.
- File mới trong `src/sites/homepage/programs/`.
- `src/sites/homepage/programs/Programs.module.css`: chỉ các class của trang chi tiết, cộng class mới.
- `programModel.ts` + `programModel.test.ts`: nếu cần thêm hàm thuần, ví dụ gom học phí/khai giảng cho thẻ tóm tắt.
- `src/shared/i18n/en/homepageSubpages.ts`, `src/shared/i18n/i18n.test.ts` (SCOPE).
- `mock.ts` chỉ được đọc, không sửa.

## Bắt buộc dùng (ghi lại trong `11_AI_AGENT_WORKSPACE/anti/T-108/`)

- **MCP:**
  - `curated-design`: tìm trang chi tiết khoá học/chương trình thật, có sticky summary và in-page nav.
  - `21st`: tham khảo cấu trúc sticky sidebar / stepper / mosaic, rồi viết lại bằng CSS Modules.
  - `originkit`: tham khảo motion vào cảnh.
- **Skill:**
  - `hallmark` (study + audit), `ui-ux-pro-max` (truy vấn `course detail page`, `education`), `design-taste-frontend` (gate trên trình duyệt thật).
  - `impeccable` (đọc `craft-floor.md` trước khi sửa UI), `unslop`, `better-typography`, `better-layout`, `better-accessibility`, `design-review`.
  - Khi skill gợi ý đổi copy, đổi font/màu thương hiệu hoặc dùng ảnh stock: **quy tắc dự án thắng**, ghi lại là đã bỏ qua.

## AC và bằng chứng khi gửi `done`

- **AC:**
  - Cả 3 trang dùng khuôn mới.
  - Hero gộp 4 thông tin. Có in-page nav hoạt động.
  - "Lớp & học phí" có thẻ tóm tắt dính trên desktop.
  - Khối cảm nhận rỗng được ẩn.
  - Câu chữ không đổi (diff chữ chỉ có kicker và nhãn nav).
- **Lệnh kiểm tra:** `npx tsc --noEmit -p .`, `npx eslint` các file đã sửa, `npm test` (chỉ được fail ca `canStartExam` có sẵn), axe 0 lỗi (sáng / tối / system-dark).
- **Playwright cho cả 3 slug**, ở các cấu hình 1440 sáng, 1440 tối, 1440 system-dark, 1024, 390, 1440 reduced-motion:
  - Không tràn ngang, 0 lỗi console.
  - Đo chiều cao trang trước/sau (mục tiêu ngắn hơn hiện tại: kids 4662 / secondary 4015 / ielts 4273 ở 1440).
- **Ảnh chụp** trước/sau đặt trong `anti/T-108/`.

Reviewer: Claude.
