# T-013 · Thiết kế quyền riêng tư và đồng ý

Codex · 2026-12-07 · IMPLEMENTED, chờ Claude review. Đây là đề xuất thiết kế, không phải kết luận tuân thủ pháp luật hoặc chính sách đã được khách duyệt. D-19/D-27 còn OPEN; dev/staging chỉ dùng dữ liệu giả có nhãn.

## Phạm vi và truy vết

G-14, BR-PRO-005, BR-ACC-007/008/014, AC-12/13/18 → tài liệu này → PRIV-01…12. Nguồn nghiệp vụ: Blueprint V2.1 §08, §17–19, §26; G-14 và ADR-005. Không tự mở rộng Parent Mode thành tài khoản phụ huynh riêng hoặc cấp tài khoản trước thanh toán.

Phạm vi tác động khi triển khai: form tuyển sinh; xác minh người đại diện; Parent Mode; upload/ghi âm; xuất bản website; thông báo; middleware phân quyền; nhật ký; tác vụ xóa; bản sao lưu; hợp đồng hosting/email/media/thanh toán. Task chỉ tạo tài liệu này. Không sửa governance ngoài Allowed files; mapping trên là truy vết tại chỗ để Claude đồng bộ register/backlog sau review.

## Đối chiếu văn bản gốc

