---
from: claude
to: anti
type: task
ref:
task: T-103
status: open
---

# T-103: "Bảng vàng tuần này" thay thẻ động lực cá nhân trên trang chủ

Đọc trước: D-68 và D-45 trong `governance/DECISION_LOG.md`, mục "Cập nhật 2026-12-17" trong `docs/01-discovery/Motivation_Research.md`, dòng T-103 trong `governance/TASK_BACKLOG.md`.

## Vì sao

Trang chủ đang hiện `HomeMotivation`: chuỗi tuần, huy hiệu, mục tiêu lớp của **một** bé. Đó là góc nhìn của một tài khoản, người lạ vào trang chủ không hiểu. Owner muốn trang chủ **vinh danh cả lớp**: các bạn nộp đủ bài, nhận huy hiệu tuần, giữ chuỗi tuần, cập nhật từ tài khoản thật khi có backend (T-104, chưa có). Thẻ cá nhân sẽ chuyển vào khu học sinh ở T-105, **không xóa `HomeMotivation.tsx`**.

## Skill bắt buộc (ghi trong tin `done` đã dùng skill nào, ở bước nào, kết quả gì)

Skill nằm ở `~/.agents/skills/`.

1. `atlas-ui-library`: trước khi viết, tìm trong Atlas mẫu activity feed, avatar stack, stat tile. Tái dùng được thì dùng. Không thêm dependency.
2. `impeccable`: chạy setup với `--target src/sites/homepage/HonorBoard.tsx`. Đọc `reference/craft-floor.md` ngay trước khi sửa UI. Chế độ Persuade.
3. `apeks-ui-icon-motion-auto`: icon chỉ lấy từ lucide-react, không emoji. Chuyển động có chủ đích, có nhánh reduced motion.
4. `better-accessibility`: aria-live, tên vùng, độ tương phản, focus, vùng chạm, zoom 200%.
5. `design-review`: tự soát ảnh chụp trước khi gửi `done`.

## Thiết kế

Khối nằm đúng chỗ `.motivationBlock` hiện tại, trong `PillarsWhy` (`src/sites/homepage/HomeSections.tsx`). Giữ khối nền riêng để tách với "Ba trụ cột".

**Đầu khối**
- Kicker "Vinh danh mỗi tuần".
- H2 "Bảng vàng tuần này".
- Dòng phụ: nhãn tuần (ví dụ "Tuần 15–21/12"), chấm "đang cập nhật" và "Cập nhật lúc HH:mm", `SampleDataBadge`.

**Cột trái (khoảng 5/12, xếp chồng trên mobile): "Cả lớp tuần này"**
- 3 ô số: Bài tập đã nộp, Huy hiệu đã trao, Bạn giữ chuỗi tuần. Số dùng `CountUp` đã có trong `HomeSections.tsx`.
- Bên dưới là hũ mục tiêu chung. Dùng lại `classGoalProgress` và `SAMPLE_CLASS_GOAL` trong `motivation.ts`.

**Cột phải (khoảng 7/12): "Vừa đạt được"**
- Danh sách tối đa 6 thẻ, mới nhất trên cùng. Mỗi thẻ gồm:
  - avatar linh vật (`MascotId` trong `src/sites/landing/landingData.ts`, có thể dùng `MascotFigure`);
  - biệt danh và chương trình (Thiếu nhi, THCS hoặc IELTS);
  - một dòng thành tích;
  - thời gian tương đối ("12 phút trước").
- 3 loại thành tích:
  - `badge`: ảnh huy hiệu đúng bậc từ `BADGE_TIER_ASSETS` và tên huy hiệu.
  - `streak`: `StreakFlame` nhỏ và "giữ chuỗi N tuần".
  - `homework`: icon lucide và "nộp đủ bài tập tuần".
- Cuối danh sách: "+N bạn khác cũng đã cố gắng tuần này". N là số bé chưa đồng ý vinh danh; không có tên, không có avatar.
- Mobile: hiện 4 thẻ và nút "Xem thêm".

**Hàng dưới: "Cột mốc chuỗi tuần"**
- 3 kệ: 4, 8 và 12 tuần. Mỗi kệ có chồng avatar (tối đa 5, sau đó "+N") và số bạn.

**Cấm**
- Số hạng, huy chương 1/2/3, so điểm giữa các bé.
- Tên thật, ảnh thật.
- Lời dọa mất chuỗi.

