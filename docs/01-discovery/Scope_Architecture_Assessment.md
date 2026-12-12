# Đánh giá phạm vi và kiến trúc ban đầu

Phase 00, bước 10 của prompt §43 · Ngày: 2026-12-07 · Trạng thái: ĐỀ XUẤT, chờ review độc lập (T-016) và duyệt phạm vi (D-20)

## 1. Phạm vi

| Chỉ số (từ [requirements.json](../../governance/requirements.json)) | Số |
|---|---|
| Yêu cầu gốc (Phụ lục A) | 223 |
| Đề xuất đưa vào MVP | 156 |
| Đáp ứng qua module dùng chung | 39 |
| Để bản sau (V1.5+) | 15 |
| Chờ làm rõ | 10 |
| Bị thay thế bởi quyết định V2.0/V2.1 | 2 |
| Ngoài phạm vi | 1 (app mobile riêng) |

**Nhận xét:** 195 yêu cầu (156 MVP + 39 module dùng chung) là khối lượng gần trọn một sản phẩm. Theo G-13, MVP cần giữ đủ 11 nhóm nhưng giới hạn **độ sâu**. Vì chưa có ngân sách (D-20) và thời hạn (D-22), **chưa thể** cam kết lịch giao hàng. Roadmap chỉ sắp xếp theo thứ tự phụ thuộc, không theo ngày.

### 11 nhóm ưu tiên → luồng cốt lõi tối thiểu

| # | Nhóm | Luồng cốt lõi MVP | Có thể thu hẹp |
|---|---|---|---|
| 1 | Website tuyển sinh | Trang chủ, chương trình, giới thiệu, lịch, học phí, form tư vấn/học thử/đăng ký, liên hệ | Blog, gallery, thành tích |
| 2 | Quản lý lớp | Lớp nhóm và 1–1, lịch tuần, buổi học, điểm danh, số buổi còn lại | Đổi lịch tự động |
| 3 | Học viên | Hồ sơ, ghi danh, cấp, khóa và khôi phục tài khoản, nhập Excel | — |
| 4 | Bài giảng | Lesson Builder với các khối văn bản, ảnh, audio, video, tệp; xuất bản, sao chép | Lịch sử phiên bản |
| 5 | Bài tập/chấm | 6 dạng câu hỏi, nộp bài viết/ghi âm/ảnh, chấm tự động và chấm tay, nhận xét | Ghép nối, kéo thả |
| 6 | Kiểm tra | Đề thi đếm giờ ở máy chủ, tự lưu, giới hạn số lần làm | Trộn câu nâng cao |
| 7 | IELTS | Một luồng đủ 4 kỹ năng, chế độ luyện tập và chế độ thi, bảng quy đổi band, lộ trình cơ bản (khóa học + band mục tiêu) | Tự điều chỉnh lộ trình theo kết quả (đề xuất lùi, cần D-20), phân tích band sâu |
| 8 | Game thiếu nhi | 4 mẫu game dùng chung dữ liệu | 6 mẫu còn lại |
| 9 | Parent Mode | Xác thực riêng (D-08); xem điểm, lịch, điểm danh, bài, báo cáo; xem và trả học phí; nhắn cô Thư. Không làm bài, không sửa điểm | Xin nghỉ/đổi lịch, nhiều con, phụ huynh tự quản lý khóa (MVP chỉ có cô Thư khôi phục và đặt lại), báo cáo tự động (cần D-20) |
| 10 | Học phí | Gói tháng/khóa/buổi, khoản phải thu, xác nhận tay, VietQR, lịch sử, công nợ | Tự xác nhận (sandbox), ưu đãi |
| 11 | Báo cáo | Điểm, chuyên cần, tiến độ, doanh thu | Xuất Excel/PDF (blueprint §23 xếp Should; đề xuất đưa Excel vào MVP cần D-20), phân tích |

## 2. Kiến trúc đề xuất

