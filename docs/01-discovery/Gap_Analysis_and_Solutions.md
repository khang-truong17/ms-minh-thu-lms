# Phân tích lỗ hổng và phương án khắc phục

Dự án: APEKS-ELMS-001 · Nguồn: Blueprint V2.1 (04.12.2026) · Ngày lập: 2026-12-07 · Người lập: Claude (AGENT-00/01/04)

Trạng thái: **ĐỀ XUẤT**. Mọi phương án dưới đây cần cô Thư hoặc Human Owner duyệt. Quyết định tương ứng nằm trong [DECISION_LOG.md](../../governance/DECISION_LOG.md) (mã D-xx).

Quy ước độ tin cậy của nguồn:
- **[Chính thức]**: văn bản gốc hoặc trang của tổ chức phát hành.
- **[Thứ cấp]**: bài tổng hợp, blog, trang tư vấn. Cần đối chiếu bản gốc trước khi dùng cho quyết định pháp lý hoặc tài chính.
- **[Tính toán]**: số do nhóm tự đo, có thể chạy lại.

---

## Tổng hợp

| Mã | Lỗ hổng | Mức | Hướng khắc phục chính | Quyết định |
|---|---|---|---|---|
| G-01 | Mô hình dữ liệu vòng lặp: thanh toán treo dưới ghi danh, nhưng ghi danh cần thanh toán trước | Cao | Tách "Đề nghị ghi danh" và "Khoản phải thu" ra khỏi Enrollment; 4 máy trạng thái độc lập | Kỹ thuật, không cần khách |
| G-02 | Kiểm tra đầu vào và học thử khi chưa có tài khoản | Cao | Link làm bài một lần gắn với hồ sơ tuyển sinh, hoặc cô Thư nhập kết quả | D-07 |
| G-03 | Parent Mode trên thiết bị dùng chung; trường hợp nhiều con | Cao | 4 phương án P1–P4, có so sánh với NIST; khuyến nghị P2 kèm biện pháp bù trừ và ghi rõ không đạt NIST; thêm thực thể Người giám hộ | D-08, D-09 |
| G-04 | Khôi phục mật khẩu cho trẻ không có email | Trung bình | Gửi về liên hệ đã xác minh của người giám hộ, hoặc cô Thư cấp link kích hoạt lại | D-08 |
| G-05 | Lệch chính sách học phí (E07-04 vs phiếu bổ sung 08) | Trung bình | Mô hình "Gói học phí" gắn được vào lớp hoặc chương trình | D-25 |
| G-06 | Hình thức học bỏ trống nhưng MVP có Meet/Zoom/ghi hình | Trung bình | Lớp có `delivery_mode` + link họp cấu hình tay; tắt ghi hình | D-06, D-16 |
| G-07 | "Quản lý tài khoản giáo viên" với một giáo viên | Thấp | Một vai trò giáo viên; schema để ngỏ thêm nhân sự | D-23 |
| G-08 | Xác nhận chuyển khoản tự động | Cao | Kiến trúc adapter: xác nhận tay (mặc định) + SePay/payOS ở sandbox | D-13, D-10, D-11 |
| G-09 | Thông báo Zalo: chi phí và điều kiện | Trung bình | MVP: trong web + email + link chat Zalo; ZNS sau khi duyệt | D-21 |
| G-10 | Từ điển Anh–Việt chưa có nguồn bản quyền | Trung bình | Bảng từ do cô Thư soạn theo bộ từ vựng; từ điển đầy đủ chờ nguồn | D-24 |
| G-11 | Chi phí lưu trữ media và ghi hình | Trung bình | Hạn mức, nén, URL có chữ ký; kiểm kê học liệu trước | D-15, D-16 |
| G-12 | Bản quyền đề IELTS, sách giáo khoa | Cao | Sổ đăng ký tài sản trí tuệ + xác nhận quyền khi tải lên | D-03 |
| G-13 | Phạm vi lớn, chưa có ngân sách và thời hạn | Cao | MVP "mỏng": đủ 11 nhóm, mỗi nhóm một luồng cốt lõi | D-20, D-22 |
| G-14 | Pháp lý dữ liệu trẻ em và website có thanh toán | Cao | Luồng đồng ý của người giám hộ và trẻ; quyết định nơi lưu dữ liệu; tư vấn luật sư | D-19, D-27 |
| G-15 | Bảng màu không đạt tương phản ở nhiều cặp | Trung bình | Quy tắc dùng màu theo số đo thực | D-17 |
| G-16 | Một người vận hành toàn bộ | Cao | Nguyên tắc thiết kế "giảm thao tác": thao tác hàng loạt, mẫu, nhập Excel | — |
| G-17 | Tên concept không thống nhất | Thấp | Chờ duyệt thương hiệu | D-17 |
| G-18 | Yêu cầu "To" viết dở trong phiếu gốc | Thấp | Hỏi lại khách, không suy diễn | D-28 |
| G-19 | Quy đổi band IELTS và khác biệt Academic/GT | Trung bình | Bảng quy đổi cấu hình theo biến thể, gắn nhãn "không chính thức" | D-05 |

