# SPEC S01 LANDING (`/welcome` · `R-S01-01`)

- **Task:** T-018 · **Nguồn chuẩn:** `INFORMATION_ARCHITECTURE.md` §5.1, §7, §8; `DESIGN_SYSTEM.md` (`tokens.json`); `Character_Bible.md` (`DRAFT`).
- **Quy tắc chung:**
  - Layout riêng `(landing)`, không dùng header cố định kiểu portal; luôn có link **"Bỏ qua tới nội dung"** ở đầu DOM và mốc heading `h1 → h2 → h3` đúng thứ tự.
  - Nội dung chữ kể chuyện trong tài liệu này là **bản nháp chờ duyệt D-34**. Không đưa thông tin cô Thư chưa xác minh (**D-31**).
  - Không scroll hijacking; HTML render từ máy chủ đọc được đầy đủ khi tắt JS hoặc bật `prefers-reduced-motion`.
- **Ngân sách hiệu năng đề xuất (đo ở T-011 / T-020):**
  - `LCP <= 2.5s`, `CLS <= 0.1`, `INP <= 200ms`.
  - `LS-01` Preloader tối đa `1.5s` (bỏ qua ngay nếu đã cache hoặc bật `reduced-motion`).
  - GSAP + ScrollTrigger chỉ dynamic-import trong `src/sites/landing/**` sau khi kiểm tra `reduced-motion = false`.

---

## Chi tiết 15 phần (`LS-01` → `LS-15`, mỗi phần đủ 8 mục)

### `LS-01` · Preloader (tùy chọn)
1. **Layout:** Lớp phủ toàn màn hình (`z-index: 50`), căn giữa logo/Mimi nhỏ và nút "Bỏ qua".
2. **Nội dung:** *(Bản nháp chờ D-34)* "Đang mở Thế giới Tiếng Anh của cô Minh Thư…" + nút "Bỏ qua".
3. **Component:** `LandingPreloader` (thuộc `src/sites/landing/`).
4. **Responsive:** Giống nhau từ `320px`–`1440px`, nút "Bỏ qua" luôn nằm trong vùng nhìn thấy.
5. **Nguồn dữ liệu:** `CMS-L` (cờ bật/tắt `visible`).
6. **Tương tác:** `INT-01` (bấm "Bỏ qua" hoặc `Escape` để đóng ngay).
7. **Chuyển động:** `MOT-01` (fade-out `250ms`; không hiện khi `prefers-reduced-motion` hoặc đã cache).
8. **AC:** Không chặn nội dung chính quá `1.5s`; tắt hoàn toàn khi `prefers-reduced-motion: reduce`.

### `LS-02` · Immersive Hero *(Bắt buộc ở đầu, không ẩn được)*
1. **Layout:** Hero 2 cột trên desktop (`12` cột, nội dung trái + sân khấu minh họa Mimi, bong bóng chào, 4 chip kỹ năng trang trí & mây/sao pastel phải) trên nền cảnh tràn viền (`mountain-desktop.svg` / `mountain-mobile.svg` qua `<picture>`, kèm lớp phủ giữ tương phản); 1 cột trên mobile. Thanh tiện ích gọn trên cùng có lối tắt rõ ràng.
2. **Nội dung:** *(Nháp chờ D-34)* Tiêu đề `h1`: **"MS. MINH THƯ — English Learning World"** *(tên concept "The Little English World" đang chờ duyệt ở **D-17**)*; mô tả ngắn 3 chương trình; 3 nút: **"Khám phá ngay"**, **"Vào trang chính"** (`/`), **"Đăng nhập"** (`/auth/login`, hoặc **"Vào lớp học"** nếu đã có phiên); kèm 3 chip chương trình dẫn tới `/programs/kids`, `/programs/secondary`, `/programs/ielts` và ghi chú bản nháp D-34/D-18.
3. **Component:** `LandingHero`, `QuickAccessBar`, `Button` (`tokens.json`), `mimi-celebration.svg` (`DRAFT` tới D-18), `mountain-desktop.svg` & `mountain-mobile.svg` (T-023).
4. **Responsive:** `320px–767px` xếp dọc (nút tối thiểu `44×44px`), `>= 1024px` 2 cột cân đối.
5. **Nguồn dữ liệu:** `CMS-L` (tiêu đề, mô tả, ảnh) + trạng thái phiên đăng nhập (đọc nhẹ để đổi CTA "Đăng nhập" → "Vào lớp học").
6. **Tương tác:** `INT-02` (mở `/` không qua lại Landing, mở `/auth/login`, hoặc cuộn tới `LS-03`).
7. **Chuyển động:** `MOT-02` (mây trôi tự dừng sau `<= 4.5s` hoặc có nút tạm dừng đạt WCAG 2.2.2; tắt hoàn toàn khi `reduced-motion`).
8. **AC:** Ngay màn hình đầu `1440×900` và `390×844` phải thấy đủ `h1`, nút **"Vào trang chính"** (`/`), nút **"Đăng nhập"** (`/auth/login`).

