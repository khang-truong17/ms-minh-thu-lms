# PROGRAMS_SPEC — 4 trang chương trình (T-080, bản nâng cao)

Spec này **thay toàn bộ mục T-080** trong `PAGES_UPGRADE_SPEC.md`. Các quy tắc chung §1 của spec đó (skill, quét mã nội bộ, trung thực, bảng tái dùng, nghiệm thu chung) vẫn áp dụng.

- **Trang:** `/programs`, `/programs/kids`, `/programs/secondary`, `/programs/ielts`.
- **Người làm:** Anti. **Reviewer:** Claude.
- **Yêu cầu:** owner, 2026-12-10, "4 trang chương trình còn đơn giản quá, nghiên cứu chuyên sâu và phát triển nâng cao hơn".

---

## 0. Hiện trạng và vấn đề

| Trang | Đang có | Thiếu gì |
|---|---|---|
| `/programs` | 3 thẻ (tên, độ tuổi, summary, highlights) và một bảng so sánh | Không trả lời "con tôi hợp chương trình nào". Không có hình, giá, số lớp đang mở hay lịch khai giảng. |
| `/programs/[program]` | Hero trong một Card hồng, 3 unit dạng danh sách phẳng, tabs lớp đang mở | Không nói con sẽ đạt tới đâu so với chuẩn nào. Không có nhịp học (mấy buổi/tuần, bao lâu), cách phụ huynh theo dõi, học phí, cảm nhận, câu hỏi riêng hay bước tiếp theo rõ ràng. |

Cả 4 trang hiện chỉ dài khoảng một màn hình rưỡi. Một phụ huynh so sánh trung tâm cần nhiều thông tin hơn thế. Các trang tham khảo bên dưới đều có 6–9 khối.

## 1. Nghiên cứu

