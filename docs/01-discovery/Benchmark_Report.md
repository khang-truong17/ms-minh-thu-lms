# BÁO CÁO BENCHMARK 4 SẢN PHẨM THAM CHIẾU — MS. MINH THƯ

- **Mã yêu cầu:** Blueprint §03, Prompt §07 (T-002)
- **Ngày thu thập:** `2026-12-07`
- **Nguyên tắc thực hiện:**
  - Chỉ ghi nhận các trang **công khai** (không vượt đăng nhập, không đánh giá tính năng sau màn hình đăng nhập).
  - Tách bạch rõ ràng giữa **Quan sát được (Observed)** (kèm URL và ảnh chụp tại `reports/benchmark/`) và **Suy luận / Cơ hội thiết kế (Inferred)**.
  - Không sao chép mã nguồn, nhân vật, đề thi hay giao diện của sản phẩm tham chiếu.

---

## 1. Tổng hợp 4 sản phẩm tham chiếu

| Sản phẩm | URL công khai đã kiểm tra | Ảnh chụp bằng chứng | Trọng tâm học hỏi |
|---|---|---|---|
| **Talkpal** | `https://talkpal.ai/` | [`talkpal-desktop.png`](../../reports/benchmark/talkpal-desktop.png), [`talkpal-mobile.png`](../../reports/benchmark/talkpal-mobile.png) | Bố cục hero tuyển sinh, phân chia kỹ năng, chuyển đổi ngôn ngữ *(không kế thừa AI)* |
| **Parroto** | `https://parroto.app/vi/vocabulary` | [`parroto-desktop.png`](../../reports/benchmark/parroto-desktop.png), [`parroto-mobile.png`](../../reports/benchmark/parroto-mobile.png) | Điều hướng theo kỹ năng (Nghe, Shadowing, Từ vựng, Ngữ pháp, Nói, IELTS), Flashcard & Trò chơi |
| **Duolingo** | `https://vi.duolingo.com/` | [`duolingo-desktop.png`](../../reports/benchmark/duolingo-desktop.png), [`duolingo-mobile.png`](../../reports/benchmark/duolingo-mobile.png) | Mascot dẫn dắt, hero tối giản 2 CTA rõ ràng, thanh chọn ngôn ngữ trực quan |
| **IOE** | `https://ioe.vn/trang-chu` | [`ioe-desktop.png`](../../reports/benchmark/ioe-desktop.png), [`ioe-mobile.png`](../../reports/benchmark/ioe-mobile.png) | Phân nhóm 4 đối tượng (Học sinh, Giáo viên, Phụ huynh, Quản lý), hành trình cuộc thi & vòng tự luyện |

---

## 2. Phân tích chi tiết từng sản phẩm

### 2.1. Talkpal (`https://talkpal.ai/`)
- **Bằng chứng ảnh chụp:**
  - Desktop (`1440×900`): [`talkpal-desktop.png`](../../reports/benchmark/talkpal-desktop.png)
  - Mobile (`390×844`): [`talkpal-mobile.png`](../../reports/benchmark/talkpal-mobile.png)
- **Quan sát được (Observed):**
  - *Kiến trúc thông tin & Điều hướng:* Thanh trên gồm logo `Talkpal AI`, các liên kết `Home`, `Learning`, `Signup`, `Login` và nút chọn ngôn ngữ `English` (góc phải). Trên mobile (`390×844`), menu thu gọn thành icon hamburger, giữ CTA rõ ràng.
  - *Hero & Tín hiệu giá trị:* Tiêu đề lớn viết hoa (`THE FUN AND EFFECTIVE WAY TO LEARN A LANGUAGE WITH AI!`), mô tả ngắn nêu rõ 4 kỹ năng (*speaking, listening, writing, and pronunciation*), 1 nút CTA chính `Get started` màu xanh đậm bo tròn (`pill`).
  - *Minh họa:* Khung điện thoại mockup bên phải hiển thị avatar nhân vật tròn và 2 thẻ nổi (biểu tượng sóng âm và ngôi sao lấp lánh).
  - *Phần tiếp theo:* Badge `130+ LANGUAGES` dẫn sang phần chọn ngôn ngữ.