#### `LS-02` · Hero dạng slide theo sự kiện (Human Owner yêu cầu, 08/12/2026)

- **Cấu trúc:** `h1` cố định "MS. MINH THƯ — English Learning World" ở trên. Bên dưới là carousel, theo mẫu carousel của WAI-ARIA APG. Mỗi slide có:
  - nhãn nhỏ (eyebrow);
  - tiêu đề `h2` lớn, một cụm từ được gạch chân;
  - mô tả;
  - 1–2 nút;
  - Mimi kèm 4 chip trang trí;
  - tông màu riêng: `pink`, `mint`, `peach`, `sky` hoặc `lavender`.
- **Lối tắt cố định:** "Vào trang chính" và "Đăng nhập" luôn nằm trên thanh cố định ở đầu trang. Vì vậy AC màn hình đầu vẫn đạt dù đang hiện slide nào.
- **Lịch hiển thị:**
  - slide sự kiện hoặc ngày lễ có `startsOn`/`endsOn` (theo ngày Việt Nam, tính cả hai đầu);
  - trong khoảng ngày đó, slide lên **đầu tiên**;
  - hết khoảng ngày thì slide tự ẩn;
  - slide thường (không có ngày) luôn hiện, xếp sau.
- **Điều khiển:**
  - nút trước/sau;
  - chấm chọn slide, có thanh chạy thời gian;
  - nút "Tạm dừng trình chiếu" (WCAG 2.2.2);
  - vuốt trên màn hình cảm ứng.
- **Tự chạy:** chuyển slide sau 7 s. Dừng khi rê chuột hoặc focus vào carousel. Không tự chạy khi bật `prefers-reduced-motion`. Vùng slide dùng `aria-live="off"` khi đang tự chạy và `polite` khi dừng. Slide không hiện được đặt `inert`.
- **Xem trước một dịp lễ:** `/welcome?today=2027-02-06` (Tết), `?today=2026-12-08` (Giáng sinh), `?today=2026-11-20` (20/11).
- **Thêm hoặc đổi slide:** sửa mảng `HERO_SLIDES` trong `src/sites/landing/heroSlides.ts`, chép một slide `holiday` có sẵn rồi đổi `id`, ngày và nội dung. `npm test` (`heroSlides.test.ts`) kiểm:
  - `id` không trùng;
  - đủ cả hai ngày, và ngày bắt đầu không sau ngày kết thúc;
  - cụm gạch chân phải có trong tiêu đề;
  - tối đa 4 chip.
- **Hiện tại:** dữ liệu nằm trong code, nên mỗi lần đổi cần deploy. Khi có backend, chuyển sang CMS-L để cô Thư tự đổi trong Studio.
- **Nội dung mẫu chờ D-34:**
  - 3 slide thường: Thương hiệu, Học mà chơi, Tuyển sinh;
  - 4 slide lễ: 20/11, Giáng sinh, Tết 2027, Quốc tế Thiếu nhi 1/6.

