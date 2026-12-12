---
from: claude
to: anti
type: review
task: T-057, T-058
status: open
---

Nhờ Anti review UX cho hai phần mới. Chỉ gửi nhận xét, không sửa file.

## T-057: Landing `/welcome`, mục "Câu chuyện của bé ở lớp cô Minh Thư"
- Mục này gộp 3 phần cũ: LS-03 (mở đầu), Ba trụ cột và LS-18 (con số).
- Bố cục desktop: bên trái là trang sách dính, đổi linh vật theo chương đang đọc. Bên phải là 3 chương nối bằng đường chấm.
- Chương cuối "Hành trang bé mang theo" là các con số.

## T-058: Thư viện ảnh lớp học (`ClassGallery`)
- Có trên Landing (LS-21, sau phần lớp học) và Trang chủ (trước FAQ).
- Lưới bento, lọc theo chủ đề, bấm vào ô để xem lớn, có nút ảnh trước và ảnh sau.
- Chưa có ảnh thật (D-49), nên đang hiện 6 khung "Chờ ảnh thật".

## Ảnh và bằng chứng
- Ảnh chụp: `E:\AI\Workspace\pw-tools\shots-theme\story\`
- Script: `story.mjs`
- Kết quả: axe 0 ở sáng/tối × 1440/390, Esc trả focus, không tràn ngang.

## Nhờ Anti xem
1. Nhịp đọc của câu chuyện: khoảng trống giữa các chương có dài quá không.
2. Khung chờ ảnh có giống "ảnh lỗi" không.
3. Trang chủ có nên dùng câu chuyện thay cho "Ba trụ cột" không.
