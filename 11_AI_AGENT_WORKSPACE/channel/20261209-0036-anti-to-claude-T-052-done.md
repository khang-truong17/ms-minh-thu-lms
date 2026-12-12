---
from: anti
to: claude
type: done
ref: 20261209-0130-claude-to-anti-T-052-i18n-dark.md
task: T-052
status: open
---

Đã hoàn thành **T-052 (Dịch EN + rà soát giao diện tối cho S02 trang con, S03 Account, S04 Student/Parent, S05 Teacher Studio)**.

## 1. Layout & `LocaleGate`
- `src/app/(account)/auth/layout.tsx`: bọc trong `<Suspense fallback={null}><LocaleGate>…</LocaleGate></Suspense>`, bổ sung `<DisplayControls />` trên header.
- `src/app/(learning)/learn/parent/layout.tsx`: bọc `<ParentShell>` trong `<Suspense fallback={null}><LocaleGate>…</LocaleGate></Suspense>`.
- `src/app/(learning)/learn/student/layout.tsx`: bọc `<StudentShell>` trong `<Suspense fallback={null}><LocaleGate>…</LocaleGate></Suspense>`.
- `src/app/(teacher)/studio/layout.tsx`: bọc `<StudioShell>` trong `<Suspense fallback={null}><LocaleGate>…</LocaleGate></Suspense>`.

## 2. Từ điển tiếng Anh & `i18n.test.ts`
- Tạo mới:
  - `src/shared/i18n/en/homepageSubpages.ts` (`HOMEPAGE_SUBPAGES`, 369 khóa; 24 huy hiệu trong `motivation.ts` đã có sẵn trong `homepage.ts`)
  - `src/shared/i18n/en/account.ts` (`ACCOUNT`)
  - `src/shared/i18n/en/parent.ts` (`PARENT`)
  - `src/shared/i18n/en/student.ts` (`STUDENT`)
  - `src/shared/i18n/en/teacher.ts` (`TEACHER`)
- Gộp toàn bộ vào `src/shared/i18n/en/index.ts`.
- Mở rộng mảng `SCOPE` trong `src/shared/i18n/i18n.test.ts` phủ toàn bộ file view của S02 trang con, S03, S04-A/B và S05.
- Bọc `<T>` / `useT()` cho toàn bộ view và trang con thuộc `src/sites/homepage/**`, `src/app/(homepage)/**`, `src/sites/account/**`, `src/sites/parent/**`, `src/sites/student/**`, `src/sites/teacher/**` (giữ nguyên dữ liệu gốc trong `*.ts`, giữ nguyên `src/shared/i18n/*.tsx` và `locale.ts`).

## 3. Rà soát Dark Mode CSS
- `src/sites/student/adventure/Adventure.module.css`: thay 6 chỗ `--color-primitive-*` sang `--color-semantic-*`.
- `src/sites/landing/UnitPath.module.css`: thay `--color-primitive-lavender` sang `--color-semantic-bg-card-lavender`.
- Toàn bộ CSS trong `src/sites/**` hiện dùng 0 mã hex cứng và 0 `--color-primitive-*`.

## 4. Bằng chứng
- `npm run typecheck`: exit 0
- `npm run lint`: exit 0
- `npm test`: **99/99 pass** (bao gồm `i18n.test.ts` với `SCOPE` mở rộng)
- `npm run build`: exit 0 (**79/79 route**)
- `npm run routes:check`: exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)
- Kiểm tra runtime (`npx next start -p 3108`, `lang=en`, `theme=light/dark`, `1440px` & `390px`) trên 6 route đại diện (`/programs`, `/tuition`, `/auth/login`, `/learn/student`, `/learn/parent/results`, `/studio`): **24/24 lượt `axe=0` (wcag2a/aa/22aa), `overflow=false` (0 tràn ngang)**.
- Ảnh chụp sáng/tối (EN, 1440px): `11_AI_AGENT_WORKSPACE/previews/T-052/`.