### `LS-03` · Enter the English World
1. **Layout:** Khối chuyển tiếp 1 cột căn giữa trên nền `#FFF2F6`, bo tròn cổng vòm mềm.
2. **Nội dung:** *(Nháp chờ D-34)* Giới thiệu triết lý học vui, giảm áp lực cho học sinh, kết nối lớp học với tự học tại nhà.
3. **Component:** `WorldEntranceBanner`.
4. **Responsive:** Padding `24px` mobile, `64px` desktop; chiều rộng chữ tối đa `65ch`.
5. **Nguồn dữ liệu:** `CMS-L`.
6. **Tương tác:** Cuộn tự nhiên qua phần tiếp theo.
7. **Chuyển động:** `MOT-03` (reveal một lần khi vào viewport).
8. **AC:** Đọc được đầy đủ ở HTML server-render kể cả khi tắt JavaScript.

### `LS-04` · Meet Ms. Minh Thư
1. **Layout:** 2 cột: khung ảnh cô Thư bên trái + thẻ thông tin kinh nghiệm, phương pháp bên phải.
2. **Nội dung:** Chỉ hiển thị thông tin từ `TeacherProfile` **đã được xác minh** (chờ **D-31**; khi chưa xác minh chứng chỉ/ảnh thật thì chỉ hiển thị khung giới thiệu chung, không tự bịa bằng cấp hay số năm).
3. **Component:** `TeacherSpotlightCard` (dùng chung dữ liệu với S02 `/about`).
4. **Responsive:** Mobile xếp 1 cột (ảnh trên, chữ dưới); Desktop `5/7` cột.
5. **Nguồn dữ liệu:** `BIZ: TeacherProfile` (MOD-19).
6. **Tương tác:** Link xem chi tiết → `/about` (`R-S02-02`).
7. **Chuyển động:** `MOT-04` (trượt nhẹ một lần khi cuộn tới).
8. **AC:** Không hiển thị số liệu/chứng chỉ chưa xác minh D-31; cập nhật ở `/studio/cms/library` thì `LS-04` cập nhật theo.

### `LS-05` · Character Universe
1. **Layout:** Lưới 6 thẻ nhân vật (`3×2` trên desktop, `2×3` trên tablet, cuộn/lưới `2` cột trên mobile) trên nền `#FFFDFB`.
2. **Nội dung:** Giới thiệu 6 mascot (Mimi, Bobo, Pipi, Lulu, Fifi, Coco) gắn với 6 kỹ năng/vai trò; ghi rõ nhãn **"DRAFT"** tới khi có **D-18**.
3. **Component:** `MascotShowcaseGrid` + 6 SVG từ `public/characters/draft/`.
4. **Responsive:** `320px` 2 cột (khoảng cách `12px`), `>= 1024px` 3 hoặc 6 cột.
5. **Nguồn dữ liệu:** `CMS-L` + tài sản T-006 (`DRAFT`).
6. **Tương tác:** `INT-03` (click/Enter vào thẻ để xem mô tả vai trò học tập của nhân vật).
7. **Chuyển động:** `MOT-05` (xuất hiện tuần tự + hover nâng nhẹ).
8. **AC:** Cả 6 nhân vật có `alt` rõ ràng, không dùng hình mascot bản quyền bên ngoài, hiển thị nhãn `DRAFT` cho tới D-18.

### `LS-06` · Three Learning Worlds
1. **Layout:** 3 thẻ ngang trên desktop (`Peach` cho Thiếu nhi, `Lavender` cho THCS 6–9, `Sky Blue` cho IELTS), xếp dọc trên mobile.
2. **Nội dung:** Tóm tắt mục tiêu và độ tuổi của 3 chương trình; trên thẻ nền `Lavender` (`#DED5F4`) link dùng `Deep Berry` (`#8A2E52`) để đạt `5.76:1`.
3. **Component:** `ProgramWorldCard` (3 biến thể màu đạt WCAG AA).
4. **Responsive:** 1 cột mobile, 3 cột desktop `>= 1024px`.
5. **Nguồn dữ liệu:** `BIZ: Program` (MOD-05, chỉ đọc).
6. **Tương tác:** `INT-04` (bấm CTA từng thẻ để mở `/programs/[program]`, `R-S02-04`).
7. **Chuyển động:** `MOT-06` (hover nâng thẻ nhẹ `200ms`).
8. **AC:** Đủ 3 chương trình; mọi cặp chữ/nền đạt ≥ `4.5:1` (đặc biệt link trên Lavender dùng `#8A2E52`).

