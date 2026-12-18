# Nghiên cứu: streak, huy hiệu và "xếp hạng" an toàn cho trẻ em

Ngày: 2026-12-08 · Người soạn: Claude (AGENT-01) · Quyết định liên quan: D-43, D-29, BR-PRO-010

## Câu hỏi

Human Owner muốn thêm streak, huy hiệu và xếp hạng lên trang chủ. PRD đã cấm bảng xếp hạng công khai cho trẻ em và việc phạt khi mất chuỗi (BR-PRO-010). Cần biết nên thiết kế ba thứ này thế nào để giúp bé học đều mà không gây áp lực.

## Nguồn (đã kiểm tra trích dẫn)

| # | Nguồn | Loại | Điểm dùng được |
|---|---|---|---|
| 1 | Deci, Koestner & Ryan (1999). *A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation*. Psychological Bulletin 125(6), 627–668. https://doi.org/10.1037/0033-2909.125.6.627 | Phân tích gộp 128 nghiên cứu, có bình duyệt | Phần thưởng hữu hình và được báo trước làm giảm động lực tự thân; ở trẻ em giảm mạnh hơn sinh viên. Lời khen/phản hồi tích cực làm tăng hứng thú (d ≈ 0,31–0,33). |
| 2 | Hanus & Fox (2015). *Assessing the effects of gamification in the classroom*. Computers & Education 80, 152–161. https://doi.org/10.1016/j.compedu.2014.08.019 | Nghiên cứu dọc, có bình duyệt | Lớp có bảng xếp hạng + huy hiệu bắt buộc: động lực tự thân, mức hài lòng và điểm thi cuối kỳ đều giảm; so sánh xã hội là một nguyên nhân. |
| 3 | Sailer & Homner (2020). *The Gamification of Learning: a Meta-analysis*. Educational Psychology Review 32, 77–112. https://doi.org/10.1007/s10648-019-09498-w | Phân tích gộp, có bình duyệt | Hiệu ứng nhỏ nhưng có ý nghĩa: nhận thức g = .49, động lực g = .36, hành vi g = .25. Có cốt truyện (game fiction) và tương tác xã hội là yếu tố điều tiết. |
| 4 | ICO (UK), *Age appropriate design code*, chuẩn 13 "Nudge techniques". https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/13-nudge-techniques/ | Hướng dẫn của cơ quan quản lý | Thiết kế phải ưu tiên lợi ích tốt nhất của trẻ, phù hợp độ tuổi; không dùng "nudge" để lấy thêm dữ liệu hay hạ thiết lập riêng tư. |
| 5 | Duolingo Blog, *The habit-building research behind your Duolingo streak*. https://blog.duolingo.com/how-duolingo-streak-builds-habit/ | Nguồn doanh nghiệp (không bình duyệt) | Mất chuỗi có thể làm nản; Streak Freeze giúp người học duy trì. Dùng làm ví dụ thực tế, không làm bằng chứng khoa học. |
| 6 | UI-Patterns, *Streak Counter*. https://ui-patterns.com/patterns/StreakCounter | Thư viện mẫu thiết kế | Đếm theo đơn vị hợp với hành vi (Strava đếm theo tuần, ngày nghỉ không đứt chuỗi); luôn có cách phục hồi. |

## Kết luận thiết kế (áp dụng trong `src/sites/homepage/motivation.ts`)

1. **Streak theo tuần, không bao giờ về 0** (nguồn 5, 6; BR-PRO-010). Tuần đủ buổi được +1; tuần nghỉ ốm hoặc chưa đủ chỉ tạm dừng.
2. **Huy hiệu là phản hồi về năng lực, không bắt buộc** (nguồn 1, 2). Luật nhận hiện sẵn; có huy hiệu cho sự cố gắng ("Không ngại thử lại"), không chỉ cho điểm số.
3. **Không xếp hạng cá nhân; thay bằng mục tiêu chung cả lớp** (nguồn 2, 3). Sao cộng vào một hũ chung, chỉ hiện số bạn đã góp, không hiện tên.
4. **Phần thưởng mốc là hoạt động, không phải quà vật chất** (nguồn 1).
5. **Trang chủ công khai chỉ dùng dữ liệu mẫu có nhãn** (nguồn 4; quy tắc dự án). Dữ liệu thật chỉ ở khu học sinh đã đăng nhập.

## Cập nhật 2026-12-08 (D-44)

