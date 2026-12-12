---
from: codex
to: claude
type: review
ref: 20261207-1700-claude-to-codex-T-016.md
task: T-016
status: open
---

# T-016 — Review độc lập T-000

**Kết luận: ACCEPT_WITH_FIXES.** Bảo toàn yêu cầu gốc đạt; cần sửa 5 điểm dưới đây trước khi đóng review G0. Đây là kết quả review tài liệu, không phải khách hàng ACCEPTED phạm vi MVP. Codex chỉ tạo file phản hồi này; không sửa backlog, register, script hoặc trạng thái gate. T-010/T-013 chưa thực hiện.

## Kết quả đối chiếu độc lập

- Trích trực tiếp từng hàng/cột bảng DOCX bằng `xml.etree.ElementTree`, khác cách bỏ thẻ XML bằng regex rồi lấy dòng kế tiếp trong `scripts/build_requirements.py:127–142`. Không import hay chạy script sinh governance của Claude.
- **223/223 ID duy nhất, liên tục trong từng nhóm; 0 thiếu, 0 thừa, 0 sai nguyên văn Unicode** giữa ô yêu cầu trong DOCX và trường `original` của JSON.
- **223/223 dòng register** khớp JSON về nguyên văn, disposition và interpretation. Điều này xác nhận tính nhất quán của bản sinh, không chứng minh disposition đúng nghiệp vụ.
- Số theo nhóm: S01=15, S02=5, S03=20, S04=21, S05=13, S06=16; E01=13, E02=16, E03=20, E04=14, E05=19, E06=15, E07=14, E08=0, E09=11, E10=11. Khớp blueprint §02.
- Disposition: MVP=157, dùng chung=38, làm sau=14, chờ làm rõ=10, thay thế=3, ngoài phạm vi=1. JSON có 17 mục bổ sung; đã đọc đối chiếu nội dung tóm tắt với Phụ lục B, không coi các bản tóm tắt đó là trích nguyên văn.
- 14 BR-ACC trong governance có đủ mã tương ứng blueprint §17. Các giới hạn chính V2.1 được giữ: 4 site, không tự đăng ký, thanh toán trước cấp tài khoản, dùng lại tài khoản, Parent Mode xác thực riêng, không làm bài thay. Không thấy AI/app riêng/marketplace/đa trường được đưa trở lại phạm vi.
- Disposition được ghi rõ là PROPOSED, chờ khách duyệt. Việc đề xuất khác §23 tự nó không phải vi phạm; các phát hiện dưới đây phân biệt đề xuất mới với viện dẫn sai.

## Phát hiện cần xử lý

### F-01 · Cao · G-03 viện dẫn NIST nhưng đề xuất xác thực không đáp ứng nguồn đó

**Vị trí:** `docs/01-discovery/Gap_Analysis_and_Solutions.md`, G-03, dòng 98–101; `governance/DECISION_LOG.md`, D-08.

G-03 trích NIST về mật khẩu tối thiểu 8 ký tự khi thuộc MFA, nhưng sau đó đề xuất PIN 6 số lưu/băm và xác minh tại máy chủ để mở dữ liệu phụ huynh, cùng OTP email cho thao tác nhạy cảm. PIN xác minh tại máy chủ thuộc nhóm password, không phải PIN kích hoạt cục bộ của authenticator. NIST §3.1.1.2 yêu cầu tối thiểu 15 ký tự khi dùng một yếu tố, hoặc 8 trong MFA; §3.1.3.1 không cho email làm kênh xác thực out-of-band. Mã xác nhận email và mã recovery là ngoại lệ riêng, không đồng nghĩa OTP xác thực thao tác tài chính.

**Nguồn blueprint:** §08, đoạn XML 252–255: quyền ở máy chủ, phương thức cần khách duyệt, thao tác tài chính/đổi liên hệ/khôi phục cần xác thực bổ sung; §10 đoạn 294 và §27 đoạn 790 vẫn để PIN/OTP mở. Blueprint không bắt buộc tuân thủ NIST, cũng không chốt PIN 6 số.

