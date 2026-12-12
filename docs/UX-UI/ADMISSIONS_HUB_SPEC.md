# ADMISSIONS_HUB_SPEC: trang Tuyển sinh `/admissions` dạng hành trình từng bước (T-073)

Người làm UI: Anti (AGENT-02 UX + AGENT-05 Frontend). Reviewer: Claude.

Nội dung đã được viết sẵn, đối chiếu với quy trình thật và có test: `src/sites/homepage/admissions/admissionJourney.ts`. Đây là **nguồn chữ duy nhất** cho các bước. Không thêm lời hứa nào (thời gian phản hồi, giá, cam kết đầu ra). Nếu cần câu chữ mới, nhắn Claude.

## 0. Vấn đề của trang hiện tại

- 4 thẻ màu giống hệt nhau, đánh số 1–4. Đọc lên giống 4 lựa chọn ngang hàng, nhưng thực tế là các bước nối tiếp nhau và có bước được bỏ qua.
- Thiếu nửa sau của hành trình: cô duyệt → đóng học phí → nhận tài khoản → buổi học đầu. Đây chính là những câu phụ huynh hay hỏi nhất ("ghi danh xong thì sao?").
- Không cho biết ai làm bước nào (gia đình hay cô Thư).
- Banner hiện mã nội bộ "BR-ACC-002". Không được để mã yêu cầu trên trang công khai.

## 1. Nghiên cứu: các nguồn và điều lấy từ mỗi nguồn

| Nguồn | Điều lấy | Áp dụng |
|---|---|---|
| GOV.UK Design System, "Step by step navigation" (design-system.service.gov.uk/patterns/step-by-step-navigation) | Dùng cho hành trình có điểm đầu và điểm cuối, gồm nhiều trang con, cần làm theo thứ tự. Các bước nằm trên một đường dọc đánh số. Mỗi bước có thể mở ra để xem chi tiết. Bước tùy chọn ghi "và/hoặc". | Bố cục chính §3 |
| GDS blog, "Building a better GOV.UK step by step" (2018) | Trang step-by-step đạt điểm hài lòng cao hơn trang nội dung thường. Chỉ dùng để **điều hướng**, không viết hướng dẫn dài trong đó. | Mỗi bước tối đa 1 câu tóm tắt và 2 ý chi tiết, phần còn lại để ở trang con |
| USWDS, "Step indicator" (designsystem.digital.gov/components/step-indicator) | Nhãn bước ngắn. Hiện "bước X trên tổng Y". Đặt `aria-current` ở bước hiện tại. Có chữ ẩn ghi trạng thái. Dùng số trong vòng tròn để nhấn mạnh thứ tự. | Thanh tổng quan §2 |
| NN/g, "Wizards: definition and design recommendations" | Nhãn bước ngắn, mô tả rõ. Nút ghi đúng hành động, không ghi chung chung kiểu "Tiếp". | Mọi nút dùng `actions[].label` |
| NN/g, "Progress indicators" | Cho người dùng biết tổng số bước để họ tự ước lượng thời gian. | Tiêu đề hành trình ghi "7 bước", không ghi % |

Trang này là **trang điều hướng hành trình**, không phải wizard. Người xem có thể vào bất kỳ bước nào, nên không khóa bước nào cả. Các form nằm ở trang con và đã có `AdmissionWizard`.

## 2. Bố cục tổng

```text
┌ Đầu trang ───────────────────────────────────────────────────────────────┐
│ Tuyển sinh (eyebrow) · h1 "Cổng tuyển sinh & Ghi danh" · lead · SampleDataBadge │
│                                                                          │
│ 2 thẻ lối vào (JOURNEY_ENTRIES), đặt cạnh nhau:                          │
│ ┌ Chưa biết con hợp lớp nào? ──────┐ ┌ Đã chọn được lớp? ──────────────┐ │
│ │ Bắt đầu từ bước tư vấn…  [Bước 1 →]│ │ Đi thẳng tới bước ghi danh [Bước 3 →]│ │
│ └───────────────────────────────────┘ └─────────────────────────────────┘ │
├ Thanh tổng quan (≥768px: ngang; <768px: ẩn, vì đường dọc đã là tổng quan) ┤
│ ①Tư vấn ─ ②Học thử/Kiểm tra ─ ③Ghi danh ─ ④Cô duyệt ─ ⑤Học phí ─ ⑥Nhận tài khoản ─ ⑦Buổi học đầu │
│ Mỗi số là link neo tới bước bên dưới. Bước do cô Thư làm có vòng tròn nét đứt. │
├ Hành trình 7 bước (h2 "Hành trình ghi danh · 7 bước") ────────────────────┤
│ ● 1  Đặt lịch tư vấn                       [Gia đình thực hiện]          │
│ │    Tóm tắt…                                                            │
│ │    ▸ Chi tiết (2 ý)    [Đăng ký tư vấn]                                │
│ ● 2  Học thử hoặc kiểm tra đầu vào  (Có thể bỏ qua)                     │
│ │    …  [Đăng ký học thử] [Đặt lịch kiểm tra]                            │
│ ◌ 4  Cô Minh Thư duyệt và xếp lớp          [Cô Minh Thư thực hiện]       │
│ │    …                                                                   │
│ ★ 7  Bắt đầu buổi học đầu tiên  (điểm kết thúc, Mimi chào)               │
├ Câu hỏi thường gặp ngắn: 3 câu, mỗi câu link /faq ─────────────────────────┤
├ <ContactChannels /> (dùng lại từ T-068) ──────────────────────────────────┤
```

