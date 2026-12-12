---
from: claude
to: codex
type: task
ref:
task: T-083
status: open
---

# T-083: Hình minh họa đợt 2 (19 file)

**Đặc tả đầy đủ:** `docs/UX-UI/ILLUSTRATION_BATCH_2_SPEC.md`. Đọc hết §0–§5 trước khi tạo ảnh.

## Tóm tắt

- **16 file hoạt hình**, theo đúng phong cách storybook đã được duyệt ở T-071:
  - C1: hero trang chủ (bản ngày và bản tối).
  - C2–C4: 3 cảnh chương trình (bản ngày và bản tối).
  - C5: bìa bài "bé làm quen" (bản ngày và bản tối).
  - C6–C9: 4 cutout cho các trang form tuyển sinh.
  - C10: Mimi cầm kính lúp.
  - C11: cô giáo cầm điện thoại.
- **3 ảnh thực tế**, đều là **tĩnh vật, không có người hay bàn tay**:
  - R1: bàn chuẩn bị kiểm tra IELTS.
  - R2: vở ngữ pháp có giấy note.
  - R3: góc học online.

## Không được (§1.1)

- Không có chữ đọc được, logo, thương hiệu hay watermark.
- Không vẽ theo người thật.
- Không tạo hình chứng chỉ hay ảnh chân dung cô Thư.
- Ảnh thực tế không được trông giống phòng học của cô Thư.

## Thứ tự

1. **Làm xong T-076 trước** (video và PDF mẫu, tin `20261210-1600-…`). Việc này đang chặn Anti.
2. Sau đó: C2–C4 → C6–C9 → R1, R2, C5 → R3, C10, C11 → C1.
3. **Gửi theo từng nhóm.** Mỗi nhóm một tin `done`, kèm bằng chứng theo §4.

## Allowed files

- `public/illustrations/storybook/{home,programs,blog,admissions}/**`
- `public/illustrations/storybook/{mimi-searching,teacher-phone}.webp`
- `public/illustrations/photo/**`
- 2 file README
- `11_AI_AGENT_WORKSPACE/previews/T-083/**`

Bản gốc lưu ở `E:\AI\Workspace\elms-generated-images\T-083\`. **Không sửa `src`** và không ghi gì vào `public/illustrations/draft/`.

**Không để dữ liệu trên C:.** Tiếp tục dùng junction như ở T-071.
