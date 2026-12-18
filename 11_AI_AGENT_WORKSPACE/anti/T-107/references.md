# Tham chiếu thiết kế cho `/programs` (T-107 — Edefy Program Layout)

## 1. `curated-design` (`search_sections`)
1. **Ecolevision School — Hero & Features** (`https://curated.design/sections/1293/`, `1290/`, `1292/`, `1289/`, `https://ecolevision.com/en/`)
   - *Học được:* Trang đào tạo dùng màu pastel dịu kết hợp bố cục rộng thoáng, phân cấp rõ giữa tiêu đề giới thiệu chương trình và lưới thẻ khóa học.
2. **Emmpo — Catalog** (`https://curated.design/sections/35/`, `https://emmpo.com/`)
   - *Học được:* Nhịp chuyển từ hero trung tâm cỡ chữ lớn xuống danh mục khóa học rõ ràng, không chèn quá nhiều chữ phụ đè lên ảnh.

## 2. `21st` (`find`)
1. **Split Hero With Image Cards** (`https://21st.dev/@felipemenezes098/components/hero-08`, id `19078`) & **Centered Hero with Image Fan** (`https://21st.dev/@felipemenezes098/components/hero-10`, id `19079`)
   - *Học được:* Cấu trúc hero căn giữa kết hợp 2 khung ảnh lớn bo góc `24px` đặt cạnh nhau cân đối; viết lại bằng React + CSS Modules của dự án, dùng tranh minh họa storybook của MS. MINH THƯ (`study-kit.webp`, `student-thinking.webp`).

## 3. `originkit`
- *Ghi chú:* Tham chiếu từ `shine-card` / `beam-sweep` đã đọc ở T-103: hiệu ứng thẻ nổi nhẹ `translateY(-4px)` + shadow mượt khi hover và ảnh hero hiện lên một lần, tắt hoàn toàn dưới `prefers-reduced-motion: reduce`, không thêm dependency hay WebGL.

## 4. `threeui`
- **Ghi chú:** Không có `threeui` trong `<mcp_servers>` của phiên làm việc này và quy tắc dự án cấm WebGL/3D trên trang giáo dục công khai.