| Nguồn | Điều rút ra | Dùng ở đâu |
|---|---|---|
| British Council VN, trang [Primary English](https://www.britishcouncil.vn/en/english/kids) | Thứ tự khối: tổng quan (độ tuổi, thời lượng, số buổi/tuần) → hỗ trợ kết quả ở trường, gắn với chương trình Việt Nam → theo dõi tiến bộ (báo cáo cho phụ huynh) → lộ trình theo đánh giá đầu vào → trải nghiệm học → hỗ trợ phụ huynh → lịch khai giảng dạng bảng → đặt lịch kiểm tra trình độ | Thứ tự khối ở §3 |
| Cambridge English, [Young Learners](https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/) | Pre A1 Starters, A1 Movers, A2 Flyers dành cho 6–12 tuổi, theo khung CEFR | Bối cảnh chuẩn quốc tế cho trang kids |
| Bộ GD&ĐT, Thông tư 32/2018/TT-BGDĐT (Chương trình GDPT 2018 môn tiếng Anh) | Hết lớp 5 đạt Bậc 1, hết lớp 9 đạt Bậc 2 theo Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam (Thông tư 01/2014, tương ứng CEFR A1/A2) | Khối "Chuẩn ở trường" cho kids và secondary |
| ielts.org, [IELTS Academic test format](https://ielts.org/take-a-test/test-types/ielts-academic-test) | Nghe khoảng 30 phút, Đọc 60 phút, Viết 60 phút, Nói 11–14 phút | Khối "Bài thi IELTS gồm gì" trên trang ielts |
| NN/g, [University Websites](https://www.nngroup.com/reports/university/) | Câu hỏi đầu tiên là "chương trình nào hợp với tôi". Người đọc cần chi phí, thời lượng và kết quả đạt được ngay trên trang chương trình, không chỉ ở trang khác | Bộ chọn trên `/programs`; khối "Nhìn nhanh" |
| NN/g, [Pricing pages](https://www.nngroup.com/articles/pricing-pages/) | Giấu giá làm mất niềm tin. Nếu chưa có giá chính thức thì nêu giá điển hình | Khối học phí, có nhãn "mẫu" |
| GOV.UK, [Step by step](https://design-system.service.gov.uk/patterns/step-by-step-navigation/) | Cho biết các bước tiếp theo theo thứ tự, có đánh số | Khối "Bắt đầu thế nào" |

**Quy tắc khi trích chuẩn bên ngoài:** chuẩn là **bối cảnh**, không phải lời hứa. Viết "Chương trình ở trường đặt mục tiêu…". Không viết "Học xong con đạt Bậc 2", "Học xong con thi được Movers" hay "cam kết band". Mọi khối chuẩn phải có dòng nguồn nhỏ bên dưới (tên văn bản hoặc link).

## 2. Dữ liệu — đã có, Claude viết

`src/sites/homepage/programs/programModel.ts` (đã có test `programModel.test.ts`, 3/3 pass):

| Export | Trả về | Dùng cho |
|---|---|---|
| `programFacts(slug, CLASSES)` | `{ openClasses, formats, sessionsPerWeek, minutesPerSession, nextStart }`, tính từ `CLASSES` | Khối "Nhìn nhanh", thẻ trên `/programs` |
| `rangeText(xs)` | `[2]` → `"2"`, `[2,3]` → `"2–3"`, `[]` → `null` | Hiện số buổi/tuần, số phút |
| `GRADE_TO_PROGRAM`, `GRADE_LABEL` | Ánh xạ bộ chọn lớp → chương trình | Bộ chọn trên `/programs` |
| `SCHOOL_TARGET` | Bậc, CEFR, câu mô tả, nguồn cho kids và secondary | Khối "Chuẩn ở trường" |
| `IELTS_SECTIONS`, `IELTS_SOURCE` | 4 kỹ năng, thời lượng, mô tả | Khối "Bài thi IELTS gồm gì" |

Ngoài ra dùng lại, **không viết lại**:
- `PROGRAMS`, `CLASSES`, `FAQS`, `TUITION_PLANS` trong `mock.ts`.
- `fromPerLesson`, `perLesson`, `formatVnd`, `CYCLE_LABEL` trong `tuition/tuitionModel.ts`.
- `TESTIMONIALS` trong `testimonials.ts`.
- Ảnh lớp thật trong `galleryData.ts`.
- `FormatBadge`, `SampleDataBadge`, `Reveal`, `<T>` / `t()`.

Giá trị nào trả về `null` hay mảng rỗng thì **ẩn dòng đó**, không hiện "—" hay "0".

Anti **không sửa** `programModel.ts` và `mock.ts`. Cần thêm dữ liệu thì nhắn Claude.

## 3. `/programs/[program]` — thứ tự khối

Chế độ: **Persuade**. Mỗi khối là một `<section aria-labelledby>` với H2. Không bọc cả trang trong Card.

### 3.1 Hero
- Trái: breadcrumb "Chương trình / {shortName}", pill `ageRange`, H1 `name`, đoạn `goal`, một nút chính "Đặt lịch kiểm tra đầu vào" → `/admissions/placement-test?program={slug}` và một link phụ "Học thử miễn phí" → `/admissions/trial?program={slug}`.
- Kiểm tra: nếu trang form chưa đọc `?program=` thì vẫn để link, ghi chú trong tin `done`. **Không** sửa form trong task này.
- Phải: ảnh chương trình C2–C4 (`public/illustrations/storybook/programs/{slug}-{day|evening}.webp`, T-083). Chưa có ảnh thì dùng tạm ảnh cũ (`PAGES_UPGRADE_SPEC` §T-080 cũ) qua **một hằng** `PROGRAM_ART` trong file mới của bạn.
- Dark mode dùng bản evening, không đảo màu.

### 3.2 "Nhìn nhanh"
Một dải 4 ô, kiểu thông số, không icon màu:

| Ô | Giá trị | Nguồn |
|---|---|---|
| Độ tuổi | `ageRange` | `PROGRAMS` |
| Nhịp học | "{rangeText(sessionsPerWeek)} buổi/tuần · {rangeText(minutesPerSession)} phút/buổi" | `programFacts` |
| Hình thức | `FormatBadge` cho từng `formats` | `programFacts` |
| Khai giảng gần nhất | ngày `nextStart`, định dạng như trang lịch khai giảng | `programFacts` |

Dưới dải: một dòng nhỏ "Lịch học theo dữ liệu mẫu" kèm `SampleDataBadge`, vì `CLASSES` vẫn là dữ liệu mẫu.

### 3.3 "Con sẽ học gì" — lộ trình
- `sampleUnits` dạng `<ol>` đánh số dọc: chấm tròn có số nối bằng đường mảnh. Mỗi mục có nhãn `unit` (giữ tiếng Anh), tên `topic` (giữ tiếng Anh, `lang="en"`) và `outcome` (tiếng Việt, dịch được).
- Tiêu đề phụ: "Ví dụ 3 chủ đề đầu tiên". Không gọi đây là "giáo trình đầy đủ", vì chưa biết giáo trình (xem §6, Q1).
- Bên cạnh hoặc dưới: `highlights` dạng 3 dòng có dấu tick mảnh (lucide `Check`, 16px, màu chữ phụ).

### 3.4 "Đặt trong chuẩn chung" — mỗi chương trình một kiểu
- **kids:**
  - Thẻ "Ở trường": `SCHOOL_TARGET.kids`, gồm Bậc 1 ≈ CEFR A1 và câu `note`.
  - Thẻ "Chuẩn quốc tế cho thiếu nhi": "Cambridge English có 3 cấp cho 6–12 tuổi: Pre A1 Starters, A1 Movers, A2 Flyers." Kèm link nguồn Cambridge ở §1.
  - Thang ngang 3 nấc: Pre A1 → A1 → A2. Không đánh dấu "con ở đây".
- **secondary:** thẻ "Ở trường" dùng `SCHOOL_TARGET.secondary` (Bậc 2 ≈ A2). Thêm một dòng "Lớp bám sát chương trình lớp 6–9" (đã có trong `highlights`). Không nhắc thi chuyển cấp ngoài câu đã có trong `highlights`.
- **ielts:**
  - Bảng "Bài thi IELTS gồm gì" lấy từ `IELTS_SECTIONS`: 4 dòng, cột Kỹ năng / Thời lượng / Nội dung.
  - Dòng nguồn link `IELTS_SOURCE`.
  - Câu dẫn: "Mỗi module trong lộ trình luyện một phần của bài thi."
  - **Không** nêu band mục tiêu cụ thể.
- Mỗi thẻ có dòng nguồn ở cuối, cỡ chữ meta, màu muted.

### 3.5 "Phụ huynh theo dõi thế nào"
- Chỉ dùng sự thật trong `faq-5`: chế độ Phụ huynh trên LMS để xem lịch học, điểm chuyên cần, kết quả bài tập và trao đổi với cô.
- Trình bày 4 ô ngắn (lịch học · chuyên cần · bài tập · nhắn cô), mỗi ô một icon lucide 18px màu chữ phụ.
- Trang ielts: tiêu đề đổi thành "Theo dõi tiến bộ". Học viên lớn tự xem; giữ nội dung.
- **Không** thêm "báo cáo sau mỗi buổi", "nhận xét giữa kỳ" hay tần suất nào khác cho tới khi owner trả lời §6, Q3.

### 3.6 "Học phí"
- Lọc `TUITION_PLANS` theo `programSlug`. Mỗi gói một dòng: `FormatBadge`, `formatVnd(feeVnd)` / `CYCLE_LABEL[cycle]`, "≈ {formatVnd(perLesson)} / buổi" (ẩn nếu `null`).
- Có `SampleDataBadge` cạnh tiêu đề. Có link "Xem chi tiết học phí" → `/tuition?p={slug}`.

### 3.7 "Lớp đang mở"
- Giữ phần tabs và thẻ lớp hiện có.
- Thẻ lớp dùng `FormatBadge` thay pill chữ. Nút trên thẻ → `/classes/{slug}` (trang chi tiết lớp, T-077).
- Không còn lớp: dùng empty state "Chưa có lớp mở. Để lại thông tin, cô Thư báo khi có lớp mới." → `/admissions/consultation?program={slug}`.

### 3.8 "Học viên nói gì"
- Chỉ hiện cảm nhận có `context` **nhắc đúng chương trình**. Hiện tại chỉ có `context: "Lớp IELTS"` → trang ielts.
- Trang kids và secondary: **không** gán cảm nhận khác vào. Ẩn khối và thay bằng một link "Đọc cảm nhận của học viên" → `/achievements`.
- Trích nguyên văn, `lang="vi"`, không dịch, không cắt câu khác với `pull` / `quote`.
- Viết bộ lọc thành một hàm thuần trong file của bạn, kèm test (`context` chứa `shortName`, hoặc ánh xạ cố định `{ ielts: ["Lớp IELTS"] }`). Chọn cách nào thì ghi vào tin `done`.

### 3.9 "Hình ảnh lớp học" (chỉ trang kids)
- Ảnh lớp thật trong `galleryData` (sách tranh, tô màu phiếu từ vựng, trò chơi từ vựng) có chú thích cho thấy là lớp thiếu nhi. Chỉ chọn ảnh mà chú thích rõ là giờ học hay hoạt động của bé. Ảnh nào không rõ lớp thì bỏ.
- Hiện tối đa 3 ảnh bằng `ClassGallery` nếu T-079 đã có biến thể phù hợp; nếu chưa thì dùng lưới 3 ảnh đơn giản. Kèm link "Xem thư viện ảnh" → `/gallery`.
- Không đặt ảnh này ở trang secondary hay ielts.

### 3.10 "Câu hỏi thường gặp"
- `<details>`: `faq-6` (học thử), `faq-7` (kiểm tra đầu vào), `faq-9` (sĩ số), `faq-11` (khi nào đóng phí). Trang ielts thay `faq-9` bằng `faq-10` (học trực tuyến).
- Link "Xem tất cả câu hỏi" → `/faq`. Không thêm FAQPage JSON-LD.

### 3.11 "Bắt đầu thế nào" + CTA cuối
- 3 bước đánh số theo GOV.UK step by step:
  1. Kiểm tra đầu vào (miễn phí, Nghe – Đọc – Viết – trao đổi ngắn, từ `faq-7`);
  2. Cô Thư tư vấn lớp phù hợp;
  3. Ghi danh và nhận đường dẫn thanh toán (từ `faq-11`).
- Bước 1 chỉ ghi "miễn phí" nếu trang `/admissions/placement-test` đã nói vậy. Nếu chưa thì bỏ chữ "miễn phí".
- Dải CTA cuối: nút chính giống hero, link phụ "Gọi 0898.548.633" (`CONTACT_INFO`, `tel:`).

### 3.12 Liên kết chéo
Cuối trang có 2 thẻ nhỏ "Chương trình khác" trỏ sang 2 chương trình còn lại, kèm `ageRange`.

## 4. `/programs` — trang tổng quan

Chế độ: **Persuade**.

1. **Hero ngắn:**
   - H1 "Ba chương trình, một lộ trình theo từng độ tuổi".
   - Một câu dẫn: kids → secondary → ielts nối tiếp nhau.
   - Không ảnh lớn, để bộ chọn lên cao.
2. **Bộ chọn "Con bạn đang học…":**
   - 3 nút `aria-pressed` theo `GRADE_LABEL`.
   - Chọn một nút thì thẻ tương ứng có `aria-current="true"` và viền accent, rồi cuộn tới thẻ (`scrollIntoView`, tôn trọng `prefers-reduced-motion`).
   - Đồng thời hiện một dòng `aria-live="polite"`: "Gợi ý: {name}".
   - Ghi lựa chọn vào `?grade=` (`router.replace`, không thêm lịch sử) để chia sẻ link được.
3. **Thẻ chương trình** (3 thẻ, mỗi thẻ một `tone`):
   - Ảnh C2–C4 (dùng tạm qua `PROGRAM_ART` như §3.1), pill `ageRange`, tên, `summary`.
   - Dải số liệu nhỏ (mono, muted):
     - "{rangeText(sessionsPerWeek)} buổi/tuần";
     - "Từ {formatVnd(fromPerLesson)} / buổi (mẫu)";
     - "{openClasses} lớp đang mở".
   - Nút "Xem chương trình".
4. **Dải lộ trình nối tiếp:**
   - Một đường ngang (dọc trên mobile) 3 chặng: Tiểu học → THCS → THPT/IELTS.
   - Mỗi chặng gắn đúng nhãn chuẩn đã có nguồn: Bậc 1 (A1), Bậc 2 (A2), "theo mục tiêu band".
   - Dòng nguồn Thông tư 32/2018 bên dưới.
5. **Bảng so sánh:**
   - Giữ dữ liệu hiện có, đổi tiêu đề "So sánh 3 chương trình".
   - Thêm 2 hàng: "Nhịp học" (từ `programFacts`) và "Học phí từ" (mẫu).
   - Trên mobile thì đổi thành 3 khối dọc, không cuộn ngang.
6. **CTA cuối:** "Chưa chắc chọn chương trình nào? Đặt lịch kiểm tra đầu vào" → `/admissions/placement-test`.

## 5. Skill bắt buộc

Theo thứ tự, ghi lại trong tin `done` đã dùng skill nào ở bước nào:

1. `impeccable`: chạy `context` với `--target` là 2 view; mode Persuade; đọc `craft-floor.md` trước khi sửa UI.
2. `better-layout`: nhịp khối, dải "Nhìn nhanh", lộ trình `<ol>`.
3. `better-typography`: thang chữ H1/H2/meta, `tabular-nums` cho số tiền và ngày.
4. `better-accessibility`: bộ chọn `aria-pressed`, `aria-live`, heading order, nhãn link "Xem chương trình" có tên chương trình (visually-hidden).
5. `unslop`: polish mode, không đổi bộ nhận diện.
6. `playwright`: chụp 4 trang × (1440, 390) × (sáng, tối), lưu ở `E:\AI\Workspace\pw-tools\shots\T-080\`.
7. `verification-before-completion`.

## 6. Câu hỏi cho owner

Claude ghi vào `DECISION_LOG.md` thành **D-57**. Anti không chờ, cứ làm phần đã có dữ liệu.

| # | Câu hỏi | Chưa có thì |
|---|---|---|
| Q1 | Mỗi chương trình dùng giáo trình nào (sách, NXB)? Có bám SGK Global Success / i-Learn Smart World ở trường không? | Chỉ hiện "Ví dụ 3 chủ đề đầu tiên" |
| Q2 | Một khóa bao lâu (bao nhiêu tuần/buổi) trước khi lên cấp kế tiếp? | Không hiện thời lượng khóa |
| Q3 | Phụ huynh nhận nhận xét bao lâu một lần (sau mỗi buổi, cuối tháng, cuối kỳ)? | Chỉ hiện 4 chức năng của chế độ Phụ huynh (`faq-5`) |
| Q4 | Có cho học viên thi Cambridge YLE hay thi IELTS thật không, và có muốn nêu trên web không? | Chỉ nêu chuẩn như bối cảnh, không hứa thi |
| Q5 | Một buổi học điển hình gồm những phần nào (khởi động, bài mới, trò chơi, luyện tập…)? | Không có khối "Một buổi học" |

## 7. Allowed files

- Viết lại `src/sites/homepage/ProgramsView.tsx` và `src/sites/homepage/ProgramDetailView.tsx`.
- File mới trong `src/sites/homepage/programs/`, trừ `programModel.ts` và `programModel.test.ts`. Ví dụ `ProgramHero.tsx`, `ProgramGlance.tsx`, `ProgramStandards.tsx`, `programTestimonials.ts` + test, `Programs.module.css`. Mỗi file dưới khoảng 250 dòng.
- `src/app/(homepage)/programs/page.tsx` và `src/app/(homepage)/programs/[program]/page.tsx`: chỉ metadata và truyền props.
- Thêm block `// T-080` vào `src/shared/i18n/en/homepageSubpages.ts`. Không trùng key (TS1117).
- Không sửa `mock.ts`, `programModel.ts`, `testimonials.ts`, `galleryData.ts`, hay trang form tuyển sinh.

## 8. Nghiệm thu

1. `/programs`: bấm "THCS (lớp 6 – 9)" thì thẻ THCS có `aria-current="true"`, nằm trong viewport, URL có `?grade=lower-secondary`, và dòng "Gợi ý" được đọc qua `aria-live`.
2. Thẻ trên `/programs` hiện "Từ … / buổi" đúng bằng `fromPerLesson` và "{n} lớp đang mở" đúng bằng `programFacts(...).openClasses`.
3. `/programs/kids` có đủ, theo thứ tự: hero, Nhìn nhanh ("2 buổi/tuần · 90 phút/buổi"), lộ trình `<ol>` 3 mục, Chuẩn chung (Bậc 1, A1, Cambridge, có nguồn), Phụ huynh theo dõi, Học phí (có nhãn mẫu), Lớp đang mở, Hình ảnh lớp học (≤ 3 ảnh), FAQ 4 câu, Bắt đầu thế nào.
4. `/programs/ielts` có bảng 4 dòng khớp `IELTS_SECTIONS`, có link nguồn ielts.org, và hiện đúng 1 cảm nhận ("Lớp IELTS") nguyên văn với `lang="vi"`. `/programs/secondary` không có cảm nhận nào.
5. Không có chuỗi nào hứa kết quả: grep `cam kết|đảm bảo|chắc chắn đạt|band [0-9]` trong file mới phải trả rỗng.
6. Ở EN, mọi chuỗi giao diện đều đã dịch; câu cảm nhận vẫn là tiếng Việt.
7. Ảnh 390px không tràn ngang. Dark mode dùng ảnh evening.
8. `npm test`, `npx tsc --noEmit -p .` và `npx eslint src` đều sạch, trừ lỗi asset T-076 nếu chưa có.

**Bằng chứng gửi trong tin `done`:** lệnh đã chạy kèm kết quả thật, đường dẫn 16 ảnh chụp, danh sách skill đã dùng, và những chỗ còn dùng ảnh tạm.
