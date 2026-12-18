# Hallmark Audit — `/programs` (T-107)

/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */

## Kiểm tra trước và sau
| Hạng mục (`hallmark`) | Trước | Sau |
|---|---|---|
| **Tranh 3 thẻ hai lớp** | Chỉ thẻ 1 (`kids`) decode kịp khi chụp toàn trang; Dark mode chưa hiện `*-evening.webp` | Dùng `loading="eager"`, `:global(:root[data-theme="dark"])`, và `img.decode()` — cả 3 thẻ hiện đầy đủ tranh ngày/đêm |
| **Token khóa (no hex)** | 100% semantic tokens | Đạt (`tokens.css` only, không hex/inline font) |
| **Không chữ nghiêng ở tiêu đề** | H1/H2/H3 dùng `font-style: normal` | Đạt |
| **Không số liệu bịa** | Dùng dữ liệu thực từ `CLASSES` & `TUITION_PLANS` + `SampleDataBadge` | Đạt |
| **Responsive 390 / 1024 / 1440** | Không tràn ngang (`overflow-x: clip`), `minmax(0, 1fr)` | Đạt |
