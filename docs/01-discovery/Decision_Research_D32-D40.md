# Nghiên cứu phương án cho D-32 … D-40

- **Ngày:** 08/12/2026 · **Người viết:** Claude (AGENT-01/04)
- **Mục đích:** đề xuất phương án tốt nhất cho từng câu hỏi mở, kèm lý do và nguồn.
- **Lưu ý:** đây là đề xuất. Quyết định vẫn thuộc về cô Thư (D-32…D-36, D-38, D-39) hoặc Human Owner (D-37, D-40). Agent không tự chốt.

## Tóm tắt

| ID | Đề xuất | Thay đổi so với đề xuất cũ |
|---|---|---|
| D-32 | Tách hai trang. `/` là trang chủ thông tin, `/welcome` là trang kể chuyện để quảng bá. Hai trang không chép nội dung của nhau | Giữ nguyên; thêm quy tắc chống trùng nội dung |
| D-33 | Làm trang học thử ở MVP, gồm 1 bài và 1 trò chơi mẫu, dữ liệu giả, không cần tài khoản | Giữ nguyên |
| D-34 | Nhóm viết bản nháp tiếng Việt, xen từ tiếng Anh đơn giản; cô Thư duyệt. Song ngữ để sau | Giữ nguyên |
| D-35 | Cô Thư sửa chữ, ảnh, thứ tự, ẩn/hiện. Không tự thêm loại phần mới | Giữ nguyên, thêm lý do |
| D-36 | Tách hai chỉ số: **tiến độ** (đã làm xong) và **kết quả** (điểm). Mặc định nộp bài là xong; cô Thư bật "phải đạt" cho từng bài kiểm tra khi cần | **Đổi**: thêm tùy chọn theo từng bài |
| D-37 | Rời Parent Mode thì thu hồi phiên phụ huynh. Xác thực lại 10 phút cho thao tác nhạy cảm, **cấp token phiên mới** sau khi xác thực lại. Ghi thời gian chờ và thời hạn tối đa của phiên | **Bổ sung** 2 yêu cầu từ ASVS 5.0 |
| D-38 | Phụ huynh không thấy link họp và không phát media trong Parent Mode. Cài đặt lớp online: chỉ người được mời vào, có phòng chờ | Giữ nguyên, thêm cài đặt nền tảng họp |
| D-39 | Học sinh **chưa thành niên** không thấy học phí. Học viên **tự đóng tiền** (người lớn học IELTS, không có phụ huynh) thì thấy | **Đổi**: thêm ngoại lệ cho học viên tự đóng tiền |
| D-40 | Khôi phục cả cơ sở dữ liệu chỉ làm trên hạ tầng. Trong Studio có "khôi phục từng mục" (lưu trữ, bỏ lưu trữ) cho lỗi thường ngày | **Bổ sung** khôi phục từng mục |

---

## Câu cho cô Thư

### D-32 · Hai trang đầu: trang kể chuyện và trang chủ thông tin

**Đề xuất:** đồng ý tách. `/` là trang chủ thông tin; `/welcome` là trang kể chuyện.

**Lý do**
- Hai trang phục vụ hai việc khác nhau:
  - Phụ huynh đã biết cô Thư cần tìm nhanh lịch, học phí, cách đăng ký, nên vào trang chủ.
  - Người mới thấy quảng cáo Facebook hay Zalo cần được thu hút trước, nên nhận link trang kể chuyện.
- Nếu `/` tự chuyển sang trang kể chuyện, người quay lại phải xem animation mỗi lần. Công cụ tìm kiếm cũng khó hiểu trang nào là trang chính.

**Quy tắc kèm theo**
- Hai trang không chép nguyên văn nội dung của nhau. Trang kể chuyện tóm tắt rồi dẫn sang trang chủ để xem chi tiết.
- Mỗi trang có tiêu đề và mô tả riêng. Trang chủ là trang chính khi tìm kiếm.
- Trang kể chuyện vẫn dùng được khi tắt chuyển động. Việc này đã có trong T-018 (MOT-xx).

### D-33 · Trang học thử

**Đề xuất:** làm ở MVP, gồm 1 bài học và 1 trò chơi mẫu, dữ liệu giả, không cần tài khoản.