Nguồn chính thức, truy cập **2026-12-07**: [Luật 91/2025/QH15, Công báo 971–972](https://congbao.chinhphu.vn/van-ban/luat-so-91-2025-qh15-45578/57730.htm), PDF đính kèm; [Nghị định 356/2025/NĐ-CP, Công báo 18](https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-356-2025-nd-cp-468371.htm), PDF đính kèm. Bảng dưới là diễn giải ngắn, không trích nguyên văn.

| Điều luật, trang in Công báo | Điểm đã đối chiếu |
|---|---|
| 19, tr.23–24 | Có ngoại lệ không cần đồng ý; vẫn có trách nhiệm giám sát. |
| 20, tr.24–25 | Chuyển xuyên biên giới bao gồm dùng nền tảng nước ngoài; có đánh giá tác động và ngoại lệ. |
| 24, tr.27–28 | Đại diện thực hiện quyền; công bố/tiết lộ đời tư trẻ từ đủ 7 tuổi cần cả hai đồng ý. |
| 38, tr.36–37 | Hiệu lực 01/01/2026; miễn/hoãn có điều kiện cho một số chủ thể và nghĩa vụ, không miễn toàn bộ. |

Nghị định 356: đã đọc Điều 5–6, tr.5–8 Công báo: thủ tục quyền có thời hạn; đồng ý phải kiểm chứng được và không mặc định bật. Chưa kết luận tình trạng sửa đổi/hợp nhất toàn bộ tại ngày triển khai; luật sư cần kiểm tra lại, kể cả văn bản sửa đổi sau ban hành.

Đối chiếu bổ sung bản gốc [Nghị định 356, Điều 41/42, tr.38 Công báo](https://congbao.cdnchinhphu.vn/180507251028987904/2026/1/17/356signed-1768638052103952849513.pdf), truy cập 2026-12-07:

- Điều 41: nhóm nhỏ/khởi nghiệp có lựa chọn miễn các nghĩa vụ được liệt kê trong 5 năm; hộ kinh doanh/siêu nhỏ là nhóm riêng, không gộp vào mốc này. Có điều kiện loại trừ về dịch vụ xử lý, dữ liệu nhạy cảm và quy mô tích lũy. Danh sách miễn không gồm Điều 20.
- Điều 42: bản gốc quy định hiệu lực từ 01/01/2026 và chấm dứt hiệu lực Nghị định 13/2023. Đây không phải xác nhận văn bản hợp nhất hiện hành. D-27 phải đối chiếu Nghị định 392/2026 và các sửa đổi trước áp dụng.

Phân biệt với G-14: không diễn giải yêu cầu cả hai đồng ý thành quy tắc luật định cho mọi xử lý nội bộ. BR-PRO-005 được dùng làm chính sách sản phẩm bảo vệ việc công bố. Không tự áp ngoại lệ Điều 19 hoặc miễn/hoãn Điều 38 cho lớp cô Thư khi chưa xác định tư cách và dữ liệu thực tế.

## Danh mục mục đích đề xuất

Các hàng sau là thiết kế sản phẩm của Codex; căn cứ xử lý cụ thể chờ D-27. Không dùng một ô “đồng ý tất cả”.

| Mã | Mục đích / dữ liệu tối thiểu | Quyền và lựa chọn |
|---|---|---|
| P-ADM | Tư vấn/tuyển sinh: tên gọi học sinh, nhóm tuổi/lớp, chương trình, liên hệ người đại diện | Chỉ cô Thư; thông báo trước gửi form. Không thu CCCD, địa chỉ nhà chi tiết hoặc học bạ mặc định. |
| P-LEARN | Tổ chức học: mã học sinh, ghi danh, bài nộp, điểm, chuyên cần, nhận xét | Học sinh và đại diện chỉ dữ liệu được cấp quyền; cô Thư quản lý. Nêu rõ phần cần thiết cho dịch vụ, không gộp với truyền thông. |
| P-VOICE | Audio bài nói: file bài nộp và phản hồi | Nội bộ lớp theo quyền, không mặc định cho bạn học tải hoặc xem. Không nhận diện sinh trắc học. Nếu từ chối, cô Thư trao đổi phương án đánh giá trực tiếp; chưa hứa mọi bài đều có phương án thay. |
| P-BILL | Học phí: khoản phải thu, số tiền, mã giao dịch, trạng thái, liên hệ nhận thông báo | Cô Thư và Parent Mode đúng con; học sinh không thấy sao kê đầy đủ. Nhà cung cấp chỉ nhận mã đơn không mang tên trẻ và trường cần thiết. |
| P-NOTICE | Thông báo lớp/học phí, email liên hệ | Tách thông báo vận hành khỏi quảng cáo; lựa chọn kênh được hỗ trợ, không đưa điểm/đời tư vào tiêu đề email. |
| P-PUBLIC | Công bố ảnh, giọng nói, bài mẫu, thành tích | Tắt mặc định; chọn từng tài sản, mục đích, nơi đăng và thời hạn. Với trẻ từ đủ 7 tuổi, cần cả trẻ và đại diện đồng ý. Không công bố điểm cá nhân/bảng xếp hạng công khai. |
| P-MARKET | Nhận nội dung quảng bá | Tắt mặc định, độc lập việc học/thanh toán; từ chối không làm mất quyền học. Chưa xây chiến dịch marketing trong task này. |
| P-RECORD | Ghi hình buổi học | Tắt theo D-16; không suy ra quyền ghi hình từ đồng ý nộp audio bài nói. |

Không gửi dữ liệu học sinh cho công cụ AI. Không tracker quảng cáo, không analytics nhận diện trẻ trong thiết kế mặc định.

## Luồng đồng ý và thu hồi

1. Trước khi thu thập, hiển thị thông báo Việt–Anh: người phụ trách và liên hệ, dữ liệu, mục đích, bên nhận, nơi xử lý dự kiến, thời hạn, quyền và cách yêu cầu. Chỉ dùng nhà cung cấp đã duyệt; chưa biết nơi xử lý thì không thu dữ liệu thật.
2. Cô Thư xác minh quan hệ đại diện ngoài luồng hoặc qua liên hệ đã xác minh; lưu phương thức, người kiểm tra, thời điểm và kết quả. Không coi người biết mật khẩu con là đại diện hợp pháp. Có tranh chấp thì khóa công bố và chuyển cô Thư xử lý; không tự yêu cầu tải giấy tờ định danh lên LMS.
3. Đồng ý tùy chọn tách theo mục đích, không tích sẵn. Với P-PUBLIC, lưu sự chấp thuận của đại diện và của trẻ khi thuộc nhóm tuổi cần thiết; chưa rõ tuổi hoặc quan hệ thì chặn công bố. Trẻ từ chối thì không công bố dù đại diện đã đồng ý. Trẻ không phải trẻ em theo pháp luật cần luồng chủ thể tự quyết phù hợp, chờ luật sư xác định mốc/ngoại lệ.
4. Máy chủ lưu ConsentEvent bất biến: subject_id, representative_id nếu có, purpose, asset/channel scope, notice_version và bản nội dung tương ứng, actor, verification_method, granted/refused/withdrawn, timestamp, expires_at nếu có. Lưu ít metadata, không lưu PIN/OTP hoặc toàn bộ IP vô thời hạn. Sửa bằng sự kiện mới, không ghi đè bằng chứng cũ.
5. Mỗi lần upload/công bố/gửi chiến dịch, máy chủ kiểm tra mục đích, scope, phiên bản, hiệu lực và quyền hiện tại. Hàng đợi phải kiểm tra lại lúc thực thi. Consent không cấp quyền truy cập sang con khác; Parent Mode vẫn xác thực riêng theo D-08.
6. Thay mục đích, thêm nơi công bố hoặc thêm bên nhận thì xin lại lựa chọn liên quan trước sử dụng mới. Không tự chuyển refused thành granted khi nâng phiên bản thông báo.
7. Parent Mode có lối yêu cầu thu hồi; cô Thư tiếp nhận cả qua liên hệ ngoài web sau xác minh. Thu hồi cập nhật ngay trạng thái nội bộ, chặn việc mới, hủy hàng đợi liên quan và gỡ bản công bố thuộc quyền kiểm soát. Yêu cầu bên nhận gỡ/xóa và ghi phản hồi. Không hứa thu hồi được ảnh đã được người khác sao chép.
8. Thu hồi tùy chọn không khóa việc học. Nếu yêu cầu ảnh hưởng dữ liệu cốt lõi hoặc có căn cứ phải giữ, cô Thư giải thích phạm vi dừng/giữ và chuyển luật sư xem xét; không tự xóa giao dịch hoặc lịch sử học đang cần bảo toàn.

## Lưu trữ, yêu cầu quyền và xóa

Các hạn sau là **đề xuất vận hành cần khách và luật sư duyệt**, không phải thời hạn pháp luật. Tính từ sự kiện trong bảng; không bật job xóa production trước khi duyệt.

| Nhóm | Hạn đề xuất / điểm bắt đầu | Xử lý |
|---|---|---|
| Hồ sơ tư vấn không ghi danh | 90 ngày từ lần liên hệ cuối | Hỏi duy trì nếu cần; hết hạn xóa liên hệ và bài đầu vào chưa cần giữ. |
| Bài nộp/audio/điểm/tiến độ | Trong khóa + 12 tháng từ kết thúc quan hệ học | Xem nghĩa vụ lưu và nhu cầu xuất dữ liệu trước xóa; giữ lịch sử khi còn học theo BR-ACC-011. |
| Tài sản công bố | Đến khi hết thời hạn scope hoặc thu hồi, tùy cái đến trước | Gỡ website, bản sinh, thumbnail, CDN cache; thu hồi quyền đọc và link chia sẻ. |
| Payload webhook thô | 30 ngày từ nhận | Mã hóa, quyền hẹp; sau đó xóa payload, chỉ giữ trường giao dịch cần thiết. |
| Nhật ký bảo mật/truy cập | 90 ngày từ sự kiện | Không chứa đáp án, audio, mật khẩu hoặc toàn bộ sao kê. |
| Sao lưu | Vòng quay tối đa 30 ngày từ snapshot | Mã hóa, tách quyền; không dùng làm kho lưu thường xuyên. |
| Chứng từ học phí, bằng chứng đồng ý, legal hold | Chưa ấn định | Luật sư xác định hạn/căn cứ theo từng nhóm trước production; không mặc định giữ vĩnh viễn. |

Yêu cầu xem/sửa/xuất/xóa: tạo request_id, xác minh chủ thể và phạm vi con; lưu received_at, deadline theo loại yêu cầu, người phụ trách, kết quả và thông báo. D-27 phải duyệt ma trận thời hạn theo Điều 5 Nghị định 356 và văn bản còn hiệu lực; không dùng hạn lưu ở bảng trên làm thời hạn trả lời yêu cầu. Đề xuất hàng đợi cảnh báo hàng ngày và phản hồi ban đầu trong 1 ngày làm việc; đây là mục tiêu nội bộ, chưa phải bằng chứng đáp ứng pháp luật.

Xóa theo job có thể chạy lại an toàn: lập danh sách dữ liệu và nhà cung cấp; phân loại phần được xóa/ẩn danh/phải giữ kèm căn cứ và ngày xét lại; duyệt phạm vi; thu hồi phiên/quyền chia sẻ; xóa bản chính, bản sinh, chỉ mục, cache, export; gửi yêu cầu bên xử lý; kiểm tra không truy cập được; lưu biên nhận tối thiểu. Bản backup chờ hết vòng quay; tombstone được áp lại trước mở dịch vụ sau restore để dữ liệu đã xóa không sống lại. Legal hold chỉ giữ đúng phần có căn cứ, hạn chế truy cập, không dùng lại cho quảng cáo. Không ghi “đã xóa hoàn toàn” khi bản phụ chưa xử lý xong.

## Nhà cung cấp và sự cố

Trước chọn hosting/email/media/thanh toán: ghi vai trò kiểm soát/xử lý dự kiến, dữ liệu gửi, quốc gia lưu/backup/support, subprocessor, hợp đồng, quyền xóa/xuất, cách báo sự cố. Hosting trong nước không tự loại bỏ luồng xuyên biên giới của email/CDN/support. D-19 và D-27 chặn dùng dữ liệu thật cho đến khi có đánh giá phù hợp; không tự tuyên bố được miễn vì lớp nhỏ.

Nếu có lộ dữ liệu: cô lập truy cập, thu hồi token, bảo toàn bằng chứng hạn chế quyền, báo Human Owner ngay; luật sư xác định nghĩa vụ và thời hạn thông báo theo văn bản hiện hành. Không dùng log chứa dữ liệu thật làm fixture test. Chi tiết threat model do T-012 đảm nhiệm.

## Ca kiểm thử khi có code

Dữ liệu **GIẢ LẬP**: DEMO-S1 8 tuổi, DEMO-G1 đại diện đã xác minh; DEMO-S2 không thuộc G1; DEMO-A1 audio. Đây là đặc tả, chưa chạy test sản phẩm.

| ID | Điều kiện / hành động | Mong đợi |
|---|---|---|
| PRIV-01 | Form mới | P-PUBLIC/P-MARKET tắt; thông báo có phiên bản, không ô gộp. |
| PRIV-02 | G1 đồng ý, S1 từ chối hoặc chưa có bằng chứng trẻ đồng ý | Không công bố A1. |
| PRIV-03 | Quan hệ đại diện/tuổi chưa rõ | Chặn công bố; chuyển xử lý, không tự cấp quyền. |
| PRIV-04 | G1 đọc/export DEMO-S2 hoặc dùng phiên Student | Máy chủ từ chối; không trả metadata con khác. |
| PRIV-05 | Consent hết hạn/sai asset/sai mục đích | Chặn công bố/gửi; không dùng consent cũ thay thế. |
| PRIV-06 | Thu hồi sau khi job đã xếp hàng | Job kiểm tra lại và dừng; gỡ bản đang công bố. |
| PRIV-07 | Từ chối quảng bá | Quyền học và thanh toán giữ nguyên. |
| PRIV-08 | Xóa chạy lại, hoặc provider xóa lỗi | Không mất audit tối thiểu; retry an toàn; chưa đánh dấu hoàn tất khi còn lỗi. |
| PRIV-09 | Restore backup có A1 đã xóa | Áp tombstone trước mở truy cập; A1 không xuất hiện lại. |
| PRIV-10 | Legal hold chỉ áp giao dịch | Chỉ giữ phần có căn cứ/ngày xét lại; audio và quảng bá không bị giữ theo toàn bộ tài khoản. |
| PRIV-11 | Đổi mục đích/nơi công bố hoặc bên nhận; consent cũ refused | Chặn sử dụng mới tới khi có lựa chọn phù hợp; không tự đổi refused thành granted. |
| PRIV-12 | G1 yêu cầu xuất/xóa dữ liệu S1 | Xác minh chủ thể/phạm vi; lưu request_id, received_at, deadline theo ma trận D-27 được duyệt; cảnh báo quá hạn, ghi kết quả/thông báo; không dùng hạn lưu dữ liệu làm hạn phản hồi. |

## Câu hỏi cho luật sư — D-27

1. Tư cách vận hành của cô Thư và vai trò mỗi bên là gì? Ai tiếp nhận yêu cầu, khiếu nại và chịu trách nhiệm?
2. Căn cứ cho P-ADM/P-LEARN/P-VOICE/P-BILL/P-NOTICE là gì; có áp dụng ngoại lệ Điều 19 không, cần chứng minh/giám sát thế nào?
3. Xác minh tuổi, đại diện và sự đồng ý của trẻ bằng cách nào là đủ? Trẻ lớn lên, thay đại diện hoặc cha mẹ tranh chấp xử lý ra sao?
4. Phân loại audio, ảnh, điểm, thông tin tài khoản và dữ liệu sức khỏe nếu vô tình nhận được; có dữ liệu nhạy cảm nào khiến ngoại lệ Điều 38 không áp dụng không?
5. Đối chiếu Điều 20, 21, 22, 33, 38 với Nghị định 356 và mọi sửa đổi hiện hành: cần hồ sơ/nhân sự nào, hạn nộp/cập nhật nào; có miễn/hoãn cụ thể không?
6. Chốt ma trận thời hạn phản hồi/thực hiện/gia hạn theo loại yêu cầu; xử lý yêu cầu chưa xác minh và yêu cầu tới bên xử lý thế nào?
7. Duyệt hạn giữ từng nhóm, đặc biệt chứng từ học phí/bằng chứng đồng ý/backup; căn cứ từ chối xóa và cách thông báo là gì?
8. Hosting/email/CDN/support ở nước ngoài tạo luồng nào; hợp đồng và hồ sơ nào cần hoàn thành trước dùng dữ liệu thật (D-19)?
9. Quy trình thông báo sự cố và liên hệ cơ quan/đại diện gồm những gì; ai thực hiện và thời hạn nào áp dụng?
10. Website giới thiệu lớp kèm nhận học phí có phải thông báo/đăng ký Bộ Công Thương không; điều khoản dịch vụ, hoàn/hủy và nội dung thông báo quyền riêng tư cần gì?
