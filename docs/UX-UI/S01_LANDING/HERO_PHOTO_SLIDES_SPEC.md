# Ảnh thực tế cho slide hero landing (`/welcome`), T-096

**Owner yêu cầu ngày 2026-12-11:** thay khối Mimi bên phải hero bằng ảnh minh họa thực tế, mỗi slide một ảnh. Xem D-62.

- **Codex (T-096):** tạo ảnh theo tài liệu này.
- **Anti (T-097):** gắn ảnh vào hero sau khi owner duyệt ảnh.

## 0. Đã chốt với owner

1. **Có người, thấy rõ mặt** (owner đổi ý ngày 2026-12-11, thay cho lựa chọn "không lộ mặt" lúc đầu). Trẻ em và phụ huynh là người hư cấu do AI tạo, được lộ mặt, biểu cảm tự nhiên.
   - **Ngoại lệ:** người lớn đóng vai giáo viên chỉ hiện tay, vai hoặc dáng từ sau lưng, để không ai tưởng là cô Minh Thư.
2. **Khung ảnh ngang 16:9.** Bản giao đầu tiên khổ đứng 4:5 bị loại, cả 7 ảnh phải làm lại.
3. **Ảnh làm nền toàn hero** (owner làm rõ ngày 2026-12-11, D-64): ảnh thay toàn bộ nền phía sau slide (mây, đồi, cây thông, khối phải). Thẻ chữ bên trái nằm đè lên ảnh. **Bố cục ảnh:** chủ thể nằm ở **nửa phải** (khoảng 55–95% chiều ngang). Nửa trái là nền mềm, mờ, ít chi tiết (tường, cửa sổ, bokeh) để thẻ chữ đặt lên không che ai.
4. Trang web **bắt buộc** đặt nhãn **"Ảnh minh họa"** ở góc ảnh. Nhãn do code thêm, **không vẽ vào ảnh**.

## 1. Quy tắc chung (bắt buộc)

### 1.1 Trung thực và an toàn

1. **Khuôn mặt:**
   - Trẻ em và phụ huynh **được lộ mặt**, là người hư cấu, không dựa trên ảnh người thật, không giống người nổi tiếng.
   - Mặt phải tự nhiên, đúng giải phẫu: đủ ngón tay, mắt cân đối, không méo. Ảnh nào lỗi mặt hoặc tay thì làm lại.
   - Biểu cảm vui, tập trung, không cường điệu.
   - **Giáo viên không lộ mặt** (xem §0.1).
2. **Không giống cô Minh Thư hay lớp học thật.** Người lớn trong ảnh không được mô tả theo ngoại hình của owner. Phòng không có bảng tên, logo trường hay đồng phục có phù hiệu.
3. **Trẻ em:** trang phục kín đáo, ở nhà hoặc đi học bình thường. Tư thế tự nhiên, không tạo dáng người mẫu. Không có chi tiết riêng tư như tên trên vở, ảnh gia đình hay địa chỉ.
4. **Không có chữ đọc được, logo hay thương hiệu.** Áp dụng cho bìa sách, màn hình, thiệp, bao lì xì, bóng bay, áo, hộp quà. Thẻ từ vựng và bảng chỉ có hình vẽ đơn giản, mảng màu, hoặc nét mờ không đọc được.
5. Không có biểu tượng chính trị, tôn giáo hay quân sự. Giáng sinh chỉ dùng cây thông, đèn, quà, len; **không có thánh giá hay hang đá**. Tết chỉ dùng hoa đào, hoa mai, bánh, bao lì xì trơn.
6. **Không hứa hẹn kết quả.** Không có giấy khen, chứng chỉ, bảng điểm hay cúp.

### 1.2 Phong cách ảnh

- **Ảnh chụp kiểu biên tập, đời thường.** Ánh sáng tự nhiên, độ sâu trường ảnh nông, tông ấm, không HDR, không quá bão hòa. Giống ảnh stock cao cấp, **không phải tranh vẽ hay 3D**.
- **Bảng màu gần brand:** kem, hồng phấn, xanh mint, gỗ sáng, điểm nhấn đỏ mận. Mỗi ảnh nghiêng về màu `tone` của slide (§2).
- Bảy ảnh phải trông như cùng một buổi chụp: cùng hướng sáng (cửa sổ bên trái), cùng mức tương phản, cùng độ ấm.
- **Bối cảnh Việt Nam, nhẹ nhàng:** căn hộ hoặc lớp học nhỏ ấm cúng, nội thất gỗ sáng, cây xanh. Người trong ảnh là người Việt hoặc châu Á, nhìn từ phía sau.

### 1.3 Định dạng

| Mục | Giá trị |
|---|---|
| Kích thước xuất | 1920×1080 (16:9, ngang) |
| Định dạng | WebP, chất lượng khoảng 80, **tối đa 300 KB** |
| Vùng an toàn | Chủ thể trong vùng x 55–95%, y 20–80%. Hero rộng có thể cắt ảnh trên/dưới (`object-fit: cover`), nên đừng để đầu chạm mép trên. Nửa trái để trống, mềm |
| Góc | Vuông. Trang tự bo góc |
| Bản tối | **Không làm.** Ảnh chụp giữ nguyên khi chuyển sang theme tối, giống R1–R3 |
| Nền | Phủ kín khung, không có alpha |

