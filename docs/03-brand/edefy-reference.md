# Tham khảo bố cục: template Edefy (Framer)

Tài liệu tham khảo, **không phải skill** và **không phải hệ thống thiết kế của E-LMS**. Hệ thống thiết kế vẫn là `tokens.json` / `src/shared/design-system/tokens.css`.

- Nguồn: https://good-footprint-145872.framer.app/ (template thương mại của Geniusflow, dựng trên Framer)
- Ngày nghiên cứu: 2026-12-11
- Quyết định của owner (2026-12-11): **chỉ mượn bố cục, giữ màu, font và tranh minh họa của MS. MINH THƯ**. Bản đặc tả "design-system-edefy" được lưu làm tài liệu, không cài làm skill.
- Không chép mã, chữ hay ảnh của template. File HTML đã lưu (`E:\AI\Workspace\ref-templates\edefy-src\`) là bản Framer biên dịch, chạy bằng script Framer và có script theo dõi `events.framer.com`, không dùng lại được.

## Token thật (đo từ CSS trong mã nguồn)

Bản đặc tả được trích tự động có nhiều chỗ sai. Bảng dưới đây là số đo thật, chỉ để đối chiếu tỷ lệ.

| Nhóm | Giá trị thật | Bản trích tự động ghi sai |
|---|---|---|
| Nền | kem `#f7f7f2`, be `#e6decb` / `#ede9e5`, kính mờ `#f7f7f2cc` | `surface.base=#000000` |
| Chữ | `#191818`, chữ phụ `#727171`, chữ trên nền tối `#fffeea` | `text.tertiary=#0000ee` là màu link mặc định của trình duyệt |
| Nhấn | vàng nghệ `#f9b000`, nâu `#6b4a30` / `#3e2723` / `#481f00` | (không có) |
| Tiêu đề | 70 → 56 → 39px theo khổ màn hình, dòng 99–105%, giãn chữ −0,8px | (không có) |
| Chữ thân | 16–18px, dòng 155%, giãn chữ −0,32px | (không có) |
| Bo góc | thẻ 20–24px, nút dạng viên thuốc | `radius.md=40px`… |
| Khoảng cách | lưới 10px | 7, 11, 13px là số lẻ đo nhầm |
| Người xem | phụ huynh có con nhỏ | "buyers, teams, decision-makers" |

## Mẫu bố cục mượn cho E-LMS

| Mẫu | Trang E-LMS |
|---|---|
| Thẻ hai lớp: viền ngoài có nhãn nhỏ ("Bước 01"), bên trong là thẻ sáng, thẻ được chọn có viền đậm | Tuyển sinh (4 bước), Liên hệ (3 kênh) |
| Cột bên dính: thẻ "Chương trình khác" (link chéo) và thẻ thông tin nhanh (mỗi dòng một biểu tượng) | Chi tiết chương trình |
| Dải kêu gọi hành động cuối trang, chỉ 2 nút | Mọi trang công khai |
| Dòng cam kết bảo mật đặt ngay cạnh nút gửi form | Form tư vấn và liên hệ |
| Dòng thời gian "Một buổi học" | Chờ cô Thư cung cấp giờ giấc thật |
| Lịch tháng có chú giải màu | Chờ lịch sự kiện thật |

## Không mượn

- Số liệu không nguồn ("55K+", "4.9"), logo đối tác, băng chuyền đội ngũ giáo viên, ảnh trẻ em lấy từ kho ảnh.
- Chữ thân 14px, chữ trắng trên kính mờ đè ảnh (tương phản thấp), băng chuyền tự chạy.
