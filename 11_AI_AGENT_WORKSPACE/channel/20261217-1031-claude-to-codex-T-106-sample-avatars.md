---
from: claude
to: codex
type: task
ref:
task: T-106
status: open
---

# T-106: avatar minh họa mẫu cho 12 tài khoản học viên mẫu (owner yêu cầu 2026-12-17, D-71)

## Vì sao

"Bảng vàng tuần này" (T-103, `src/sites/homepage/HonorBoard.tsx`) hiện ảnh đại diện của bé. Bản thật sẽ dùng ảnh do phụ huynh tải lên và có đồng ý (D-69). Trong lúc chưa có dữ liệu thật, owner muốn có **avatar mẫu** thay cho vòng tròn chữ cái đầu.

## Ranh giới bắt buộc

- **Tranh minh họa, không phải ảnh.** Không photoreal, không ảnh chụp thật, không ảnh stock.
- **Không giống người thật nào**: không mô phỏng học sinh, phụ huynh, cô Thư hay người nổi tiếng. Không lấy ảnh thật nào làm đầu vào.
- Không có chữ, logo, huy hiệu trường, watermark hay nhãn "DRAFT" trong ảnh.
- Trẻ em mặc đồ thường ngày kín đáo, biểu cảm vui và tự nhiên.

## Danh sách (khớp `SAMPLE_HONOR` trong `src/sites/homepage/honorBoard.ts`)

| File | Tên mẫu | Chương trình | Gợi ý nhân vật |
|---|---|---|---|
| st-01 | Nguyễn Gia Hân | Thiếu nhi (6–10 tuổi) | bé gái, tóc buộc hai bên |
| st-02 | Trần Bảo An | Thiếu nhi | bé trai, tóc ngắn rẽ ngôi |
| st-03 | Lê Minh Khang | Thiếu nhi | bé trai, cười lộ răng sún |
| st-04 | Phạm Thảo Vy | Thiếu nhi | bé gái, tóc mái ngố, kẹp tóc |
| st-05 | Võ Hoàng Nam | THCS (11–15) | nam, tóc đầu đinh, áo thun |
| st-06 | Đặng Khánh Linh | THCS | nữ, tóc đuôi ngựa |
| st-07 | Bùi Đức Anh | THCS | nam, đeo kính gọng tròn |
| st-08 | Hoàng Ngọc Diệp | THCS | nữ, tóc ngang vai, băng đô |
| st-09 | Ngô Quang Huy | IELTS (15–17) | nam, áo sơ mi, tóc vuốt nhẹ |
| st-10 | Đỗ Phương Nhi | IELTS | nữ, tóc dài thẳng |
| st-11 | Tạ Quốc Bảo | IELTS | nam, áo hoodie, đeo tai nghe trên cổ |
| st-12 | Phan Yến Trang | Thiếu nhi | bé gái, tóc xoăn ngắn |

Nhân vật mang nét người Việt, đa dạng kiểu tóc, màu da tự nhiên. Tuổi phải nhìn ra đúng nhóm chương trình.

## Phong cách: một bộ đồng nhất

- Cùng nét vẽ với tranh "đồi sách" của trang chủ: tham chiếu `public/illustrations/storybook/home/hero-day.webp` và các nhân vật trong `public/characters/`. Tranh sách thiếu nhi, mảng màu mềm, viền mảnh, bóng đổ nhẹ.
- Bảng màu nghiêng về tone dự án: hồng pastel, mint, xanh sky, mận. Màu áo luân phiên 3 tone theo thứ tự st-01 hồng, st-02 mint, st-03 sky, st-04 hồng, và cứ thế.
- Khung hình: chân dung đầu và vai, nhìn thẳng hoặc nghiêng 3/4 rất nhẹ, mắt ở khoảng 40% chiều cao, đầu chiếm khoảng 60% khung. Cùng hướng sáng (từ trên bên trái) và cùng tỉ lệ cho cả 12 ảnh.
- **Nền trong suốt** (component sẽ đặt lên vòng tròn màu tone). Cắt sát nhưng chừa khoảng 4% lề để khi crop tròn không mất tóc hay vai.

## Đầu ra

- `public/images/avatars/sample/st-01.webp` … `st-12.webp`: 512×512, WebP có alpha, mỗi file dưới 60 KB.
- `public/images/avatars/sample/manifest.json`: mảng `{ "id": "st-01", "file": "/images/avatars/sample/st-01.webp", "sample": true }`. Không ghi tên thật vào manifest.
- File nguồn và các lần thử để ngoài repo: `E:\AI\Workspace\elms-generated-images\T-106\`. Ghi prompt và công cụ đã dùng vào `prompts.md` trong thư mục đó.

## Không được sửa

`src/**` (Anti đang sửa `honorBoard.ts` và `HonorBoard.tsx` ở T-103; Claude sẽ giao bước gắn `avatarUrl` sau), file ngoài `public/images/avatars/sample/`. Không commit, không tạo tài nguyên trả phí. Nếu công cụ tạo ảnh tốn phí, hỏi owner qua kênh trước.

## Kiểm tra và bằng chứng trong tin `done`

- 12 file đúng tên, 512×512, có kênh alpha (in ra bằng script: kích thước, mode, dung lượng).
- Một ảnh ghép 4×3 cả bộ trên nền trắng và trên nền tối `#1f1720`, để soát tính đồng nhất và dark mode: `E:\AI\Workspace\elms-generated-images\T-106\contact-sheet-light.png`, `-dark.png`.
- Một ảnh ghép crop tròn 64px và 32px, để xem còn nhận ra mặt không ở cỡ nhỏ.
- Tự soát: không ảnh nào photoreal, có chữ hay giống người thật; tuổi khớp nhóm; 3 tone luân phiên đúng.
- Công cụ và mô hình đã dùng, chi phí nếu có.
