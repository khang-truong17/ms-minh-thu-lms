# ILLUSTRATION_BATCH_2_SPEC — Hình minh họa đợt 2 (T-083, Codex)

- **Người viết:** Claude. **Người tạo hình:** Codex. **Người gắn vào trang:** Anti (theo T-077 → T-082) và Claude (dữ liệu `mock.ts`). **Reviewer:** Claude. **Người duyệt cuối:** Owner.
- **Yêu cầu của owner (2026-12-10):** "tìm các section cần hình ảnh minh họa thật tế và hoạt hình sau đó đặc tả cho codex tạo hình".

## 0. Rà soát: section nào cần hình

Claude chụp toàn bộ trang chủ, `/about` và 13 trang trong `PAGES_UPGRADE_SPEC.md` ở 1440px. Ảnh lưu ở `E:\AI\Workspace\pw-tools\shots\survey\`. Kết quả:

| Section | Hiện tại | Cần | Kiểu | Mã ảnh |
|---|---|---|---|---|
| Trang chủ, hero (HS-01) | Chỉ một con thỏ nhỏ trên nền hồng, khoảng trống lớn | Một cảnh rộng kể đúng "3 chương trình, một cô giáo" | Hoạt hình | C1 |
| Trang chủ "Ba chương trình đào tạo"; `/programs`; hero `/programs/[program]`; `/about` "Ba chương trình" | Thẻ chỉ có chữ, 3 nơi đều không có hình | Một cảnh riêng cho mỗi chương trình, dùng chung cho cả 4 nơi | Hoạt hình | C2–C4 |
| Bài viết "Giúp bé làm quen tiếng Anh…" (ảnh bìa, thẻ trên `/blog` và trang chủ) | Ô màu trống hoặc linh vật | Cảnh ấm áp ở nhà | Hoạt hình | C5 |
| Bài viết "Cần chuẩn bị gì trước buổi kiểm tra đầu vào IELTS?" (ảnh bìa) | Đang tạm dùng tranh lớp Offline | Bàn chuẩn bị đồ thật | **Thực tế** | R1 |
| Bài viết "Cách hệ thống hóa ngữ pháp THCS…" (ảnh bìa) | Không có | Vở ghi chép có đánh dấu màu | **Thực tế** | R2 |
| `/admissions/placement-test`, thẻ "Bạn cần chuẩn bị"; FAQ "Học trực tuyến cần chuẩn bị gì?" | Chỉ có chữ | Thiết bị học online thật | **Thực tế** | R3 |
| 4 trang form tuyển sinh (T-081), đầu trang | Chỉ tiêu đề và form | Mỗi trang một hình nhỏ cho biết đang làm gì | Hoạt hình, cutout | C6–C9 |
| `/faq`, khi tìm không có kết quả | `EmptyState` dùng linh vật cũ | Mimi cầm kính lúp | Hoạt hình, cutout | C10 |
| `/contact`, cạnh 3 thẻ kênh liên hệ | Không có | Cô giáo (nhân vật storybook) cầm điện thoại | Hoạt hình, cutout | C11 |

**Không tạo hình cho các section sau:**
- `/about` hero và "Một buổi học cùng cô": đã có **ảnh thật**.
- Thư viện ảnh: dùng ảnh thật (D-52).
- Chứng chỉ của cô Thư: chỉ đăng bản chụp thật (D-31). **Tuyệt đối không tạo hình chứng chỉ.**
- Ảnh chân dung cô Thư: chờ ảnh thật.
- Cảm nhận học viên: là chữ nguyên văn.
- Trang pháp lý: chế độ Read, giữ yên.
- `/classes/[slug]`: đã có `FormatIllustration`.
- `/achievements`: đã có `student-proud` và `reward-medal`.

## 1. Quy tắc chung (bắt buộc)

### 1.1 Trung thực

1. **Ảnh thực tế (R1–R3) chỉ là ảnh tĩnh vật:** đồ vật, góc bàn, ánh sáng. **Không có người, không có tay, không có khuôn mặt.** Không được trông giống phòng học của cô Thư, để không ai tưởng đó là ảnh lớp thật.
2. Không có chữ đọc được, logo, thương hiệu (sách, laptop, tai nghe), watermark hay chữ "DRAFT". Bìa sách và trang vở để trống, hoặc chỉ có dòng kẻ và mảng màu.
3. **Hoạt hình** dùng nhân vật hư cấu đã duyệt ở T-071:
   - **Cô giáo:** tóc nâu búi, áo cardigan đỏ mận, chân váy nâu. Xem `teacher-encouraging.webp`.
   - **Thỏ Mimi:** thỏ trắng, nơ hồng. Xem `formats/offline-day.webp`.
   - **Không vẽ theo người thật**, không dùng ảnh của owner hay của trẻ em.
4. Không có biểu tượng chính trị, tôn giáo hay quân sự.

### 1.2 Phong cách hoạt hình

Giữ đúng phong cách bộ storybook đã duyệt:
- màu nước cổ điển, ấm;
- nét truyện thiếu nhi, mắt tròn, má hồng, kiểu chibi vừa phải;
- nền giấy kem.

Đặt ảnh mới cạnh `formats/offline-day.webp` thì phải trông như cùng một cuốn sách.

### 1.3 Phong cách thực tế

- Ảnh chụp sản phẩm kiểu biên tập (editorial): ánh sáng tự nhiên từ cửa sổ bên trái, độ sâu trường ảnh nông, tông ấm.
- Bảng màu gần với brand: kem, hồng phấn, xanh mint, gỗ sáng, điểm nhấn đỏ mận.
- Không quá bão hòa, không có hiệu ứng HDR.

### 1.4 Định dạng

| Loại | Kích thước | Dung lượng tối đa | Ghi chú |
|---|---|---|---|
| Cảnh hoạt hình C1 | 1200×900 (4:3) | 200 KB | Có cả bản ngày và bản tối |
| Cảnh hoạt hình C2–C5 | 960×640 (3:2) | 150 KB | Có cả bản ngày và bản tối |
| Ảnh thực tế R1–R3 | 1200×800 (3:2) | 180 KB | Không có bản tối. Ảnh chụp giữ nguyên trong theme tối |
| Cutout C6–C11 | Cạnh dài nhất 640 | 80 KB | Nền trong suốt (alpha), cắt sát vật thể, không bóng đổ ra nền, không viền trắng |

- Tất cả dùng định dạng WebP, chất lượng khoảng 80.
- Cảnh phủ kín khung, không bo góc. Trang web tự bo góc.
- **Bản tối** (memory: dark mode là cảnh buổi tối): giữ nguyên bố cục, chỉ đổi ánh sáng sang đèn ấm, có trăng hoặc sao ngoài cửa sổ. **Không đảo màu.**
- **Vùng an toàn:** chủ thể chính nằm trong 80% giữa khung, vì trang có thể cắt ảnh theo `object-fit: cover` ở tỉ lệ 16:9 hoặc 1:1.

### 1.5 Nơi lưu

- **File dùng thật:** `public/illustrations/storybook/` (hoạt hình) và `public/illustrations/photo/` (thực tế), theo đúng đường dẫn ở §2.
- **Bản gốc và bản nháp:** `E:\AI\Workspace\elms-generated-images\T-083\`. Không lưu vào `public/illustrations/draft/`, vì thư mục đó đã chiếm khoảng 45 MB.
- **Không để file trên C:.** Công cụ imagegen ghi vào `C:/Users/ADMIN/.codex/generated_images`, nên tiếp tục dùng junction sang E: như ở T-071.

## 2. Danh sách 19 file

### C1. Hero trang chủ: `storybook/home/hero-{day,evening}.webp`, 1200×900

- **Cảnh:** một con đường nhỏ làm bằng những cuốn sách lát nối nhau, đi lên một ngọn đồi xanh. Đây là ẩn dụ cho lộ trình.
  - Cô giáo đứng ở chân đồi, một tay chỉ lên con đường, nét mặt khích lệ.
  - Ba bạn đứng ở ba chặng trên đường:
    1. Gần nhất là một bé khoảng 7 tuổi, đeo ba lô, cầm thẻ hình quả táo.
    2. Ở giữa là một bạn khoảng 13 tuổi, ôm vở.
    3. Xa nhất là một bạn khoảng 17 tuổi, đeo tai nghe, cầm laptop.
  - Mimi nhảy cạnh bé nhỏ nhất.
- **Bố cục:** chủ thể dồn về **2/3 bên phải** khung. **1/3 bên trái là trời và cỏ, gần như trống**, để đặt tiêu đề lên trên trên màn hẹp.
- **Bản tối:** hoàng hôn chuyển sang đêm, đèn lồng nhỏ dọc đường sách, sao trên trời.
- **alt (vi):** "Tranh vẽ cô giáo chỉ con đường làm bằng sách lên đồi, ba bạn nhỏ, lớn dần theo từng chặng, đang bước lên."

### C2–C4. Ba chương trình: `storybook/programs/{kids,secondary,ielts}-{day,evening}.webp`, 960×640

- **C2 kids:**
  - Góc lớp nhỏ, thảm màu, 3 bé khoảng 6–8 tuổi ngồi vòng tròn.
  - Cô giáo cầm thẻ hình ngôi sao. Mimi ngồi cùng nhóm.
  - Có giỏ đồ chơi và bóng bay.
  - **alt:** "Tranh vẽ cô giáo và ba bé ngồi vòng tròn trên thảm, cùng chơi thẻ hình."
- **C3 secondary:**
  - Hai bạn khoảng 12–14 tuổi (một nam, một nữ) ngồi bàn đôi.
  - Một bạn giơ tay, một bạn gạch chân bằng bút dạ quang.
  - Cô giáo đứng cạnh bảng. **Trên bảng chỉ có sơ đồ khối và mũi tên, không có chữ.**
  - **alt:** "Tranh vẽ hai bạn học sinh trung học ngồi bàn đôi, một bạn giơ tay phát biểu, cô giáo đứng cạnh bảng."
- **C4 ielts:**
  - Một bạn khoảng 17 tuổi ngồi bàn gỗ cạnh cửa sổ, đeo tai nghe, viết trên giấy có dòng kẻ.
  - Trên bàn có laptop mở (màn hình là mảng màu), đồng hồ cát và cốc trà.
  - Cô giáo ngồi đối diện, cầm bút đỏ, gật đầu.
  - **alt:** "Tranh vẽ một bạn đeo tai nghe viết bài, cô giáo ngồi đối diện góp ý."
- Ba ảnh dùng chung một bảng màu và một kiểu ánh sáng, đặt cạnh nhau phải đều nhau. Nhân vật cô giáo giống hệt nhau ở cả 3 ảnh.

### C5. Bìa bài "Giúp bé làm quen tiếng Anh": `storybook/blog/be-lam-quen-{day,evening}.webp`, 960×640

- **Cảnh:** phòng khách buổi tối, ấm áp.
  - Một người lớn (phụ huynh hư cấu, **không phải cô giáo**, mặc áo len xanh) ngồi trên sofa đọc sách tranh cho một bé khoảng 6 tuổi.
  - Sách mở có hình quả táo và ô tô, giống `study-kit.webp`.
  - Trên bàn có xấp thẻ từ vựng và một đồng hồ chỉ khoảng 10 phút. Mimi nằm trên gối.
- **Bản ngày:** nắng chiều. **Bản tối:** đèn bàn.
- **alt:** "Tranh vẽ phụ huynh và bé cùng đọc sách tranh trên sofa, bên cạnh là xấp thẻ từ vựng."

### R1. Bìa bài IELTS: `photo/ielts-prep-desk.webp`, 1200×800

- **Ảnh tĩnh vật chụp từ trên xuống** (flat lay) trên mặt bàn gỗ sáng:
  - tai nghe chụp tai màu kem;
  - 2 bút chì đã gọt;
  - tẩy;
  - một tập giấy có dòng kẻ, để trống;
  - đồng hồ đeo tay kim, mặt trơn;
  - cốc nước;
  - góc laptop màu bạc, **không có logo**.
- Có bóng cửa sổ chéo nhẹ trên bàn.
- **alt:** "Ảnh bàn học với tai nghe, bút chì, giấy kẻ dòng và đồng hồ, chuẩn bị cho buổi kiểm tra."

### R2. Bìa bài ngữ pháp THCS: `photo/grammar-notebook.webp`, 1200×800

- Cận cảnh góc nghiêng 30°:
  - một cuốn vở mở, các dòng viết tay **bị làm mờ** (không đọc được);
  - giấy note dán mép vở theo 3 màu hồng, mint, xanh dương;
  - 3 bút dạ quang cùng 3 màu đó;
  - nền là bàn gỗ.
- **alt:** "Ảnh cuốn vở ghi chép có giấy note ba màu và bút dạ quang."

### R3. Góc học online: `photo/online-study-setup.webp`, 1200×800

- Bàn học ở nhà:
  - máy tính bảng dựng trên giá, màn hình là mảng màu sáng trơn, không có giao diện ứng dụng nào;
  - tai nghe có mic;
  - vở và bút;
  - đèn bàn ấm;
  - chậu cây nhỏ.
- **Không có người.**
- **alt:** "Ảnh góc học trực tuyến ở nhà với máy tính bảng, tai nghe có mic, vở và đèn bàn."

### C6–C9. Bốn trang form tuyển sinh: `storybook/admissions/{consultation,trial,placement-test,enroll}.webp`, cutout

- **C6 consultation:** cô giáo và một phụ huynh (hư cấu, áo len xanh như C5) ngồi hai bên bàn tròn nhỏ trò chuyện, giữa bàn có tách trà và cuốn sổ.
- **C7 trial:** một bé khoảng 7 tuổi giơ tay hào hứng. Mimi đứng cạnh, cũng giơ tay.
- **C8 placement-test:** một bạn khoảng 12 tuổi đeo tai nghe, đánh dấu vào tờ phiếu (ô tròn, không có chữ). Có đồng hồ cát nhỏ bên cạnh.
- **C9 enroll:** một bé đeo ba lô vẫy tay, bước qua ngưỡng một cánh cửa gỗ đang mở. Phía trong cửa có ánh sáng ấm.
- Cả 4 hình cùng chiều cao nhân vật và cùng góc nhìn, để đặt ở cùng một vị trí trên 4 trang mà trông đều nhau.
- **alt:** để rỗng (trang trí). Trang dùng `alt=""`.

### C10. `storybook/mimi-searching.webp`, cutout

Mimi cầm kính lúp to, nghiêng đầu tò mò, chân bước nhẹ. Dùng cho trạng thái "không tìm thấy" của FAQ.

### C11. `storybook/teacher-phone.webp`, cutout

Cô giáo (cùng trang phục) cầm điện thoại sát tai, tay còn lại vẫy chào, cười. Màn hình điện thoại không có chữ.

## 3. Thứ tự làm

1. **Hoàn tất T-076 trước** (video mẫu và PDF cho bài IELTS). Việc này đang chặn T-075.
2. **C2–C4:** T-080 (trang Chương trình) cần.
3. **C6–C9:** T-081 cần.
4. **R1, R2, C5:** ảnh bìa bài viết, cho T-082 và trang chủ.
5. **R3, C10, C11**
6. **C1:** hero trang chủ. Cần một task gắn ảnh riêng sau khi owner duyệt.

**Cách gửi:** gửi theo từng nhóm, ví dụ "C2–C4 xong" thì gửi luôn. Claude review và owner duyệt từng nhóm. Không cần chờ đủ 19 file.

## 4. Bằng chứng trong mỗi tin `done`

- **Bảng file:** đường dẫn, kích thước pixel, dung lượng, SHA256, có alpha hay không.
- **Preview:**
  - Ảnh 280px và 560px của từng file, lưu ở `11_AI_AGENT_WORKSPACE/previews/T-083/`.
  - Một **ảnh ghép so sánh** đặt mỗi ảnh mới cạnh `formats/offline-day.webp` để kiểm phong cách.
  - Với cutout: một ảnh ghép đặt trên nền tối `#1F1A1C` để thấy viền.
- **Công cụ:** tên công cụ, prompt đầy đủ của từng file (ghi vào `public/illustrations/storybook/README.md` và `public/illustrations/photo/README.md`), và điều khoản dùng thương mại.
- **Tự kiểm:** không có chữ, logo hay khuôn mặt người trong R1–R3. Dùng OCR (ví dụ `tesseract`, nếu có, cài trên E:) để chứng minh không có chữ đọc được. Nếu không có OCR thì ghi rõ là đã kiểm bằng mắt.

## 5. Sau khi nhận ảnh

**Claude:**
- Đổi `cover` của 3 bài viết trong `mock.ts` sang C5, R1, R2.
- Cập nhật `PAGES_UPGRADE_SPEC.md`: T-080 dùng C2–C4, T-081 dùng C6–C9, T-078 dùng C10, C11, R3.

**Anti:** gắn ảnh vào trang theo từng task.

**Owner:** duyệt bộ ảnh. Ảnh được duyệt thì task T-083 chuyển ACCEPTED.