### 1.4 Nơi lưu

- **File dùng thật:** `public/illustrations/photo/hero/<id>.webp`. `<id>` là id slide ở §2.
- **Bản gốc, bản nháp và ảnh crop thử:** `E:\AI\Workspace\elms-generated-images\T-096\`.
- **Không để file trên C:.** Tiếp tục dùng junction cho thư mục `generated_images` như ở T-071 và T-083.
- **README:** thêm mục `## T-096 · Hero slides` vào `public/illustrations/photo/README.md`. Ghi prompt đầy đủ, bảng file và điều khoản dùng thương mại theo mẫu T-083.

## 2. Danh sách 7 ảnh

Id trùng với `id` trong `src/sites/landing/heroSlides.ts`. Cột alt ghi nội dung cho người đọc màn hình. Anti sẽ chép vào `mascot.alt` (hoặc trường mới).

**Thứ tự giao: H1 trước, vì slide Giáng sinh đang chạy (01–26/12).**

### H1. `christmas-2026.webp` (tone `mint`), **ưu tiên 1**

- Phòng khách ấm buổi chiều tối, có một cây thông nhỏ với đèn vàng tròn bokeh.
- Một bé khoảng 7–8 tuổi, áo len đỏ mận, nhìn nghiêng ba phần tư, **mặt rõ, đang cười**, ngồi bệt trên thảm.
- Bé đang treo một tấm thẻ giấy lên cành thông. Thẻ chỉ có hình ngôi sao vẽ tay, không có chữ.
- Cạnh bé có hộp quà gói giấy kraft buộc nơ mint và một xấp thẻ từ vựng hình vẽ (cây, quà, bông tuyết).
- **alt:** "Ảnh minh họa: một bé treo thẻ hình ngôi sao lên cây thông nhỏ trong phòng khách ấm áp."

### H2. `brand.webp` (tone `pink`)

- Lớp học nhỏ ấm cúng, có bàn gỗ sáng dài.
- Ba bạn nhỏ khoảng 8–10 tuổi chụp chéo từ phía trước, **thấy mặt các bạn đang chăm chú, vui vẻ**, cùng chụm đầu nhìn vào một bảng trắng nhỏ đặt trên bàn. Bảng vẽ hình quả táo, mặt trời và mũi tên, không có chữ.
- Một người lớn chỉ hiện **cánh tay mặc cardigan hồng phấn** đang chỉ vào bảng.
- **alt:** "Ảnh minh họa: các bạn nhỏ quây quanh bàn gỗ, cùng xem bảng hình vẽ trong một lớp học nhỏ."

### H3. `play.webp` (tone `mint`)

- **Cận cảnh hai đôi tay trẻ em** đang ghép thẻ hình trên bàn gỗ (trò ghép cặp), thẻ chỉ có hình con vật và trái cây.
- Có xúc xắc gỗ lớn và vài ngôi sao giấy màu vàng làm điểm thưởng.
- Hậu cảnh mờ có ánh cửa sổ và chậu cây.
- **alt:** "Ảnh minh họa: tay các bạn nhỏ ghép thẻ hình con vật và trái cây trong trò chơi tiếng Anh."

### H4. `consult.webp` (tone `sky`)

- Góc bàn trò chuyện ở một lớp học nhỏ.
- Một phụ huynh (áo sơ mi xanh nhạt) và một bé khoảng 9 tuổi, **thấy mặt, đang mỉm cười lắng nghe**, ngồi cạnh nhau đối diện một người lớn chỉ thấy **hai bàn tay** đang mở một cuốn sổ trơn.
- Trên bàn có hai tách trà và một cây bút.
- **alt:** "Ảnh minh họa: phụ huynh và bé ngồi trò chuyện với giáo viên bên bàn, trên bàn có sổ và tách trà."

### H5. `teachers-day-2026.webp` (tone `lavender`)

- **Cận cảnh bàn tay một bé** trao bó hoa nhỏ (hoa cúc trắng và hồng phấn, giấy gói kraft) cho **bàn tay một người lớn** đưa ra đón.
- Có một tấm thiệp vẽ trái tim, không có chữ.
- Nền mờ là lớp học ánh sáng ấm.
- **alt:** "Ảnh minh họa: bàn tay em nhỏ trao bó hoa và thiệp vẽ trái tim cho giáo viên."

### H6. `tet-2027.webp` (tone `peach`)

- Bàn học cạnh cửa sổ, có cành hoa đào trong bình gốm.
- Một bé khoảng 6–7 tuổi mặc áo dài cách tân màu hồng đào, nhìn nghiêng, **mặt rõ, tập trung**, đang tô màu một tấm thiệp hình hoa mai, không có chữ.
- Trên bàn có đĩa mứt và hai bao lì xì đỏ **trơn hoàn toàn**: không chữ, không họa tiết chữ Hán.
- **alt:** "Ảnh minh họa: một bé mặc áo dài tô màu thiệp hoa mai bên cành đào ngày Tết."