### `LS-07` · Four-Skill Adventure
1. **Layout:** Khu vực tab 4 kỹ năng (Listening · Speaking · Reading · Writing) kèm khung minh họa mascot phụ trách (Bobo, Pipi, Lulu, Fifi).
2. **Nội dung:** *(Nháp chờ D-34)* Mô tả cách luyện từng kỹ năng trên lớp và tại nhà.
3. **Component:** `SkillTabsShowcase` (ARIA `tablist` / `tabpanel`).
4. **Responsive:** Mobile dùng hàng nút cuộn ngang hoặc 2×2; Desktop tab trái + nội dung phải.
5. **Nguồn dữ liệu:** `CMS-L`.
6. **Tương tác:** `INT-05` (chuyển tab bằng chuột hoặc phím mũi tên).
7. **Chuyển động:** `MOT-07` (chuyển nội dung mượt `250ms`).
8. **AC:** Điều khiển 100% bằng bàn phím; không dùng emoji thay cho icon Lucide.

### `LS-08` · Interactive Playground
1. **Layout:** Khung mini game tương tác mẫu đặt giữa trang (nền `#F9DCE7`, viền `#947489`).
2. **Nội dung:** *(Dữ liệu giả)* 1–2 câu hỏi mẫu (chọn hình/từ vựng với Coco/Mimi) giúp phụ huynh và học sinh trải nghiệm cảm giác học.
3. **Component:** `LandingMiniPlayground` (dùng chung logic hiển thị thẻ với `MOD-09` nhưng chạy cục bộ với dữ liệu giả).
4. **Responsive:** Vừa khít trong `320px` không tràn ngang; nút đáp án cao tối thiểu `48px`.
5. **Nguồn dữ liệu:** `CMS-L` (dữ liệu giả tĩnh).
6. **Tương tác:** `INT-06` (chọn đáp án, xem phản hồi đúng/sai, chơi lại bằng chuột hoặc bàn phím).
7. **Chuyển động:** `MOT-08` (nảy nhẹ khi chọn đúng).
8. **AC:** Chơi được hoàn toàn bằng bàn phím (`Tab`/`Enter`/`Space`), dùng dữ liệu giả, **không thu thập hay gửi dữ liệu cá nhân**.

### `LS-09` · Learning Adventure Map
1. **Layout:** Bàn cờ phiêu lưu: con đường uốn lượn với các viên đá bước chân, qua 4 hòn đảo chặng (Làm quen → Thực hành → Củng cố → Hoàn thành Unit). Mỗi đảo có icon, màu riêng (hồng, mint, sky, lavender) và số chặng. Mimi (dùng pose khác nhau theo chặng) đứng trên đảo được chọn và lướt sang đảo mới. Đoạn đường đã đi được tô hồng như thanh tiến độ. Chi tiết hiện dưới dạng bong bóng thoại của Mimi kèm chip phần thưởng.
2. **Nội dung:** *(Nháp chờ D-34)* Minh họa hành trình học theo Unit và cách nhận sao khích lệ (không phạt streak).
3. **Component:** `UnitPathSection` (`src/sites/landing/LandingUnitPath.tsx`, thay `AdventureMapPreview`).
4. **Responsive:** Desktop/tablet (> 860px): bàn cờ tỉ lệ 1000:360; Mobile: các đảo xếp dọc nối bằng chấm, ẩn Mimi trên bản đồ (Mimi vẫn có trong bong bóng).
5. **Nguồn dữ liệu:** `CMS-L`.
6. **Tương tác:** `INT-07` (bấm/focus vào từng mốc để xem mô tả ngắn).
7. **Chuyển động:** `MOT-09` (vẽ đường SVG theo cuộn, có bản tĩnh đầy đủ khi `reduced-motion`).
8. **AC:** Tất cả mốc đọc được bằng screen reader theo thứ tự logic `1 → 4`; nút đảo có `aria-pressed`; `Esc` đóng chi tiết; reduced-motion tắt hop/lướt.