---

## G-01. Mô hình dữ liệu vòng lặp

**Vấn đề.** Hình 13 của blueprint đặt Tuition/Payment dưới Enrollment. Nhưng BR-ACC-005 yêu cầu phải xác nhận thanh toán **trước** khi tạo tài khoản và ghi danh. Nếu làm đúng theo hình, hệ thống phải tạo Enrollment "giả" để có chỗ treo hóa đơn. Như vậy là mâu thuẫn với chính quy tắc.

**Phương án (kỹ thuật, không cần khách quyết).**

```
AdmissionRequest ──> EnrollmentOffer ──> TuitionObligation ──> PaymentTransaction
 (hồ sơ tuyển sinh)   (lớp + gói phí      (khoản phải thu,       (giao dịch đã xác minh)
                       đã được duyệt)       gắn với Offer)               │
                                                                        ▼
                                          ProvisioningJob (khóa duy nhất theo offer_id)
                                                 │
                              ┌──────────────────┴─────────────────┐
                              ▼                                    ▼
                    StudentAccount (tạo mới hoặc dùng lại)   Enrollment (ACTIVE)
```

- Bốn máy trạng thái tách riêng (mục 17 của blueprint đã gợi ý):
  - Tuyển sinh: REG-01…10.
  - Thanh toán: PENDING → VERIFIED / FAILED / REFUNDED.
  - Tài khoản: NONE → INVITED → ACTIVE → LOCKED.
  - Ghi danh: OFFERED → ACTIVE → PAUSED → COMPLETED / CANCELLED.
- Chống trùng bằng ràng buộc trong cơ sở dữ liệu, không bằng code:
  - `UNIQUE(provider, provider_txn_id)` trên giao dịch.
  - `UNIQUE(offer_id)` trên lần cấp tài khoản.
  - `UNIQUE(student_id, class_id) WHERE status IN ('ACTIVE','PAUSED')` trên ghi danh.
- Toàn bộ chuỗi "xác minh giao dịch → cấp tài khoản → ghi danh" chạy trong một transaction, hoặc dưới dạng job có thể chạy lại an toàn.

## G-02. Kiểm tra đầu vào và học thử khi chưa có tài khoản

**Vấn đề.** Trang `/placement-test` nằm ở website công khai. BR-ACC-002/005 cấm tạo tài khoản trước khi thanh toán. Vậy người chưa đăng ký làm bài kiểm tra trực tuyến bằng cách nào?

| Phương án | Cách làm | Ưu | Nhược |
|---|---|---|---|
| A. Link làm bài một lần | Cô Thư gửi link có chữ ký, hạn 72 giờ, gắn với `admission_id`, chỉ mở đúng một đề đầu vào. Bài làm lưu theo hồ sơ tuyển sinh. Khi cấp tài khoản thì gắn bài làm vào học sinh. | Không vi phạm BR-ACC-002; tái dùng engine bài thi | Phải xây sau khi có engine bài thi (V0.7) |
| B. Kiểm tra trực tiếp | Cô Thư kiểm tra (offline hoặc gọi video) rồi nhập điểm vào hồ sơ tuyển sinh | Rẻ nhất, có ngay ở V0.5 | Không tự động |
| C. Tài khoản tạm | Tạo tài khoản "khách" có hạn | — | **Trái BR-ACC-002**, không khuyến nghị |

**Đề xuất:** dùng B ở V0.5, thêm A ở V0.8. Học thử chỉ ghi nhận trên hồ sơ tuyển sinh (ngày, lớp, có tham gia hay không), không cấp quyền vào LMS. Tài liệu học thử nếu có thì dùng cùng cơ chế link một lần.

## G-03. Parent Mode: thiết bị dùng chung và trường hợp nhiều con

**Vấn đề.**
1. Trẻ và phụ huynh thường dùng chung điện thoại, nên trẻ có thể nhìn thấy hoặc đoán được PIN.
2. Yêu cầu gốc S05-02 (theo dõi nhiều con) cần một thực thể "phụ huynh". Hình 13 không có thực thể này.