- **Suy luận & Cơ hội cho MS. MINH THƯ (Inferred):**
  - *Áp dụng:* Cách đặt mô tả lợi ích ngắn gọn gắn liền 4 kỹ năng + 1 CTA chính nổi bật trên nền sáng rất hiệu quả cho **S02 Homepage** (Hero `HS-01`) và **S01 Landing**.
  - *Loại bỏ:* **Không kế thừa AI** (phạm vi cấm của dự án). Thay mockup điện thoại AI bằng hình ảnh lớp học thật của cô Thư (khi được duyệt D-31) và 6 mascot nguyên bản.

### 2.2. Parroto (`https://parroto.app/vi/vocabulary`)
- **Bằng chứng ảnh chụp:**
  - Desktop (`1440×900`): [`parroto-desktop.png`](../../reports/benchmark/parroto-desktop.png)
- **Quan sát được (Observed):**
  - *Kiến trúc thông tin:* Bố cục dạng ứng dụng web với sidebar cố định bên trái liệt kê trực tiếp các kỹ năng và công cụ: `Trang chủ`, `Chủ đề`, `Luyện nghe`, `Shadowing`, `Từ vựng` (đang chọn), `Ngữ pháp` (nhãn `MỚI`), `Luyện nói`, `Luyện thi TOEIC`, `Luyện thi IELTS`, `Trò Chơi`, `Truyện` (nhãn `MỚI`), `Nghe thụ động`, `Podcast`, và nút `ĐĂNG NHẬP` ở đáy sidebar.
  - *Trang Từ vựng công khai:* Tiêu đề `Học Từ Vựng Tiếng Anh` kèm mô tả *lặp lại ngắt quãng*, 3 nút hành động nhanh (`Sổ tay từ vựng`, `Trò Chơi`, `Spaced Repetition là gì?`).
  - *Thẻ chức năng & Gamification:* Có khối `BẢNG XẾP HẠNG` công khai (`#1`, `#2`, `#3`, phần thưởng hàng tháng) và 2 thẻ lớn `BỘ THẺ PHỔ BIẾN` / `XEM BỘ THẺ CỘNG ĐỒNG`.
  - *Nhận diện:* Nền trắng xám nhạt, xanh dương đậm (ước lượng từ ảnh chụp), điểm nhấn xanh lá cho nút `Trò Chơi`, có mascot chim xanh đội tai nghe/mắt kính.
- **Suy luận & Cơ hội cho MS. MINH THƯ (Inferred):**
  - *Áp dụng:* Sidebar chia rõ theo kỹ năng + tách riêng `Sổ tay từ vựng` và `Trò Chơi` rất phù hợp cho **S04-A Student Mode** (nhất là THCS và IELTS).
  - *Điều chỉnh theo quy tắc dự án:* **Không dùng bảng xếp hạng công khai hay cộng đồng tự do** cho trẻ em (`BR-PRO-010`, Blueprint §05); chỉ dùng bộ thẻ do cô Thư biên soạn.

### 2.3. Duolingo (`https://vi.duolingo.com/`)
- **Bằng chứng ảnh chụp:**
  - Desktop (`1440×900`): [`duolingo-desktop.png`](../../reports/benchmark/duolingo-desktop.png)
- **Quan sát được (Observed):**
  - *Landing page tối giản:* Thanh trên chỉ có logo `duolingo` và dropdown `NGÔN NGỮ HIỂN THỊ: TIẾNG VIỆT`.
  - *Hero 2 cột:* Bên trái là cụm minh họa mascot cú xanh cùng dàn nhân vật hoạt hình nhiều màu sắc bay quanh màn hình điện thoại; bên phải là tiêu đề ngắn (*"Học ngôn ngữ, cờ vua và nhiều bộ môn khác theo cách vui nhất!"*) và đúng 2 nút lớn: `BẮT ĐẦU` (xanh lá nổi bật) và `TÔI ĐÃ CÓ TÀI KHOẢN` (viền trắng).
  - *Thanh chân hero:* Dải chọn môn/ngôn ngữ trượt ngang với biểu tượng cờ/icon rõ ràng.