### H7. `children-day-2027.webp` (tone `sky`)

- Sân hoặc phòng sáng có dây cờ đuôi nheo và bóng bay pastel (hồng, mint, xanh), tất cả **không chữ**.
- Hai, ba bạn nhỏ **thấy mặt, đang cười**, đang chạy về phía cửa sổ hoặc bãi cỏ, tay cầm chong chóng giấy.
- Chuyển động tự nhiên, hơi nhòe.
- **alt:** "Ảnh minh họa: các bạn nhỏ cầm chong chóng giấy chạy dưới dây cờ và bóng bay ngày Thiếu nhi."

## 3. Prompt nền dùng chung

Ghép prompt nền dưới đây với mô tả của từng ảnh.

```
Photorealistic editorial lifestyle photograph, NOT illustration, NOT 3D. Soft natural window light from the LEFT,
warm restrained palette (cream, blush pink, mint, light wood, plum accents), shallow depth of field, natural film-like
grain, no HDR, no oversaturation. Landscape 16:9. Vietnamese/East-Asian home or small cosy classroom setting.
People are FICTIONAL AI-generated children and parents with natural, clearly visible, anatomically correct faces and
hands, candid genuine expressions, not resembling any real or famous person. Any adult TEACHER appears only as hands,
shoulder or from behind, never the face. Modest everyday clothing. Absolutely NO readable
text, letters, digits, logos, brands, watermarks, certificates, trophies, school badges, religious, political or
military symbols. Cards, boards and books show only simple drawings, colour blocks or blurred marks.
Background-plate composition: the main subjects sit in the RIGHT half (55-95% of width, 20-80% of height); the LEFT half is calm, softly out-of-focus empty space (wall, window light, bokeh) for overlaid text. Nothing important near the top or bottom edge.
```

## 4. Bằng chứng trong tin `done`

- **Bảng file:** đường dẫn, pixel, dung lượng, SHA256.
- **Preview** ở `11_AI_AGENT_WORKSPACE/previews/T-096/`:
  - mỗi ảnh ở 320px và 640px;
  - **một ảnh ghép 7 ảnh cạnh nhau** để kiểm độ đồng bộ;
  - mô phỏng hero ở 1440×800 và 1920×820: ảnh phủ kín, một hình chữ nhật trắng mờ ở 8–50% chiều ngang thay cho thẻ chữ, để thấy không che chủ thể.
- **Tự kiểm từng ảnh:**
  - mặt và tay tự nhiên, không méo, không thiếu hoặc thừa ngón;
  - giáo viên không lộ mặt;
  - không có chữ, logo hay số;
  - không có biểu tượng tôn giáo hay chính trị;
  - trẻ em mặc kín đáo.

  Có OCR (tesseract, cài trên E:) thì chạy OCR. Không có thì ghi rõ "kiểm bằng mắt". 
- **Công cụ:** tên công cụ, prompt đầy đủ, và điều khoản dùng thương mại (kiểm lại ngày 2026-12-11).
- Có thể gửi theo nhóm: **H1 gửi trước**, rồi H2–H4, rồi H5–H7.

## 5. Sau khi nhận ảnh

1. **Claude** review từng ảnh theo §1. **Owner** duyệt.
2. **Anti (T-097, bản 2)** đưa ảnh thành nền hero:
   - Ảnh slide đang chạy phủ kín khu vực hero, thay cho `HeroSceneBackground` (mây, đồi, cây thông) và bỏ khung ảnh bên phải. Dùng `next/image` với `fill`, `sizes="100vw"`, `object-fit: cover` và `object-position` lệch phải (khoảng `70% 50%`).
   - Chuyển slide bằng crossfade nền, tôn trọng `prefers-reduced-motion`.
   - Thẻ chữ giữ nguyên vị trí bên trái. Nền thẻ đủ đặc để chữ đạt AA trên mọi ảnh.
   - **Dưới 768px:** ảnh thành dải 16:9 ở trên cùng, thẻ chữ nằm dưới ảnh. Không đè chữ lên mặt người.
   - **Theme tối:** giữ nguyên ảnh, chỉ phủ một lớp tối nhẹ (scrim) để hòa với trang. Không đảo màu, không lọc màu.
   - Nhãn "Ảnh minh họa" (EN "Illustrative photo") ở góc dưới phải hero, chip nhỏ nền mờ, tương phản AA.
   - `HeroSlide` đổi `mascot` thành `photo: { src, alt }`. Cập nhật `heroSlides.test.ts`.
   - Ảnh slide đầu dùng `priority`, các ảnh sau lazy.
   - Giữ nguyên các phần sau: carousel hiện có (nút trước/sau, chấm, tạm dừng khi hover hoặc focus, `inert` cho slide ẩn, `prefers-reduced-motion`), header, preloader.
   - Kiểm tra: Playwright 390, 1024, 1440, sáng và tối; axe 0; không tràn; LCP ảnh đầu dưới 2,5s trên dev.