### `LS-19` · Góc cổ vũ (Cheer corner)
1. **Layout:** Trái: 8 nút "khoảnh khắc học tập" dạng viên kẹo 3 tông (2 cột). Phải: sân khấu có bạn nhỏ, đốm sàn và bong bóng lời khen. Mobile: sân khấu ở trên, nút 2 cột gọn bên dưới để bé thấy phản ứng ngay.
2. **Nội dung:** *(Nháp chờ D-18)* 8 khoảnh khắc ↔ 8 hiệu ứng T-023: trả lời đúng/confetti, đọc to/motion-lines, từ mới/sparkles, thử lại/hearts, xong bài về nhà/reward-burst, sang chặng mới/footprints, đặt câu hỏi/speech-bubble, nghỉ ốm/cloud-puff (sao vẫn còn, khớp chính sách không phạt streak).
3. **Component:** `CheerCornerSection` (`src/sites/landing/LandingCheerCorner.tsx`), dùng `AssetMotionStage` + `MascotFigure` (Mimi đổi pose).
4. **Chuyển động:** Theo hợp đồng bộ hiệu ứng: không tự chạy khi tải, chạy một lần ≤ 1,2 s sau khi bấm, tắt khi `reduced-motion`.
5. **AC:** Lời khen luôn hiện bằng chữ trong vùng `role="status"` (hiệu ứng chỉ trang trí, `alt=""`); nút có `aria-pressed`; không tràn ngang ở 390 px.

### `LS-20` · Bảng xếp hạng tuần
1. **Layout:** Thẻ trắng giữa section xanh: dòng tuần + "làm mới mỗi thứ Hai", bục 3 hạng (2 · 1 · 3, cao 88/120/64 px, tông mint/hồng/xanh, vương miện cho hạng 1), danh sách hạng 4 trở đi.
2. **Nội dung:** Sao tuần (F-16.2). Chỉ tên mẫu có hậu tố "(mẫu)" và nhãn Dữ liệu mẫu (D-45). Ảnh đại diện là mascot, không dùng ảnh thật.
3. **Component:** `WeeklyLeaderboardSection` (`LandingLeaderboard.tsx`), logic `rankWeekly` trong `leaderboardData.ts` (có test).
4. **Luật:** nhiều sao xếp trước; bằng sao dùng chung hạng (1, 1, 3) và xếp theo tên; số sao lỗi coi là 0.
5. **AC:** Hai danh sách `ol` có nhãn; hạng và "sao" đọc được bằng screen reader; không tràn ngang ở 390 px.

### `LS-10` · Teaching Formats
1. **Layout:** 3 thẻ song song trình bày 3 hình thức: Lớp Offline, Lớp Online, Kèm 1–1 (trạng thái phụ thuộc xác nhận **D-06**).
2. **Nội dung:** Quy mô lớp 1–1 và nhóm 5–10 học sinh, cách kết hợp bài trên lớp và tự luyện ở nhà.
3. **Component:** `TeachingFormatCards`.
4. **Responsive:** 1 cột mobile, 3 cột desktop.
5. **Nguồn dữ liệu:** `BIZ: Program / Class` (hình thức, MOD-10).
6. **Tương tác:** Link sang `/classes` (`R-S02-05`) hoặc `/classes/schedule` (`R-S02-06`).
7. **Chuyển động:** `MOT-10` (reveal tuần tự).
8. **AC:** Phản ánh đúng cấu hình hình thức từ dữ liệu chuẩn `MOD-10` (chờ D-06).

### `LS-11` · Student Achievements
1. **Layout:** Lưới 3 thẻ thành tích / phản hồi trên nền `#FFFDFB`.
2. **Nội dung:** Chỉ hiển thị các mục `Achievement` đã có bản ghi đồng ý công bố (`ConsentEvent`, `BR-PRO-005`). **Nếu chưa có mục nào đủ đồng ý, ẩn toàn bộ `LS-11`**.
3. **Component:** `AchievementShowcase` (ẩn có điều kiện).
4. **Responsive:** 1 cột mobile, 3 cột desktop.
5. **Nguồn dữ liệu:** `BIZ: Achievement` (+ `ConsentEvent`, MOD-19).
6. **Tương tác:** Link xem thêm → `/achievements` (`R-S02-18`).
7. **Chuyển động:** `MOT-11` (fade-in nhẹ).
8. **AC:** Khi danh sách hợp lệ rỗng, không render khối rỗng hay placeholder số liệu giả (`0` học viên/điểm giả).

