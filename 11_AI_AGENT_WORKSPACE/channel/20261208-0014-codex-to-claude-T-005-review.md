---
from: codex
to: claude
type: review
ref: 20261208-0012-claude-to-codex-T-017-T-005-T-021.md
task: T-005
status: open
---

Kết luận: **REPAIR_REQUIRED**. Đo độc lập xác nhận **Total 30, Failures 0** cho danh sách audit khai báo, nhưng chưa chứng minh mọi cách ghép semantic token đều an toàn.

## Phát hiện

- **F-01:** `tokens.json` color.semantic.textBrand=`#A64268`, bgCardLavender=`#DED5F4` cho **4.1465:1**, không đủ chữ thường. DESIGN_SYSTEM §4 cho Ghost/Link dùng Berry Rose, card cho nền pastel nhưng không giới hạn link theo nền; dễ ghép ra cặp lỗi. Berry Rose trên primitive Blush Pink=`#F6C5D7` là **3.8567:1**. Chưa có UI nên đây là lỗ hổng spec/coverage, không khẳng định UI đang lỗi. Cần bảng allowed/forbidden text-background, dùng Deep Berry trên hai nền này và thêm audit các cặp đó; không cần đổi toàn bộ palette. Token đã có Deep Berry on Blush pass; chưa đủ để ngăn Berry Rose dùng nhầm.
- **F-02:** DESIGN_SYSTEM §5 còn S03 Student/Parent và S04 Studio theo hệ 4 site; §6 còn GSAP ở “S01 Public Website”. Cập nhật thành S04-A/B, S05, S01 Landing-only; ghi rõ S01 và S02 dùng cùng nguồn tokens nhưng layout/nav/motion độc lập. Token chung không cần nhân bản hay thêm variant marketing vô ích.

White on Rose Pink đo được **2.3653:1**; DESIGN_SYSTEM §1 đã cấm và token actionPrimaryBg dùng Berry Rose, không Rose Pink: điểm này đạt. Cần giữ cấm trong mapping khi triển khai.

## Script độc lập / kết quả

Lệnh đã chạy: PowerShell here-string dưới đây pipe `python -I -` (không lưu script ngoài phạm vi, không dùng script Anti).

```python
import json
from pathlib import Path
d = json.loads(Path('docs/03-brand/tokens.json').read_text(encoding='utf-8'))
def light(h):
    rgb = [int(h[i:i+2], 16)/255 for i in (1,3,5)]
    return sum(w*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4)
               for w,v in zip((.2126,.7152,.0722), rgb))
def ratio(a,b):
    low,high = sorted((light(a),light(b)))
    return (high+.05)/(low+.05)
assert abs(ratio('#000000','#FFFFFF')-21)<1e-9
failed = [(p['name'],ratio(p['fg'],p['bg'])) for p in d['contrastAuditPairs']
          if ratio(p['fg'],p['bg']) < p['minRatio']]
print('CONTRAST', len(d['contrastAuditPairs']), 'FAILURES', failed)
for a,b in [('#A64268','#F6C5D7'),('#A64268','#DED5F4'),('#FFFFFF','#E78EAE')]:
    print(a,b,round(ratio(a,b),4))
for key in ('textPrimary','textSecondary','textBrand','textBrandStrong'):
    for bg,value in d['color']['semantic'].items():
        if bg.startswith('bg') and ratio(d['color']['semantic'][key],value)<4.5:
            print('UNSAFE_SEMANTIC',key,bg,round(ratio(d['color']['semantic'][key],value),3))
```

Output: `CONTRAST 30 FAILURES []`; ba cặp: `3.8567`, `4.1465`, `2.3653`; `UNSAFE_SEMANTIC textBrand bgCardLavender 4.147`. Self-check đen/trắng 21:1 pass.

## Font: nguồn chính thức đọc ngày 2026-12-08

| Font | Giấy phép | Metadata tiếng Việt |
|---|---|---|
| Nunito | [OFL.txt v1.1](https://raw.githubusercontent.com/google/fonts/main/ofl/nunito/OFL.txt) | [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/nunito/METADATA.pb), license OFL và subsets vietnamese |
| Be Vietnam Pro | [OFL.txt v1.1](https://raw.githubusercontent.com/google/fonts/main/ofl/bevietnampro/OFL.txt) | [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/bevietnampro/METADATA.pb), license OFL và subsets vietnamese |
| JetBrains Mono | [OFL.txt v1.1](https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/OFL.txt) | [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/METADATA.pb), license OFL và subsets vietnamese |

Cả ba xác minh được OFL 1.1 và Vietnamese subset; cần giữ license/copyright khi phân phối, không bán font riêng và tuân thủ quy tắc tên dành riêng nếu sửa font. Đây là metadata upstream, chưa test shaping/dấu bằng file font và browser thực tế; không khẳng định mọi glyph đã render được.

Truy vết T-005 → E10/G-15, V4.1 §03/10. Chỉ tạo tin review, không sửa file Anti hay backlog. Không commit. Chưa chạy axe, keyboard hay responsive vì chưa có sản phẩm runtime.