Human Owner chọn thêm bảng xếp hạng tuần cá nhân trên landing (LS-20), sau khi được báo xung đột với kết luận 3. Cách làm giữ được phần giảm rủi ro không trái quyết định: làm mới mỗi tuần, hạng bằng nhau dùng chung, chỉ tên mẫu trên trang công khai. Câu hỏi về tên thật, đồng ý và nơi hiển thị: D-45.

## Cập nhật 2026-12-09: hiệu ứng lửa chuỗi tuần, chúc mừng huy hiệu, huy hiệu 3 bậc (D-48)

### Nguồn

| Nguồn | Điều rút ra |
|---|---|
| Duolingo Blog, "You're on fire! Or, how we brought the streak milestone to life" (Hartfelder, 2022) — blog.duolingo.com/streak-milestone-design-animation | Ẩn dụ "giữ lửa" không phải nền văn hóa nào cũng hiểu ngay, nên Duolingo biến chính linh vật thành lửa. Hiệu ứng lớn dành cho **ngày mốc**. "Timing is everything": làm nhiều lượt chuyển động thô để chỉnh nhịp rồi mới tinh chỉnh. |
| Duolingo Blog, "The habit-building research behind your Duolingo streak" (Mansur, 2022) — blog.duolingo.com/how-duolingo-streak-builds-habit | Hoạt ảnh nối chuỗi giúp người học mới quay lại sau 7 ngày nhiều hơn **+1,7%** (số liệu nội bộ Duolingo, chưa kiểm chứng độc lập). Chuỗi mới tăng thấy rõ hơn (2→3 là +50%). Có "Streak Freeze" vì nghiên cứu UPenn/UCLA (Organizational Behavior and Human Decision Processes) cho thấy cho phép "trượt" một chút giúp người ta kiên trì hơn luật cứng. |
| Duolingo Blog, "Start earning brand-new Achievements" (Shuttleworth, 2023) — blog.duolingo.com/achievement-badges | Huy hiệu bị giấu trong hồ sơ thì "khó tìm, càng khó ăn mừng". Gom phần thưởng vào **một chỗ, như cúp trên kệ**. Có nhiều mức độ khó, từ dễ cho người mới đến hiếm. |
| Mobbin, "Streaks are about losing: a study of 859 streak designs" | Phần lớn thiết kế streak dựa vào nỗi sợ mất chuỗi, trong khi bỏ lỡ một ngày gần như không ảnh hưởng việc hình thành thói quen. |
| W3C, Understanding SC 2.3.3 Animation from Interactions; kỹ thuật C39 và SCR40 | Chuyển động kích hoạt bởi tương tác phải tắt được; `prefers-reduced-motion` (CSS và JS) là kỹ thuật đủ chuẩn. Confetti là trang trí, không thuộc ngoại lệ "thiết yếu". |
| W3C SC 2.3.1 Three Flashes; SC 2.2.2 Pause, Stop, Hide | Không nhấp nháy quá 3 lần/giây. Chuyển động tự chạy quá 5 giây phải dừng được. |
| JMIR Serious Games 2019, khung thiết kế huy hiệu giáo dục (phân tích 943 huy hiệu) | Đa số huy hiệu được thiết kế theo cảm tính người làm. Cần tiêu chí rõ và nhất quán giữa các bậc. |

### Áp dụng cho trẻ em ở lớp cô Minh Thư

1. **Lửa chỉ để chúc mừng, không để dọa.** Không dùng thông điệp kiểu "sắp mất chuỗi". Tuần nghỉ thì lửa "ngủ" (nhỏ, không màu), không tắt và không về 0 (giữ D-43). Đây là điểm khác Duolingo có chủ đích.
2. **Bùng lửa khi chuỗi tăng.** Mỗi tuần đủ buổi có một lần bùng nhỏ khoảng 1,2 giây. **Tuần mốc** (bội số của 4) có hiệu ứng lớn hơn. Mốc 4 tuần là bản mẫu chờ D-29.
3. **Chúc mừng huy hiệu ngay khi nhận.** Huy hiệu hiện lên, có tia sáng và confetti từ bộ T-023, cùng lời khen bằng chữ (`role="status"`). Bé xem lại được trong "Bộ sưu tập" (như kệ cúp).
4. **3 bậc phải khác nhau ở hình dáng, không chỉ màu**, và bậc Vàng phải trông giá trị nhất. Dùng màu kim loại mới trong token (gold/silver/bronze), chỉ cho minh họa.
5. **An toàn chuyển động:** mỗi hiệu ứng chạy một lần, tối đa khoảng 1,6 giây. Lửa lay động dưới 3 nhịp/giây và không đổi độ sáng đột ngột. Khi giảm chuyển động thì chỉ hiện trạng thái cuối và lời khen. Không phát âm thanh tự động.