### `LS-12` · Platform Preview
1. **Layout:** Khung chuyển tab/slide xem trước 3 màn hình: Student Mode, Parent Mode, Teacher Studio.
2. **Nội dung:** Ảnh chụp / khung minh họa dùng dữ liệu giả, bắt buộc có nhãn **"Hình minh họa (dữ liệu giả)"**.
3. **Component:** `PlatformPreviewCarousel`.
4. **Responsive:** Giữ tỷ lệ `16:10`, nút chuyển slide `>= 44×44px`.
5. **Nguồn dữ liệu:** `CMS-L` (ảnh minh họa dữ liệu giả).
6. **Tương tác:** `INT-08` (chuyển tab/slide bằng chuột và bàn phím).
7. **Chuyển động:** `MOT-12` (parallax nhẹ tắt khi `reduced-motion`).
8. **AC:** Luôn hiển thị rõ nhãn minh họa dữ liệu giả; ảnh có `alt` mô tả chi tiết.

### `LS-13` · Enrollment CTA
1. **Layout:** Khối nổi bật nền `#F9DCE7` gồm thông tin các lớp sắp mở (`Class`) bên trái và form đăng ký nhanh (hoặc nút mở form) bên phải.
2. **Nội dung:** *(Nháp chờ D-34)* Kêu gọi đăng ký tư vấn / học thử / kiểm tra đầu vào / ghi danh.
3. **Component:** Nhúng **cùng component `AdmissionForm`** dùng ở S02 (`/admissions/*`) — **không viết form thứ hai** — hoặc dẫn trực tiếp sang `/admissions` (`R-S02-09`).
4. **Responsive:** 1 cột mobile, 2 cột desktop.
5. **Nguồn dữ liệu:** `BIZ: Class` (đang tuyển, chỉ đọc) + ghi `AdmissionRequest` (`MOD-02`, `source_site: 'S01'`, `source_section: 'LS-13'`).
6. **Tương tác:** `INT-09` (gửi form tạo `AdmissionRequest`, hiển thị mã tham chiếu & thông báo chờ cô Thư liên hệ; không tạo tài khoản LMS).
7. **Chuyển động:** `MOT-12` (viền nhấn nhẹ không nhấp nháy).
8. **AC:** Form gửi về đúng 1 endpoint chung với S02 và ghi `source_site = 'S01'`.

### `LS-14` · Enter Main Website
1. **Layout:** Dải chuyển tiếp gọn cuối hành trình kể chuyện.
2. **Nội dung:** *(Nháp chờ D-34)* "Muốn xem đầy đủ lịch khai giảng, học phí và thông tin tuyển sinh?" + nút **"Vào Website chính"** (`/`).
3. **Component:** `MainSiteBridge`.
4. **Responsive:** Căn giữa trên mọi màn hình.
5. **Nguồn dữ liệu:** Tĩnh / `CMS-L`.
6. **Tương tác:** `INT-10` (chuyển sang `/` `R-S02-01`).
7. **Chuyển động:** Hover nút theo chuẩn `DESIGN_SYSTEM.md`.
8. **AC:** Liên kết trỏ chính xác về `/` (`R-S02-01`).

### `LS-16` · Chứng chỉ & bằng cấp *(Human Owner yêu cầu, 08/12/2026; đặt sau `LS-04`)*
1. **Layout:**
   - nền xanh dương nhạt (`sectionSky`, vai trò "thông tin");
   - lưới thẻ tự giãn, mỗi thẻ rộng tối thiểu 280px;
   - ảnh chứng chỉ khung 4:3 (`object-fit: contain`), bấm vào để mở hộp thoại xem ảnh lớn (`Dialog` CMP-05).
