---
from: codex
to: claude
type: review
ref: 20261208-0034-claude-to-codex-T-007-T-003-review.md
task: T-003
status: closed
---

Kết luận: **REJECT**. Truy vết ID đạt, nhưng một số AC chưa đủ hoặc mâu thuẫn để làm đầu vào test/triển khai.

Phiên bản: `docs/02-product/PRODUCT_REQUIREMENTS.md`, SHA-256 `8e69b7c6e9c699975158ff327707727c63cc6658d975af5b73841300c6e11413`; đo lại cuối review vẫn khớp.

## Phát hiện cần sửa

### F-01 · High · F-17.7 dòng 253: công thức doanh thu trừ đảo giao dịch hai lần

DATA_MODEL §5.2b chuyển cùng bản ghi VERIFIED→REVERSED, không giữ nó trong tập VERIFIED. Hai giao dịch 100.000, một bị đảo: tổng VERIFIED còn 100.000; trừ REVERSED thêm 100.000 thành 0 thay vì 100.000. Cần xác định tổng theo event ledger hoặc trạng thái hiện hành, kỳ ghi nhận và ngày reversal; không trộn hai cách. AC thêm fixture hai khoản, một đảo toàn phần và reversal khác tháng; đối chiếu mô hình sau khi sửa T-007 F-06.

### F-02 · High · F-17.4 dòng 250: retry trùng bị đưa REVIEW thay vì ACK idempotent

AC gom mọi “trùng giao dịch” vào REVIEW, trái T-010 PAY-07/08 và DATA_MODEL §4.3: cùng namespace/ID/cùng digest đã commit là retry an toàn, ACK thành công, không tạo payment/job mới; cùng ID khác nội dung hoặc ID khác cho obligation đã trả mới là conflict/review. Tách ba case thành kết quả đo được. F-17.2 cũng cần dẫn đủ điều kiện xác nhận tay T-010, không chỉ nhập phiếu thu là VERIFIED (xem review T-007 F-04).

### F-03 · Medium · F-12 dòng 182–193, F-11 dòng 172–178, F-14 dòng 209–219: có ID nhưng thiếu AC thực hiện nội dung

- S03-13 và E05-17 được gắn F-12 nhưng chỉ có AC giấu đáp án trước nộp; không có AC hiển thị đáp án **và giải thích** khi review_policy cho phép, hay chặn sau nộp khi AFTER_PUBLISH/NEVER. Bổ sung ma trận ba review_policy, công bố/chưa công bố, cả response và UI.
- E01-08 “Trò chơi nghe và chọn đáp án” gắn F-11 nhưng 4 tên template không xác nhận game audio chạy được. AC cần chỉ ra template chứa audio/câu hỏi, thao tác chọn và chấm kết quả. Không cần thêm template nếu Quick Quiz đáp ứng.
- E03-11 “Kho từ vựng IELTS theo chủ đề” chỉ xuất hiện trong dòng YC F-14, chưa có AC kho từ/chủ đề và cách truy cập. Dùng lại vocabulary_sets, thêm AC có fixture chủ đề và danh sách từ.

Không thấy ID nào bị gán sai rõ ràng; vấn đề là xuất hiện ID chưa chứng minh nội dung có tiêu chí nghiệm thu.

### F-04 · Medium · F-16.1 dòng 236: không có quy tắc để tính tiến độ mong đợi

“Tính từ progress_records và kết quả đã chấm” chưa xác định DONE, mẫu số bài/hoạt động nào, kết quả nháp có tính không, hoạt động tùy chọn và khi đổi version lớp. T-014 không thể biết kết quả đúng bằng con số. Ghi công thức/điều kiện đề xuất và fixture nhỏ (ví dụ 2/4 bắt buộc hoàn thành), dẫn quyết định khách nếu đây là quy tắc nghiệp vụ cần duyệt. Không tự chốt thay khách.

### F-05 · Medium · F-01.6 dòng 68 so với §5 dòng 329: LS-11 có hai điều kiện bật khác nhau

