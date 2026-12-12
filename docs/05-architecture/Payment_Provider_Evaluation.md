# T-010 · Đánh giá thanh toán và đặc tả adapter

Codex · 2026-12-07 · IMPLEMENTED, chờ Claude review và Human Owner quyết định D-13. Đây là thiết kế, chưa tích hợp hoặc kiểm thử nhà cung cấp.

## Phạm vi và truy vết

E07 (học phí/thanh toán), G-08, BR-PRO-001/002, BR-ACC-005 và D-10/11/13 → tài liệu này → PAY-01…12 bên dưới. Không sửa backlog, script sinh register hay traceability vì ngoài Allowed files; Claude cập nhật các bảng đó khi review. Chưa chốt ngân hàng, ngân sách hoặc tư cách kinh doanh của cô Thư.

Phạm vi tác động khi triển khai: tạo khoản phải thu và intent ở backend; webhook; đối soát; xác nhận tay trong Teacher Studio; job cấp tài khoản/ghi danh; UNIQUE trong DB; secret môi trường; fixture và test adapter. Không tạo code/config cho các phần này trong task tài liệu.

## Nguồn chính thức

Tất cả URL dưới đây được tra cứu ngày **2026-12-07**. Đây là thông tin công khai, không phải báo giá riêng hoặc xác nhận cô Thư đủ điều kiện.

| Mã | Nguồn | Nội dung dùng |
|---|---|---|
| P1 | https://sepay.vn/bang-gia.html | FREE 0đ/tháng, 50 giao dịch/tháng; có phí vượt mức. STARTUP hiển thị 120.000đ/tháng; hạn mức trong bộ chọn và phí vượt: CHƯA XÁC MINH. Gói SHOP không có API/tích hợp cổng thanh toán, không dùng cho LMS. Giá VAT/phí ngân hàng: CHƯA XÁC MINH. |
| P2 | https://sepay.vn/terms-of-service.html | Khách hàng có thể là cá nhân hoặc tổ chức; hồ sơ duyệt cụ thể của cô Thư: CHƯA XÁC MINH. |
| P3 | https://docs.sepay.vn/them-tai-khoan-ngan-hang.html | Cách kết nối phụ thuộc ngân hàng; kiểm tra đúng hình thức kết nối trước chọn. |
| P4 | https://developer.sepay.vn/vi/sepay-webhooks/xac-thuc | HMAC và timestamp; đối chiếu thêm https://developer.sepay.vn/vi/sepay-webhooks/lap-trinh-webhook cho payload, ACK và retry. |
| P5 | https://developer.sepay.vn/vi/tien-ich-khac/test-mode/tao-webhook | Có Test mode SePay Webhooks; task này chưa sử dụng. |
| P6 | https://payos.vn/bang-gia-payos-2026-goi-mien-phi-goi-pro-va-cach-tinh-phi-tung-giao-dich/ | FREE-100 + PIONEER-500 tổng 600 lượt; PRO theo năm, từ 350đ/lượt, không phải mọi gói đều có giá này. Cá nhân/hộ kinh doanh KienlongBank hoặc MSB có gói 1.000 lượt nhận lại khi hết theo điều kiện chương trình. Tổng giá gói cụ thể và VAT: CHƯA XÁC MINH. |
| P7 | https://payos.vn/cong-thanh-toan-mien-phi-payos-lien-ket-voi-bao-nhieu-ngan-hang-danh-sach-ngan-hang-payos-ho-tro-moi-nhat-2026/ | Cá nhân cần CCCD, eKYC và tài khoản chính chủ; doanh nghiệp cần giấy phép và hồ sơ pháp lý. Không thu CCCD vào LMS; chủ tài khoản làm trực tiếp với nhà cung cấp nếu được duyệt sau này. |
| P8 | https://payos.vn/docs/du-lieu-tra-ve/webhook/ | Schema webhook thanh toán; phản hồi 2xx. |
| P9 | https://payos.vn/docs/tich-hop-webhook/kiem-tra-du-lieu-voi-signature/ | Xác minh signature theo loại API; không lấy quy tắc payouts áp cho payment-requests. |
| P10 | https://payos.vn/docs/moi-truong-test/ | Đã đọc: không cung cấp sandbox/staging riêng; hướng dẫn thử trên production. Task này chỉ cho phép mock, không đăng ký hoặc chuyển tiền. |
| P11 | https://payos.vn/thanh-toan-cho-website-3-cach-nhan-tien-online-va-cach-chon-giai-phap-phu-hop/ | Công bố không có sandbox riêng; chỉ mock ở phạm vi hiện tại, không làm thử giao dịch giá trị nhỏ trên production. |

### Ngân hàng nhận tiền