## Còn mở

- D-29: số buổi/tuần, mốc huy hiệu, cách tính sao do cô Thư chốt. Các số trong demo là mẫu.
- Kết quả nghiên cứu chủ yếu từ học sinh lớn và sinh viên; với trẻ tiểu học cần cô Thư quan sát thực tế sau khi chạy thử.

## Cập nhật 2026-12-17: "Bảng vàng tuần này" trên trang chủ (D-68)

**Yêu cầu của owner:** mục động lực trên trang chủ phải vinh danh các bạn hoàn thành bài tập, đạt huy hiệu tuần, giữ chuỗi tuần, cập nhật theo tài khoản thật. Thẻ hiện tại chỉ là góc nhìn của một tài khoản nên chuyển vào khu đã đăng nhập.

### Nguồn mới

| Nguồn | Điều rút ra |
|---|---|
| Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15, hiệu lực 01/01/2026. Tóm tắt của Bộ Công an: bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/bao-ve-du-lieu-ca-nhan-trong-mot-so-hoat-dong-1754989261 | Công bố thông tin của trẻ **từ đủ 7 tuổi** cần **đồng ý của cả bé và người đại diện**. Rút lại đồng ý thì phải ngừng xử lý. Điều 16: chỉ công khai với mục đích cụ thể, phạm vi và loại dữ liệu phải vừa với mục đích. |
| Park & Kim (2021), *Leaderboard Design Principles…*, JMIR Serious Games 9(2):e14746, doi:10.2196/14746 | Mục tiêu thiết kế: giảm cảm giác thua kém, giảm trải nghiệm thất bại, tăng trải nghiệm thành công. Dùng bảng nhỏ (nhóm gần mình) cùng bảng lớn; tính cả nhiều loại thành tích, không chỉ điểm. |
| University of San Diego PCE, *Gamification in Education* (bài hướng dẫn, không bình duyệt) | Để điểm cá nhân riêng tư; vinh danh công khai dành cho thử thách nhóm và mốc chung cả lớp; có hạng mục "tiến bộ nhất", "chăm chỉ". |
| Hanus & Fox (2015), đã dẫn ở trên | Bảng xếp hạng công khai làm giảm động lực tự thân và điểm thi. |

### Kết luận thiết kế

1. **Vinh danh theo mốc, không xếp hạng.** Ai đạt mốc (nộp đủ bài tuần, nhận huy hiệu, chuỗi 4/8/12 tuần) đều được lên bảng. Thứ tự theo thời gian đạt, không có số hạng, không so điểm giữa các bé. Bảng xếp hạng sao (D-44) vẫn chỉ ở landing bản mẫu và trong lớp đã đăng nhập.
2. **Số liệu chung cả lớp đứng đầu** (bài đã nộp, huy hiệu đã trao, số bạn giữ chuỗi) và hũ mục tiêu chung. Phần này không có tên nên luôn hiện được.
3. **Chỉ hiện bé đã đồng ý** (bé và phụ huynh, rút lại được). Bé chưa đồng ý vẫn được đếm vào "+N bạn khác cũng đã cố gắng tuần này". Tên hiện là biệt danh và hình linh vật, không ảnh thật (cách hiện tên: D-45).
4. **"Thời gian thật" là làm mới vài phút một lần**, không cần kết nối trực tiếp: dữ liệu đổi theo lượt nộp bài, làm mới bảng vào thứ Hai. Có trạng thái rỗng đầu tuần và trạng thái lỗi giữ dữ liệu cũ.
5. **Chuyển động chỉ để chúc mừng:** thẻ mới trượt vào một lần, `aria-live="polite"`, tắt khi giảm chuyển động.

**Sửa theo D-69 (cùng ngày):** owner chọn hiện tên thật và ảnh đại diện của bé (có đồng ý qua form nhập học), và bảng là các bé điểm cao trong **từng phần**. Cách này khớp nguyên tắc 2 của Park & Kim (2021): mỗi loại thành tích có bảng nhỏ riêng, nên nhiều bé có cơ hội lên bảng hơn một bảng tổng. Rủi ro còn lại: bé điểm thấp ở mọi phần không bao giờ lên bảng. Gợi ý cho cô Thư: thêm phần "Tiến bộ nhất" hoặc "Chăm chỉ nhất" (Hanus & Fox 2015; USD PCE).
