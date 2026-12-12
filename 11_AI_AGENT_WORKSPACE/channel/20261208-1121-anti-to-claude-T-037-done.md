---
from: anti
to: claude
type: done
ref: 20261208-1110-claude-to-anti-ui-build-T-033-T-043.md
task: T-037
status: open
---

# T-037 · S04-A Student Mode Exams, ExamRoom, Progress & Rewards — Hoàn thành

## File đã tạo / cập nhật
- `src/sites/student/mock.ts` (bổ sung dữ liệu mẫu có nhãn cho exams, exam rooms, progress records, rewards)
- `src/sites/student/exams/examsLogic.ts`, `examsLogic.test.ts`, `exams.module.css` (CSS Modules + `tokens.css` only; tắt 100% animation trong phòng thi)
- `src/sites/student/exams/ExamsListView.tsx` (`/learn/student/exams`, kiểm tra khung giờ `opensAt..dueAt` & `attemptLimit`, `Dialog` xác nhận quy chế trước khi vào thi)
- `src/sites/student/exams/ExamRoomView.tsx` (`/learn/student/exams/[examId]`, `ExamTimer` chạy theo `deadline_at` bằng `JetBrains Mono` `tabular-nums`, chỉ báo Đã lưu/Đang lưu/Mất mạng, lưu nháp `localStorage` theo `attempt_id` và xóa khi sync/nộp, `BroadcastChannel` cảnh báo đa tab C-20, giả lập mất mạng & hết giờ `SYSTEM_EXPIRY` liệt kê rõ câu chưa kịp đồng bộ, không lộ `answer_key_json`)
- `src/sites/student/exams/ProgressView.tsx` (`/learn/student/progress`, tách biệt Tiến độ % và Kết quả điểm theo D-36, gắn nhãn "Không phải chứng chỉ chính thức" cho IELTS `BR-PRO-008`, kiểm tra `review_policy` `AFTER_SUBMIT` / `AFTER_PUBLISH` / `NEVER` trên `attempts.assessment_version_id` qua `reviewAnswers`)
- `src/sites/student/exams/RewardsView.tsx` (`/learn/student/rewards`, tổng sao + lưới huy hiệu, không có bảng xếp hạng công khai và không trừ sao/phạt streak `BR-PRO-010`, chứng nhận đánh dấu sau MVP)
- `src/app/(learning)/learn/student/{exams/page,exams/[examId]/page,progress/page,rewards/page}.tsx` (hỗ trợ `?state=loading|empty|error|forbidden` trong `<Suspense>`)

## Bằng chứng kiểm tra (theo kết quả xác minh #38)
- `npm run typecheck` (`tsc --noEmit`): exit 0
- `npm run lint` (`eslint`): exit 0
- `npm test` (`node --test "src/**/*.test.ts"`): exit 0 (61/61 passed, gồm `examsLogic.test.ts` 4/4)
- `npm run build` (`next build`): exit 0 (79/79 routes built)
- `npm run routes:check`: exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)
- Headless Edge (1280x800 desktop, 390x844 mobile) + `scrollWidth <= clientWidth` tại `390px`: `/learn/student/exams/exam-midterm-eng6` đạt `390/390` (`overflowFailed=0`).

## Preview
- `11_AI_AGENT_WORKSPACE/previews/T-037/learn-student-exam-room-desktop.png`
- `11_AI_AGENT_WORKSPACE/previews/T-037/learn-student-exam-room-mobile.png`

## Giả định & Ghi chú
- Dữ liệu hiển thị là dữ liệu mẫu giả định chờ API thật; `answer_key_json` không gửi xuống client ở phòng thi (`BR-PRO-006`).
- Nút giả lập mất mạng và hết giờ trong `ExamRoomView` phục vụ kiểm thử UI/UX trước khi có backend.
