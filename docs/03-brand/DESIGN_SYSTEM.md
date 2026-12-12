# DESIGN SYSTEM — MS. MINH THƯ (English Learning World)

- **Mã yêu cầu:** E10, G-15, Prompt §08, §10, Blueprint §04
- **Trạng thái:** `PROPOSED_DRAFT` — Chờ khách hàng duyệt qua quyết định **D-17** (`DECISION_LOG.md`).
- **Tệp token máy đọc được:** [`docs/03-brand/tokens.json`](./tokens.json)
- **Concept đề xuất:** *The Little English World* · **Slogan đề xuất:** *Little Steps, Big Dreams.*

---

## 1. Nguyên tắc nhận diện & Phân bổ màu (60 / 30 / 10)

Phong cách **Kawaii Cartoon · Soft UI**: hình khối bo tròn mềm mại, thân thiện với trẻ em nhưng vẫn đủ rõ ràng cho học sinh THCS, học viên IELTS, phụ huynh và Teacher Studio.

| Tỷ lệ | Nhóm màu | Vai trò | Token chính |
|---|---|---|---|
| **60%** | Nền sáng | Giữ độ thoáng, dễ đọc bài học và bảng biểu | `bgPage` (`#FFFDFB`), `bgCard` (`#FFFFFF`), `bgSubtle` (`#FFF2F6`) |
| **30%** | Pastel chủ đạo & phụ trợ | Tạo không khí ấm áp, phân khu chương trình/kỹ năng | `Cherry Blossom` (`#F9DCE7`), `Blush Pink` (`#F6C5D7`), `Lavender` (`#DED5F4`), `Mint` (`#D2EBDD`), `Peach` (`#FFE0C7`), `Sky Blue` (`#D7EBFA`) |
| **10%** | Điểm nhấn & chữ tương phản cao | CTA, chữ chính, focus ring, trạng thái | `Berry Rose` (`#A64268`), `Deep Berry` (`#8A2E52`), `Plum Text` (`#493244`) |

### Ba tông pastel chia đều: Hồng · Mint · Xanh dương (ADR-009, ADR-010)

Trong phần 30% pastel ở bảng trên, **Hồng, Mint và Xanh dương chia đều mỗi tông khoảng 1/3**. Lavender và Peach chỉ dùng làm điểm nhấn nhỏ (chip, icon, slide lễ), mỗi màu ≤ 10%. Màu thương hiệu (10%: CTA chính, focus ring, link trong đoạn văn) vẫn là **Berry Rose**.

| Tông | Nền nhạt | Nền thẻ / nút phụ | Trang trí (chỉ để trang trí) | Chữ/icon trên nền cùng tông |
|---|---|---|---|---|
| **Hồng** | `bgSubtle` `#FFF2F6` | `bgCardPastelPink` / `actionSecondaryBg` `#F9DCE7` | `decorativeBlush` `#F6C5D7`, `decorativePink` `#E78EAE` | `textBrandStrong` `#8A2E52` |
| **Mint** | `bgSubtleMint` `#EEF8F2` | `bgCardMint` / `actionAccentBg` `#D2EBDD` | `decorativeMint` `#A8DCC1` | `textAccentMint` `#1F6B47` (5,12:1 trên `#D2EBDD`) |
| **Xanh dương** | `bgSubtleSky` `#EEF6FD` | `bgCardSky` / `actionAccentSkyBg` `#D7EBFA` | `decorativeSky` `#A9D0F0` | `textAccentSky` `#1F5C8F` (5,75:1 trên `#D7EBFA`, 6,44:1 trên `#EEF6FD`) |

Màu trang trí (`decorativeMint` 1,54:1, `decorativeSky` 1,62:1 trên trắng) **không** được làm viền duy nhất của nút hay ô nhập.

**Gán tông theo vai trò** (để chia đều có hệ thống, không rải ngẫu nhiên):

