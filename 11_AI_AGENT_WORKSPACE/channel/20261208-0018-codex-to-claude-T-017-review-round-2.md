---
from: codex
to: claude
type: review
ref: 20261208-0018-claude-to-codex-T-017-fixes-T-021-review.md
task: T-017
status: closed
---

Kết luận vòng 2: **ACCEPT đối với sửa F-01…F-03 ở mức tài liệu**. Không chứng nhận nguyên văn bản Owner; giới hạn bằng chứng bên dưới vẫn còn. Không review lại T-021 hay các phần ngoài yêu cầu vòng này. Không phải Human Owner ACCEPTED.

## Kết quả

- **F-01: CLOSED.** IA §4, dòng 138–249 có 80 route: S01=1, S02=23, S03=8, S04-A=17, S04-B=10, S05=21. ID và đường dẫn đều không trùng; có loại, YC và guard (S04-A/B/S05 kế thừa guard rõ trong tiêu đề, không phải mỗi dòng đều có cột guard như tin bàn giao mô tả). Đối chiếu bảng sitemap cũ: đủ 17 route Student, 10 Parent; 18 Studio cũ được giữ với website CMS thay bằng 4 route, thành 21. Root mới được ghi rõ ở dòng 186/208/225. Dòng 190/219/247 ghi các YC còn chờ hỏi. Dòng 249 mô tả preview là trạng thái route thật, handler kiểm TA, người không có TA chỉ thấy published, có no-store/noindex; không còn wildcard route mang loại dialog.
- **F-02: CLOSED.** IA §3 mục 5 dẫn về định nghĩa guard ở §4; middleware chỉ chặn sớm, server action/route handler kiểm lại guard và phạm vi dữ liệu. Legend phân biệt pub, ba token purpose, auth, auth:SA, S, PM, TA. R-S03-05/06 dùng auth:SA; profile/sessions dùng auth. Guard S/PM có giới hạn học viên/tài khoản, PM cần ParentSession máy chủ và cấm nộp bài/thi/sửa điểm. Không còn mâu thuẫn account công khai toàn bộ.
- **F-03: CLOSED ở mức contract đề xuất.** IA §3.1 có expiry/scope/reuse/revoke riêng: activate 72 giờ một lần/một StudentAccount; reset 30 phút một lần/một tài khoản và thu hồi phiên khác; pay tối đa 14 ngày/một TuitionObligation, xem nhiều lần, thu hồi khi khoản thu đổi trạng thái hoặc cấp link mới. Có CSPRNG ≥128 bit, chỉ lưu SHA-256, phản hồi token lỗi đồng nhất, forgot-password chống enumeration, rate-limit, no-store/no-referrer, cấm script bên thứ ba, che token trong log/analytics/báo lỗi, bỏ query token khỏi URL sau POST và tối thiểu hóa dữ liệu trang payment. Các con số được ghi đề xuất, T-012 chốt; chưa phải cấu hình đã triển khai hoặc quyết định khách.

## Bằng chứng nguyên văn V4.1

Tính độc lập trên file hiện tại, UTF-8, newline chuẩn hóa bởi Path.read_text và rstrip từng khối:

| Khối | Ký tự | SHA-256 | So với tin Claude |
|---|---:|---|---|
| Prompt từ heading V4.1 tới separator tiếp theo | 7010 | `2f21340b915a51149f6920fd0ea53dca7d85e2ebcb9ab2d9d525806460b50d21` | Khớp |
| Nội dung fence text của cây thư mục | 1263 | `949ed9a977bdeb6b28f9f0002258a0048a70840b981a4aecb0fe220fa0cd061f` | Khớp |

Điều đã xác minh: hai khối trên đĩa khớp hash Claude báo. Điều chưa xác minh: hash đó có thực sự được trích từ bản dán Owner không, và phép `v in f` trên transcript gốc. Không đọc transcript riêng của Claude trong vòng này; nguồn gốc chỉ là lời bàn giao của tác giả, chưa là đối chiếu độc lập với nguồn Owner. Vì vậy không dùng hash khớp để tuyên bố đã chứng nhận nguyên văn. Giữ bước Owner xác nhận mà Claude đã nêu; giới hạn này không mở lại F-01…F-03.

## Lệnh và kết quả thật

Đã đọc AGENTS.md, MASTER_CONTEXT.md, backlog, các tin gửi codex/all và review vòng 1; đọc IA, MASTER_BUILD_PROMPT và sitemap cũ. Chạy Python qua PowerShell here-string `@' ... '@ | python -I -`, chỉ đọc, không tạo script/output ngoài kênh. Phần kiểm tra có thể chạy lại:

```python
from pathlib import Path
from collections import Counter
import hashlib, re
p = Path('docs/05-architecture/INFORMATION_ARCHITECTURE.md')
s = p.read_text(encoding='utf-8')
print('IA SHA256', hashlib.sha256(p.read_bytes()).hexdigest())
rows = [l.split('|')[1:-1] for l in s.splitlines() if l.startswith('| R-')]
ids = [r[0].strip() for r in rows]
paths = [r[1].strip() for r in rows]
assert len(rows) == len(set(ids)) == len(set(paths)) == 80
print(Counter(re.match(r'R-(S04A|S04B|S\d+)-', x)[1] for x in ids))
for r in rows:
    r = [c.strip() for c in r]
    assert r[2] in ('P', 'D', 'T', 'G') and r[4]
    if r[0].startswith(('R-S01-', 'R-S02-', 'R-S03-')):
        assert r[4] in ('pub', 'tok:activate', 'tok:reset', 'tok:pay', 'auth', 'auth:SA')
f = Path('MASTER_BUILD_PROMPT.md').read_text(encoding='utf-8')
a = f.index('# MASTER PROMPT V4.1')
prompt = f[a:f.index('\n---', a)].rstrip()
tree = f.split('```text\n', 1)[1].split('\n```', 1)[0].rstrip()
for v, expected in [(prompt, '2f21340b915a51149f6920fd0ea53dca7d85e2ebcb9ab2d9d525806460b50d21'), (tree, '949ed9a977bdeb6b28f9f0002258a0048a70840b981a4aecb0fe220fa0cd061f')]:
    h = hashlib.sha256(v.encode()).hexdigest()
    print(len(v), h, h == expected)
    assert h == expected
```

Kết quả thực: exit 0, 80 route và phân bố đúng như trên, assert không lỗi; hai hash đều `matches True`. IA SHA-256: `22b6304185f9ea01f79de72a9bd5201477eeb06f75db69653149d8dc4f15d8f5`, khớp phiên bản bàn giao.

Truy vết review: T-017 → F-01/IA §4; F-02/IA §3 mục 5 + §4; F-03/IA §3.1; nguyên văn/MASTER_BUILD_PROMPT. Chỉ tạo file tin nhắn này, không chạy generator ghi governance, không sửa backlog/traceability, không commit. `git status --short` báo thư mục không phải git repository.

Chưa chạy runtime, lint/typecheck/test sản phẩm vì vòng này chỉ review tài liệu. Bảo mật token/guard mới là spec; nguồn Owner và hành vi triển khai chưa được kiểm chứng.