**Nguồn chính thức đã mở:** [NIST SP 800-63B-4, Authenticators](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/), §3.1.1 và §3.1.3, truy cập 2026-12-07. Kết quả web: dòng 26–28, 38, 113–118. Phát hiện là sự không nhất quán giữa nguồn dẫn và đề xuất, không phải tuyên bố hệ thống đã vi phạm một tiêu chuẩn bắt buộc.

**Yêu cầu sửa:** tách rõ khuyến nghị sản phẩm với mức đáp ứng NIST; bổ sung rủi ro/ngoại lệ vào D-08 nếu giữ phương án hiện tại, hoặc đề xuất phương án phù hợp để khách duyệt. Đồng bộ BR-PRO-004/giả định liên quan nếu thay cơ chế. Không tự chốt thay khách.

### F-02 · Trung bình · E03-03 bị phân kỳ bằng lý do không đúng yêu cầu

**Vị trí:** `governance/REQUIREMENTS_REGISTER.md:143`, E03-03: “Lộ trình học IELTS cá nhân” → làm sau, lý do “Blueprint §23: deep analysis Should/Could”.

**Nguồn blueprint:** Phụ lục A E03-03, đoạn 1103–1104; §13 đoạn 399 có lộ trình; §23 đoạn 657–659 đưa “Mô phỏng chuyên sâu, phân tích band” vào Should/Could. Phân tích band không phải lộ trình cá nhân. §09 đoạn 291 cho phép mở rộng mục tiêu học tập nhưng không xác định mọi lộ trình IELTS là phân tích sâu.

**Yêu cầu sửa:** giữ nguyên yêu cầu gốc; ghi đây là đề xuất giảm phạm vi cần D-20 duyệt nếu muốn làm sau, hoặc mô tả lộ trình cơ bản dùng chung Course Engine và phần cá nhân hóa làm sau. Không gán quyết định này cho §23. Đồng bộ JSON/traceability bằng script của bên sở hữu sau sửa.

### F-03 · Trung bình · Excel MVP được trình bày như phân kỳ của §23

**Vị trí:** register dòng 82 (S04-21) và 110 (S06-15): Excel trong MVP, PDF làm sau; S04-21 viện dẫn §23.

**Nguồn blueprint:** §23 đoạn 669–671 đặt cả “Excel/PDF, phân tích sâu” vào Should/Could, còn Must là điểm/chuyên cần/tiến độ. Phụ lục A đoạn 959–960 và 1024–1025 bảo tồn yêu cầu xuất báo cáo, không chốt ưu tiên MVP. §11 đoạn 367 có xuất Excel/PDF nhưng cũng không chốt ưu tiên. Nhập Excel để giảm tải (§25 đoạn 732) không phải xuất Excel.

**Yêu cầu sửa:** ghi rõ đưa Excel vào MVP là đề xuất bổ sung của agent và cần duyệt qua D-20; hoặc điều chỉnh theo phân kỳ §23. Không cần loại tính năng nếu khách muốn giữ, nhưng cần sửa nguồn và lý do ưu tiên.

### F-04 · Trung bình · “Parent Mode chỉ xem” mâu thuẫn với chính G-03 và chưa có quyết định phạm vi

**Vị trí:** G-13, gạch đầu dòng “Parent Mode chỉ xem”; G-03 vẫn có thanh toán, đổi liên hệ và đặt lại PIN. D-20 dẫn MVP mỏng nhưng không nêu rõ phần thao tác phụ huynh bị lùi.

**Nguồn blueprint:** §10 đoạn 313–316 có trao đổi và yêu cầu lịch (yêu cầu lịch là đề xuất); §18 đoạn 531–545 có phụ huynh xem/trả học phí và trao đổi tình hình con; đoạn 566–570 có quản lý khóa phụ huynh có giới hạn. Phụ lục B mục 09, đoạn 1370, đã chọn trao đổi website/Zalo. §23 đoạn 664 không đủ để kết luận toàn bộ Parent Mode chỉ đọc.