- SePay: bảng giá P1 liệt kê 12 ngân hàng cho gói có API: Vietcombank, VPBank, ACB, Sacombank, VietinBank, MBBank, BIDV, MSB, TPBank, KienLongBank, ShinhanBank, OCB. Đây không phải cam kết mọi loại tài khoản đều có VA hoặc cùng cách kết nối. Không dùng con số “hơn 30” từ nguồn thứ cấp của G-08.
- payOS theo P7: cá nhân: MB, ACB, BIDV, OCB, MSB, KienlongBank, Co-opBank. Doanh nghiệp: VPBank, MB, ACB, KienlongBank, BIDV, OCB, Shinhan Bank, Vietcombank, Co-opBank, VietinBank. Danh sách dành cho bên nhận tiền; không giới hạn ngân hàng của người trả. Điều kiện riêng của từng kết nối phải xác nhận trước hợp đồng.
- Xác nhận tay: không cần dịch vụ webhook; phí tài khoản/chuyển khoản/QR của ngân hàng **CHƯA XÁC MINH**, không ghi tổng chi phí bằng 0. Có chi phí thời gian đối soát.

## Đánh giá và đề xuất chờ duyệt

Giữ ManualProvider làm mặc định và đường dự phòng: phù hợp khi chưa biết số giao dịch và ngân hàng. Ưu tiên đánh giá kỹ thuật SePay Test mode nếu được giao bước tích hợp; payOS phù hợp luồng link theo đơn nhưng chưa có sandbox riêng theo P11. Không tự chọn nhà cung cấp dựa trên mức phí “từ”. Không đăng ký tài khoản, không dùng khóa thật, không bật live. Điểm khác G-08 cần Claude đồng bộ: sandbox payOS chưa được chứng minh có sẵn.

## Hợp đồng adapter (đề xuất, không phải SDK đã có)

- `createPaymentIntent(obligation)`: đọc số tiền nguyên VND từ máy chủ; nhận obligation_id, phiên bản, hạn thanh toán, mã đơn duy nhất. Trả intent_id, provider_order_id, QR/link, expires_at, environment. Idempotency theo obligation + phiên bản; timeout không tự tạo đơn thứ hai, phải tra cứu/đối soát trước thử lại.
- `verifyWebhook(rawBody, headers)`: giới hạn body, HTTPS, kiểm tra schema và xác thực theo đúng provider/version; trả sự kiện đã xác minh hoặc lỗi, tuyệt đối không cập nhật công nợ ở hàm này.
- `matchTransaction(evt)`: trả MATCHED, REVIEW hoặc REJECTED và lý do. Không cấp tài khoản nếu thiếu một điều kiện bắt buộc.
- ManualProvider không có endpoint webhook: giáo viên đã xác thực bổ sung chọn obligation, đối chiếu sao kê/biên nhận tiền mặt, nhập reference và ghi chú bắt buộc; ghi người xác nhận/thời điểm/audit. Ảnh chuyển khoản do người trả gửi không đủ bằng chứng.

Sự kiện chuẩn hóa: provider, environment, merchant_account, provider_txn_id, provider_order_id, amount_vnd (số nguyên), currency, direction, status, occurred_at, received_at, signature_verified, freshness_verified, raw_digest. Trường không có ở nguồn để null, không tự bịa. SePay dùng `id`, `code`/VA theo hợp đồng, `transferAmount`, `transferType`; payOS dùng `reference`, `orderCode`, `paymentLinkId`, `amount`, `currency`, `data.code`. Khóa payOS reference phải được kiểm chứng về phạm vi duy nhất trước triển khai; namespace thêm merchant account/environment. Mã đơn không phải mã giao dịch.

## Pipeline webhook và chống cấp trùng