Bỏ `StatusBanner` BR-ACC-002. Nội dung của nó đã nằm ở bước 6 ("Tài khoản chỉ được cấp sau khi ghi danh…").

## 3. Đường hành trình (thành phần chính)

- HTML: `<ol class="journey">`. Mỗi `<li id={step.id}>` chứa `<h3>` = "Bước {n}: {title}". Số bước hiện trong vòng tròn 40px bên trái, nối với nhau bằng một đường dọc 2px.
- Mỗi người làm có kiểu riêng, và **không chỉ dựa vào màu**:
  - `family`: vòng tròn đặc, nền `text-brand-strong`, chữ trắng; chip "Gia đình thực hiện" có icon `Users`.
  - `teacher`: vòng tròn rỗng, viền 2px **nét đứt**; chip "Cô Minh Thư thực hiện" có icon `GraduationCap`.
- Đoạn đường dọc trước bước do cô Thư làm dùng nét đứt, để mắt đọc được "lúc này gia đình chờ".
- Bước tùy chọn (`optional`): thêm nhãn "Có thể bỏ qua" (pill muted). Khi mở chi tiết, hiện thêm câu `optional`.
- Chi tiết: `<details><summary>Chi tiết</summary><ul>…</ul></details>`. Dùng thẻ gốc để không cần JS và vẫn chạy được bằng bàn phím. Mặc định **mở** ở bước 1 và 3 (hai điểm vào), đóng ở các bước còn lại. Mũi tên xoay bằng CSS và tắt khi có `prefers-reduced-motion`.
- Nút: `actions[0]` là `ButtonLink` chính, `actions[1]` là nút phụ dạng viền. Bước không có action thì không hiện nút.
- Bước cuối (7) là điểm kết thúc: vòng tròn icon `Flag`, có `MascotFigure` Mimi nhỏ (≤ 96px) bên phải trên desktop. Không có đường nối phía dưới.
- Khi bấm "Bước 3 →" ở thẻ lối vào hoặc bấm số trên thanh tổng quan: cuộn mượt tới bước đó (`scroll-behavior: smooth`, tắt khi reduced motion), mở `<details>` của bước đó, chuyển focus vào `<h3>` (`tabIndex={-1}`). Bước đó được tô nền nhẹ 1,2 giây rồi tắt.
- Hiệu ứng xuất hiện: dùng `Reveal` có sẵn (`src/shared/motion`). Các bước hiện lần lượt, cách nhau 60ms. Đường dọc "vẽ" dần theo cuộn bằng `scaleY` CSS (`animation-timeline: view()` nếu trình duyệt hỗ trợ, nếu không thì hiện tĩnh). **Không** dùng GSAP cho phần này.

## 4. Thanh tổng quan (≥768px)

- `<nav aria-label="Các bước tuyển sinh">` chứa `<ol>` 7 mục. Mỗi mục là link neo `#{id}` gồm số và `short`.
- Theo dõi bước đang xem bằng `IntersectionObserver`. Bước đang hiện trên màn hình có `aria-current="step"` và được tô đậm. Các bước trước đó **không** hiện "đã xong", vì phụ huynh chỉ đang đọc, chưa làm.
- Thanh dính ở đầu (`position: sticky; top: header-height`) trong phạm vi khu hành trình.
- Ở 768–1023px có thể chật. Khi đó chỉ hiện số và hiện `short` qua `title`/tooltip. Phải không tràn ngang.

## 5. Câu hỏi thường gặp ngắn