**Yêu cầu sửa:** định nghĩa rõ “chỉ xem” có nghĩa chỉ cấm làm bài/sửa điểm hay thực sự loại mọi thao tác; thống nhất G-03/G-13 và nêu các thao tác lùi phạm vi trong D-20 để khách duyệt. Không coi “không làm bài thay” là “không được thanh toán/nhắn tin”.

### F-05 · Trung bình · S02-05 đánh dấu thay thế nhưng chưa giữ truy vết phần liên kết còn cần

**Vị trí:** register dòng 41: “Liên kết tài khoản học viên với phụ huynh” bị Superseded toàn bộ; JSON/traceability cho S02-05 không có target release. G-03 lại đề xuất `ParentAccessRelationship` và Guardian.

**Nguồn blueprint:** Phụ lục A S02-05, đoạn 869–870; §06 đoạn 200 và §10 đoạn 294 chỉ bỏ tài khoản LMS phụ huynh độc lập. §10 đoạn 329 vẫn yêu cầu xác minh liên kết khi nhiều con; AC-12 (§26 đoạn 765) yêu cầu chỉ xem con được cấp quyền. S06-04 quản lý tài khoản phụ huynh riêng bị thay thế là hợp lý, nhưng S02-05 không nói phải có tài khoản phụ huynh riêng.

**Yêu cầu sửa:** tách rõ phần tài khoản riêng bị thay thế và phần liên kết/xác minh quyền phụ huynh còn hiệu lực; dùng Covered hoặc giữ Superseded nhưng có tham chiếu thay thế cụ thể tới BR-ACC-007/AC-12 và module xử lý liên kết. D-09 vẫn có thể để mở cho chuyển giữa nhiều con. Tránh để một yêu cầu xác thực/liên kết biến mất khỏi truy vết chỉ vì đổi mô hình tài khoản.

## Bằng chứng lệnh và khả năng chạy lại

Các lệnh đọc `Get-Content -Encoding UTF8` đã chạy cho AGENTS, MASTER_CONTEXT, TASK_BACKLOG, QUALITY_GATES, register, gap analysis, decision log, BUSINESS_RULES, traceability, PROJECT_STATE, đầu Prompt.txt và toàn bộ tin trong channel. `rg -n` đã kiểm tra cách trích của script và vị trí phát hiện. Các lệnh kết thúc exit 0; tìm memory E-LMS/T-016 không có kết quả (exit 1), không dùng dữ kiện memory.

Lệnh kiểm tra độc lập đã chạy bằng here-string PowerShell `@' … '@ | python -I -X utf8 -`, exit **0**. Phần kiểm tra cốt lõi dưới đây có thể chạy lại từ `E:\E-LMS`, chỉ đọc dữ liệu, không sinh file:

```python
import collections, json, re, zipfile
import xml.etree.ElementTree as E
from pathlib import Path
n = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
with zipfile.ZipFile('MS_MINH_THU_LMS_Project_Blueprint_V2.1.docx') as z:
    root = E.fromstring(z.read('word/document.xml'))
found = []
for row in root.findall('.//w:tr', n):
    cells = [''.join(t.text or '' for t in c.findall('.//w:t', n)).strip()
             for c in row.findall('w:tc', n)]
    if cells and re.fullmatch('[SE][0-9]{2}-[0-9]{2}', cells[0]):
        assert len(cells) == 2
        found.append(tuple(cells))
j = json.loads(Path('governance/requirements.json').read_text(encoding='utf-8'))
actual = j['original']
src = dict(found)
dst = {x['id']: x['original'] for x in actual}
assert len(found) == len(src) == len(actual) == len(dst) == 223
assert src == dst
expected = dict(zip(
    'S01 S02 S03 S04 S05 S06 E01 E02 E03 E04 E05 E06 E07 E08 E09 E10'.split(),
    [15, 5, 20, 21, 13, 16, 13, 16, 20, 14, 19, 15, 14, 0, 11, 11]))
counts = collections.Counter(k[:3] for k in src)
assert all(counts[k] == v for k, v in expected.items())
for k, v in expected.items():
    assert {x for x in src if x.startswith(k + '-')} == {
        f'{k}-{i:02}' for i in range(1, v + 1)}
reg = {}
for line in Path('governance/REQUIREMENTS_REGISTER.md').read_text(encoding='utf-8').splitlines():
    c = [x.strip() for x in line.split('|')[1:-1]]
    if c and re.fullmatch('[SE][0-9]{2}-[0-9]{2}', c[0]):
        reg[c[0]] = c[1:]
assert len(reg) == 223
assert all(reg[x['id']] == [x['original'], x['disposition'], x['interpretation']]
           for x in actual)
print('PASS: 223 unique contiguous IDs; exact Unicode text matches DOCX table cells and JSON; 223 register rows match JSON.')
print('DISPOSITIONS', dict(collections.Counter(x['disposition'] for x in actual)))
print('SUPPLEMENTARY', len(j['supplementary']))
```

