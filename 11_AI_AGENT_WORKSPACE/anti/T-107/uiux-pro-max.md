# UI/UX Pro Max — Ghi chú tra cứu cho `/programs` (T-107)

- **Lệnh đã chạy:**
  `python C:\Users\ADMIN\.agents\repos\ui-ux-pro-max-skill\src\ui-ux-pro-max\scripts\search.py "education programs" --design-system --stack nextjs`

## Gợi ý nhận và áp dụng
- **Pattern `Hero + Features + CTA`:** Hero có tiêu đề/ảnh rõ ràng, phần chương trình trọng tâm 3 khối, dải CTA cuối trang trước footer.
- **Tương phản & A11y:** Chữ trên nút/thẻ tối thiểu `4.5:1`, trạng thái focus rõ ràng cho điều hướng bàn phím, tắt parallax/animation dưới `prefers-reduced-motion: reduce`.
- **Responsive & Hover:** Kiểm tra đủ các mốc `390px`, `1024px`, `1440px`, chuyển động hover mượt `150–250ms`, icon 100% từ `lucide-react` (không emoji).

## Gợi ý bỏ (quy tắc dự án thắng)
- **Bảng màu Teal (`#0D9488`, `#2DD4BF`) & Font `Outfit / Work Sans`:** Bỏ qua hoàn toàn để giữ đúng bộ semantic tokens của MS. MINH THƯ (`tokens.css`: `#FFFDFB`, `#1A1420`, 3 tone `pink`/`mint`/`sky`, font `Nunito` + `Be Vietnam Pro`).