Lấy 3 câu từ `FAQS` trong `src/sites/homepage/mock.ts`, dùng nguyên văn: "Tôi có thể tự đăng ký tài khoản học viên ngay trên web không?", "Làm sao để biết bé hoặc học viên phù hợp với lớp nào?", "Học phí được thu theo chu kỳ nào và thanh toán ra sao?". Hiển thị dạng `<details>`, cuối khu có link "Xem tất cả câu hỏi" tới `/faq`. **Không tự viết câu hỏi hay câu trả lời mới.**

## 6. Giao diện

- Chỉ dùng token của dự án. Không dùng gradient chữ, không glow, không emoji. Icon lấy từ lucide.
- Bỏ kiểu lưới 4 thẻ màu. Khu hành trình đặt trên nền trang, mỗi bước là một khối nhẹ (`bg-card`, viền hairline, bo 16). Màu chỉ xuất hiện ở vòng số, chip người làm và nút.
- Thẻ lối vào: 2 thẻ có nền tone (hồng / bạc hà), cao bằng nhau. Mỗi thẻ có icon lớn 32px (`Compass` / `ClipboardCheck`).
- Chiều ngang khu hành trình tối đa 880px, canh giữa. Desktop có Mimi ở bước cuối.
- Dark mode dùng semantic token, tự đổi theo. Kiểm tương phản chữ trên vòng số ≥ 4.5:1 ở cả hai theme.
- Mobile 390px: vòng số 32px, chip người làm xuống dòng dưới tiêu đề, nút rộng 100%.

## 7. i18n

- Mọi chữ lấy từ `admissionJourney.ts`, hiển thị qua `t()` hoặc `<T>`. Thêm khóa EN vào `src/shared/i18n/en/homepageSubpages.ts` trong khối `// T-073`. Thêm `admissions/admissionJourney.ts` và các file UI mới vào SCOPE của `i18n.test.ts`.
- "Bước {n}" ghép trong code dạng `${t("Bước")} ${n}`.

## 8. Skill Anti phải dùng (ghi kết quả từng skill vào tin `done`)

1. `impeccable`: chạy `context`, đọc `craft-floor.md` trước khi sửa UI. Trang ở chế độ **Persuade/Read**.
2. `better-layout`: nhịp khoảng cách, lưới 4px, bố cục đường dọc.
3. `apeks-ui-icon-motion-auto`: chọn icon lucide và motion có chủ đích, tôn trọng reduced motion.
4. `better-accessibility`: `details`/`summary`, focus khi nhảy bước, `aria-current`, tương phản.
5. `playwright` + `verification-before-completion`: lấy bằng chứng trước khi báo xong.

## 9. File được sửa (Allowed files)

- Sửa: `src/sites/homepage/AdmissionsHubView.tsx`.
- Mới: `src/sites/homepage/admissions/AdmissionJourney.tsx`, `admissions/JourneyOverview.tsx`, `admissions/Admissions.module.css`.
- Sửa: `src/shared/i18n/en/homepageSubpages.ts`, `src/shared/i18n/i18n.test.ts`.
- **Không sửa:** `admissions/admissionJourney.ts` và test của nó, `ContactChannels.*`, `mock.ts`, các trang con `/admissions/*`.
- Script Playwright: `E:\AI\Workspace\pw-tools\admissions.mjs`. Ảnh lưu ở `E:\AI\Workspace\pw-tools\shots\T-073\`.
- Không thêm dependency.

## 10. Tiêu chí nghiệm thu

1. Có đủ 7 bước đúng thứ tự, đúng chữ trong `admissionJourney.ts`. Bước 4 và 6 có kiểu "cô Minh Thư thực hiện" (vòng nét đứt + chip riêng).
2. Bấm "Bước 3 →": trang cuộn tới bước 3, `<details>` mở, focus ở `<h3>` của bước 3 (Playwright kiểm `document.activeElement`).
3. Thanh tổng quan: khi cuộn tới bước 5, mục 5 có `aria-current="step"`. Không tràn ngang ở 768, 1024, 1440.
4. Không còn chữ "BR-ACC-002" trên trang (Playwright kiểm `innerText`).
5. Tắt JS: vẫn đọc được 7 bước và mở được chi tiết.
6. axe 0 vi phạm, tràn ngang 0, 0 lỗi console ở 4 cấu hình: 1440 sáng vi, 1024 sáng vi, 390 tối en, 1440 tối vi.
7. `npm test`, `npx tsc --noEmit -p .`, `npx eslint src` đều sạch.

Tin `done` phải có lệnh đã chạy, kết quả thật, ảnh chụp từng cấu hình, và danh sách skill đã dùng cùng việc mỗi skill thay đổi.
