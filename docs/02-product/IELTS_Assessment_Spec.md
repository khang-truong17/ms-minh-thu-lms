# IELTS Assessment Spec (T-015)

Req: E03-01…E03-20, E04, blueprint §14 · Agent: Claude (AGENT-07) · Reviewer: Codex · Trạng thái: IMPLEMENTED (chờ review)

Mức tin cậy của từng con số:
- **[Chính thức]**: lấy từ ielts.org, British Council hoặc IDP (các đơn vị đồng sở hữu IELTS).
- **[Cần xác minh]**: từ trí nhớ hoặc nguồn chưa đọc trực tiếp. Phải đối chiếu trước khi cài đặt.

## 1. Cấu trúc đề thi

| Kỹ năng | Academic | General Training | Nguồn |
|---|---|---|---|
| Listening | 4 phần × 10 câu = 40 câu, khoảng 30 phút | Giống Academic | [Chính thức] [IELTS test format](https://www.ielts.org/en-us/for-test-takers/test-format) |
| Reading | 3 bài đọc, 40 câu, 60 phút | 40 câu, 60 phút; văn bản đời sống và công việc | [Chính thức] như trên |
| Writing | Task 1 mô tả biểu đồ (≥150 từ), Task 2 nghị luận (≥250 từ), 60 phút | Task 1 viết thư (≥150 từ), Task 2 nghị luận (≥250 từ), 60 phút | [Cần xác minh] số từ và thời gian |
| Speaking | 3 phần, 11–14 phút | Giống Academic | [Cần xác minh] |

## 2. Chấm điểm

- **Listening và Reading:** mỗi câu đúng được 1 điểm, điểm thô trên 40 đổi sang band 0–9 [Chính thức] [IELTS scoring in detail](https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail).
- **Bảng quy đổi Reading khác nhau giữa hai biến thể.** Theo các mốc gần đúng do IELTS công bố:
  - Listening và Academic Reading: khoảng 23 câu đúng là band 6, khoảng 30 câu là band 7.
  - General Training Reading: khoảng 30 câu là band 6, khoảng 35 câu là band 7.
  - Số câu cụ thể thay đổi theo từng đề [Chính thức] như trên.
- **Overall:** lấy trung bình 4 kỹ năng.
  - Phần lẻ đúng bằng **.25** thì làm tròn **lên** nửa band. Ví dụ 6,25 → 6,5.
  - Phần lẻ đúng bằng **.75** thì làm tròn **lên** band nguyên. Ví dụ 6,75 → 7,0.
  - Phần lẻ thấp hơn mốc thì làm tròn **xuống**. Ví dụ 6,125 → 6,0 [Chính thức] [How IELTS is scored](https://www.ielts.org/en-us/for-test-takers/how-ielts-is-scored), [IDP](https://ielts.idp.com/results/how-ielts-is-marked/band-score-calculator).
- **Writing và Speaking** do cô Thư chấm theo 4 tiêu chí [Chính thức] [British Council](https://takeielts.britishcouncil.org/results/how-is-ielts-assessed):
  - Writing: Task Achievement (Task 1) hoặc Task Response (Task 2); Coherence & Cohesion; Lexical Resource; Grammatical Range & Accuracy.
  - Speaking: Fluency & Coherence; Lexical Resource; Grammatical Range & Accuracy; Pronunciation.
  - Task 2 có trọng số lớn hơn Task 1 [Cần xác minh tỷ lệ].

### Quy tắc làm tròn (có test kèm theo khi cài đặt)

```
overall(L, R, W, S):
  avg  = (L + R + W + S) / 4            # tính bằng số nguyên × 100 để tránh sai số số thực
  frac = avg - floor(avg)
  frac <  0.25 → floor(avg)
  frac <  0.75 → floor(avg) + 0.5       # 0.25 ≤ frac < 0.75
  frac >= 0.75 → floor(avg) + 1.0
```

Test bắt buộc:

| Đầu vào (L, R, W, S) | Overall |
|---|---|
| 6.5, 6.5, 5.0, 7.0 | 6.5 |
| 6.0, 6.0, 6.0, 6.5 | 6.0 |
| 7.0, 7.0, 7.0, 7.0 | 7.0 |
| 6.5, 6.5, 7.0, 7.0 | 7.0 |
| 6.0, 6.5, 6.5, 6.5 | 6.5 |

## 3. Bảng quy đổi là dữ liệu cấu hình

- Bảng `band_conversion(test_variant, skill, form_id, raw_min, raw_max, band)` thuộc về **từng đề** (`form_id`) và từng biến thể (`academic` hoặc `general_training`).
- Hệ thống **không** cài sẵn bảng đầy đủ. Lý do: IELTS chỉ công bố các mốc gần đúng, không công bố bảng chính thức cho mọi đề. Khi tạo đề, cô Thư nhập bảng hoặc chọn từ một bảng mẫu do cô tự soạn.
- Nếu đề chưa có bảng quy đổi, chỉ hiển thị điểm thô và **không** hiển thị band.

## 4. Chế độ luyện tập và chế độ thi (blueprint §14, prompt §18)

| Tính năng | Practice | Exam |
|---|---|---|
| Chỉnh tốc độ audio | Có | Không |
| Nghe lại không giới hạn | Có | Không: số lần nghe theo cấu hình đề (mặc định 1) |
| Tra từ | Có (bộ từ của bài, A-24) | Không |
| Xem transcript | Sau khi nộp | Chỉ sau khi công bố kết quả, nếu chính sách đề cho phép |
| Xem đáp án và giải thích | Sau mỗi câu hoặc sau khi nộp | Chỉ sau khi công bố |
| Đếm giờ | Tùy chọn, ở client | **Bắt buộc, do máy chủ tính** (`started_at`, `deadline_at` lưu ở máy chủ) |
| Tự lưu | Có | Có, khoảng 10 giây một lần, kèm khôi phục khi mất kết nối |
| Đổi đáp án sau khi nộp | — | Không |

## 5. Bảo toàn tính toàn vẹn

- Đáp án và bảng quy đổi chỉ được đọc ở máy chủ. Client chỉ nhận đề.
- Bài làm (attempt) ghi lại `assessment_version_id`, để khi sửa đề sau này kết quả cũ không bị đổi (BR-PRO-007).
- Nộp bài khi đã quá `deadline_at` cộng thời gian ân hạn mạng (cấu hình, mặc định 30 giây) thì bị khóa. Bài đã tự lưu trước đó vẫn được giữ.
- Mọi kết quả có nhãn: **"Kết quả luyện tập / thi thử nội bộ, không phải chứng chỉ IELTS chính thức"** (BR-PRO-008).

## 6. Nội dung

Hệ thống không chứa sẵn đề IELTS. Đề do cô Thư nhập và cô xác nhận có quyền sử dụng (G-12). Seed dùng cho test chỉ được chứa **đề giả do nhóm tự viết**, có nhãn `DEMO`.