**Modular monolith** (blueprint Hình 12, prompt §25). Đây là một nhóm nhỏ, phục vụ một doanh nghiệp cá nhân, nên không dùng microservice.

```
Trình duyệt (V4.1: S01 Landing · S02 Homepage · S03 Account · S04-A/B Student/Parent · S05 Studio)
        │  HTTPS
Next.js (App Router, TypeScript) ── server actions / route handlers
        │   ├─ middleware: phiên đăng nhập + chế độ (student/parent/teacher), lấy ở máy chủ
        │   └─ i18n vi/en
Lớp module ứng dụng: identity · admissions · enrollment · tuition · payments · classes ·
                     scheduling · attendance · content · assessment · grading · games ·
                     progress · communications · reporting · cms · governance
        │
PostgreSQL (RLS là lớp bảo vệ thứ hai) · Object storage riêng tư · Hàng đợi job · Adapter bên ngoài:
PaymentProvider(Manual|SePay|payOS) · Notifier(InApp|Email|ZaloZNS) · MeetingLink(manual)
```

**Nguyên tắc ràng buộc:**
- Kiểm tra quyền ở **máy chủ** trong mọi module. RLS là lớp bảo vệ thứ hai. Không dựa vào việc ẩn menu.
- Mỗi module chỉ gọi module khác qua interface công khai. Không đọc trực tiếp bảng của module khác, trừ khi dùng view đã khai báo.
- Tiền lưu bằng `bigint` VND. Thời gian lưu `timestamptz` (UTC); hiển thị theo giờ Asia/Ho_Chi_Minh.
- Đáp án lưu ở bảng riêng, chỉ máy chủ đọc được.

### Ứng viên công nghệ (chưa chốt, sẽ chốt ở T-011, V0.3)

| Thành phần | Ứng viên | Lý do | Cần kiểm tra trước khi chốt |
|---|---|---|---|
| Runtime | Node 24 (đã cài), pnpm 12 (đã cài) | Có sẵn trên máy | Next.js có hỗ trợ Node 24 không |
| Web | Next.js + TypeScript | Blueprint §22, prompt §25 | Phiên bản ổn định hiện hành |
| DB/Auth | PostgreSQL qua Supabase (cloud hoặc tự chạy bằng Docker) | RLS, Auth, Storage gom một chỗ | **D-19**: vùng dữ liệu và nghĩa vụ Điều 20 Luật 91/2025; Supabase CLI chưa cài |
| UI | Tailwind + shadcn/ui tùy biến + Lucide | Prompt §08 | Giấy phép (MIT) |
| Motion | CSS + Motion hoặc GSAP | Prompt §10 | Giấy phép GSAP |
| Editor | TipTap | Blueprint §22 | Các tính năng trả phí |
| Test | Vitest, Playwright, axe-core | Prompt §32 | — |

## 3. Môi trường đã kiểm tra (2026-12-07)

| Công cụ | Phiên bản | Ghi chú |
|---|---|---|
| Node | 24.18.0 | |
| npm / pnpm | 11.16.0 / 12.14.0 | |
| Python | 3.14.7 | Dùng cho script truy vết |
| git | 2.55.0 | `E:\E-LMS` **chưa** phải git repo |
| Docker | 29.9.2 | |
| gh | 2.96.0 | |
| Supabase CLI | **chưa cài** | Cần cho T-011 |
| Ổ E: | còn trống 361 GB | |
| Codex CLI | 0.167.0 | Đã chạy thử qua kênh, thành công |
| Antigravity (`agy`) | 1.5.23 | Đang có phiên IDE mở E-LMS; chưa chạy thử headless |

## 4. Rủi ro kiến trúc chính

Xem [RISK_REGISTER.md](../../governance/RISK_REGISTER.md). Ba rủi ro quyết định kiến trúc:
- **R-03:** cấp tài khoản sai hoặc trùng.
- **R-04:** trẻ chiếm quyền Parent Mode.
- **R-05:** truy cập trái phép dữ liệu (BOLA).

Cả ba đều cần test bảo mật tự động từ V0.5.