**Lý do**
- Phụ huynh tin hơn khi tự thấy con sẽ học thế nào, so với khi chỉ đọc mô tả.
- Chi phí thấp, vì trang dùng lại chính khung bài học và trò chơi của khu học sinh.

**Quy tắc kèm theo**
- Nội dung mẫu tách riêng khỏi khóa học thật.
- Không lưu kết quả, không thu dữ liệu người dùng.
- Cuối trang dẫn tới form học thử hoặc đăng ký.

### D-34 · Ai viết lời trang kể chuyện, ngôn ngữ nào

**Đề xuất:** nhóm viết bản nháp tiếng Việt, xen một số từ hoặc câu tiếng Anh đơn giản; cô Thư duyệt. Bản song ngữ làm sau.

**Lý do**
- Người quyết định đăng ký là phụ huynh Việt Nam.
- Song ngữ làm gấp đôi việc viết, duyệt và kiểm lỗi hiển thị trên điện thoại.
- Nội dung đã nằm trong CMS, nên thêm bản tiếng Anh sau không phải sửa code.

**Giới hạn:** nhóm không viết thông tin về bằng cấp, thành tích hay cảm nhận học viên khi chưa có bằng chứng. Quy tắc này đã ghi ở D-31.

### D-35 · Cô Thư tự sửa trang kể chuyện tới đâu

**Đề xuất:** cô sửa được chữ, ảnh, thứ tự các phần và ẩn/hiện từng phần. Ở bản đầu, cô chưa tự thêm loại phần mới.

**Lý do**
- Mỗi loại phần đã được thiết kế, kiểm khả năng tiếp cận (độ tương phản, bàn phím, giảm chuyển động) và kiểm hiển thị trên điện thoại.
- Một loại phần mới tự tạo sẽ không qua các bước kiểm đó, dễ vỡ bố cục.
- Khi cần loại phần mới, nhóm làm thành mẫu rồi cô dùng như các phần khác.

### D-36 · Cách tính tiến độ học ★

**Đề xuất (đổi so với bản cũ):** hiển thị **hai chỉ số riêng**, không gộp làm một.

| Chỉ số | Cách tính | Trả lời câu hỏi |
|---|---|---|
| Tiến độ | Số hoạt động bắt buộc đã xong ÷ tổng số hoạt động bắt buộc của khóa | Con đã học tới đâu? |
| Kết quả | Điểm các bài kiểm tra đã công bố | Con học tốt tới mức nào? |

- **Mặc định:** một hoạt động được tính là "xong" khi đã nộp.
- **Tùy chọn theo từng bài kiểm tra:** cô Thư bật "phải đạt từ X điểm mới tính là xong". Học sinh chưa đạt thì hoạt động hiện "đã làm, chưa đạt".

**Lý do**
- Moodle, một hệ thống quản lý học tập phổ biến, cũng tách "hoàn thành" khỏi "điểm". Mỗi hoạt động có thể cấu hình yêu cầu điểm đạt riêng (nguồn: tài liệu Moodle của LSU, Carleton).
- Nếu gộp chung, một học sinh chăm nhưng điểm thấp sẽ thấy tiến độ đứng yên và dễ nản. Trẻ nhỏ đặc biệt dễ bị ảnh hưởng, và điều này trái với nguyên tắc không gây áp lực ở BR-PRO-010.
- Phụ huynh vẫn thấy điểm thật ở chỉ số Kết quả, nên không bị che thông tin.

**Ảnh hưởng thiết kế:** PRD F-16.1 thêm cột `completion_rule` (`SUBMITTED`, `PASSED`) và `pass_score` ở hoạt động kiểm tra. Báo cáo phụ huynh hiện hai chỉ số.

### D-38 · Phụ huynh có xem link lớp online và video bài giảng không

**Đề xuất:** trong Parent Mode, phụ huynh **không** thấy link họp và không phát video/audio bài giảng. Phụ huynh vẫn thấy lịch, trạng thái "lớp đang diễn ra", điểm danh, bài tập, điểm và nhận xét.