1. Tách route/config test và live; chỉ cho phép provider/account đã cấu hình. HTTPS và IP allowlist nếu có danh sách chính thức chỉ là lớp phụ; chữ ký mới là bằng chứng nguồn. Không tin URL return/cancel hoặc trạng thái từ trình duyệt.
2. SePay HMAC: xác minh `X-SePay-Timestamp` số hợp lệ, sai lệch tối đa 300 giây; HMAC-SHA256 trên timestamp + dấu chấm + raw body theo P4, so sánh constant time; thiếu/sai key hoặc header thì từ chối. Không bật chế độ không xác thực/API key thay cho HMAC ở luồng tự động này.
3. payOS: dùng bộ xác minh payment webhook chính thức với checksum key ở máy chủ, không tự dùng ví dụ payouts. Kiểm tra chữ ký trước tin data. P8 có transactionDateTime nhưng không chứng minh có timestamp ký cho từng lần gửi; không đánh đồng thời gian giao dịch với thời gian gửi. `freshness_verified=false` nếu chưa chứng minh được. Theo yêu cầu timestamp G-08, trường hợp này vào REVIEW, đối soát server-to-server theo đơn/account bằng credentials riêng hoặc xác nhận tay; không tự VERIFIED chỉ nhờ chữ ký. Timestamp cũ hợp lệ do retry cũng xử lý đối soát, không mất giao dịch.
4. Kiểm tra mã giao dịch không rỗng, mã đơn/intent/VA thuộc obligation còn hiệu lực và đúng merchant account/môi trường. SePay thiếu currency trong schema: chỉ ánh xạ VND khi cấu hình tài khoản và hợp đồng nguồn bảo đảm VND; chưa xác minh thì REVIEW. payOS currency phải chính xác VND. Không suy luận từ amount.
5. Chỉ nhận tiền vào và trạng thái thành công; với payOS kiểm tra cả success/code và data.code sau xác minh. Kiểm tra số tiền nguyên dương **khớp chính xác** khoản phải thu đã khóa phiên bản. Thiếu/thừa, đơn hết hạn/hủy, sai tài khoản/mã, giao dịch không rõ → hàng chờ, không cấp tài khoản; D-10/11 chưa được quyết thay khách.
6. Lưu inbox bền vững và UNIQUE(provider, environment, merchant_account, provider_txn_id). Cùng ID cùng dữ liệu là retry an toàn; cùng ID khác amount/order/hash phải báo xung đột, không ghi đè. Không chỉ chống trùng bằng amount/nội dung. Trong DB transaction khóa obligation, chống trả hai lần; giao dịch thứ hai cho đơn đã trả đưa REVIEW.
7. Trong cùng transaction ghi Payment VERIFIED, cập nhật obligation và tạo outbox job UNIQUE(offer_id). Job kiểm tra offer được duyệt **và** payment VERIFIED trước tạo/dùng lại tài khoản, ghi danh; UNIQUE(student_id,class_id) cho ACTIVE/PAUSED. Job lỗi được retry idempotent; không tạo tài khoản mới cho học sinh cũ. Refund/reversal không tự xóa tài khoản hoặc lịch sử học.
8. ACK đúng format provider sau khi inbox đã commit, kể cả REVIEW: payOS trả 2xx; SePay HMAC trả 200/201 và JSON `{"success":true}` (ưu tiên 201 để tương thích webhook cũ theo P4). Lỗi lưu trữ trả 5xx; không giả định mọi lỗi đều được provider retry, cần đối soát bù. Sai xác thực trả 401, body/schema sai trả 400. Duplicate đã commit trả thành công. Worker lỗi không làm mất inbox; đối soát định kỳ và hàng chờ cho cô Thư xử lý. Không log secret/full số tài khoản; raw payload có quyền và hạn lưu riêng theo T-013.

## AC và ca kiểm thử cần thực thi khi có code

Mọi dữ liệu dưới đây là **GIẢ LẬP**: offer DEMO-O1 đã duyệt, obligation DEMO-B1 = 100.000 VND, merchant DEMO-M1; không chứa học sinh thật.

| ID | Kích thích | Kết quả bắt buộc |
|---|---|---|
| PAY-01 | Chữ ký sai hoặc thiếu secret | 401, không ghi VERIFIED/job |
| PAY-02 | SePay timestamp lệch 301 giây; timestamp không phải số | Từ chối; đối soát riêng, không cấp tài khoản |
| PAY-03 | payOS hợp lệ nhưng freshness chưa chứng minh | REVIEW, không cấp tự động |
| PAY-04 | Sai order/account/environment hoặc currency USD/không xác định | REVIEW/REJECTED, không cấp |
| PAY-05 | 99.999 hoặc 100.001 VND | REVIEW, không coi đã trả đủ |
| PAY-06 | Tiền ra/thất bại/hủy/đơn hết hạn | Không VERIFIED |
| PAY-07 | Hai request cùng transaction đồng thời | Một payment/job; cả retry ACK an toàn |
| PAY-08 | Cùng ID khác nội dung; hai ID cùng obligation | Xung đột/hàng chờ; không cấp hai lần |
| PAY-09 | Payment hợp lệ nhưng offer chưa duyệt | Không cấp tài khoản/ghi danh |
| PAY-10 | DB lỗi trước commit; worker lỗi sau commit | 5xx trước commit; retry worker không mất tiền/không cấp trùng |
| PAY-11 | Manual thiếu ghi chú, sai quyền hoặc chỉ có ảnh chuyển khoản | Từ chối; xác nhận hợp lệ có audit |
| PAY-12 | Đủ điều kiện, học sinh đã có tài khoản; gửi return URL giả | Dùng lại tài khoản một lần; return URL không thay trạng thái |

Các ca trên là đặc tả test, **chưa chạy**. Kiểm tra tài liệu bằng UTF-8, liên kết nội bộ và assertions coverage; lint/typecheck/test/build sản phẩm không áp dụng vì chưa có code. Chưa quyết giá, ngân hàng, xử lý lệch tiền, refund hoặc bật production thay Human Owner.