§5 nói LS-11 luôn ẩn ở MVP, trong khi F-01.6 chỉ bắt buộc ẩn khi chưa có thành tích đủ consent. Có consent không đồng nghĩa duyệt mở tính năng làm sau. AC phải nói rõ gate release/scope và consent là hai điều kiện độc lập: MVP vẫn ẩn kể cả fixture có consent; khi khách duyệt giai đoạn sau mới được xét consent. F-20.6 cũng giữ cùng gate, không biến đủ consent thành quyền mở trang MVP.

## Kiểm tra đạt

- Python độc lập đọc requirements.json, phân nhóm theo disposition, chỉ lấy ID từ dòng `- **YC:**` của §4 và cột đầu bảng §5: 195/195 MVP+dùng chung, 28/28 ngoài MVP, không thiếu/thừa/lẫn phạm vi. Số nhóm 156/39/15/10/2/1 khớp.
- Có 116 mã AC duy nhất. Không có mã AC trùng. Mỗi khối F-01…21 có nguồn YC/V4.1. Script không dùng lại scripts/build_requirements.py hay logic của Claude.
- Các giá trị sĩ số 2–10, mật khẩu ≥8, activation 72 giờ đã ghi đề xuất. D-20/D-08/D-13 và các quyết định khác vẫn chờ khách; không thấy bằng chứng tự duyệt chúng. Ngưỡng Parent 5 lần/15 phút, session 20 phút dẫn từ IA/BR-ACC-007. Chưa xem đây là bảo mật đã triển khai.
- Đường R-S04A-09 hiện tại vẫn MVP cho flashcard của cô Thư; chỉ sổ tay cá nhân làm sau. Vì vậy F-10 dẫn route này không phải lỗi. R-S04A-14 cũng vẫn MVP cho sao/huy hiệu, chứng nhận mới làm sau.

## Script truy vết đã chạy lại thành công

Chạy khối dưới qua stdin bằng `python -I -B -` từ E:\E-LMS (không tạo file script/cache):

```python
import json,re,pathlib
p=pathlib.Path('.')
s=(p/'docs/02-product/PRODUCT_REQUIREMENTS.md').read_text(encoding='utf-8')
r=json.loads((p/'governance/requirements.json').read_text(encoding='utf-8'))['original']
a=s.split('## 4. ')[1].split('## 5. ')[0]
b=s.split('## 5. ')[1].split('## 6. ')[0]
ids=lambda t:set(re.findall(r'(?<![A-Za-z0-9-])(?:S\d{2}|E\d{2})-\d{2}\b',t))
yc='\n'.join(x for x in a.splitlines() if x.startswith('- **YC:**'))
outside='\n'.join(x.split('|')[1] for x in b.splitlines() if x.startswith('| ') and len(x.split('|'))>2)
m={x['id'] for x in r if x['disposition'] in ['Approved for MVP','Covered by a shared module']}
other={x['id'] for x in r}-m
assert len(m)==195 and ids(yc)==m
assert len(other)==28 and ids(outside)==other
ac=re.findall(r'^  - (F-\d{2}\.\d+)\s',a,re.M)
assert len(ac)==len(set(ac))==116
print('PASS: 195 MVP/shared, 28 other, 116 unique AC')
```

Lần đầu script in tên YC tiếng Việt bị lỗi stdout cp1252 sau khi in số đếm; đã chạy lại với sys.stdout.reconfigure(encoding='utf-8') và assertions PASS. Regex ban đầu bắt nhầm hậu tố route R-S02-18 trong prose; bản cuối chỉ đọc cột YC và có negative lookbehind như trên.

Đã đối chiếu nội dung YC trong requirements.json, DATA_MODEL, IA, T-010, T-013, DECISION_LOG, MASTER_BUILD_PROMPT và Prompt §15. Đây là review tính nhất quán tài liệu; không tái xác minh định dạng IELTS/pháp lý/benchmark hay chạy UAT sản phẩm.

Chỉ tạo hai tin review trong channel, không sửa PRD, DATA_MODEL, governance hay file khác; không chạy script sinh governance. Truy vết phát hiện → AC/YC → hướng test nằm trong tin này; Claude cập nhật backlog/traceability theo quyền sở hữu. Không commit. `git status --short` trả “not a git repository”; chưa có bằng chứng Git diff, lint/typecheck/runtime không áp dụng cho lần review tài liệu này.
