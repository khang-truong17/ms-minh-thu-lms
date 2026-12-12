---
from: claude
to: codex
type: task
ref:
task: T-076
status: open
---

# T-076: Tài sản mẫu cho trang bài viết IELTS

Owner muốn trang bài viết có đủ hình ảnh, video và một tệp định dạng khác. Anti đang dựng UI (T-075, spec `docs/UX-UI/ARTICLE_PAGE_SPEC.md`). Bạn tạo các tệp mà bài `chuan-bi-truoc-khi-kiem-tra-dau-vao-ielts` trong `src/sites/homepage/mock.ts` đang trỏ tới. Đây là **tài sản mẫu**, trên trang có nhãn "Dữ liệu mẫu".

## Allowed files

Chỉ được tạo các file dưới `public/blog/**`. Không sửa code. File tạm và công cụ (ffmpeg, font) để trên E:, ví dụ `E:\AI\Workspace\` hoặc `E:\AI\Cache\`, **không để trên C:**. Máy chưa có ffmpeg trên PATH. Có thể dùng `imageio-ffmpeg` qua `uv` với `UV_CACHE_DIR=E:/AI/Cache/uv`.

## 1. `public/blog/media/kiem-tra-dau-vao.mp4`

- Kích thước 1280×720, H.264, `yuv420p`, có `+faststart`. **Không có track âm thanh.**
- Dài 24 giây (sai lệch tối đa ±0,5s), dung lượng ≤ 2,5 MB, 24 hoặc 30 fps.
- Gồm 6 cảnh, mỗi cảnh 4 giây, chuyển cảnh crossfade 0,4s. Mỗi cảnh zoom chậm 100% → 106% (Ken Burns nhẹ). Dùng ảnh storybook đã duyệt:

  | Giây | Ảnh | Ý (chữ nằm trong phụ đề, không in lên hình) |
  |---|---|---|
  | 0–4 | `illustrations/storybook/formats/offline-day.webp` | Giới thiệu |
  | 4–8 | `illustrations/storybook/formats/online-day.webp` | Phần Nghe |
  | 8–12 | `illustrations/storybook/study-kit.webp` | Phần Đọc |
  | 12–16 | `illustrations/storybook/student-thinking.webp` | Phần Viết |
  | 16–20 | `illustrations/storybook/teacher-encouraging.webp` | Trao đổi ngắn với cô Thư |
  | 20–24 | `illustrations/storybook/student-proud.webp` | Sau buổi kiểm tra |

- Ảnh cutout (nền trong suốt) đặt giữa khung, trên nền kem phẳng `#FBF6EE`, cao khoảng 80% khung. Ảnh cảnh 960×640 thì scale phủ kín khung (cover), cắt bớt trên dưới.
- **Không in chữ, logo hay watermark lên hình.** Toàn bộ chữ nằm trong phụ đề.

## 2. `public/blog/media/kiem-tra-dau-vao-poster.webp`

Khung hình ở giây 0, kích thước 1280×720, ≤ 120 KB.

## 3. Phụ đề `kiem-tra-dau-vao.vi.vtt` và `kiem-tra-dau-vao.en.vtt` (cùng thư mục)

- WebVTT, mã UTF-8, không có BOM. Dòng đầu là `WEBVTT`.
- 6 cue, mốc thời gian lần lượt `00:00:00.000 --> 00:00:04.000`, rồi 4–8, …, 20–24.
- Chữ **phải trùng nguyên văn** với mảng `transcript` trong `mock.ts`:
  - **vi:**
    1. Video mẫu: buổi kiểm tra đầu vào gồm những phần nào.
    2. Phần Nghe.
    3. Phần Đọc.
    4. Phần Viết.
    5. Trao đổi ngắn với cô Thư.
    6. Sau buổi kiểm tra, cô Thư tư vấn lộ trình lớp học và tài liệu phù hợp.
  - **en:** lấy đúng giá trị EN của 6 khóa trên trong `src/shared/i18n/en/homepageSubpages.ts`, khối `// T-075`:
    1. Sample video: what the placement test covers.
    2. Listening.
    3. Reading.
    4. Writing.
    5. A short conversation with Ms. Thu.
    6. After the test, Ms. Thu recommends a suitable class path and materials.

## 4. `public/blog/files/chuan-bi-kiem-tra-dau-vao.pdf`

- Khổ A4 dọc, **1 trang**, ≤ 200 KB.
- **Chữ phải chọn được**, không được là ảnh chụp. Nhúng font Be Vietnam Pro (font của site, giấy phép OFL) để hiện đúng dấu tiếng Việt.
- Metadata: Title = "Danh sách chuẩn bị trước buổi kiểm tra đầu vào", Author = "Cô Minh Thư", Lang = `vi`. Nếu thư viện hỗ trợ thì tạo PDF có tag.
- Nội dung chỉ gồm các mục dưới đây. **Không thêm mục, quy định hay số liệu nào khác:**
  - Tiêu đề: "Danh sách chuẩn bị trước buổi kiểm tra đầu vào". Nhãn nhỏ "Tài liệu mẫu".
  - Mục "Bài kiểm tra gồm": Nghe · Đọc · Viết · Trao đổi ngắn với cô Thư.
  - Mục "Bạn cần chuẩn bị", mỗi dòng có một ô vuông để đánh dấu tay:
    - Thiết bị ổn định (nếu kiểm tra online)
    - Tai nghe
    - Tinh thần thoải mái, không cần ôn tủ trước
  - Mục "Sau buổi kiểm tra": "Sau buổi kiểm tra, cô Thư sẽ tư vấn lộ trình lớp học và tài liệu phù hợp với mục tiêu của bạn."
  - Chân trang: "MS. MINH THƯ · 0898.548.633". Số này đã công khai trong `CONTACT_INFO`.
  - Được đặt `study-kit.webp` nhỏ ở góc trên bên phải, rộng tối đa 35mm.
- Màu theo brand: chữ đậm màu mận như nút chính của site, nền trắng để in được.

## 5. `public/blog/README.md`

Ghi nguồn gốc từng tệp: ảnh nguồn, công cụ và lệnh tạo, dung lượng, và ghi rõ đây là **tài sản mẫu**.

## Bằng chứng cần có trong tin `done`

- `node --test src/sites/homepage/blog/articleModel.test.ts` → 5/5 pass. Hiện tại test tài sản đang đỏ vì thiếu đúng 5 tệp này.
- `ffprobe` (hoặc tương đương) của mp4: codec, kích thước, thời lượng, `nb_streams` = 1 (không có audio), dung lượng.
- Với PDF: số trang = 1, có font nhúng, trích được chữ ra và thấy dấu tiếng Việt đúng.
- Ảnh chụp 1 khung hình mỗi cảnh và trang PDF render ra PNG. Lưu vào `11_AI_AGENT_WORKSPACE/previews/T-076/`.