**Tham chiếu và giới hạn của nó.** Blueprint **không** bắt buộc tuân thủ NIST. Blueprint chỉ yêu cầu: quyền do máy chủ cấp; thao tác tài chính, đổi liên hệ và khôi phục quyền cần xác thực bổ sung; phương thức cụ thể do khách duyệt (blueprint §08). NIST SP 800-63B-4 được dùng làm **thước đo tham khảo** [Chính thức: [NIST SP 800-63B-4, Authenticators](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/), §3.1.1, §3.1.3]:
- Một PIN được **máy chủ** kiểm tra là một *mật khẩu*, không phải "activation secret" nằm cục bộ trên thiết bị.
- Theo NIST, mật khẩu cần tối thiểu 15 ký tự nếu là yếu tố duy nhất, hoặc 8 ký tự nếu là một phần của xác thực đa yếu tố.
- NIST **không** chấp nhận email làm kênh xác thực ngoài luồng (out-of-band). Mã gửi qua email chỉ dùng được để xác nhận địa chỉ liên hệ hoặc khôi phục, không phải là một yếu tố xác thực.
- Bên xác minh phải giới hạn số lần thử sai.

Hệ quả: **PIN 6 số + mã email không đạt mức NIST.** Đây là đánh đổi giữa tiện dụng và mức bảo mật, nên khách phải biết và chấp nhận rủi ro.

| Phương án | Bảo vệ khỏi trẻ nhìn trộm | So với NIST 800-63B-4 | Chi phí | Phụ thuộc |
|---|---|---|---|---|
| P1. PIN 6 số (máy chủ kiểm tra) | Thấp–vừa | **Không đạt** (quá ngắn so với yêu cầu mật khẩu) | 0 | Không |
| P2. P1 + mã email cho thao tác nhạy cảm | Vừa–cao (trẻ ít khi vào email của cha mẹ) | **Không đạt**: email không phải authenticator hợp lệ | Gần 0 | Dịch vụ email |
| P3. Mật khẩu phụ huynh ≥ 8 ký tự + mã OTP qua SMS hoặc Zalo cho thao tác nhạy cảm | Cao | Gần với MFA. SMS là authenticator "restricted", phải thông báo rủi ro cho người dùng [Cần xác minh chi tiết] | Có phí mỗi tin | Nhà mạng hoặc Zalo OA (G-09) |
| P4. Mật khẩu phụ huynh ≥ 8 ký tự + ứng dụng TOTP (Google Authenticator…) | Cao | Đạt MFA | 0 | Phụ huynh phải cài và dùng app; khó cho người không rành công nghệ |

**Khuyến nghị sản phẩm (để khách chọn, D-08):**
- Khuyến nghị **P2** cho MVP vì dễ dùng với phụ huynh. Kèm các biện pháp bù trừ:
  - PIN được băm bằng Argon2id, chỉ lưu ở máy chủ.
  - Sai 5 lần khóa 15 phút; khóa lặp lại thì thời gian tăng dần và cô Thư được báo.
  - Phiên phụ huynh 20 phút, lưu ở bảng `parent_sessions` trên máy chủ, có thể thu hồi.
  - Có nhật ký các thao tác tài chính.
  - Thông báo gửi tới liên hệ của người giám hộ mỗi khi có thao tác nhạy cảm.
- Ghi rõ trong D-08 rằng P2 **không** đạt NIST. Nếu khách muốn mạnh hơn thì chọn P3 hoặc P4.
- Schema (`guardians`, `parent_sessions`, bảng yếu tố xác thực) được thiết kế để đổi giữa P1–P4 mà không phải sửa cấu trúc dữ liệu.
- **Nhiều con:**
  - Thêm thực thể `Guardian` (liên hệ đã xác minh) và `ParentAccessRelationship` (Guardian ↔ Student, do cô Thư xác nhận).
  - MVP: mỗi lần vẫn vào qua tài khoản của từng con, đúng V2.1.
  - V1.5 (nếu D-09 duyệt): sau khi xác thực OTP người giám hộ thì cho chuyển nhanh giữa các con. Lưu ý: tính năng này tiến gần tới "tài khoản phụ huynh", điều khách đã không chọn ở phiếu bổ sung 09. Vì vậy **phải** có khách duyệt.

## G-04. Khôi phục mật khẩu cho trẻ

Trẻ đăng nhập bằng **tên đăng nhập**, không cần email.
- "Quên mật khẩu" gửi link đặt lại về liên hệ đã xác minh của người giám hộ.
- Nếu chưa có liên hệ đã xác minh, cô Thư cấp lại link kích hoạt một lần (BR-ACC-012). Thao tác này được ghi nhật ký.
- Không bao giờ gửi mật khẩu dạng rõ.

## G-05. Lệch chính sách học phí

- Phiếu gốc chọn E07-04 "Học phí riêng cho lớp 1–1".
- Phiếu bổ sung 08 **không** chọn "Mỗi lớp có mức học phí riêng".

Đề xuất mô hình `TuitionPlan`, có ba loại:
- Tháng.
- Khóa.
- Buổi.

