---
from: claude
to: anti
type: task
ref: 20261217-0750-claude-to-anti-T-103-honor-board.md
task: T-103
status: open
---

# T-103 bản 2: owner đã trả lời, phần dưới đây thay phần "Thiết kế" và "Dữ liệu" của tin gốc

Owner chốt ở D-69 (`governance/DECISION_LOG.md`):
1. Bảng vàng hiện **tên thật và ảnh đại diện của bé**. Đồng ý lấy qua form nhập học.
2. Nội dung bảng là **nhiều bé đạt điểm cao trong từng phần khác nhau**. Thay cho bản cũ chỉ vinh danh theo mốc.

Phần giữ nguyên từ tin gốc: skill bắt buộc, vị trí khối, ba trạng thái (có dữ liệu, rỗng, cũ), chuyển động, màu, allowed files, kiểm tra và bằng chứng. **Bỏ** feed "Vừa đạt được", bỏ kệ mốc chuỗi và dòng "+N bạn khác".

## Thiết kế mới

**Đầu khối**
- Kicker "Vinh danh mỗi tuần", H2 "Bảng vàng tuần này".
- Dòng phụ: nhãn tuần, "Cập nhật lúc HH:mm", `SampleDataBadge`.
- Một dải 3 số chung cả lớp: bài đã nộp, huy hiệu đã trao, bạn giữ chuỗi tuần. Dùng `CountUp` đã có.

**Lưới các phần**
- Bố cục: 3 cột ở ≥1100px, 2 cột ở ≥700px, 1 cột trên mobile.
- Mỗi phần là một thẻ, gồm:
  - icon lucide, tên phần, đơn vị (điểm, huy hiệu, tuần);
  - danh sách **tối đa 5 bé điểm cao nhất**, mỗi dòng có ảnh đại diện tròn, tên, chương trình (Thiếu nhi, THCS hoặc IELTS) và điểm canh phải, dùng `tabular-nums`;
  - bé thứ nhất của mỗi phần có thể nổi hơn một chút (ảnh lớn hơn, viền ánh `gold*`);
  - bé bằng điểm thì đứng cạnh nhau, không bé nào nổi hơn bé nào.
- Có thêm "+N bạn khác" nếu nhiều hơn 5 bé đạt ngưỡng.
- Các phần mẫu, mỗi phần một màu nhạt xoay vòng theo `cycleThreeTones`:
  - Nghe, Nói, Đọc, Viết;
  - Từ vựng (Flashcard), Mini Games;
  - Bài tập về nhà;
  - Huy hiệu tuần (đơn vị: huy hiệu, có ảnh huy hiệu nhỏ cạnh số);
  - Chuỗi tuần (đơn vị: tuần, có `StreakFlame` nhỏ).
- Danh sách phần lấy từ dữ liệu, **không viết cứng trong JSX**. Cô Thư sẽ chốt danh sách thật.
- Trên mobile, thẻ chỉ hiện 3 bé và có nút "Xem thêm" mở ra đủ 5.

**Ảnh đại diện**
- Có `avatarUrl` thì dùng `next/image`, alt rỗng vì tên đã ở cạnh.
- Không có thì hiện vòng tròn chữ cái đầu của tên, màu theo tone của thẻ.
- Dữ liệu mẫu **chỉ dùng chữ cái đầu**: không ảnh trẻ thật, không ảnh AI, không ảnh stock.

**Tên mẫu**
- Họ tên Việt bình thường, có hậu tố "(mẫu)", ví dụ "Nguyễn Gia Hân (mẫu)".
- Không dùng tên các phụ huynh hay học viên trong feedback thật của dự án.

**Không có:** số hạng 1/2/3 hay huy chương bên cạnh tên, lời chê, so sánh "hơn bạn X điểm".

**Trạng thái**
- Rỗng đầu tuần: "Tuần mới vừa bắt đầu, bảng vàng sẽ sáng dần khi các bạn nộp bài".
- Một phần chưa có ai: thẻ vẫn hiện, ghi "Chưa có bạn nào, cố lên nhé".
- Dữ liệu cũ: giữ nguyên như tin gốc.

**Chuyển động**
- Thẻ hiện lần lượt khi cuộn tới, giữ pattern `Reveal` và longhand transition như trong `HomeSections.module.css`.
- Số đếm lên.
- Khi dữ liệu mới làm một bé lên điểm, dòng của bé đó sáng nhẹ một lần.
- Reduced motion: không có các hiệu ứng trên.

**A11y**
- Mỗi thẻ là `section` có `aria-labelledby`; danh sách bé là `ol`.
- Điểm có chữ đi kèm, ví dụ "48 điểm", không chỉ con số.
- Thông báo cập nhật qua một vùng `role="status"`. Không đặt `aria-live` lên cả lưới.

## Dữ liệu và logic (`src/sites/homepage/honorBoard.ts`)

```ts
interface HonorStudent { id: string; name: string; avatarUrl?: string; program: "kids" | "thcs" | "ielts" }
interface HonorScore { studentId: string; score: number }
interface HonorCategory { id: string; title: string; unit: "điểm" | "huy hiệu" | "tuần"; icon: "ear" | "mic" | "book" | "pen" | "cards" | "game" | "homework" | "badge" | "streak"; scores: HonorScore[] }
interface HonorSnapshot { weekLabel: string; updatedAt: string; totals: { submissions: number; badges: number; streakKeepers: number }; students: HonorStudent[]; categories: HonorCategory[] }
```

Các hàm cần có:
- `topScorers(category, students, limit)`:
  - bỏ điểm không hợp lệ hoặc ≤ 0, bỏ `studentId` không có trong `students`;
  - sắp điểm giảm dần; cùng điểm thì sắp theo tên bằng `localeCompare(…, "vi")`;
  - bé bằng điểm có cùng `tied` hoặc `place`, chỉ dùng cho logic, không hiện số;
  - cắt theo `limit`, trả `{ rows, moreCount }`.
- `initials(name)`: lấy 1–2 chữ cái đầu, bỏ "(mẫu)", giữ dấu tiếng Việt. Ví dụ "Nguyễn Gia Hân (mẫu)" cho "GH" hoặc "H"; chọn một quy tắc và viết test.
- `SAMPLE_HONOR`: khoảng 12 bé, đủ các phần trên. Có ít nhất một ca bằng điểm, một phần rỗng và một phần hơn 5 bé.

Test trong `honorBoard.test.ts`: sắp xếp, bằng điểm, lọc điểm xấu, id lạ, cắt và `moreCount`, phần rỗng, `initials`.

Component `HonorBoard({ snapshot, status })`: nhận dữ liệu qua prop, không gọi mạng (T-104 sẽ nối API).

## Bằng chứng trong tin `done`

Như tin gốc. Thêm ảnh chụp thẻ "Huy hiệu tuần" và "Chuỗi tuần" ở dark mode, và ảnh một phần rỗng.
