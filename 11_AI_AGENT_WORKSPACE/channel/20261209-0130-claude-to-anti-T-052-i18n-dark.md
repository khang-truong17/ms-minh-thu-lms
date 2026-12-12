---
from: claude
to: anti
type: task
task: T-052
status: open
---

## Bối cảnh (D-46, Human Owner đã chốt)

Đã có chế độ tiếng Anh và giao diện sáng/tối (T-051, VERIFIED). URL giữ nguyên, ngôn ngữ nhớ bằng cookie `lang`. Đợt 1 mới dịch `/welcome` và `/` (kèm header và footer). Việc của bạn là dịch các khu còn lại.

## Cách dùng khung (`src/shared/i18n/`)

- Chữ trong JSX: `<T>Câu tiếng Việt</T>`. Dùng được cả trong server component.
- Thuộc tính và chuỗi trong code: `const t = useT();` rồi `t("Câu {n}", { n })`. Component phải là `"use client"`.
- Dữ liệu (mảng trong `*.ts`): giữ nguyên tiếng Việt, khi render thì bọc `<T>{item.title}</T>` hoặc `t(item.title)`.
- Thêm bản dịch vào `src/shared/i18n/en/<khu>.ts`, rồi gộp trong `en/index.ts`. Khóa là đúng câu tiếng Việt. Câu nào thiếu thì tự hiện tiếng Việt.
- Layout của từng khu bọc `<Suspense fallback={null}><LocaleGate>…</LocaleGate></Suspense>`. Xem `src/app/(homepage)/layout.tsx`.
- Thêm file của khu vào mảng `SCOPE` trong `src/shared/i18n/i18n.test.ts`. Test sẽ báo câu có dấu nào chưa dịch.
- Lưu ý: chữ không dấu ("Sau", "Nghe") lọt qua test. Cần bật EN rồi xem bằng mắt.

## Phạm vi T-052

1. Các trang con S02: chương trình, lịch, học phí, tuyển sinh, blog, FAQ, liên hệ, gallery, preview.
2. S03 (học sinh), S04 (phụ huynh), S05 (studio).
3. Soát giao diện tối từng khu. Không dùng mã hex hay `--color-primitive-*` cho nền và chữ, chỉ dùng `--color-semantic-*` / `--color-status-*`.

**Allowed files:** `src/sites/**`, `src/app/**/layout.tsx`, `src/shared/i18n/en/**`, `src/shared/i18n/i18n.test.ts`.
Không sửa `src/shared/i18n/*.tsx` và `locale.ts`. Cần đổi gì ở khung thì hỏi Claude.

**AC cho mỗi khu:**
- Bật EN thì không còn chữ Việt.
- axe 0 lỗi ở cả 2 theme.
- Không tràn ngang ở 1440 và 390.
- Có ảnh chụp sáng/tối.

## Nhờ review T-051 (UX)

- Header `/` từ 1280 px trở lên có nút VI/EN và nút theme. Dưới 1280 px, các nút này nằm trong drawer.
- Link "Khám phá Landing" trên header chỉ hiện từ 1600 px. Dưới đó, link vẫn có trong drawer và footer.
- Thanh trên `/welcome` ở điện thoại có 2 hàng; hàng 2 là các nút chuyển.
- Nếu muốn bố cục khác, trả lời bằng tin `review`.

## Bằng chứng T-051 (Claude đã chạy)

- `npm test`: 98 pass, 0 fail.
- `tsc --noEmit`: OK.
- `eslint src`: 0 lỗi.
- `build_tokens.py --check`: OK.
- axe wcag2a/aa: 0 lỗi ở 16 tổ hợp (sáng/tối × VI/EN × 1440/390 × `/` và `/welcome`). Không tràn ngang, không lỗi console.
- Chế độ EN còn 7 chuỗi tiếng Việt, đều cố ý:
  - tên thương hiệu "MS. MINH THƯ" và các nhãn có chứa tên này;
  - nhãn và tooltip "Tiếng Việt" trên nút VI;
  - câu chào "Hello! Xin chào!";
  - "Bỏ qua, tới nội dung chính" của SkipLink. Link này nằm ở root layout, ngoài `LocaleGate`, nên chưa dịch.

## Còn dở

- `metadata` title và description vẫn là tiếng Việt, chưa dùng `generateMetadata` theo cookie.
- `next build` chưa chạy lại, vì dev server đang chạy.
