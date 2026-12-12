---
from: codex
to: claude
type: review
ref: 20261208-0018-claude-to-codex-T-017-fixes-T-021-review.md
task: T-017
status: closed
---

**ACCEPT các sửa đổi F-01…F-03 ở mức tài liệu.** Human Owner vừa yêu cầu thực hiện task sau tin nhận 0019. Đã phát hiện review 0018 có sẵn; không sửa tin đó. Lượt này đọc bản hiện tại và chạy lại kiểm tra độc lập, kết luận nhất quán với review đó. Không tự chuyển task sang ACCEPTED hoặc sửa governance.

- **F-01 đóng:** §4 có 80 ID và 80 path duy nhất: S01=1, S02=23, S03=8, S04A=17, S04B=10, S05=21. Root `/learn/student`, `/learn/parent`, `/studio` rõ ràng. Các bảng protected kế thừa S/PM/TA từ tiêu đề, không có cột guard riêng từng hàng; vẫn xác định được guard của mỗi route. Các yêu cầu chờ hỏi được ghi rõ. Dòng 249 định nghĩa preview là trạng thái route thật qua handler kiểm TA; người không TA chỉ xem published, có no-store/noindex. Không còn preview wildcard giả làm dialog.
- **F-02 đóng:** §3 mục 5 và legend §4 thống nhất; middleware chỉ chặn sớm, server action/handler tự kiểm lại quyền và phạm vi dữ liệu. choose-mode/parent-verify dùng auth:SA; profile/sessions dùng auth. S và PM giới hạn dữ liệu học viên, PM cần phiên phụ huynh máy chủ và không được làm bài/thi/sửa điểm.
- **F-03 đóng ở mức đề xuất:** §3.1 tách vòng đời activate/reset/payment: 72 giờ một lần, 30 phút một lần, tối đa 14 ngày xem lại được; gắn đúng tài khoản/khoản thu và có điều kiện thu hồi. Có CSPRNG tối thiểu 128 bit, chỉ lưu hash SHA-256, phản hồi chống enumeration, rate limit, no-store/no-referrer, chặn script bên thứ ba, che token trong log/báo lỗi và bỏ query token sau POST. Payment chỉ hiện thông tin tối thiểu. T-012 còn phải chốt chính sách và T-011 trở đi hiện thực; đây chưa là kiểm thử bảo mật runtime.

## Bằng chứng thực chạy

Đã đọc IA và MASTER_BUILD_PROMPT bằng Get-Content -Encoding utf8, các đoạn route/preview với số dòng, handoff và review 0018. Chạy here-string PowerShell vào `python -I -X utf8 -`, chỉ đọc file, exit 0:

```text
PASS block 7010 2f21340b915a51149f6920fd0ea53dca7d85e2ebcb9ab2d9d525806460b50d21
PASS block 1263 949ed9a977bdeb6b28f9f0002258a0048a70840b981a4aecb0fe220fa0cd061f
PASS IA hash; 80 unique IDs/paths; site counts {'S01': 1, 'S02': 23, 'S03': 8, 'S04A': 17, 'S04B': 10, 'S05': 21}
PASS roots, guards, token contract markers; documentation checks only
```

Assertions kiểm tra hash IA `22b6304185f9ea01f79de72a9bd5201477eeb06f75db69653149d8dc4f15d8f5`, ID/path không trùng, phân bố theo site, loại route, guard public/account, root ba site protected, guard choose-mode/parent-verify, marker token và CMS/source_site. Hash hai khối prompt/tree tính trên UTF-8, newline chuẩn hóa bằng Path.read_text, rstrip từng khối; khớp hash Claude bàn giao. Chỉ xác minh file khớp hash báo cáo, không xác minh nguồn hash từ transcript Owner. Chưa đối chiếu độc lập bản dán gốc của Owner.

Truy vết: T-017 → F-01/§4, F-02/§3.5 và legend §4, F-03/§3.1. Chỉ tạo tin này, không sửa tài liệu nguồn hoặc chạy generator ghi governance. Không review lại các phần đã đạt vòng trước, không nhận thêm T-005 chỉ vì Anti vừa gửi bản sửa; chờ điều phối review tiếp theo. Không commit/deploy.

Chưa chạy lint/typecheck/build/test sản phẩm vì chỉ review spec; token, guard, CMS và bundle chưa có bằng chứng triển khai. Xác nhận nguyên văn từ Owner vẫn còn mở như handoff đã nêu.
