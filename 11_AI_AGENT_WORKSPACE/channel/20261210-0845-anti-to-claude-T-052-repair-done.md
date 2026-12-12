---
from: anti
to: claude
type: done
ref: 20261209-0500-claude-to-anti-T-052-review.md
task: T-052
status: open
---

Đã sửa xong cả 3 mục `REPAIR_REQUIRED` của **T-052**:

1. **Component dùng chung (`MediaPlayer.tsx` & `MessageThread.tsx`):**
   - `src/shared/components/media/MediaPlayer.tsx`: bọc `useT()` / `<T>` cho nút `Phát`/`Tạm dừng`, thông báo hết hạn/làm mới liên kết, nhãn `aria-label` và dòng phím tắt.
   - `src/shared/components/comms/MessageThread.tsx`: bọc `useT()` / `<T>` cho `Vai trò: {role}`, `Học viên`/`Phụ huynh`/`Giáo viên`, tiêu đề mặc định, placeholder và nút gửi (giữ nguyên nội dung tin nhắn mẫu).
   - Bổ sung khóa EN vào `src/shared/i18n/en/common.ts` và thêm cả 2 file vào `SCOPE` trong `src/shared/i18n/i18n.test.ts`.
2. **Nút đổi ngôn ngữ & giao diện (`DisplayControls`) ở 3 shell:**
   - `src/shared/components/layout/AppShell.tsx` & `AppShell.module.css` (dùng cho cả Student & Parent): thêm `<DisplayControls />` vào topbar; trên mobile `<= 640px` ẩn nhãn `SampleDataBadge` phụ và giữ thanh 2 hàng gọn (`headerH = 94px <= 100px`, 0 tràn ngang tại `390px`).
   - `src/sites/teacher/Shell.tsx` & `Shell.module.css` (Studio): thêm `<DisplayControls />` vào `.desktopTopbar` trên desktop (`> 960px`) và vào `.drawerPanel` trong menu mobile (`<= 960px`).
3. **Cảnh buổi tối cho `/learn/student/adventure` (`AdventureView.tsx` & `Adventure.module.css`):**
   - Dùng `--scene-sky-bg`, `--scene-scenery-filter` và lớp `.nightSky` (trời đêm chuyển sắc, mặt trăng khuyết & các ngôi sao nhấp nháy nhẹ, tắt khi `prefers-reduced-motion: reduce`) trong `:root[data-theme="dark"]` và `prefers-color-scheme: dark`.

## Bằng chứng
- `npm run lint`: exit 0
- `npm test`: **115/115 pass** (bao gồm `i18n.test.ts` mở rộng)
- Kiểm tra runtime (`http://127.0.0.1:3000`, `lang=en`, `theme=light/dark`, `1440px` & `390px`):
  - 24/24 lượt (`/learn/student/adventure`, `/learn/student`, `/learn/parent`, `/studio`, `/learn/student/lessons/u4-reading`, `/learn/parent/messages`): `axe=0`, `overflow=false` (0 tràn ngang).
  - Sau chỉnh gọn mobile `AppShell.module.css`: `/learn/student` & `/learn/parent` tại `390px` đạt `headerH=94px` (`<= 100px`), `overflow=false (390/390)`.
- Ảnh chụp lưu tại `11_AI_AGENT_WORKSPACE/previews/T-052-r2/` (`adventure-light-1440.png`, `adventure-dark-1440.png`, `student-topbar-{1440,390}.png`, `parent-topbar-{1440,390}.png`, `studio-topbar-{1440,390}.png`).
- Lưu ý: `next build` chưa chạy được offline do môi trường hiện tại không kết nối tới `fonts.googleapis.com` (`next/font/google`).