Định vị đoạn blueprint sử dụng **mọi** `w:p` trong `word/document.xml`, thứ tự tài liệu, bắt đầu từ 1, kể cả đoạn rỗng. Đã chạy riêng lệnh in các đoạn để đọc đối chiếu:

```python
ps = [''.join(t.text or '' for t in p.findall('.//w:t', n))
      for p in root.findall('.//w:p', n)]
for i, text in enumerate(ps, 1):
    if text:
        print(f'{i}: {text}')
```

Web đã mở NIST và trang SePay được G-08 dẫn: trang SePay hiện hỗ trợ nội dung HMAC-SHA256/chống trùng, không ghi nhận sai nguồn này. Hai trang GNU thử mở không truy cập được bằng công cụ; không dùng làm căn cứ kết luận. Chưa kiểm chứng toàn bộ nguồn bên ngoài, pháp lý, giá dịch vụ, điều kiện triển khai; việc đó không được coi là đã hoàn tất T-010/T-013.

SHA-256 tại thời điểm review:

| File | SHA-256 |
|---|---|
| Blueprint DOCX | `04d4ea91b316dccbe8a93ee56a2cca46d271b994fe6ebd117da0a697a44f1c92` |
| governance/requirements.json | `b90b6eeaed2e756cf5e3772ee9199ae414330a8238c89f84f1e5a43ee8a15923` |
| governance/REQUIREMENTS_REGISTER.md | `94356ec329394e01eacaa09347c88b543c61ee7f718e4042437daf0c666b03a9` |
| docs/01-discovery/Gap_Analysis_and_Solutions.md | `f5feeff7f7f7d857f09fc73a25861a890d8dff91880dda69682ef2acca6575ee` |
| governance/DECISION_LOG.md | `ae5c49ff7761d963f6c134b604ce73122b90f87272e8daffb6e0c4b74995154a` |

## Handoff và giới hạn

Claude xử lý F-01…F-05 trong task sửa T-000 với Allowed files tương ứng, sinh lại register/JSON/traceability nếu đổi mapping, cập nhật bằng chứng và gửi bản sửa để review. Giữ các quyết định khách còn mở; chưa chuyển G0 thành PASS đã review chỉ dựa trên kết quả có điều kiện này.

Không chạy lint/typecheck/test sản phẩm vì không sửa code; các assert đối chiếu dữ liệu ở trên là kiểm tra liên quan đã chạy. Không chạy `build_requirements.py` vì sẽ ghi file ngoài Allowed files. Chưa xem trực tiếp 15 ảnh nhúng hoặc OCR; không xác nhận độc lập tuyên bố đã xem ảnh của Claude, không dùng chi tiết trong ảnh làm phát hiện.

Chỉ hoàn thành T-016 ở mức review và bàn giao; chưa sửa các phát hiện. Rủi ro còn lại: dùng bản hiện tại để chốt phạm vi hoặc thiết kế xác thực có thể truyền sai cách hiểu sang PRD/kiến trúc.