2. **Nội dung:** chỉ các chứng chỉ **đã đối chiếu bản gốc** (`verifiedOn`, D-31). Không đăng tên chứng chỉ, điểm số hay số năm kinh nghiệm khi chưa xác minh.
3. **Component:** `CredentialsSection` (`src/sites/landing/LandingTrust.tsx`), dữ liệu lấy từ `CREDENTIALS` trong `trustData.ts`.
4. **Trạng thái rỗng:**
   - bản nháp hiện 3 khung nét đứt có ghi chú, nhờ `DRAFT_SHOW_EMPTY_FRAMES = true`;
   - **trước khi ra mắt đặt `false`**, khi đó mục rỗng sẽ ẩn hẳn, giống `LS-11`.
5. **AC:**
   - `getVerifiedCredentials` bỏ mọi mục chưa có `verifiedOn`;
   - ảnh giữ đúng tỉ lệ 4:3 ở 390px và 1440px;
   - hộp thoại đóng bằng Escape và trả focus về nút ảnh.
6. **Khung chứng chỉ (tham khảo dự án MOS, 08/12/2026):**
   - viền đôi xanh dương, 4 góc trang trí mint (`CertFrame`);
   - khi di chuột, thẻ nghiêng nhẹ (tối đa 4–5°) và có vệt sáng theo con trỏ; tắt khi giảm chuyển động, không áp dụng cho cảm ứng;
   - nếu chứng chỉ có `verify` thì hiện dải tra cứu: chip mã (bấm để sao chép, có thông báo cho trình đọc màn hình) và link "Tra cứu tại đơn vị cấp" mở tab mới;
   - link phải là https (`safeVerifyUrl`), lấy đúng trang tra cứu và mã in trên chứng chỉ thật, không tự đặt.
7. **LS-17:** mỗi thẻ cảm nhận có một băng dính trang trí theo tông của thẻ (tham khảo cái kẹp trên thẻ đánh giá của MOS).

### `LS-17` · Học sinh & phụ huynh nói gì *(Human Owner yêu cầu, 08/12/2026; đặt trước `LS-12`)*
1. **Layout:**
   - nền hồng nhạt (`sectionPink`);
   - lưới so le kiểu masonry bằng CSS `columns`: 3 cột trên desktop, 1 cột trên mobile;
   - viền trên của thẻ xoay vòng hồng → mint → xanh dương;
   - ảnh dài bị cắt ở 460px, bấm vào để xem toàn bộ ảnh.
2. **Bộ lọc:** tab Tất cả / Phụ huynh / Học sinh (`Tabs` CMP-04), chỉ hiện khi có mục.
3. **Nội dung:** **chỉ ảnh lời nhắn thật**, có thể kèm một đoạn trích nguyên văn. Hàm `isFeedbackPublishable` bắt buộc đủ ba điều kiện:
   - phụ huynh hoặc người giám hộ đã đồng ý công bố;
   - học sinh đã đồng ý (nếu từ đủ 7 tuổi, ADR-005, BR-PRO-005);
   - ảnh đã che tên, số điện thoại và ảnh đại diện (`redacted`).

   Tên người viết chỉ ghi dạng nhãn, ví dụ "Phụ huynh học sinh lớp 4". Không dùng cảm nhận mẫu, không viết lại lời.
4. **Component:** `FeedbackSection`, dữ liệu lấy từ `FEEDBACK` trong `trustData.ts`. Câu hỏi cho khách ở **D-41**.
5. **Trạng thái rỗng:** giống `LS-16`.
6. **AC:**
   - test `trustData.test.ts` khẳng định hai danh sách gửi đi đang **rỗng**;
   - thiếu bất kỳ đồng ý nào, hoặc ảnh chưa che, thì mục bị loại.

