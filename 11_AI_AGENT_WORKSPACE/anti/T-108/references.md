# Tham chiếu thiết kế cho 3 trang chi tiết chương trình (T-108)

## 1. `curated-design` (`search_sections`)
1. **Alike Page — Features** (`https://curated.design/sections/2223/`, `/2222/`, `https://www.alike.page/`)
   - *Học được:* Chia nhóm nội dung thành các chương rõ ràng với tiêu đề lớn và nền xen kẽ, tránh dồn 10+ thẻ giống hệt nhau trên một nền trắng dài.
2. **Detail — Features & Team** (`https://curated.design/sections/1713/`, `/1714/`, `https://detail.dev/`)
   - *Học được:* Tách khối thông tin ra quyết định sang một cột tóm tắt riêng, giúp người xem quét nhanh mà không phải kéo qua nhiều đoạn.

## 2. `21st`
- Tham chiếu từ các mẫu đã xem trong hệ thống (`hero-08`, `bento-grid`): bố cục 2 cột (danh sách bên trái + thẻ tóm tắt dính `position: sticky` bên phải), stepper 3 bước nằm ngang trên desktop, và mosaic ảnh bất đối xứng (`1` ảnh lớn + `2` ảnh nhỏ). Viết lại 100% bằng React + CSS Modules + semantic tokens của MS. MINH THƯ.

## 3. `originkit`
- Tham chiếu hiệu ứng hiện lên một lần (`opacity` + `translateY`) cho hero và thẻ tóm tắt, tắt hoàn toàn dưới `prefers-reduced-motion: reduce`, không WebGL hay thư viện ngoài.
