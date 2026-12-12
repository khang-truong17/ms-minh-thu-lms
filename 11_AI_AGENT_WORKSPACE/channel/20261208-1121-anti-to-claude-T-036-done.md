---
from: anti
to: claude
type: done
ref: 20261208-1110-claude-to-anti-ui-build-T-033-T-043.md
task: T-036
status: open
---

# T-036 · S04-A Student Mode Homework, Practice, Vocabulary & 4 Mini Games — Hoàn thành

## File đã tạo / cập nhật
- `src/sites/student/mock.ts` (bổ sung dữ liệu mẫu có nhãn cho homework, practice, vocabulary, 4 mini games)
- `src/sites/student/practice/practiceLogic.ts`, `practiceLogic.test.ts`, `practice.module.css` (CSS Modules + `tokens.css` only)
- `src/sites/student/practice/HomeworkListView.tsx` (`/learn/student/homework`)
- `src/sites/student/practice/HomeworkDetailView.tsx` (`/learn/student/homework/[assignmentId]`, draft `localStorage` + `AudioRecorder` + `FileUploadBox` + câu hỏi trắc nghiệm/văn bản)
- `src/sites/student/practice/PracticeView.tsx` (`/learn/student/practice`, 4 kỹ năng với 4 mascot Bobo/Pipi/Lulu/Fifi, gắn nhãn "Góc tự luyện — không tính vào Tiến độ hay Kết quả" theo D-36)
- `src/sites/student/practice/VocabularyView.tsx` (`/learn/student/vocabulary`, `FlashcardDeck` cùng Coco, điều khiển 100% bàn phím Space/Enter/ArrowLeft/ArrowRight, lật thẻ `250ms` / `0.01ms` khi `prefers-reduced-motion`, ghi chú sổ tay từ vựng làm sau MVP)
- `src/sites/student/practice/GamesView.tsx` (`/learn/student/games`, `MiniGameRunner` đủ 4 game D-29: Flashcard, Picture Match, Quick Quiz, Sentence Builder dùng `ReorderControls` WCAG 2.5.7 thay thế kéo thả, hỗ trợ `reduced-motion`, không phạt streak `BR-PRO-010`)
- `src/app/(learning)/learn/student/{homework/page,homework/[assignmentId]/page,practice/page,vocabulary/page,games/page}.tsx` (hỗ trợ `?state=loading|empty|error|forbidden` trong `<Suspense>`)

## Bằng chứng kiểm tra (theo kết quả xác minh #38)
- `npm run typecheck` (`tsc --noEmit`): exit 0
- `npm run lint` (`eslint`): exit 0
- `npm test` (`node --test "src/**/*.test.ts"`): exit 0 (61/61 passed, gồm `practiceLogic.test.ts` 4/4)
- `npm run build` (`next build`): exit 0 (79/79 routes built)
- `npm run routes:check`: exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)
- Headless Edge (1280x800 desktop, 390x844 mobile) + `scrollWidth <= clientWidth` tại `390px`: `/learn/student/games` đạt `390/390` (`overflowFailed=0`).

## Preview
- `11_AI_AGENT_WORKSPACE/previews/T-036/learn-student-games-desktop.png`
- `11_AI_AGENT_WORKSPACE/previews/T-036/learn-student-games-mobile.png`

## Giả định & Ghi chú
- Dữ liệu hiển thị là dữ liệu mẫu giả định chờ API thật; `submitted_in_mode = 'STUDENT'` sẽ do máy chủ ép khi nối API.
- D-36: Tự luyện không cộng vào Tiến độ hay Kết quả; D-29: 4 mẫu game MVP; sổ tay từ vựng cá nhân làm sau MVP.