- **Suy luận & Cơ hội cho MS. MINH THƯ (Inferred):**
  - *Áp dụng:* Hero ít nhiễu, 2 CTA rõ ràng (`Đăng ký tư vấn / Học thử` và `Đăng nhập tài khoản`) giúp phụ huynh không bị rối. Cách dùng cụm mascot quây quần rất hợp với **01 Welcome to My English World** (dùng 6 mascot nguyên bản Mimi, Bobo, Pipi, Lulu, Fifi, Coco).
  - *Loại bỏ:* **Không kế thừa cơ chế tự đăng ký miễn phí** (`BR-ACC-002`) và **không ép chuỗi ngày học (streak)** gây áp lực cho trẻ em (`BR-PRO-010`).

### 2.4. IOE (`https://ioe.vn/trang-chu`)
- **Bằng chứng ảnh chụp:**
  - Desktop (`1440×900`): [`ioe-desktop.png`](../../reports/benchmark/ioe-desktop.png)
- **Quan sát được (Observed):**
  - *Điều hướng & Đối tượng:* Thanh trên có `Khám phá`, logo đơn vị tổ chức ở giữa, `Đăng ký` và `Đăng nhập` ở góc phải. Ngay dưới banner carousel là **4 nút pill phân loại đối tượng** với màu riêng: `Học sinh`, `Giáo viên`, `Phụ huynh`, `Quản lý`.
  - *Hero & Nội dung trang chủ:* Carousel banner quảng bá năm học (`GÓI NĂM HỌC 2026-2027`, nút `KHÁM PHÁ NGAY`) kèm linh vật cá heo đội mũ tốt nghiệp. Phía dưới là mục `Hành trình cuộc thi` hiển thị các cột mốc thời gian và `Vòng tự luyện`.
  - *Góc phải dưới:* Có thẻ tin tức nổi bật kèm ảnh sự kiện thực tế.
- **Suy luận & Cơ hội cho MS. MINH THƯ (Inferred):**
  - *Áp dụng:* Cách chia rõ hành trình theo cột mốc (`Hành trình cuộc thi` / `Vòng tự luyện`) và phân biệt rõ luồng dành cho `Học sinh` – `Phụ huynh` – `Giáo viên` giúp định hình tốt phần **LS-06 Three Learning Worlds** trên S01 Landing và cấu trúc **Learning Adventure Map** trên **S04-A Student Mode**.
  - *Điều chỉnh:* Giao diện S01 Landing và S02 Homepage của cô Thư nên tiết chế mật độ banner quảng cáo/tin nổi để giữ sự ấm áp, thanh thoát của bảng màu hồng pastel.

---

## 3. Ma trận tổng hợp nguyên tắc kế thừa cho MS. MINH THƯ

| Khía cạnh | Kế thừa có chọn lọc | Tránh / Không áp dụng |
|---|---|---|
| **S01 Landing & S02 Homepage** | Hero thoáng, 2 CTA chính rõ ràng (Talkpal, Duolingo); chia lối vào theo chương trình (IOE) | Banner rối mắt kiểu cổng thi, nút tự đăng ký tài khoản LMS |
| **S04-A Student Mode** | Sidebar theo kỹ năng + Flashcard + Trò chơi (Parroto); lộ trình từng bước (IOE, Duolingo) | AI tutor (Talkpal), bảng xếp hạng công khai trẻ em (Parroto), phạt mất streak (Duolingo) |
| **Mascot & Brand** | Cụm nhân vật tạo cảm xúc thân thiện ngay màn hình đầu (Duolingo) | Sao chép tạo hình cú xanh/cá heo; bắt buộc dùng 6 mascot nguyên bản |
| **Responsive & A11y** | Menu thu gọn sạch trên mobile `390px` (Talkpal) | Chữ nhỏ trên banner ảnh (IOE) — phải dùng HTML text đạt tương phản ≥ 4,5:1 |