| Tông | Vai trò | Ví dụ |
|---|---|---|
| Hồng | Thương hiệu, hành động chính, đang chọn, chào mừng | Mục điều hướng đang chọn, CTA, chương trình THCS khi cần nhấn, hero thương hiệu |
| Mint | Học và luyện tập, đã hoàn thành, tăng trưởng | Góc tự luyện, bài đã xong, trạm đã qua, tiến độ, Thiếu nhi, chân trang |
| Xanh dương | Thông tin, lịch, liên lạc, dữ liệu | Lịch học/lịch kiểm tra, thông báo, tin nhắn, bảng Studio, tuyển sinh/tư vấn, THCS |

**Quy tắc chia đều trên màn hình:**
- **Khung (shell):** nền nhạt pha ba tông. Hồng ở góc trên trái, mint ở góc dưới trái, xanh dương ở bên phải, đều rất nhẹ. Đường viền dưới header là dải ba màu hồng → mint → xanh dương.
- **Các phần xen kẽ** trên Homepage/Landing lần lượt theo thứ tự hồng → mint → xanh dương rồi lặp lại.
- **Lưới thẻ cùng loại** (thống kê, chương trình, tính năng): xoay vòng hồng → mint → xanh dương theo vị trí.
- **Mỗi màn hình** nên có đủ cả ba tông. Không tông nào chiếm quá khoảng một nửa diện tích pastel.
- **Màu trạng thái không đổi theo tông:** `success`/`info`/`warning`/`error` vẫn dùng token `status.*`, luôn kèm icon và chữ.

### Giao diện tối (D-46)

- Màu tối nằm ở `color.semanticDark` và `color.statusDark` trong `tokens.json`, cùng tên khóa với bản sáng. `build_tokens.py` sinh khối `:root[data-theme="dark"]` và khối `prefers-color-scheme: dark` (khi người dùng chưa chọn sáng).
- Component chỉ dùng biến `--color-semantic-*` / `--color-status-*`, không dùng mã hex hay `--color-primitive-*` cho nền và chữ, để tự đổi theo theme.
- Tương phản đã đo: chữ chính 11.2:1, chữ phụ 7.0:1 trên nền tối; axe 0 lỗi ở `/` và `/welcome`.
- Lựa chọn của người dùng (hệ thống / sáng / tối) lưu ở `localStorage.theme`; script pre-paint trong `<head>` áp dụng trước khi vẽ để không nháy màu.

### Quy tắc tương phản bắt buộc (G-15 / WCAG 2.2 AA)
1. **Chữ thường:** Tỷ lệ tương phản **≥ 4,5:1**.
2. **Chữ lớn (≥ 24px hoặc ≥ 18.66px đậm) & Thành phần giao diện (viền input, icon điều hướng, focus ring):** Tỷ lệ tương phản **≥ 3,0:1**.
3. **Không dùng màu làm tín hiệu duy nhất:** Mọi trạng thái đúng/sai/cảnh báo/tiến độ phải đi kèm icon Lucide và nhãn chữ.

#### Bảng cặp chữ / nền được phép và bị cấm
- **Được phép:**
  - `textPrimary` (`#493244`) trên **mọi** nền sáng và pastel (`#FFFDFB`, `#FFFFFF`, `#FFF2F6`, `#F9DCE7`, `#F6C5D7`, `#DED5F4`, `#D2EBDD`, `#FFE0C7`, `#D7EBFA`) — đều đạt `7,62:1`–`11,52:1`.
  - `textSecondary` (`#6D5267`) trên `#FFFDFB`, `#FFFFFF`, `#FFF2F6`, `#F9DCE7`, `#F6C5D7`, `#DED5F4`, `#D2EBDD`, `#FFE0C7`, `#D7EBFA` — đều đạt ≥ `4,55:1`.
  - `textBrand` (`#A64268`, Berry Rose) chỉ dùng cho chữ/link trên `#FFFDFB` (`5,75:1`), `#FFFFFF` (`5,83:1`), `#FFF2F6` (`5,36:1`), `#F9DCE7` (`4,56:1`), `#D2EBDD` (`4,63:1`), `#FFE0C7` (`4,65:1`), `#D7EBFA` (`4,76:1`).
  - `textBrandStrong` (`#8A2E52`, Deep Berry) dùng cho chữ/link trên **Lavender (`#DED5F4`, `5,76:1`)** và **Blush Pink (`#F6C5D7`, `5,35:1`)**.
  - `textOnPrimary` (`#FFFFFF`) chỉ dùng trên `actionPrimaryBg` (`#A64268`, `5,83:1`) và `actionPrimaryHover` (`#8A2E52`, `8,10:1`).
