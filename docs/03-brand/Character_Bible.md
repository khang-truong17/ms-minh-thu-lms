# CHARACTER BIBLE — bản nháp

E01-12, Blueprint §05, Prompt §09. Cập nhật theo chỉ đạo trực tiếp của Owner ngày 08-12-2026: phong cách mẫu thỏ đã gửi và **cả phiên bản nam lẫn nữ cho mỗi nhân vật**. Artwork vẫn chờ duyệt D-18; không tuyên bố đã xác minh quyền sở hữu hình mẫu.

## Bộ nhân vật

| Nhân vật | Vai trò | Đặc điểm | Nữ | Nam |
|---|---|---|---|---|
| Mimi | Thỏ học tập | trắng, bụng hồng | [mimi-female.svg](../../public/characters/draft/mimi-female.svg) | [mimi-male.svg](../../public/characters/draft/mimi-male.svg) |
| Bobo | Gấu nghe | đào, tai nghe | [bobo-female.svg](../../public/characters/draft/bobo-female.svg) | [bobo-male.svg](../../public/characters/draft/bobo-male.svg) |
| Pipi | Vẹt nói | mint, mào và mỏ | [pipi-female.svg](../../public/characters/draft/pipi-female.svg) | [pipi-male.svg](../../public/characters/draft/pipi-male.svg) |
| Lulu | Cú đọc sách | lavender, kính và sách | [lulu-female.svg](../../public/characters/draft/lulu-female.svg) | [lulu-male.svg](../../public/characters/draft/lulu-male.svg) |
| Fifi | Cáo viết | đào, đuôi và bút chì | [fifi-female.svg](../../public/characters/draft/fifi-female.svg) | [fifi-male.svg](../../public/characters/draft/fifi-male.svg) |
| Coco | Mèo từ vựng | trắng, râu và thẻ từ vựng | [coco-female.svg](../../public/characters/draft/coco-female.svg) | [coco-male.svg](../../public/characters/draft/coco-male.svg) |

## Quy chuẩn hình và biến thể

Dáng chibi tròn, đầu/thân liền nét, viền tối bo góc, mắt cười, má oval, bụng pastel; không nền thẻ hay chữ nằm trong hình. Màu lấy từ `tokens.json`. Phụ kiện giáo dục giữ vai trò riêng của từng loài. Coco dùng thẻ từ vựng thay chuông.

Bản nữ dùng nơ/kẹp và lông mi nhẹ; bản nam dùng khăn hoặc cổ áo/cà vạt. Đây là lựa chọn tạo hình cho hai bản theo yêu cầu Owner, không giới hạn vai trò học tập hay gán tính cách theo giới. Cả hai dùng cùng bảng màu. Các đường dẫn `*-draft.svg` cũ vẫn tồn tại dưới dạng bản sao của biến thể mặc định, được liệt kê trong manifest.

Đã có Welcome cho 6 nhân vật × 2 bản, thêm Guidance/Encouragement/Celebration của Mimi × 2 bản: tổng 18 hình riêng và 9 bản sao tương thích. Ma trận bên dưới là phạm vi dự kiến, **chưa phải 6 × 10 trạng thái đã hoàn thành**.

## 4. Ma trận 10 trạng thái bắt buộc (Prompt §09)

Mỗi nhân vật (hoặc bộ dùng chung do Mimi dẫn dắt ở MVP) phải có đủ 10 trạng thái sau, sử dụng nhất quán với bảng màu trạng thái trong `tokens.json`:

| # | Trạng thái | Ngữ cảnh sử dụng | Biểu cảm & Tư thế | Hậu cảnh / Icon phụ trợ |
|---|---|---|---|---|
| 1 | **Welcome** | S01 Landing (`LS-02`), S02 Homepage, màn hình chào mừng S04-A Student Mode | Cười tươi, hai tay/cánh dang nhẹ đón chào | Mây pastel trôi nhẹ |
| 2 | **Guidance** | Onboarding, tooltip hướng dẫn nhiệm vụ | Mắt hướng về phía nội dung, một tay chỉ nhẹ | Khung thoại `#FFFDFB` viền `#947489` |
| 3 | **Thinking** | Đang tải bài, học sinh đang suy nghĩ câu hỏi | Nghiêng đầu 10°, tay chạm cằm | Bong bóng dấu chấm tròn (không dùng emoji) |
| 4 | **Encouragement** | Động viên trước bài khó hoặc khi làm lại | Mỉm cười ấm áp, giơ ngón cái / vỗ tay nhẹ | Vòng hào quang pastel nhạt |
| 5 | **Correct answer** | Trả lời đúng câu hỏi / Flashcard nhớ tốt | Mắt cười cong hình vòng cung, nhảy nhẹ | Icon `CheckCircle2` (`#1B5E3A`), sao nhỏ |
| 6 | **Incorrect answer** | Trả lời sai — **không phạt, không làm trẻ buồn** | Biểu cảm dịu dàng, hơi nghiêng đầu khích lệ thử lại | Icon `RotateCcw` (`#7A3E00`), gợi ý nhẹ |
| 7 | **Celebration** | Hoàn thành Unit, đạt huy hiệu | Giơ hai tay lên cao, mắt lấp lánh | Pháo giấy pastel (tắt khi `reduced-motion`) |
| 8 | **Reminder** | Nhắc lịch học, bài tập sắp đến hạn (nhẹ nhàng) | Cầm đồng hồ/chuông nhỏ, mỉm cười | Icon `Bell` (`#14456B`), không gây áp lực |
| 9 | **Completion** | Kết thúc buổi học hoặc bài kiểm tra | Tư thế tự hào, ôm cúp/sao nhỏ | Dải ruy băng `#A64268` |
| 10 | **Empty state** | Chưa có bài tập, chưa có thông báo | Ngồi thư giãn bên tách trà / quyển sổ trống | Nền `#FFF2F6`, kèm 1 câu ngắn + 1 CTA |

---

## Hiệu ứng và khả năng truy cập

Bộ `public/illustrations/draft/effects/` gồm 8 lớp trang trí: sao, confetti, tim, mây, nét chuyển động, dấu chân, tia thưởng và bong bóng thoại. CSS chỉ chạy một lượt sau kích hoạt, tối đa 1,2 giây; hỗ trợ tạm dừng và reduced-motion. Xem README trong thư mục để dùng đúng lớp và hook.

Mimi có `data-part` cho nhân vật, tay trái/phải, mắt, má và bụng; các mảnh hiệu ứng có `data-fx-piece`. Để điều khiển từng phần cần inline SVG tin cậy và prefix id theo instance. Qua img chỉ animate được cả ảnh. Mọi hình có nghĩa cần alt ở nơi dùng; hình trang trí có alt rỗng. Giữ tĩnh trong lúc thi, không dùng animation làm phản hồi duy nhất.

Demo tự chứa và ảnh tổng hợp ở `11_AI_AGENT_WORKSPACE/previews/T-023/owner-style/`. Bộ SVG viết thủ công; không raster hoặc font ngoài. D-18 vẫn cần người phụ trách duyệt trước khi coi là artwork chính thức.