`TuitionPlan` có thể gắn vào chương trình (mặc định) và ghi đè ở cấp lớp nếu cần. Mô hình này đáp ứng được cả hai cách hiểu. Câu hỏi D-25 cho khách: "Lớp 1–1 có mức giá riêng không, hay theo bảng giá chung của chương trình?". Tiền lưu bằng số nguyên VND (`bigint`), không dùng số thực.

## G-06. Hình thức học

Phiếu bổ sung 04 không tích mục nào. Tuy vậy, poster khách cung cấp (Hình 1 trong blueprint) có ghi "Dạy offline / Dạy online / Dạy kèm 1–1". Ba hình thức này đã có bằng chứng, chỉ cần khách xác nhận lại. Lớp kết hợp, Meet/Zoom và ghi hình vẫn còn mở.
- Mỗi lớp có `delivery_mode ∈ {offline, online, one_to_one, hybrid}`, kèm địa điểm hoặc link họp do cô Thư nhập tay.
- Không tích hợp API Meet/Zoom ở MVP.
- Tắt tính năng ghi hình buổi học (S03-16, E06-14) cho đến khi chốt D-06 và D-16. Ghi hình có hình ảnh và giọng nói trẻ em, nên cần thêm sự đồng ý (G-14).

## G-07. Tài khoản giáo viên

- Bảng `staff` có cột `role`, nhưng chỉ dùng một vai trò `teacher_admin` và giao diện chỉ dành cho một người.
- Thêm trợ giảng sau này không cần đổi schema.
- Câu hỏi D-23: "Có dự định thuê trợ giảng hoặc giáo viên khác không?".

## G-08. Xác nhận chuyển khoản tự động

**Bối cảnh.** Mã VietQR tĩnh không cho biết tiền đã vào tài khoản hay chưa. Cần một bên trung gian theo dõi tài khoản hoặc cổng thanh toán.