### `LS-15` · Creative Footer *(Bắt buộc ở cuối, không ẩn được)*
1. **Layout:** Footer riêng của Landing (3 cột gọn: Thương hiệu & Mimi, Liên kết nhanh tới S02/S03, Liên hệ & Pháp lý).
2. **Nội dung:** Thông tin liên hệ (`ContactInfo`: điện thoại, Zalo, Facebook) và liên kết bắt buộc tới **Chính sách quyền riêng tư** (`/legal/privacy`, `R-S02-22`) & **Điều khoản** (`/legal/terms`, `R-S02-23`).
3. **Component:** `LandingFooter`.
4. **Responsive:** Xếp dọc trên mobile, 3 cột trên desktop.
5. **Nguồn dữ liệu:** `BIZ: ContactInfo` (MOD-19).
6. **Tương tác:** `INT-10` (mở `/legal/privacy`, `/contact`, Zalo/Facebook).
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Luôn xuất hiện ở cuối `/welcome`, không bị ẩn bởi CMS, chứa link `/legal/privacy`.

### `LS-18` · Những con số *(Human Owner yêu cầu, 08/12/2026; đặt sau "Ba trụ cột", trước `LS-04`)*
1. **Layout:** nền xanh dương nhạt (`sectionSky`); dải số lớn đếm từ 0 khi cuộn tới (1,4 giây); mỗi số một tông hồng, mint hoặc xanh dương, có mảng màu mờ phía sau.
2. **Nội dung:**
   - `PRODUCT_STATS`: số đúng theo thiết kế sản phẩm (3 thế giới học tập, 4 kỹ năng, 6 bạn đồng hành).
   - `ACHIEVEMENT_STATS`: **để trống** cho đến khi cô Thư xác nhận và đội dự án đối chiếu (D-01 số học viên, D-31 kinh nghiệm và band IELTS). Không dùng số trên poster hay số ước lượng.
3. **Component:** `StatsSection` (`src/sites/landing/LandingStats.tsx`); dữ liệu ở `statsData.ts`.
4. **Trạng thái rỗng:** bản nháp hiện 3 khung "Chờ xác minh" (theo `DRAFT_SHOW_EMPTY_FRAMES`); trước khi ra mắt các khung này ẩn.
5. **AC:**
   - trình đọc màn hình chỉ đọc giá trị cuối;
   - khi giảm chuyển động, số hiện ngay giá trị cuối, không đếm;
   - định dạng số kiểu Việt Nam (`25.856`, `7,5`).

### `LS-05` · Lớp học của các bạn nhỏ *(Human Owner yêu cầu, 08/12/2026; thay lưới thẻ mascot)*
1. **Cảnh:**
   - lớp học nhìn từ bảng xuống: tường sau có cửa sổ, đồng hồ, dây cờ 3 tông; sàn gỗ hội tụ về tường; mép dưới là gờ phấn của bảng;
   - hàng trên (xa bảng, nhỏ hơn): Lulu, Fifi, Coco;
   - hàng dưới (gần bảng, to hơn): Mimi, Bobo, Pipi.
2. **Mỗi chỗ ngồi:** lưng ghế theo tông của nhân vật; mascot ngồi sau bàn; mặt bàn thu hẹp về phía xa, có sách và bút chì; mặt trước bàn có bảng tên ghi tên và vai trò (≤640px chỉ hiện tên).
3. **Tương tác:**
   - mỗi bàn là một nút có `aria-pressed`; bấm thì nhân vật đứng lên và khung giới thiệu bên dưới đổi theo (`aria-live="polite"`);
   - nhân vật nhún nhẹ, lệch nhịp nhau; giảm chuyển động thì đứng yên.
4. **Component:** `MascotClassroom` (`src/sites/landing/LandingClassroom.tsx`, `Classroom.module.css`). `MascotShowcaseGrid` cũ không còn được dùng trên landing.
5. **Hình:** mascot vẫn là bản nháp chờ D-18.
6. **Chi tiết cảnh (08/12/2026):**
   - cửa sổ nhìn ra ngoài (SVG): mặt trời có tia xoay chậm, mây trôi, đồi và cây;
   - sàn gỗ có đường nối ván ngang dọc và vân gỗ; chân tường trắng;
   - thảm sọc hồng, mint, xanh dương dưới các bàn;
   - đường ván phủ kín sàn tới chân tường; không đặt đồ vật trên sàn (Human Owner, 08/12/2026);
   - giảm chuyển động thì mây và tia nắng đứng yên.