**Lý do**
- **Link họp có thể bị chuyển tiếp.** Trong Google Meet, người ngoài có thể vào lớp khi chế độ "Quick access" đang bật. Các hướng dẫn quản lý lớp khuyên tắt chế độ này để người ngoài phải chờ giáo viên duyệt (nguồn: cộng đồng Google Classroom, i-heart-edu).
- **Nhu cầu "phụ huynh mở lớp giúp con nhỏ" vẫn được đáp ứng.** Parent Mode và Student Mode dùng chung một tài khoản trên cùng thiết bị, nên phụ huynh chuyển sang Student Mode để mở lớp cho con.
- **Video bài giảng thuộc khóa học của học sinh.** Không phát trong Parent Mode thì ít dữ liệu bị tải ra ngoài hơn.

**Cài đặt kèm theo cho lớp online (cô Thư làm trên Meet hoặc Zoom):**
- Tắt "Quick access" (Meet) hoặc bật phòng chờ (Zoom).
- Mỗi lớp dùng một link riêng, không đăng công khai.

### D-39 · Học sinh có xem học phí không

**Đề xuất (đổi so với bản cũ):** tùy theo **ai đóng tiền**.

| Loại học viên | Student Mode thấy học phí? |
|---|---|
| Học sinh chưa thành niên, có phụ huynh | Không. Chỉ phụ huynh và cô Thư thấy |
| Học viên tự đóng tiền (thường là người lớn học IELTS, không có phụ huynh) | Có: khoản phải đóng, lịch sử, phiếu thu, link trả kỳ tiếp |

**Lý do**
- Học phí là thông tin của người trả tiền. Với học sinh nhỏ, người trả là phụ huynh. Không cho trẻ thấy là đúng nguyên tắc tối thiểu hóa dữ liệu của Luật Bảo vệ dữ liệu cá nhân.
- Bản cũ cấm mọi học sinh xem học phí. Như vậy, học viên IELTS người lớn tự đóng tiền sẽ không có chỗ nào xem khoản phải trả.
- Dữ liệu đã có vai trò `SELF` trong đồng ý (T-013), nên phân biệt được hai loại học viên mà không cần thêm khái niệm mới.

**Ảnh hưởng thiết kế:** PERMISSION_MATRIX F-02 cột S đổi từ "—" thành "R own khi học viên tự đóng tiền". Cần thêm cờ `students.self_paying`, hoặc suy ra từ việc học viên không có phụ huynh và có đồng ý `SELF`. Làm sau khi cô Thư trả lời.

---

## Câu cho Human Owner

### D-37 · Phiên phụ huynh và xác thực lại

**Đề xuất:**

1. **Rời Parent Mode thì thu hồi `parent_sessions` ngay.** ASVS 5.0 mục 7.4.1 yêu cầu phiên đã kết thúc thì không dùng lại được. Nếu không thu hồi, trẻ cầm máy sau đó vẫn dùng được phiên phụ huynh còn hạn 20 phút.
2. **Xác thực lại trong 10 phút** trước thao tác nhạy cảm của cô Thư: ghi nhận tiền tay, duyệt REVIEW, đảo giao dịch, khóa tài khoản, đặt lại khóa Parent Mode.
   - ASVS 5.0 mục 7.5.1 (Level 2) yêu cầu xác thực lại đầy đủ trước khi đổi thông tin dùng để đăng nhập hoặc khôi phục tài khoản.
   - Mục 7.5.3 (Level 3) yêu cầu thêm một lần xác thực trước giao dịch rất nhạy cảm.
   - Khung 10 phút giúp cô Thư làm nhiều thao tác liên tiếp mà không phải nhập lại mật khẩu mỗi lần.
3. **Mới (bổ sung):** sau khi xác thực lại thì **cấp token phiên mới** và hủy token cũ. ASVS 5.0 mục 7.2.4 (Level 1) yêu cầu điều này để chặn tấn công cố định phiên.
4. **Mới (bổ sung):** ghi rõ thời gian chờ không hoạt động và thời hạn tối đa của từng loại phiên, kèm lý do nếu khác NIST. ASVS mục 7.1.1 và 7.3.1–7.3.2 yêu cầu ghi lại các mốc này. NIST SP 800-63B-4 khuyên ở mức AAL2: thời gian chờ không quá 1 giờ, thời hạn tối đa không quá 24 giờ. Đề xuất:

| Phiên | Thời gian chờ không hoạt động | Thời hạn tối đa |
|---|---|---|
| Cô Thư (Studio) | 30 phút | 12 giờ |
| Học sinh | 1 giờ | 24 giờ (thiết bị gia đình) |
| Parent Mode | 20 phút (đã có) | Theo phiên cha |

Mục 3 và 4 thuộc T-012 (chính sách bảo mật). Mục 3 cũng cần ghi vào PERMISSION_MATRIX §1 khi T-008 được chấp nhận.

### D-40 · Khôi phục dữ liệu

**Đề xuất:** có hai mức, tách bạch.

| Mức | Ai làm | Ở đâu | Dùng khi |
|---|---|---|---|
| Khôi phục **từng mục** | Cô Thư | Studio: mục đã lưu trữ có nút "khôi phục" (bỏ lưu trữ), có nhật ký | Xóa nhầm một bài, một lớp, một câu hỏi. Đây là trường hợp thường gặp |
| Khôi phục **cả cơ sở dữ liệu** về một thời điểm | Human Owner | Trên hạ tầng (bảng điều khiển hoặc API của nhà cung cấp), có nhật ký và người thứ hai xác nhận | Hỏng dữ liệu diện rộng, bị tấn công |

**Lý do**
- Khôi phục cả cơ sở dữ liệu sẽ ghi đè mọi thay đổi sau thời điểm được chọn, kể cả tiền đã nhận và bài đã nộp. Thao tác này không hoàn tác được, nên không đặt thành nút trong Studio.
- Ở Supabase (một lựa chọn hạ tầng đang cân nhắc), khôi phục về thời điểm bất kỳ (PITR) là tiện ích trả thêm. Bảng giá: khoảng 100 USD/tháng cho 7 ngày lưu, 200 USD/tháng cho 14 ngày, và chỉ có từ gói Pro. Khôi phục chạy qua bảng điều khiển hoặc API quản trị, tức là trên hạ tầng (nguồn: Supabase Docs, Database Backups). Chọn nhà cung cấp và gói là việc của Human Owner (G-xx), agent không tạo tài nguyên trả phí.
- DATA_MODEL đã dùng trạng thái lưu trữ thay cho xóa cứng ở phần lớn bảng, nên khôi phục từng mục gần như không tốn thêm công.

**Việc kèm theo (đưa vào T-010/T-019 vận hành):**
- Diễn tập khôi phục mỗi quý trên bản sao.
- Ghi lại thời gian khôi phục đo được, không ghi số ước đoán.

---

## Nguồn đã đọc (08/12/2026)

- OWASP ASVS 5.0, V7 Session Management: <https://github.com/OWASP/ASVS/blob/master/5.0/en/0x16-V7-Session-Management.md> (mục 7.1.1, 7.2.4, 7.3.1–2, 7.4.1–3, 7.5.1, 7.5.3).
- NIST SP 800-63B-4, Reauthentication (AAL2: thời hạn tối đa không quá 24 giờ, chờ không hoạt động không quá 1 giờ): <https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf>.
- Supabase Docs, Database Backups và PITR (giá, cách khôi phục): <https://supabase.com/docs/guides/platform/backups>.
- Moodle Activity Completion (hoàn thành tách khỏi điểm, có thể đặt yêu cầu điểm đạt cho từng hoạt động): <https://moodle.grok.lsu.edu/article.aspx?articleid=20272>, <https://stolafcarleton.teamdynamix.com/TDClient/2092/Carleton/KB/Article/154128/Moodle-Course-Completion>.
- Google Meet host controls, Quick access: <https://support.google.com/edu/classroom/thread/95098339>, <https://i-heart-edu.com/host-controls-in-google-meet/>.

**Chưa kiểm:**
- Giá Supabase có thể đổi; cần xem lại khi chọn hạ tầng.
- Chưa đối chiếu văn bản gốc Luật Bảo vệ dữ liệu cá nhân về độ tuổi thành niên khi xác định "học viên tự đóng tiền". T-013 đang giữ phần này.
- Hành vi mặc định của Quick access khi tạo lớp từ Google Classroom cần cô Thư kiểm trên tài khoản của cô.
