# PAGES_UPGRADE_SPEC — Nâng cấp 13 trang còn đơn giản (T-077 … T-082)

- **Người viết:** Claude (BA/Architect). **Người làm:** Anti. **Reviewer:** Claude.
- **Yêu cầu của owner (2026-12-10):** "tìm và phân tích trang nào còn đơn giản, sau đó nghiên cứu các trang uy tín để phát triển nâng cao các trang đó… phân task này cho anti, yêu cầu sử dụng skill… đặc tả chi tiết", và "nâng cấp ít nhất 10 trang".
- **Thứ tự làm:** T-075 (trang bài viết) xong trước, rồi T-077 → T-082. Mỗi task gửi một tin `done` riêng. Claude review từng task, không gom lại.

## 0. Cách đánh giá và kết quả rà soát

Claude chụp 13 trang công khai ở 1440px, theme sáng, tiếng Việt. Ảnh lưu ở `E:\AI\Workspace\pw-tools\shots\survey\`, script là `survey.mjs`. Với mỗi trang, Claude đếm: số chữ trong `main`, số ảnh, số mục, và các lỗi nội dung.

| # | Trang | Tình trạng hiện tại | Mức | Task |
|---|---|---|---|---|
| 1 | `/classes/[classSlug]` | 120 chữ, 0 ảnh. Chỉ có 2 Card: thông tin lớp và học phí. Không có lịch các buổi tới, không thêm được vào lịch, không có thanh sĩ số, không có lớp cùng chương trình. Đây là trang chốt quyết định, nhưng có ít thông tin nhất. | Rất đơn giản | T-077 |
| 2 | `/faq` | 112 chữ, 5 câu hỏi. Đổi tab là ẩn câu hỏi của nhóm khác. Không có ô tìm kiếm, không có lối liên hệ khi không tìm thấy. | Rất đơn giản | T-078 |
| 3 | `/contact` | Form khá tốt, nhưng cột phải chỉ là danh sách link. Không nói gửi xong thì chuyện gì xảy ra. Không có câu hỏi thường gặp. | Đơn giản | T-078 |
| 4 | `/gallery` | Vẫn hiện **4 khung linh vật mẫu**, trong khi **ảnh thật đã được duyệt** (D-52, `galleryData.ts`, `ClassGallery` trên trang chủ). Lộ mã nội bộ "Tuân thủ BR-PRO-005… ConsentEvent… (Lightbox)". | Đơn giản và sai dữ liệu | T-079 |
| 5 | `/achievements` | 128 chữ, 3 thẻ "mẫu", lộ mã "BR-PRO-005", "ConsentEvent". Thẻ có **con số kết quả bịa** ("95% bài tập đúng hạn"), dù có nhãn mẫu. Trong khi đó **cảm nhận thật** (D-51, `testimonials.ts`) chưa được dùng ở trang này. | Đơn giản và rủi ro trung thực | T-079 |
| 6 | `/programs` | 3 thẻ và một bảng. Không giúp phụ huynh trả lời câu hỏi đầu tiên: "con tôi học chương trình nào?". Không có hình, không có học phí "từ…", không có số lớp đang mở. | Trung bình | T-080 |
| 7 | `/programs/[program]` | Unit hiện dạng danh sách phẳng. Không có hình. Không có học phí. Không có câu hỏi riêng của chương trình. | Trung bình | T-080 |
| 8–11 | `/admissions/consultation`, `/trial`, `/placement-test`, `/enroll` | Chỉ có tiêu đề, một câu mô tả và form. Không cho biết bước này nằm ở đâu trong hành trình 7 bước, cần chuẩn bị gì, hay gửi xong thì sao. | Đơn giản | T-081 |
| 12 | `/legal/privacy` | Toàn bộ nằm trong một Card. Lộ "(T-013)", `ConsentEvent`. Không có mục lục. "Cập nhật mẫu". | Đơn giản | T-082 |
| 13 | `/legal/terms` | Cùng khuôn với trang privacy. | Đơn giản | T-082 |
| 14 | `/blog` | Chỉ là 3 thẻ màu, không có ảnh, không có bài nổi bật, ngày ghi dạng thô `2026-11-18`. | Đơn giản | T-082 (làm sau khi T-075 xong) |

Tổng cộng **14 route trong 6 task**. Bốn trang form tuyển sinh dùng chung một khuôn.

**Không nâng cấp đợt này:**
- `/`, `/about`, `/classes`, `/classes/schedule`, `/tuition`, `/admissions`: vừa làm ở T-069 → T-074.
- `/preview` và `/admissions/payment/[token]`: thuộc LMS demo. Ở hai trang này chỉ quét bỏ mã nội bộ (§1.2).

## 1. Quy tắc chung cho cả 6 task

### 1.1 Skill bắt buộc

Trong tin `done`, ghi rõ từng skill đã thay đổi điều gì.

1. **`impeccable`**
   - Chạy `context --target <file chính>` cho từng trang.
   - Đọc `reference/craft-floor.md` trước khi sửa UI.
   - Cuối mỗi task chạy `detect`.
   - Chế độ của từng trang ghi ở mục của trang đó.
2. **`unslop`**
   - Phần khung (chrome) để yên.
   - Mỗi trang chỉ có một điểm giàu màu.
   - Không gradient, glow, side-stripe hay emoji.
3. **`better-layout`**: lưới, nhịp khoảng cách theo bội số 4px, thứ tự các khối trên mobile.
4. **`better-typography`**: thang chữ, độ dài dòng, `tabular-nums` cho số.
5. **`better-accessibility`**: landmark, heading, phím tắt, `aria-*`, tương phản.
6. **`design:ux-copy`**: chữ trên nút và câu trợ giúp, dành cho T-078 và T-081.
7. **`playwright`** và **`verification-before-completion`**.

### 1.2 Bỏ mã nội bộ khỏi giao diện

Trên trang công khai không được còn các chữ sau: `BR-PRO`, `ConsentEvent`, `MOD-`, `(T-0`, `Lightbox`, `CONSENT-SAMPLE`.

Thay bằng câu nói thường. Ví dụ:
- "Chỉ đăng ảnh khi phụ huynh đã đồng ý."
- "Xác nhận khoản phí"
- "Trải nghiệm thử"

Phạm vi gồm **cả** `PreviewView.tsx`, `PaymentPreviewView.tsx` và `HomeMotivation.tsx`, nếu chữ đó hiển thị ra trang. Comment trong code thì giữ.

Cách kiểm: script Playwright mở 23 route công khai và đọc `document.body.innerText`. Không được có chữ nào khớp `/BR-PRO|ConsentEvent|MOD-\d|\(T-\d|CONSENT-SAMPLE|Lightbox/`.

### 1.3 Trung thực dữ liệu (AGENTS.md)

- Không thêm số liệu, cam kết, thời gian phản hồi, quy định hay bằng cấp nào chưa có trong code hoặc chưa được owner xác nhận.
- Cần một câu chưa có nguồn thì nhắn Claude. Claude hỏi owner và ghi vào `DECISION_LOG`.
- Trích dẫn cảm nhận (`testimonials.ts`) phải **giữ nguyên văn tiếng Việt** ở cả bản EN, render với `lang="vi"`. Không dịch. Không đưa vào SCOPE i18n.

### 1.4 Tái dùng, không làm lại

| Cần | Dùng cái có sẵn |
|---|---|
| Huy hiệu hình thức, màu hình thức, ảnh minh họa ngày/tối | `formats/FormatKit.tsx` (`FormatBadge`, `TONE_CLASS`, `FormatIllustration`) và `classFormats.ts` (`getFormatGuide`, `FACT_LABELS`) |
| Các buổi học, lịch tuần, thêm vào lịch | `calendar/calendarModel.ts` (`expandEvents`, `recurrenceText`, `todayInVietnam`, `DAY_NAMES`, `dayMonth`), `calendar/calendarExport.ts` (`googleCalendarUrl`, `buildIcs`) |
| Giá, giá mỗi buổi, "từ … /buổi" | `tuition/tuitionModel.ts` (`formatVnd`, `perLesson`, `fromPerLesson`, `CYCLE_LABEL`) |
| Hành trình tuyển sinh | `admissions/admissionJourney.ts` (`JOURNEY_STEPS`, `ACTOR_LABEL`) và `JourneyOverview.tsx` |
| Ảnh lớp thật, lọc ảnh, xem ảnh lớn | `shared/components/marketing/ClassGallery.tsx` và `galleryData.ts` |
| Cảm nhận thật | `testimonials.ts` (`TESTIMONIALS`, `getPublishableTestimonials`) |
| Mục lục bài dài | `blog/ArticleToc.tsx` (từ T-075) và `tableOfContents` |
| Tìm FAQ không phân biệt dấu | `faq/faqModel.ts` (`searchFaqs`, `foldVi`), do Claude làm, đã có test |
| Ảnh minh họa | `public/illustrations/storybook/*`. Có 6 ảnh cutout chưa dùng: `teacher-encouraging`, `student-thinking`, `student-proud`, `mimi-surprised`, `study-kit`, `reward-medal` |

**Ảnh mới đang làm (T-083, `docs/UX-UI/ILLUSTRATION_BATCH_2_SPEC.md`):** ảnh 3 chương trình C2–C4 (dùng cho T-080), 4 cutout cho form tuyển sinh C6–C9 (T-081), `mimi-searching` C10 và `teacher-phone` C11 (T-078), ảnh thực tế `photo/online-study-setup.webp` R3 (T-081 placement-test). Nếu ảnh chưa có khi bạn tới task đó: dùng tạm ảnh storybook hiện có, đặt đường dẫn trong **một hằng duy nhất** để sau này chỉ cần đổi một dòng, và ghi việc này vào tin `done`.

Không thêm dependency. Không dùng Tailwind. Mỗi file mới dưới khoảng 250 dòng.

### 1.5 Nghiệm thu chung, áp dụng cho từng task

1. `npm test`, `npx tsc --noEmit -p .` và `npx eslint src` đều sạch. Riêng test tài sản của T-076 được phép đỏ cho tới khi Codex nộp.
2. Playwright chạy 4 cấu hình: 1440 sáng vi, 1024 sáng vi, 390 tối en, 1440 tối vi. Ở cả 4: axe 0 lỗi, tràn ngang 0, 0 lỗi console.
3. Bản EN không còn chữ tiếng Việt, trừ tên riêng và trích dẫn nguyên văn.
4. Ảnh chụp lưu ở `E:\AI\Workspace\pw-tools\shots\T-0xx\`. Script đặt tên `pw-tools/t0xx.mjs`.
5. Thêm các file UI mới vào SCOPE của `i18n.test.ts`. Khóa EN mới đặt vào khối `// T-0xx UI` riêng của từng task, ở cuối `homepageSubpages.ts`. Trước khi thêm, grep để tránh khóa trùng (lỗi TS1117).

---

## T-077 — Trang chi tiết lớp `/classes/[classSlug]`

**Chế độ:** Persuade. Phụ huynh vào trang này để quyết định có đăng ký lớp hay không.

**Nghiên cứu:**
- NN/g, [University Websites](https://www.nngroup.com/reports/university/): người đang cân nhắc tìm ngay lịch, chi phí và người dạy. Thiếu một trong ba thì họ rời trang.
- NN/g "State the price" (đã dùng ở T-074, xem `TUITION_PAGE_SPEC.md` §1): Giá phải nằm cạnh nút đăng ký.
- GOV.UK, [Step by step](https://design-system.service.gov.uk/patterns/step-by-step-navigation/): cho biết bước tiếp theo sau khi bấm Đăng ký.

**Bố cục (≥1024px):** hai cột, cột chính 1fr, cột phải 340px dính khi cuộn (sticky).

1. **Breadcrumb:** giữ nguyên.
2. **Hero:**
   - Bên trái: `FormatBadge`, pill chương trình, `SampleDataBadge`, H1 tên lớp, `teacherNote` làm câu mô tả.
   - Bên phải: `FormatIllustration` của hình thức lớp, rộng 360px.
   - Trên mobile, ảnh nằm dưới chữ, cao tối đa 200px.
3. **Dải 4 thông tin chính** (lưới 4 ô; từ 640px trở xuống thì 2 ô mỗi hàng). Mỗi ô có icon lucide 18px, nhãn nhỏ và giá trị lớn:
   - **Lịch:** `recurrenceText(cls)` kèm giờ của buổi đầu, ví dụ "Hằng tuần vào Thứ 3, Thứ 5 · 8:00 – 9:30".
   - **Khai giảng:** `startsOn` định dạng thành "Thứ 3, 19/01/2027". Nếu `startsOn` không có thì dùng `startDate`.
   - **Hình thức:** `getFormatGuide(format).facts.where`.
   - **Sĩ số:** dùng `<meter min=0 max={seatsTotal} value={seatsTaken}>` (đặt `aria-label`), kèm chữ "Còn {n} chỗ" (n = total − taken). Nếu `status === "almost_full"` thì chữ dùng màu warning token. Không đếm ngược, không tạo cảm giác hối thúc.
4. **"Các buổi học sắp tới"**
   - Lấy 6 buổi đầu tiên từ `expandEvents([cls], startsOn, addDays(startsOn, 28))`, chỉ giữ sự kiện loại `session`.
   - Hiện dạng danh sách ngày: chip ngày gồm thứ viết tắt và ngày/tháng, rồi giờ.
   - Dòng dưới cùng: "Thêm cả lịch học vào: [Google Calendar] [Tải tệp .ics]".
   - **Tách** phần nút thêm vào lịch ra khỏi `EventDialog.tsx` thành `calendar/AddToCalendar.tsx`, dùng chung cho cả hai nơi. `EventDialog` phải hoạt động y như cũ.
   - Lớp 1–1 (không có `sessions`): hiện "Lịch linh hoạt, cô Thư xếp theo lịch của học viên". Không có nút thêm vào lịch.
5. **"Lớp học diễn ra thế nào"**:
   - Lấy từ `getFormatGuide(format)`: `tagline`, 4 `facts` (đi kèm `FACT_LABELS`) và `goodFor` dạng checklist.
   - Có link "So sánh với hình thức khác" tới `/classes#{anchor}`.
6. **"Chương trình học"**:
   - Lấy 3 unit đầu trong `sampleUnits` của chương trình (`PROGRAMS` trong `mock.ts`).
   - Hiện dạng lộ trình đánh số dọc: số tròn, tên unit, mục tiêu.
   - Có link "Xem cả lộ trình {program}".
7. **Cột phải, sticky (thẻ học phí):**
   - Giá lớn `formatVnd(feeVnd)` / `t(CYCLE_LABEL[cycle])`, nhãn "mẫu".
   - Dòng phụ: "≈ {perLesson} / buổi".
   - `includes` dạng checklist.
   - Nút chính "Đăng ký lớp này" → `/admissions/enroll?classId={cls.id}` (href hiện có).
   - Nút phụ "Đặt lịch học thử trước".
   - Dòng nhỏ: "Chỉ đóng học phí sau khi cô Thư duyệt hồ sơ" (câu đã có ở T-074).
8. **"Lớp khác cùng chương trình":**
   - Các lớp khác cùng `programSlug`, tối đa 3.
   - Thẻ nhỏ gồm `FormatBadge`, tên lớp, lịch và link.
9. **Mobile (<1024px):**
   - Thẻ học phí nằm ngay sau dải 4 thông tin.
   - Thêm **thanh dính đáy** cao 64px, gồm giá ngắn và nút "Đăng ký lớp này". Thanh chỉ hiện khi nút trong thẻ học phí đã cuộn khỏi màn hình (dùng `IntersectionObserver`).
   - Thanh có `padding-bottom: env(safe-area-inset-bottom)`.
   - Thanh không được che footer: thêm `padding-bottom` cho `main` khi thanh đang hiện.

**Allowed files:**
- Viết lại `src/app/(homepage)/classes/[classSlug]/page.tsx`. Page chỉ tìm lớp, gắn metadata rồi render `ClassDetailView`.
- File mới: `src/sites/homepage/classDetail/{ClassDetailView.tsx, ClassDetail.module.css, …}`, `src/sites/homepage/calendar/AddToCalendar.tsx`.
- Sửa: `calendar/EventDialog.tsx` (chỉ để dùng `AddToCalendar`).

**Nghiệm thu:**
1. Trang `/classes/kids-starter-a`:
   - Dải thông tin có "Còn 8 chỗ" và một `meter`.
   - Có đúng 6 buổi, buổi đầu là 19/01/2027.
   - Link Google Calendar mở `calendar.google.com/calendar/render?action=TEMPLATE…`.
   - Tải `.ics` được, nội dung bắt đầu bằng `BEGIN:VCALENDAR`.
2. Trang `/classes/coaching-1on1-flex` không có danh sách buổi và không có nút thêm vào lịch.
3. Ở 390px, thanh dính chỉ xuất hiện sau khi cuộn qua thẻ học phí, và không che nội dung cuối trang.
4. Mở `EventDialog` ở `/classes/schedule` vẫn có đủ 2 nút thêm vào lịch, hoạt động như trước.

---

## T-078 — `/faq` thành trung tâm trợ giúp, và `/contact`

### A. `/faq`

**Chế độ:** Read.

**Nghiên cứu:**
- NN/g, [FAQs Still Deliver Great Value](https://www.nngroup.com/articles/faqs-deliver-value/): FAQ dùng đúng từ của người dùng thì người đọc tìm thấy câu trả lời. Đây vẫn là mẫu quen thuộc, tốt.
- NN/g, [Accordions on Desktop](https://www.nngroup.com/articles/accordions-on-desktop/): accordion hợp với FAQ, nhưng không được giấu câu hỏi của nhóm khác sau tab.
- Google đã **ngừng hẳn FAQ rich results từ 2026-05-07** (trước đó, từ 08/2023, chỉ còn cho site chính phủ và y tế). Vì vậy **không thêm** schema `FAQPage`.

**Claude đã làm:**
- `FAQS` có **12 câu**, đủ 4 nhóm. Mỗi câu có thể có `links`, và test kiểm mọi link đều trỏ tới trang có thật.
- `faq/faqModel.ts` có `searchFaqs(items, query, t)` và `foldVi`. Đã có test.
- Khóa EN nằm ở khối `// T-078` của `homepageSubpages.ts`.

**Bố cục:**
1. **Header:**
   - H1 "Câu hỏi thường gặp".
   - Mô tả: "{12} câu trả lời về tuyển sinh, học tập, học phí và phụ huynh."
   - Ô tìm kiếm lớn, `type="search"`, `<label>` "Tìm câu hỏi", placeholder "Ví dụ: học phí, học thử, online".
   - Ảnh `student-thinking.webp` đặt bên phải, cao tối đa 200px, `alt=""`. Trên mobile thì ẩn.
2. **Chip nhóm** (nút bật/tắt `aria-pressed`, không dùng tabs):
   - "Tất cả (12)", "Tuyển sinh (4)", "Học tập (4)", "Học phí (2)", "Phụ huynh (2)". Số đếm tính từ dữ liệu, không ghi cứng.
   - Lọc theo nhóm và tìm kiếm kết hợp với nhau.
3. **Danh sách:**
   - Khi "Tất cả" và không tìm kiếm: gom theo nhóm, mỗi nhóm có một H2.
   - Khi đang lọc hoặc tìm: một danh sách phẳng.
   - Mỗi câu là một `<details id={f.id}>` với `<summary>` là câu hỏi. Nội dung gồm câu trả lời và các `links` dạng "→ {label}".
   - URL có `#faq-7` thì tự mở và cuộn tới câu đó.
   - Mỗi câu có nút nhỏ "Sao chép liên kết" (icon `Link`, `aria-label` "Sao chép liên kết tới câu hỏi này").
4. **Vùng live** (`aria-live="polite"`): "Tìm thấy {n} câu hỏi" hoặc "Không tìm thấy câu hỏi phù hợp".
   - Khi không có kết quả: hiện `EmptyState` với 2 nút, "Hỏi cô qua Zalo" (`CONTACT_INFO.zaloUrl`) và "Gửi câu hỏi" (`/contact`).
5. **Thẻ cuối trang** "Chưa thấy câu trả lời?": gọi điện (`phoneHref`), Zalo, và link tới `/contact`.
6. **Bản EN:** tìm kiếm chạy trên chữ đã dịch, bằng cách truyền `t` vào `searchFaqs`.

### B. `/contact`

**Chế độ:** Persuade, nhẹ.

**Nghiên cứu:** NN/g, ['Contact Us' Page Guidelines](https://www.nngroup.com/articles/contact-us-pages/)
- Không giấu số điện thoại.
- Đưa ra nhiều kênh, và cho biết dùng kênh nào khi nào.
- Không chặn người dùng bằng form.

**Bố cục:**
1. **Header:** giữ nguyên, bỏ "Không tạo tài khoản LMS tự động" khỏi câu mô tả. Câu này dời xuống cuối form, thành chữ nhỏ.
2. **Ba thẻ kênh liên hệ lớn**, đặt **trên** form. Mỗi thẻ là một link, cả thẻ đều bấm được, vùng chạm cao ít nhất 64px:
   - **Gọi điện:** "0898.548.633". Dòng phụ: giờ làm việc `CONTACT_INFO.workingHours`.
   - **Zalo:** "Nhắn tin qua Zalo". Dòng phụ: "Gửi ảnh bài tập hoặc câu hỏi".
   - **Facebook:** "English with Ms. Thu". Dòng phụ: "Xem hoạt động lớp".
   - **Không ghi thời gian phản hồi**, vì owner chưa xác nhận.
3. **Form:** giữ `AdmissionWizard`, đặt trong cột chính.
4. **Cột phải:**
   - Thẻ "Sau khi bạn gửi": 3 bước lấy từ `JOURNEY_STEPS`, gồm bước `tu-van` và 2 bước kế tiếp, mỗi bước có `ACTOR_LABEL`. Theo GOV.UK [Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/), phần "what happens next".
   - Thẻ "Địa chỉ lớp học": `CONTACT_INFO.address`.
   - **Không nhúng bản đồ**, vì chưa có địa chỉ chính xác (đang chờ owner).
   - Thẻ "Câu hỏi hay gặp": 3 câu `faq-12`, `faq-6`, `faq-11` dạng link tới `/faq#…`.

**Allowed files:**
- Viết lại `FaqView.tsx` và `ContactView.tsx`.
- File mới trong `src/sites/homepage/faq/` (UI và CSS), `src/sites/homepage/contact/`.
- Không sửa `faqModel.ts`, test của nó, và `mock.ts`.
- `src/sites/homepage/classFormats.ts`: được sửa đúng 3 dòng `parents:` (53, 76, 100), đổi "Parent Mode" thành "chế độ Phụ huynh". Sửa key EN tương ứng trong `homepageSubpages.ts`. Bổ sung 2026-12-10, theo review T-077.

**Nghiệm thu:**
1. Gõ "hoc phi" (không dấu) thì thấy câu "Khi nào phải đóng học phí?" và "Học phí được thu theo chu kỳ nào…". Vùng live báo đúng số câu.
2. Gõ "zzz" thì hiện EmptyState có 2 nút.
3. Mở `/faq#faq-7` thì câu đó tự mở, và tiêu đề không bị header che.
4. Ở chế độ "Tất cả" và không tìm kiếm, cả 12 câu đều có trong DOM, không câu nào bị giấu sau tab.
5. Ở `/contact` 390px, 3 thẻ kênh nằm trên form, mỗi thẻ cao ít nhất 64px.

---

## T-079 — `/gallery` và `/achievements`: dùng dữ liệu thật

### A. `/gallery`

**Chế độ:** Experience. Ảnh là nội dung chính.

**Nghiên cứu:** NN/g, [Overuse of Overlays](https://www.nngroup.com/articles/overuse-of-overlays/)
- Lớp phủ xem ảnh chỉ dùng cho ảnh, phải nằm ngay tầm mắt.
- Phải đóng được bằng Esc.
- Phải có nút trước/sau.

`ClassGallery` đã làm đúng các điều này.

**Việc cần làm:**
1. **Bỏ `GALLERY_ITEMS` mock khỏi trang.** Trang dùng `ClassGallery`. Ảnh thật (D-52) gồm 4 ảnh, lọc được, xem được ảnh lớn và video.
2. **Header:**
   - H1 "Hình ảnh lớp học".
   - Mô tả: "Khoảnh khắc trong giờ học của cô Thư và các bạn. Ảnh chỉ được đăng khi phụ huynh đã đồng ý."
   - Bỏ "(Có đồng ý công bố)" khỏi H1.
3. **Thêm prop vào `ClassGallery`:** `variant?: "section" | "page"`, mặc định `"section"`. Trang chủ và landing **không được đổi gì**.
   - Ở `"page"`: lưới 3 cột (≥1024), 2 cột (≥640), 1 cột (<640).
   - Ảnh đầu tiên chiếm 2 cột và 2 hàng (bố cục mosaic). Ảnh giữ tỉ lệ gốc, dùng `object-fit: cover` trong ô.
   - H2 bên trong component đổi thành `aria-labelledby` trỏ vào H1 của trang. Có thể thêm prop `headingLevel`.
4. **Cuối trang:** thẻ "Muốn xem lớp học thật?" với nút "Đăng ký học thử".

### B. `/achievements`

**Chế độ:** Persuade.

**Nghiên cứu:**
- NN/g, [Social Proof in the User Experience](https://www.nngroup.com/articles/social-proof-ux/): lời thật, cụ thể, có bối cảnh thì đáng tin hơn con số chung chung. Bằng chứng giả làm mất niềm tin của cả trang.

**Quyết định của Claude (ghi D-55):**
- Gỡ 3 thẻ thành tích mẫu có số bịa khỏi trang.
- Thay bằng cảm nhận thật đã được đồng ý (D-51) và một khung "đang chờ thành tích thật".
- Owner gửi thành tích thật (có đồng ý) thì mới đăng.

**Bố cục:**
1. **Header:**
   - H1 "Thành tích & cảm nhận".
   - Mô tả: "Lời của học viên và phụ huynh gửi cô Thư, đăng nguyên văn và đã ẩn tên."
2. **Thẻ nổi bật:**
   - Lấy testimonial đầu tiên có `pull`. Chữ lớn (`--text-2xl` hoặc token tương đương), font serif nếu brand có, nếu không thì dùng font chính.
   - Dòng phụ: `who` · `context`.
   - Bên cạnh là `student-proud.webp`, `alt=""`.
3. **Lưới các cảm nhận còn lại:**
   - Dạng masonry bằng CSS `columns`, không dùng JS.
   - Mỗi thẻ gồm `quote` (`lang="vi"`), `who` và `context`.
   - Lọc nhanh bằng chip: "Tất cả", "Học viên", "Phụ huynh", theo `who`.
4. **Khung "Thành tích học viên":**
   - Một khung viền đứt với `reward-medal.webp`.
   - Chữ: "Cô Thư đang tổng hợp thành tích của học viên. Thành tích chỉ được đăng khi học viên và phụ huynh đồng ý."
   - Không có số liệu.
5. **CTA:** "Đăng ký học thử".

**Allowed files:**
- Viết lại `GalleryView.tsx` và `AchievementsView.tsx`.
- Sửa `ClassGallery.tsx` (chỉ thêm `variant`/`headingLevel`) và CSS module của nó.
- File mới trong `src/sites/homepage/proof/`.
- Không sửa `testimonials.ts`, `galleryData.ts`, `mock.ts`.

**Nghiệm thu:**
1. `/gallery` có 4 ảnh thật (từ `/gallery/*.webp`), không có linh vật, không có chữ "(Mẫu)".
2. Trang chủ và landing: phần thư viện ảnh trông giống hệt trước khi sửa. So ảnh chụp trước và sau.
3. `/achievements` không còn "95%", "M.A (mẫu)", "CONSENT-SAMPLE".
4. Mọi trích dẫn có `lang="vi"` và khớp nguyên văn `TESTIMONIALS`. Kiểm bằng test DOM trong Playwright.
5. Lọc "Phụ huynh" chỉ còn các thẻ có `who === "Lời phụ huynh"`.

---

## T-080 — `/programs` và `/programs/[program]`

> **Đã thay thế (2026-12-10):** làm theo `docs/UX-UI/PROGRAMS_SPEC.md`. Phần dưới chỉ giữ để tham chiếu; chỗ nào khác nhau thì PROGRAMS_SPEC thắng.

**Chế độ:** Persuade.

**Nghiên cứu:**
- NN/g, [University Websites](https://www.nngroup.com/reports/university/): câu hỏi đầu tiên là "chương trình nào hợp với tôi hoặc con tôi". Bộ chọn theo độ tuổi hoặc lớp trả lời câu này nhanh hơn một bảng so sánh.
- Baymard, [comparison tools](https://baymard.com/): giữ bảng so sánh, nhưng để ở dưới.

### A. `/programs`

1. **Bộ chọn "Con bạn đang học…"** (nhóm nút `aria-pressed`):
   - "Mẫu giáo – Lớp 5" → kids.
   - "Lớp 6 – 9" → secondary.
   - "Lớp 10 trở lên / người đi làm" → ielts.
   - Chọn một nút thì thẻ chương trình tương ứng được làm nổi (viền accent, `aria-current="true"`), trang cuộn tới thẻ đó, và hiện một dòng "Gợi ý: {tên chương trình}".
   - Không chọn gì thì 3 thẻ bằng nhau.
   - Ánh xạ này dựa trên `ageRange` đang có. **Nhóm "Mẫu giáo" phải hỏi Claude trước**, vì `ageRange` của kids là "6 – 11 tuổi". Nếu không chắc thì dùng "Tiểu học (6 – 11 tuổi)".
2. **Mỗi thẻ chương trình:**
   - Ảnh storybook ở đầu thẻ: kids → `formats/offline-day.webp`, secondary → `student-thinking.webp`, ielts → `teacher-encouraging.webp`, kèm bản tối nếu có.
   - Pill độ tuổi, tên chương trình, `summary`.
   - Thêm 2 dòng dữ liệu:
     - "Từ {fromPerLesson} / buổi (mẫu)";
     - "{n} lớp đang mở" (đếm `CLASSES` có `programSlug` này).
   - Nút "Xem chương trình".
3. **Bảng so sánh:** giữ nguyên, đổi tiêu đề thành "So sánh 3 chương trình", và đặt trong `<details>` mở sẵn trên màn rộng.

### B. `/programs/[program]`

1. **Hero:** bỏ Card hồng bao quanh. H1 và `summary` ở bên trái, ảnh chương trình ở bên phải. Nút "Tư vấn lộ trình này" giữ nguyên.
2. **"Lộ trình học":**
   - `sampleUnits` hiện dạng **đường đi đánh số dọc**: chấm tròn có số, nối với nhau bằng một đường mảnh. Mỗi chấm có tên unit (giữ tiếng Anh) và mục tiêu.
   - Không có hiệu ứng khi cuộn.
3. **"Học phí":** mỗi hình thức một dòng, gồm `FormatBadge`, `formatVnd(feeVnd)` / chu kỳ (mẫu) và "≈ … / buổi". Link "Xem chi tiết học phí" → `/tuition?p={slug}`.
4. **Lớp đang mở:** giữ nguyên phần hiện có (tabs và thẻ lớp). Thẻ lớp thêm `FormatBadge` thay cho pill chữ.
5. **"Câu hỏi thường gặp":** 3 câu `faq-6`, `faq-7`, `faq-11` dạng `<details>`, cộng link "Xem tất cả câu hỏi".

**Allowed files:**
- Viết lại `ProgramsView.tsx` và `ProgramDetailView.tsx`.
- File mới trong `src/sites/homepage/programs/`.
- Không sửa `mock.ts`.

**Nghiệm thu:**
1. Bấm "Lớp 6 – 9" thì thẻ THCS có `aria-current="true"` và nằm trong viewport.
2. Mỗi thẻ hiện "Từ … / buổi" khớp với `fromPerLesson` của chương trình đó, và "{n} lớp đang mở" khớp số đếm.
3. `/programs/kids` có lộ trình dạng `<ol>` gồm 3 mục, và một bảng học phí 2 dòng (Offline, Online).

---

## T-081 — Khuôn chung cho 4 trang form tuyển sinh

**Trang:** `/admissions/consultation`, `/admissions/trial`, `/admissions/placement-test`, `/admissions/enroll`.

**Chế độ:** Operate. Việc của người dùng là điền xong form.

**Nghiên cứu:**
- GOV.UK, [Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/): trước khi điền, cho biết cần gì và mất bao lâu.
- GOV.UK, [Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/): sau khi gửi, nói "what happens next".
- GOV.UK, [Step by step](https://design-system.service.gov.uk/patterns/step-by-step-navigation/): cho biết đang ở đâu trong cả quá trình.

**Khuôn `AdmissionFormPage`** (component mới, cả 4 page dùng chung):

1. **Thanh vị trí:** "Bước {n} / 7 trong hành trình ghi danh", kèm link "Xem cả hành trình" → `/admissions`.
   - `n` lấy theo `JOURNEY_STEPS`:

     | Trang | Bước | Ghi chú |
     |---|---|---|
     | consultation | 1 `tu-van` | |
     | placement-test | 2 `danh-gia` | |
     | enroll | 3 `ghi-danh` | |
     | trial | không gắn bước | Học thử thuộc bước tư vấn. Hỏi Claude nếu cần |

   - Dùng lại `JourneyOverview` ở dạng thu gọn nếu nó có kiểu hiển thị phù hợp. Nếu không có thì chỉ dùng một dòng chữ.
2. **Header:** eyebrow, H1, câu mô tả. Giữ chữ hiện có, chỉ dọn mã nội bộ nếu có.
3. **Hai cột (≥1024):**
   - **Cột chính:** form hiện có (`AdmissionForm` với `mode` tương ứng). **Không sửa logic form.**
   - **Cột phải** có 3 thẻ:
     - **"Bạn cần chuẩn bị":** danh sách ngắn, **chỉ dùng thông tin đã có**: họ tên và số điện thoại người liên hệ; thông tin học viên; khung giờ thuận tiện. Riêng placement-test thêm các mục từ bài viết IELTS: thiết bị ổn định nếu kiểm tra online, tai nghe.
     - **"Sau khi gửi":** 2–3 bước tiếp theo trong `JOURNEY_STEPS`, có người thực hiện (gia đình hoặc cô Thư).
     - **"Cần hỏi nhanh?":** gọi điện, Zalo.
   - Trên mobile, cột phải nằm **dưới** form. Riêng thẻ "Bạn cần chuẩn bị" nằm **trên** form, dạng `<details>` đóng sẵn.
4. **Màn hình gửi thành công** (trong `AdmissionWizard`, phần `done`): thêm khối "Tiếp theo" liệt kê đúng các bước ở thẻ "Sau khi gửi". Đây là thay đổi UI duy nhất được phép trong `AdmissionWizard.tsx`, truyền vào qua prop `nextSteps?: ReactNode`.

**Allowed files:**
- 4 file `page.tsx`, `EnrollView.tsx`.
- File mới: `src/sites/homepage/admissions/AdmissionFormPage.tsx` và CSS.
- `AdmissionWizard.tsx`: chỉ thêm prop `nextSteps`.
- Không sửa `admissionSchema.ts`, `admissionJourney.ts`.

**Nghiệm thu:**
1. Cả 4 trang có thanh vị trí, trừ trial nếu Claude xác nhận không gắn bước. Có 3 thẻ ở cột phải. Form vẫn gửi được. Test hiện có của `AdmissionWizard` đều xanh.
2. Gửi thử một phiếu hợp lệ trên consultation: màn hình thành công có khối "Tiếp theo" và mã phiếu.
3. Ở 390px, thứ tự là: thanh vị trí → H1 → `<details>` chuẩn bị → form → 2 thẻ còn lại.

---

## T-082 — `/legal/privacy`, `/legal/terms` và `/blog`

### A. Hai trang pháp lý

**Chế độ:** Read.

**Nghiên cứu:**
- NN/g, [Table of Contents](https://www.nngroup.com/articles/table-of-contents/): có mục lục cho trang có nhiều mục.
- GOV.UK: trang chính sách nói bằng lời thường, có ngày cập nhật rõ ràng.

**Giới hạn:** Anti **chỉ sửa trình bày, không sửa nội dung pháp lý.** Câu chữ của các điều khoản giữ nguyên. Ngoại lệ duy nhất là bỏ mã nội bộ:
- "Pháp lý · Luật 91/2025 (T-013)" → "Pháp lý".
- `ConsentEvent` → bỏ chữ trong ngoặc.

Nội dung chính thức chờ owner hoặc người có chuyên môn pháp lý duyệt (ghi D-56).

**Bố cục:**
1. Header gồm H1, `<time>` ngày cập nhật (giữ chữ "mẫu"), và một khung **"Tóm tắt"**.
   - Khung chỉ liệt kê lại tên các mục bằng lời thường, ví dụ "Thông tin dùng để làm gì", "Ảnh và thành tích của trẻ cần phụ huynh đồng ý", "Bạn có thể rút lại đồng ý".
   - Mỗi dòng phải bám đúng nội dung của mục tương ứng. Claude review từng dòng.
2. Hai cột, giống trang bài viết: dùng lại `ArticleToc` (ở đây luôn hiện, vì đủ 3 mục) và thân văn tối đa 68ch.
3. **Bỏ Card** bao quanh nội dung.
4. Cuối trang: "Câu hỏi về dữ liệu của bạn?" → `/contact`.
5. Hai trang dùng chung một component `LegalPage`, nhận vào danh sách `{ id, title, body: ReactNode }`.

### B. `/blog` (chỉ làm sau khi T-075 VERIFIED)

1. **Bài nổi bật:** bài mới nhất, chiếm cả chiều rộng.
   - Có ảnh `cover` nếu bài có. Nếu không có thì dùng ảnh `image` đầu tiên trong `body` đặt trên panel cutout.
   - Chuyên mục, H2 tiêu đề, excerpt, byline "Cô Minh Thư · {formatArticleDate} · {readTime}".
2. Các bài còn lại dùng `ArticleCard` (đã tách ở T-075), có ảnh thu nhỏ theo cùng quy tắc.
3. Chip chuyên mục thay cho Tabs, giống FAQ, để giữ một kiểu lọc chung cho cả site. Có số đếm bài trong mỗi chuyên mục.
4. Ngày hiển thị theo `formatArticleDate`.

**Allowed files:**
- `src/app/(homepage)/legal/{privacy,terms}/page.tsx`.
- File mới: `src/sites/homepage/legal/LegalPage.tsx` và CSS.
- `BlogListView.tsx`, `blog/ArticleCard` (nếu cần sửa).

**Nghiệm thu:**
1. Hai trang pháp lý có mục lục 3 link, không còn "(T-013)" hay `ConsentEvent`. Nội dung các điều khoản khớp nguyên văn bản cũ. Kiểm bằng cách so `innerText` của từng mục trước và sau.
2. `/blog` có một bài nổi bật (bài IELTS, 01/12/2026), 2 thẻ còn lại có ảnh, ngày hiển thị "1 tháng 12, 2026".

---

## 2. Những việc owner cần quyết (Claude ghi vào DECISION_LOG)

- **D-55:** thành tích thật của học viên, kèm đồng ý công bố. Đến khi có, trang chỉ hiện khung chờ.
- **D-56:** nội dung chính thức của Chính sách dữ liệu và Điều khoản, do owner hoặc người có chuyên môn pháp lý duyệt theo Luật 91/2025.
- **Đang mở, liên quan đợt này:**
  - D-54: học phí thật.
  - Địa chỉ chính xác để nhúng bản đồ.
  - Thời gian phản hồi tin nhắn mà cô Thư muốn cam kết.