| Tiêu chí | SePay | payOS | Chỉ VietQR + xác nhận tay |
|---|---|---|---|
| Cách hoạt động | Theo dõi biến động tài khoản ngân hàng, gửi webhook | Tạo link thanh toán, webhook có checksum | Hiện QR theo chuẩn NAPAS, cô Thư đối chiếu sao kê |
| Ngân hàng nhận tiền | Bảng giá chính thức liệt kê 12 ngân hàng cho gói có API: VCB, VPBank, ACB, Sacombank, VietinBank, MB, BIDV, MSB, TPBank, KienLongBank, Shinhan, OCB [Chính thức: [SePay bảng giá](https://sepay.vn/bang-gia.html), 2026-12-07, theo T-010]. Con số "hơn 30" ở bản trước lấy từ nguồn thứ cấp, đã bỏ | Cá nhân: MB, ACB, BIDV, OCB, MSB, KienlongBank, Co-opBank [Chính thức: payOS, theo T-010] | Mọi ngân hàng có VietQR |
| Khớp giao dịch | Mã thanh toán trong nội dung chuyển khoản, hoặc **tài khoản ảo (VA) riêng cho từng đơn** để tránh khách ghi sai nội dung [Chính thức: [SePay API VA theo đơn](https://docs.sepay.vn/api-va-theo-don-hang.html)] | Mã đơn hàng trong link | Thủ công |
| Xác thực webhook | HMAC-SHA256, từ chối timestamp lệch quá 5 phút; `sepay_id` là khóa duy nhất chống gửi trùng [Chính thức: [SePay lập trình webhook](https://developer.sepay.vn/vi/sepay-webhooks/lap-trinh-webhook)] | Client ID + API Key + Checksum Key; SDK có hàm xác minh webhook [Chính thức: [payOS SDK](https://payos.vn/docs/sdks/back-end/net)] | Không cần |
| Phí | FREE: 0 đ/tháng, 50 giao dịch; STARTUP: 120.000 đ/tháng; phí vượt mức và VAT **chưa xác minh** | FREE-100 + PIONEER-500; PRO từ 350 đ/lượt; giá gói và VAT **chưa xác minh** | Phí ngân hàng **chưa xác minh** (không ghi là 0) |
| Môi trường thử | Có Test mode cho webhook | **Không có sandbox riêng** [Chính thức: [payOS môi trường test](https://payos.vn/docs/moi-truong-test/)]; chỉ dùng mock | — |

**Đề xuất:**
1. Interface `PaymentProvider` với ba hàm:
   - `createPaymentIntent(obligation)`.
   - `verifyWebhook(rawBody, headers)`.
   - `matchTransaction(evt)`.
2. `ManualProvider` (cô Thư xác nhận tiền mặt hoặc chuyển khoản, bắt buộc ghi chú, có nhật ký) là phương án **mặc định và luôn có**, kể cả khi đã có tích hợp.
3. `SePayProvider` chỉ chạy Test mode. `PayOSProvider` chỉ dùng **mock**, vì payOS không có sandbox, và **không** thử giao dịch thật trên production. Cả hai giữ nguyên như vậy cho tới khi Human Owner duyệt live (prompt §23).
   - Webhook payOS chưa chứng minh có timestamp ký cho từng lần gửi. Vì vậy giao dịch qua payOS vào hàng chờ REVIEW, hoặc phải đối soát máy chủ–máy chủ trước khi VERIFIED. Không VERIFIED chỉ dựa vào chữ ký. Chi tiết: [Payment_Provider_Evaluation.md](../05-architecture/Payment_Provider_Evaluation.md).
4. Mỗi webhook phải kiểm tra đủ:
   - Chữ ký và nguồn gửi.
   - Timestamp chống phát lại.
   - Mã giao dịch duy nhất.
   - Mã đơn.
   - Đơn vị tiền VND.
   - Số tiền **khớp chính xác** với khoản phải thu. Thiếu hoặc thừa thì chuyển sang hàng chờ cô Thư xử lý, chờ D-11.
   - Trạng thái giao dịch.
5. Ảnh chụp màn hình chuyển khoản **không** được tính là bằng chứng để cấp tài khoản (prompt §13).

Câu hỏi D-13 cho khách: ngân hàng nhận tiền, có đăng ký kinh doanh hay không (một số dịch vụ yêu cầu), mức phí chấp nhận được.

## G-09. Thông báo Zalo

**Bối cảnh:**
- Muốn gửi ZNS cần Official Account (OA) đã được Zalo xác thực, số điện thoại người nhận, và mẫu tin được duyệt [Thứ cấp: [FPT Shop](https://fptshop.com.vn/tin-tuc/thu-thuat/zalo-zns-la-gi-174686), [Infobip](https://infobip.com/docs/zalo/get-started)].
- Đơn giá mỗi tin theo các nguồn thứ cấp **không thống nhất**: khoảng 200–360 đồng/tin, tùy loại và thời gian phản hồi [Thứ cấp: [CellphoneS](https://cellphones.com.vn/sforum/zalo-thu-phi-nguoi-dung), [Nhanh.vn](https://pos.manual.nhanh.vn/pos/cai-dat/gui-zalo-zns/cac-loai-tin-cua-oa)]. Cần xem bảng giá chính thức trên trang quản lý OA.
- Có nguồn cho biết API OA chỉ mở từ gói "Tăng trưởng" trở lên [Thứ cấp: [Quasa](https://quasa.io/vi/media/chon-goi-zalo-oa-the-nao-khi-api-chi-mo-tu-tang-truong)].

**Đề xuất:**
- MVP có ba kênh:
  - (1) Thông báo trong web, có trạng thái đã đọc.
  - (2) Email giao dịch, có trạng thái gửi thành công hoặc thất bại.
  - (3) Nút "Nhắn Zalo cô Thư" dùng link `zalo.me/<số>`. Cách này không tốn phí, chỉ mở chat thủ công, không gửi tự động.
- ZNS làm ở V1.5 sau khi khách có OA đã xác thực và duyệt chi phí (D-21).
- Hệ thống chỉ ghi "đã gửi" khi kênh gửi trả kết quả thành công (prompt §24).

## G-10. Từ điển Anh–Việt

Tìm kiếm **chưa thấy** bộ dữ liệu Anh–Việt nào có giấy phép rõ ràng, dùng được cho sản phẩm thương mại. Các nguồn tìm được hoặc là GPL, hoặc CC BY-NC-ND (cấm dùng thương mại), hoặc không ghi giấy phép [Thứ cấp: kết quả tìm kiếm 2026-12-07, [SourceForge veendic (GPLv2)](https://sourceforge.net/projects/veendic/), [Språkbanken (CC BY-NC-ND)](https://www.nb.no/sprakbanken/?p=35885)].

**Đề xuất:**
- MVP: khi luyện đọc, chức năng "tra từ" chỉ tra trong **bộ từ vựng do cô Thư soạn** cho bài đó. Đây là nội dung thuộc quyền sở hữu của cô Thư.
- Từ điển đầy đủ (E04-13) chờ D-24. Các lựa chọn:
  - Dữ liệu trích từ Wiktionary (CC BY-SA, phải ghi nguồn và chia sẻ lại dữ liệu cùng giấy phép).
  - Mua giấy phép thương mại.
  - Liên kết ra từ điển bên ngoài.

## G-11. Chi phí lưu trữ media

- Lưu trữ riêng tư (private bucket). Chỉ truy cập qua URL có chữ ký, hạn 5–15 phút, sau khi máy chủ kiểm tra quyền.
- Hạn mức:
  - Ghi âm ≤ 5 phút/bài, nén Opus/WebM.
  - Ảnh nộp bài thu nhỏ còn ≤ 2 MB.
  - Video bài giảng: ưu tiên link YouTube "không công khai" do cô Thư quản lý, hoặc tải lên có giới hạn dung lượng.
- Cần kiểm kê học liệu hiện có (số tệp, tổng dung lượng) trước khi chọn gói lưu trữ (D-15).

## G-12. Bản quyền học liệu

- Sổ đăng ký tài sản trí tuệ `governance/IP_REGISTER.md` (tạo ở V0.2) liệt kê font, icon, minh họa, mascot, ảnh, học liệu và thư viện.
- Khi cô Thư tải học liệu lên, phải tích "Tôi có quyền sử dụng tài liệu này cho lớp học". Lựa chọn được ghi nhật ký kèm thời điểm.
- Không nhập sẵn đề IELTS hay nội dung sách giáo khoa. Hệ thống chỉ cung cấp **cấu trúc** để cô Thư nhập nội dung hợp lệ. Các bộ sách Tiếng Anh 6–9 theo chương trình GDPT 2018 gồm Global Success, i-Learn Smart World, Friends Plus, Right on! và một số bộ khác [Thứ cấp: [Giáo dục Việt Nam](https://giaoduc.net.vn/duong-di-rieng-cua-sach-tieng-anh-o-bac-pho-thong-post227535.gd), [Hoatieu](https://hoatieu.vn/tai-lieu/phieu-nhan-xet-danh-gia-sgk-moi-lop-9-mon-tieng-anh-224719)]. Câu hỏi D-03: cô Thư dạy theo bộ nào?

## G-13. Phạm vi so với nguồn lực

Khách chọn cả 11 nhóm "cần ngay", nhưng chưa có ngân sách, thời hạn và số học viên.

**Đề xuất "MVP mỏng":** đủ 11 nhóm, mỗi nhóm chỉ có **một luồng cốt lõi** chạy đúng từ đầu đến cuối, gồm:
- Tuyển sinh → duyệt → thu phí (xác nhận tay) → cấp tài khoản.
- Lớp, lịch, điểm danh.
- Bài giảng có tệp và media.
- Bài tập 6 dạng câu hỏi cơ bản, kèm ghi âm.
- Bài thi có đếm giờ.
- Một đề IELTS mẫu đủ 4 kỹ năng (nội dung do cô Thư cung cấp).
- 4 mẫu game.
- Parent Mode: xem điểm, lịch, điểm danh, bài tập và báo cáo; xem học phí và thanh toán qua thông tin VietQR; nhắn tin cho cô Thư. Phụ huynh **không** được làm bài, thi, sửa điểm (BR-ACC-008). Các thao tác đề xuất **lùi** sang V1.5 và cần khách duyệt qua D-20: xin nghỉ, đổi lịch (blueprint §10 ghi là "đề xuất"), xem nhiều con (D-09), quản lý khóa phụ huynh ngoài thao tác đặt lại.
- Báo cáo điểm, chuyên cần, tiến độ. Xuất Excel/PDF nằm ở mức Should theo blueprint §23; đưa Excel vào MVP chỉ là đề xuất, cần D-20.

Chi tiết từng yêu cầu ở [REQUIREMENTS_REGISTER.md](../../governance/REQUIREMENTS_REGISTER.md): 156 đề xuất MVP, 39 thuộc module dùng chung, 15 làm sau, 10 chờ làm rõ, 2 bị thay thế, 1 ngoài phạm vi (sau khi sửa theo review T-016).

## G-14. Pháp lý: dữ liệu trẻ em và website thanh toán

*Đây không phải tư vấn pháp lý. Nội dung dưới đây là danh sách việc cần luật sư xác nhận.*

**Dữ liệu cá nhân:**
- Luật Bảo vệ dữ liệu cá nhân số **91/2025/QH15** có hiệu lực từ **01/01/2026**, thay thế Nghị định 13/2023/NĐ-CP [Chính thức: [Công báo số 971+972, 24/7/2025](https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/6/45578/57730-1-2025971-97291-2025-qh15.pdf); Thứ cấp: [LexData](https://lexdata.vn/van-ban-phap-luat/luat-bao-ve-du-lieu-ca-nhan-2025/)].
- **Điều 24:** người đại diện theo pháp luật thực hiện quyền thay cho trẻ. Việc **công bố hoặc tiết lộ** thông tin đời tư của trẻ **từ đủ 7 tuổi** cần sự đồng ý của **cả trẻ và người đại diện** [Thứ cấp: [PLO](https://plo.vn/cong-bo-du-lieu-ca-nhan-cua-tre-tu-7-tuoi-phai-duoc-tre-va-nguoi-dai-dien-dong-y-post888944.html), [Luật Trí](https://luattri.com/library/luat/91-2025-qh15-bao-ve-du-lieu-ca-nhan)]. Một số nguồn diễn giải rộng hơn, cho rằng **mọi** việc xử lý dữ liệu đều cần cả hai bên đồng ý [Thứ cấp: [NLĐ](https://nld.com.vn/tu-1-1-2026-kich-hoat-quyen-nang-buoc-nguoi-khac-quen-minh-196251231100954109.htm)]. Đối chiếu nguyên văn (T-013): yêu cầu cả hai bên đồng ý thuộc phạm vi **công bố hoặc tiết lộ**. Việc áp quy tắc này cho công bố là **chính sách sản phẩm thận trọng** (BR-PRO-005), không phải kết luận nguyên văn luật cho mọi việc xử lý.
- **Điều 20 (chuyển dữ liệu ra nước ngoài):** nếu máy chủ đặt ngoài Việt Nam (ví dụ Supabase vùng Singapore), có thể phải lập hồ sơ đánh giá tác động và nộp trong 60 ngày theo Mẫu 09, Nghị định 356/2025/NĐ-CP [Thứ cấp: [DPO.vn](https://dpo.vn/mien-tru-lap-ho-so-danh-gia-tac-dong-chuyen-du-lieu-ca-nhan-ra-nuoc-ngoai/), [baovedlcn.vn](https://baovedlcn.vn/ho-so-danh-gia-tac-dong-chuyen-du-lieu-ca-nhan-ra-nuoc-ngoai/)]. ~~Doanh nghiệp siêu nhỏ được miễn 5 năm~~: **đã sửa theo T-013**. Đối chiếu bản Công báo cho thấy Điều 38 có miễn hoặc hoãn có điều kiện cho một số chủ thể và nghĩa vụ, nhưng **không** miễn nghĩa vụ ở Điều 20. Cũng không được gộp "siêu nhỏ hoặc hộ kinh doanh" với mức 5 năm dành cho doanh nghiệp nhỏ/khởi nghiệp. Tư cách của cô Thư chưa rõ. Ngoài ra, Nghị định 392/2026 (hiệu lực khoảng 15/11/2026 theo kết quả tìm kiếm) có thể đã sửa Nghị định 356, **chưa đối chiếu**. Cả hai điểm chuyển cho luật sư (D-27). Chi tiết: [Privacy_Consent_Design.md](../07-security/Privacy_Consent_Design.md).
- **Mức phạt** theo nguồn thứ cấp: tối đa 5% doanh thu năm trước, hoặc 3 tỷ đồng.

**Website có chức năng ghi danh và thanh toán trực tuyến:** có thể phải **thông báo website thương mại điện tử** với Bộ Công Thương tại online.gov.vn (Nghị định 52/2013, sửa đổi bởi Nghị định 85/2021). Chưa tìm thấy hướng dẫn riêng cho dịch vụ dạy học [Chính thức: [Bộ Công Thương](https://moit.gov.vn/tin-tuc/thong-bao/huong-dan-doanh-nghiep-hoan-thien-thu-tuc-thong-bao-website-thuong-mai-dien-tu-voi-bo-cong-thuong.html)].

**Biện pháp đưa vào thiết kế (làm được ngay, có thể đảo ngược):**
1. Khi ghi danh, ghi nhận **đồng ý của người giám hộ** và **đồng ý của trẻ từ đủ 7 tuổi**, mỗi mục đích một lần: học tập, ghi âm, công bố thành tích, nhận thông báo. Có phiên bản văn bản, thời điểm và kênh.
2. Mặc định **không công bố** ảnh, giọng nói, điểm của trẻ. Trang `/achievements` chỉ hiển thị khi có đồng ý cho đúng mục đích "công bố".
3. Thu thập tối thiểu: không cần CCCD, không cần địa chỉ chi tiết.
4. Có chính sách lưu trữ và xóa. Người giám hộ có thể yêu cầu xóa dữ liệu.
5. Nhật ký truy cập dữ liệu nhạy cảm.
6. Quyết định nơi lưu dữ liệu (D-19): máy chủ ở Việt Nam, hoặc ở nước ngoài kèm hồ sơ Điều 20.
7. D-27: nhờ luật sư xác nhận ba việc: cách hiểu Điều 24, nghĩa vụ theo Điều 20, và nghĩa vụ thông báo với Bộ Công Thương.

## G-15. Bảng màu và độ tương phản

Tỷ lệ tương phản theo WCAG 2.x [Tính toán: công thức relative luminance của WCAG]. Ngưỡng AA: chữ thường cần 4,5:1; chữ lớn và thành phần giao diện cần 3:1.

| Chữ \ Nền | Trắng | Cotton Candy | Cherry Blossom | Blush Pink | Lavender | Mint | Peach | Sky Blue | Rose Pink |
|---|---|---|---|---|---|---|---|---|---|
| Plum Text `#493244` | 11,52 ✅ | 10,58 ✅ | 9,01 ✅ | 7,62 ✅ | 8,19 ✅ | 9,14 ✅ | 9,18 ✅ | 9,41 ✅ | 4,87 ✅ |
| Berry Rose `#A64268` | 5,83 ✅ | 5,36 ✅ | 4,56 ✅ | **3,86 ❌** | **4,15 ❌** | 4,63 ✅ | 4,65 ✅ | 4,76 ✅ | 2,47 ❌ |
| Rose Pink `#E78EAE` | 2,37 ❌ | 2,17 ❌ | 1,85 ❌ | 1,56 ❌ | 1,68 ❌ | 1,88 ❌ | 1,89 ❌ | 1,93 ❌ | — |
| Trắng | — | — | — | — | — | — | — | — | **2,37 ❌** |

**Quy tắc đề xuất:**
- Chữ chính dùng Plum.
- Nút chính: nền Berry Rose + chữ trắng (5,83).
- Rose Pink **chỉ** dùng để trang trí, hoặc làm nền cho chữ Plum (4,87). Không dùng nền Rose Pink với chữ trắng.
- Chữ Berry Rose không đặt trên nền Blush Pink hoặc Lavender.
- Viền ô nhập liệu cần ≥ 3:1 so với nền. Màu cụ thể sẽ chốt ở design system (V0.2).

Font: Be Vietnam Pro hỗ trợ đầy đủ tiếng Việt, giấy phép SIL OFL 1.1 [Thứ cấp: [Fontsource](https://fontsource.org/fonts/be-vietnam-pro/about)]. Các font bo tròn cho giao diện trẻ em (Nunito, Quicksand, Baloo 2) **chưa xác minh** hỗ trợ tiếng Việt, cần kiểm tra subset trên Google Fonts ở V0.2.

## G-16. Một người vận hành

Nguyên tắc bắt buộc cho thiết kế Teacher Studio:
- Mọi danh sách đều có thao tác hàng loạt.
- Tạo mới từ mẫu hoặc sao chép.
- Có giá trị mặc định hợp lý.
- Màn hình "Việc hôm nay" gom bài chờ chấm, khoản chờ xác nhận và buổi học hôm nay.
- Nhập học viên và câu hỏi từ Excel.

Mỗi tính năng mới phải trả lời câu hỏi: "Tính năng này thêm bao nhiêu thao tác cho cô Thư mỗi tuần?".

## G-17, G-18. Tên concept và yêu cầu dở dang

- Trang bìa ghi "English Learning World", mục 03 ghi "The Little English World". Chờ duyệt thương hiệu (D-17).
- Ô "Yêu cầu khác: To" trong phiếu gốc: hỏi lại khách (D-28), không suy diễn.

## G-19. IELTS: định dạng và quy đổi band

Theo nguồn chính thức [Chính thức: [IELTS test format](https://www.ielts.org/en-us/for-test-takers/test-format), [IELTS scoring in detail](https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail)]:
- **Listening:** 4 phần × 10 câu = 40 câu, khoảng 30 phút. Giống nhau ở Academic và General Training.
- **Reading:** 40 câu, 60 phút. Academic có 3 bài đọc. **Bảng quy đổi khác nhau**: khoảng 23 câu đúng là band 6 ở Academic, nhưng khoảng 30 câu đúng mới là band 6 ở General Training. Số câu cụ thể thay đổi theo từng đề.
- **Overall:** trung bình 4 kỹ năng, làm tròn đến nửa band.

**Đề xuất:**
- Bảng quy đổi điểm thô sang band là **dữ liệu cấu hình**, riêng cho từng biến thể (Academic/GT) và từng đề. Cô Thư có thể chỉnh.
- Mọi kết quả đều hiển thị nhãn "Kết quả luyện tập, không phải chứng chỉ IELTS chính thức".
- Quy tắc làm tròn Overall cần đối chiếu nguyên văn trên ielts.org trước khi cài đặt (task T-0xx).

---

## Những gì chưa xác minh

- Biểu phí SePay, payOS và bảng giá ZNS chính thức.
- Nguyên văn Điều 20, 24, 38 Luật 91/2025/QH15 và Nghị định 356/2025: mới đọc qua trang tổng hợp.
- Việc dịch vụ dạy học có thuộc diện thông báo với Bộ Công Thương hay không.
- Font bo tròn có hỗ trợ tiếng Việt hay không.
- Danh sách sách giáo khoa hiện hành của Bộ GD&ĐT năm học 2026–2027.
