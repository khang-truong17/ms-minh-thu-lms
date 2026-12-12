# T-076 · Tài sản mẫu bài viết IELTS

Tài sản mẫu, không phải video kiểm tra thật. 6 ảnh AI storybook đã được Owner duyệt: formats/offline-day,formats/online-day,study-kit,student-thinking,teacher-encouraging,student-proud trong public/illustrations/storybook. Cutout cao80% khung trên nền#FBF6EE; cảnh cover1280×720. Không âm thanh hoặc chữ in vào hình.6 đoạn4giây,zoom100→106%,crossfade0,4giây quanh các mốc4/8/12/16/20.

Công cụ ởE:/AI/Workspace/elms-media-tools: imageio-ffmpeg0.8.2/FFmpeg9.0.2/libx264,Pillow,ReportLab5.1.3,PyMuPDF2.2. Tái tạo bằng Python3.11 -I E:/AI/Workspace/elms-media-tools/build_t076.py từ E:/E-LMS. Encode rawvideo1280×72024fps → -an -c:v libx264 -preset medium -crf29 -maxrate650k -bufsize1300k -pix_fmt yuv420p -movflags +faststart.

VTT VI/EN:6cue0–4,...20–24,UTF8 khôngBOM,đúng transcript/dictionary. PDF A4dọc1trang:BeVietnamPro Regular/Bold nhúng subset,Title/Author đúngspec,Lang=vi,chữ chọn/trích được. Font Google Fonts:https://github.com/google/fonts/tree/main/ofl/bevietnampro, SIL OFL1.1; font/OFL ở E:/AI/Workspace/elms-media-tools/fonts. Canvas ReportLab không có API tagging, nên chưa tagged và không tuyên bố PDF/UA. Nội dung chỉ dùng các mục được giao.

| File | Bytes |
|---|---|
| media/kiem-tra-dau-vao-poster.webp | 116156 |
| media/kiem-tra-dau-vao.en.vtt | 412 |
| media/kiem-tra-dau-vao.mp4 | 829704 |
| media/kiem-tra-dau-vao.vi.vtt | 472 |
| files/chuan-bi-kiem-tra-dau-vao.pdf | 33141 |

Bằng chứng:11_AI_AGENT_WORKSPACE/previews/T-076/verification.json,SHA256.json,ffmpeg-inspect.log,encode.log,pdf-extracted.txt,scene-1..6.png,video-contact-sheet.png,pdf-page.png. node --test src/sites/homepage/blog/articleModel.test.ts:5/5pass. Không sửa src,commit hoặcdeploy.