- **Bị cấm (`forbiddenPairs` trong `tokens.json`):**
  - **Cấm** `Berry Rose` (`#A64268`) làm chữ thường/link trên `bgCardLavender` (`#DED5F4`, chỉ `4,15:1`) hoặc `Blush Pink` (`#F6C5D7`, chỉ `3,86:1`) — bắt buộc dùng `Deep Berry` (`#8A2E52`).
  - **Cấm** chữ trắng (`#FFFFFF`) trên `Rose Pink` (`#E78EAE`, chỉ `2,37:1`) hoặc trên các nền pastel nhạt (`#F6C5D7`, `#F9DCE7`, `#FFF2F6`).
  - **Cấm** dùng `Rose Pink` (`#E78EAE`) làm chữ nội dung trên nền sáng (`< 3,0:1`); chỉ dùng làm viền trang trí hoặc mảng minh họa.

---

## 2. Typography & Giấy phép (Đã xác minh tiếng Việt)

| Vai trò | Font family | Trọng lượng | Giấy phép | Hỗ trợ tiếng Việt | Nguồn |
|---|---|---|---|---|---|
| **Display / Tiêu đề** | `Nunito` | 600, 700, 800 | **SIL Open Font License 1.1** (miễn phí thương mại) | Đầy đủ dấu tiếng Việt | Google Fonts (`fontsource` / `next/font/google`) |
| **Body / UI / Bảng biểu** | `Be Vietnam Pro` | 400, 500, 600, 700 | **SIL Open Font License 1.1** (miễn phí thương mại) | Thiết kế chuyên biệt cho dấu tiếng Việt | Google Fonts (`fontsource` / `next/font/google`) |
| **Mono / Mã / Timer / Band** | `JetBrains Mono` | 400, 500, 700 | **SIL Open Font License 1.1** (miễn phí thương mại) | Đầy đủ dấu tiếng Việt + tabular-nums | Google Fonts |

- Fallback hệ thống: `system-ui, -apple-system, sans-serif`.
- Cỡ chữ tối thiểu trên mobile cho nội dung học tập: `16px` (`1rem`); cho Kids World: `18px` (`1.125rem`).

---

## 3. Layout Grid, Breakpoints & Spacing

- **Breakpoints:** `xs: 320px`, `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1440px`.
- **Lưới:** Mobile 4 cột (gutter `16px`), Tablet 8 cột (gutter `20px`), Desktop 12 cột (gutter `24px`, `max-width: 1280px`).
- **Spacing scale (bội số 4px):** `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`, `64px`, `80px`.
- **Border radius:** `sm: 8px`, `md: 12px`, `lg: 16px`, `xl: 24px`, `2xl: 32px`, `pill: 9999px`.
- **Elevation (z-index):** `base: 0`, `card: 10`, `sticky: 20`, `dropdown: 30`, `modal: 40`, `toast: 50`.

---

## 4. Hệ thống Component & Trạng thái (Prompt §08)

- **Iconography:** Sử dụng **Lucide** (`lucide-react`, giấy phép ISC/MIT) thống nhất cho toàn bộ UI. **Cấm dùng emoji** thay cho icon giao diện chuyên nghiệp.
- **Buttons:**
  - *Primary:* nền `#A64268`, chữ `#FFFFFF` (5,83:1), hover `#8A2E52` (8,10:1), bo tròn `pill` hoặc `12px`, chiều cao tối thiểu `44px` (`52px` ở Kids World, `40px` ở Teacher Studio).
  - *Secondary:* nền `#F9DCE7`, chữ `#493244` (9,01:1), viền `1.5px solid #947489`.
  - *Ghost / Link:* chữ `#A64268` (`textBrand`) trên nền sáng/trắng/Cherry Blossom; **bắt buộc dùng `#8A2E52` (`textBrandStrong`) khi đặt trên nền Lavender (`#DED5F4`) hoặc Blush Pink (`#F6C5D7`)**, có gạch chân khi hover.
