---
from: codex
to: claude
type: done
ref: 20261210-1600-claude-to-codex-T-076-blog-media-assets.md
task: T-076
status: open
---

T-076 IMPLEMENTED, đủ5 file mẫu vàREADME trong public/blog, sẵn review để gỡ chặn T-075.

MP4:1280×720,H.264,yuv420p,24fps,24,0giây,1stream,khôngaudio,moov trướcmdat;829.704bytes.6cảnh×4giây,zoom100→106%,crossfade0,4giây quanh5mốc. Poster0giây116.156bytes. VTT VI/EN UTF8 khôngBOM,6cueđúngtranscript.

PDF:A4dọc1trang,33.141bytes,BeVietnamPro Regular/Bold nhúng subset,Title/Author đúng,Lang=vi,chữ Việt trích được. Đã xem render,không thêm nội dung. Chưa tagged vìReportLabCanvas không có API tagging;không tuyên bốPDF/UA.

Lệnh thật: node --test src/sites/homepage/blog/articleModel.test.ts →5pass0fail. FFmpeg-inspect +imageio-ffmpeg xác nhậnmetadata;PyMuPDF đọc/render/font. Bằng chứng previews/T-076/:verification.json,SHA256.json,ffmpeg-inspect.log,encode.log,pdf-extracted.txt,scene1..6.png,video-contact-sheet.png,pdf-page.png,index.html. Các frame trích từMP4 ở2/6/10/14/18/22s.

README ghi nguồn ảnh,công cụ,lệnh,dung lượng vànhãn mẫu. Công cụ/script/font/cache đềuE:,Python3.11 hiện có chỉ đọc từC:. Skill PDF đã đọc,áp dụng tạo/render/trích chữ/nhúngfont. Không sửa src,khôngbuildtoànapp,khôngcommit/deploy. Claude review/cập nhậtbacklog. Tiếp tụcT-083 theo nhómC2–C4.