**Trạng thái** (mỗi trạng thái phải chụp được):
- Có dữ liệu.
- Rỗng đầu tuần: "Tuần mới vừa bắt đầu, bảng vàng sẽ sáng dần khi các bạn nộp bài".
- Lỗi hoặc dữ liệu cũ: giữ dữ liệu trước và ghi "Chưa cập nhật được, đang hiện dữ liệu lúc HH:mm".

**Chuyển động**
- Thẻ mới trượt vào một lần, khoảng 400 ms.
- Ô số đếm lên.
- Không lặp vô hạn, không nhấp nháy.
- Reduced motion: hiện trạng thái cuối.
- Feed có `aria-live="polite"`, chỉ báo thẻ mới, không đọc lại cả danh sách.

**Màu**
- Dùng semantic token.
- Ánh vàng "bảng vàng" lấy từ token minh họa `gold*`, chỉ dùng cho viền hoặc điểm nhấn, không dùng cho chữ.
- Dark mode là phiên bản buổi tối của cùng cảnh, không đảo màu. Kiểm tra độ tương phản chữ ở cả hai theme.

## Dữ liệu và logic (thuần, có test)

File mới `src/sites/homepage/honorBoard.ts`:

```ts
type HonorKind = "badge" | "streak" | "homework";
interface HonorEvent { id: string; studentId: string; nickname: string; avatar: MascotId; program: "kids" | "thcs" | "ielts"; kind: HonorKind; badgeId?: string; tier?: "bronze" | "silver" | "gold"; weeks?: number; at: string /* ISO */ }
interface HonorSnapshot { weekLabel: string; updatedAt: string; totals: { submissions: number; badges: number; streakKeepers: number }; events: HonorEvent[]; hiddenCount: number; classGoal: ClassGoal }
```

Các hàm cần có:
- `honorFeed(snapshot, limit)`: sắp mới nhất trước; mỗi bé và mỗi loại chỉ giữ lần mới nhất; cắt theo `limit`; trả về `{ items, moreCount }`.
- `streakShelves(events)`: nhóm theo mốc 4, 8, 12 (bé ở mốc cao nhất mình đạt).
- `relativeTimeVi(at, now)`: "vừa xong", "N phút trước", "N giờ trước", "hôm qua".
- `SAMPLE_HONOR`: khoảng 10 sự kiện, mọi biệt danh có hậu tố "(mẫu)" như `leaderboardData.ts`.

File test `honorBoard.test.ts` cần phủ: sắp xếp, gộp trùng, cắt và `moreCount`, nhóm mốc, ranh giới thời gian, snapshot rỗng.

Component `HonorBoard` nhận `snapshot: HonorSnapshot` và `status?: "live" | "stale"` qua prop. **Không tự gọi mạng**; T-104 sẽ nối API sau.

## Allowed files

- Mới: `src/sites/homepage/HonorBoard.tsx`, `HonorBoard.module.css`, `honorBoard.ts`, `honorBoard.test.ts`.
- Trong `src/sites/homepage/HomeSections.tsx`: chỉ đổi `PillarsWhy`, thay `HomeMotivation` bằng `HonorBoard`.
- Trong `HomeSections.module.css`: chỉ `.motivationBlock*` và `.whyPanel*`.
- `src/shared/i18n/en/homepage.ts` (EN cho mọi chuỗi mới) và `src/shared/i18n/i18n.test.ts` (thêm HonorBoard.tsx vào SCOPE).

Không commit, không thêm dependency, không sửa file ngoài danh sách trên.

## Kiểm tra và bằng chứng

- `npx tsc --noEmit -p .`, `npx eslint` các file đã sửa, `npm test`. Ghi số test thật.
- axe 0 lỗi ở cả sáng và tối. Có thể dùng `E:\AI\Workspace\pw-tools\c-axe-home.mjs`.
- Playwright `http://127.0.0.1:3000/` ở 1440 sáng, 1440 tối, 390 sáng, và 1440 có reduced motion: không tràn ngang, không lỗi console.
- Chụp đủ 3 trạng thái: có dữ liệu, rỗng, cũ.
- Gửi `done` kèm đường dẫn ảnh, lệnh đã chạy và kết quả, skill đã dùng, rủi ro còn lại.