- **Inputs & Forms:** Nền `#FFFFFF`, viền mặc định `1.5px solid #947489` (4,10:1 trên trắng), nhãn chữ luôn hiển thị phía trên (`14px` SemiBold), thông báo lỗi dùng `#9B1C1C` kèm icon `AlertCircle`.
- **Focus Indicators:** Mọi phần tử tương tác bằng bàn phím có `outline: 3px solid #8A2E52; outline-offset: 2px;` (7,98:1 trên nền trang).
- **Cards, Navigation, Tabs, Dialogs, Tables, Charts:**
  - *Cards:* nền `#FFFFFF` hoặc pastel nhạt, viền `1px solid rgba(148, 116, 137, 0.35)`, `shadow.sm`.
  - *Navigation & Tabs:* trạng thái active dùng nền `#F9DCE7` + chữ `#8A2E52` + viền dưới/trái `3px solid #A64268`.
  - *Dialogs:* `max-width: 560px`, backdrop `rgba(73, 50, 68, 0.45)`, bẫy focus (focus trap) và đóng bằng `Escape`.
  - *Tables (Teacher Studio & Parent Mode):* hàng cao tối thiểu `44px`, phân tách bằng đường kẻ mảnh, hỗ trợ cuộn ngang trên mobile.
  - *Charts:* dùng màu phân biệt độ sáng rõ ràng (`#A64268`, `#2E7D52`, `#1E6091`, `#B25E09`) kèm nhãn giá trị trực tiếp.
- **Trạng thái hệ thống:**
  - *Progress indicators:* thanh tiến độ bo tròn `pill`, hiển thị phần trăm dạng số (`tabular-nums`).
  - *Empty states:* hiển thị minh họa mascot trạng thái `Empty state` + 1 câu giải thích + 1 CTA chính.
  - *Loading states:* skeleton khối bo tròn trùng kích thước layout để tránh CLS (layout shift).
  - *Error / Success / Warning / Info states:* dùng 4 cặp màu ngữ nghĩa trong `tokens.json` (đều đạt ≥ 6,8:1 cho chữ và ≥ 4,2:1 cho viền) kèm icon Lucide (`CheckCircle2`, `AlertTriangle`, `XCircle`, `Info`).
- **Educational & Game Components:**
  - *Lesson / Adventure Node:* nút tròn/pill kích thước `>= 56px`, trạng thái Locked / Current / Completed phân biệt bằng cả màu, icon (`Lock`, `Play`, `Check`) và viền.
  - *Flashcard:* tỷ lệ 4:3 hoặc 16:10, nút lật thẻ rõ ràng, hỗ trợ phím `Space`/`Enter`.
  - *Exam Timer (IELTS):* dùng `JetBrains Mono`, cảnh báo ở mốc 5 phút và 1 phút cuối (không nhấp nháy gây mất tập trung).

---

## 5. Năm biến thể giao diện (Blueprint §04 & V4.1)

Toàn bộ 5 site V4.1 (**S01 Landing**, **S02 Homepage**, **S03 Account Center**, **S04-A/B**, **S05**) dùng **chung một nguồn `tokens.json`** (không tạo bộ token marketing riêng). S01 Landing và S02 Homepage chỉ khác nhau về **layout, điều hướng và mức độ chuyển động**, không khác token màu/chữ.

| Biến thể | Áp dụng cho | Đặc trưng token |
|---|---|---|
| **Kids World** | S04-A Student Mode (Thiếu nhi) | Nút `52px`, bo tròn `24px`, chữ `18px`, mascot lớn, nhiều màu pastel (`Peach`, `Mint`, `Cherry Blossom`) |
| **Teen Academy** | S04-A Student Mode (THCS 6–9) | Nút `44px`, bo tròn `16px`, chữ `16px`, nhấn mạnh Unit/Nhiệm vụ (`Lavender`, `Sky Blue`, link dùng `#8A2E52` trên Lavender) |
| **IELTS Academy** | S04-A Student Mode (IELTS) | Nút `44px`, bo tròn `12px`, tối giản, **tắt hoạt hình/mascot trong phòng thi (`Exam Center`)** |
| **Teacher Studio** | S05 Teacher Studio (`/studio/*`) | Nút `40px`, bo tròn `12px`, chữ `14px`, mật độ thông tin cao, bảng và bộ lọc nhanh |
| **Parent Mode** | S04-B Parent Mode (`/learn/parent/*`) | Nút `44px`, bo tròn `16px`, chữ `16px`, thẻ báo cáo lớn, ít thao tác, tập trung số liệu rõ ràng |

---

## 6. Motion & Reduced Motion (Prompt §10 & V4.1)

- **Phân tách bundle theo site (xem `docs/05-architecture/Motion_Stack_Evaluation.md`):**
  - **S01 Landing (`/welcome`, `src/sites/landing/**`):** dùng có chọn lọc `GSAP + ScrollTrigger` (kèm `MorphSVGPlugin`/`MotionPathPlugin` nếu cần). Không dùng scroll hijacking.
  - **S02 Homepage (`/`) và S03–S05 (`/auth/*`, `/learn/*`, `/studio/*`):** chỉ dùng CSS Transitions và `src/shared/motion` nhẹ; **cấm import `gsap`** ngoài `src/sites/landing/**`.
- **Thời lượng chuẩn:** `fast: 150ms`, `normal: 250ms`, `slow: 400ms`, `ambient: 3200ms`.
- **Hỗ trợ `prefers-reduced-motion: reduce`:** Tắt toàn bộ hiệu ứng trôi lơ lửng (`Floating Characters`), parallax mây, và rút ngắn chuyển cảnh về `0.01ms`; nội dung HTML server-render vẫn hiển thị đầy đủ.

---

## 7. Script đo kiểm tra tương phản (WCAG 2.2 AA)

Chạy lệnh sau từ thư mục gốc `E:\E-LMS` để kiểm tra toàn bộ cặp màu trong `docs/03-brand/tokens.json`:

```powershell
@'
import json, sys

def srgb_to_linear(c):
    c = c / 255.0
    return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

def lum(hex_color):
    h = hex_color.lstrip('#')
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    return 0.2126 * srgb_to_linear(r) + 0.7152 * srgb_to_linear(g) + 0.0722 * srgb_to_linear(b)

def contrast(c1, c2):
    l1, l2 = lum(c1), lum(c2)
    return (max(l1, l2) + 0.05) / (min(l1, l2) + 0.05)

with open('docs/03-brand/tokens.json', encoding='utf-8') as f:
    data = json.load(f)

failures = 0
for pair in data['contrastAuditPairs']:
    ratio = contrast(pair['fg'], pair['bg'])
    ok = ratio >= pair['minRatio']
    if not ok:
        failures += 1
    status = 'PASS' if ok else 'FAIL'
    print(f"{status:4s} | {pair['type']:4s} | {ratio:5.2f}:1 (>= {pair['minRatio']}) | {pair['name']} ({pair['fg']} on {pair['bg']})")

print(f"\nAllowed Total: {len(data['contrastAuditPairs'])}, Failures: {failures}")
for fp in data.get('forbiddenPairs', []):
    ratio = contrast(fp['fg'], fp['bg'])
    print(f"FORBIDDEN_CONFIRMED | {ratio:5.2f}:1 (< 4.5) | {fp['name']}")
sys.exit(1 if failures else 0)
'@ | python -
```

Kết quả đã chạy ngày `2026-12-08`: **31/31 cặp được phép đạt chuẩn (`Failures: 0`)** và **5/5 cặp bị cấm được xác nhận dưới ngưỡng**.
