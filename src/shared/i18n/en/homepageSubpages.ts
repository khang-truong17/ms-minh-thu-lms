/** S02 homepage subpages & mock data (T-052). Keys are the Vietnamese source text. */
export const HOMEPAGE_SUBPAGES: Record<string, string> = {
  // shared subpage UI & metadata
  "Trang chủ": "Home",
  "Lớp học": "Classes",
  "Bài viết": "Articles",
  "THCS": "Lower Secondary",
  "học viên": "learners",
  "Ngày đăng:": "Published:",
  "Mục tiêu:": "Goal:",
  "Sĩ số:": "Class size:",
  "Đăng ký lớp này": "Enrol in this class",
  "Liên hệ cô Minh Thư": "Contact Ms. Minh Thu",
  "Quay về trang chủ": "Back to home",
  "Không tìm thấy bài viết": "Article not found",
  "Không tìm thấy lớp học": "Class not found",
  "Không tìm thấy chương trình": "Programme not found",

  // /programs & /programs/[program]
  "Đào tạo": "Training",
  "Ba chương trình học trọng tâm": "Three core programmes",
  "Mỗi chương trình được thiết kế theo độ tuổi và mục tiêu cụ thể, có lớp Offline, Online và Kèm 1–1.":
    "Each programme is tailored to a specific age group and goal, with Offline, Online and 1-to-1 formats.",
  "Tổng quan 3 chương trình đào tạo: Tiếng Anh Thiếu nhi, THCS (6–9) và IELTS.":
    "Overview of 3 programmes: Kids, Lower Secondary (Grades 6–9) and IELTS.",
  "Danh sách 3 chương trình": "List of 3 programmes",
  "Gợi ý": "Recommended",
  "Mục lục trang": "Page sections",
  "Học gì": "Curriculum",
  "Lớp & học phí": "Classes & tuition",
  "Ở lớp": "In class",
  "Hỏi đáp": "FAQ",
  "Hành trình học": "Learning journey",
  "Ở lớp & ở nhà": "In class & at home",
  "Bắt đầu": "Get started",
  "So sánh nhanh lộ trình": "Quick path comparison",
  "Đối tượng": "Audience",
  "Mục tiêu chính": "Main goal",
  "Chi tiết": "Details",
  "Xem lộ trình": "View path",
  "Tư vấn lộ trình này": "Consult on this path",
  "Điểm nổi bật của chương trình": "Programme highlights",
  "Cấp độ & Unit mẫu": "Sample levels & units",
  "Bắt đầu học cùng cô Thư": "Start learning with Ms. Thu",
  "Chọn kiểm tra đầu vào hoặc đặt lịch học thử để xếp đúng cấp độ.":
    "Choose a placement test or book a trial class to find the right level.",
  "Xem học phí chương trình →": "View programme tuition →",
  "Chưa có lớp theo hình thức này": "No classes in this format yet",
  "Bạn có thể đăng ký tư vấn để cô Minh Thư sắp xếp lịch phù hợp.":
    "Book a consultation and Ms. Minh Thu will arrange a suitable schedule.",
  "Lớp đang mở thuộc chương trình {name}": "Open classes in {name}",
  "Lọc lớp theo hình thức học": "Filter classes by format",

  // /classes, /classes/schedule & /classes/[classSlug]
  "Các hình thức & Lớp đang mở": "Class formats & open classes",
  "Ba hình thức học tập: Offline tại lớp, Online tương tác và Kèm 1–1 theo mục tiêu.":
    "Three learning formats: in-person Offline, interactive Online and goal-based 1-to-1.",
  "Cả 3 chương trình đều hỗ trợ linh hoạt 3 hình thức học tập để phù hợp với lịch trình của gia đình.":
    "All 3 programmes support all 3 flexible formats to fit your family's schedule.",
  "Xem bảng lịch khai giảng": "View opening timetable",
  "Ba hình thức học tập": "Three learning formats",
  "Học trực tiếp (Offline)": "In-person classes (Offline)",
  "Tương tác trực tiếp cùng cô Minh Thư tại lớp, sửa phát âm và luyện phản xạ tại chỗ.":
    "Interact directly with Ms. Minh Thu in class, with live pronunciation correction and speaking practice.",
  "Học trực tuyến (Online)": "Online classes (Online)",
  "Tiết kiệm thời gian di chuyển, sĩ số nhỏ, kết hợp bài tập và trò chơi tương tác trên LMS.":
    "Save travel time in small groups, combining lessons with interactive LMS exercises and games.",
  "Kèm riêng 1–1 (D-06)": "1-to-1 tutoring (D-06)",
  "Lịch học và giáo án thiết kế riêng theo mục tiêu cá nhân hoặc luyện thi cấp tốc.":
    "Personalised schedule and lesson plan for individual goals or intensive exam prep.",
  "Danh sách lớp đang tuyển sinh": "Open classes accepting enrolments",
  "Lọc theo chương trình →": "Filter by programme →",
  "Bảng lịch khai giảng các lớp Thiếu nhi, THCS và IELTS.":
    "Opening timetable for Kids, Lower Secondary and IELTS classes.",
  "Lịch khai giảng & Sĩ số lớp": "Opening timetable & class sizes",
  "Chọn nhóm chương trình để lọc lịch học phù hợp. Nhấn vào tên lớp để xem chi tiết học phí và lộ trình.":
    "Select a programme to filter schedules. Click a class name to view tuition and path details.",
  "Ghi danh": "Enrol",
  "Chưa có lịch khai giảng phù hợp": "No matching opening schedule",
  "Hiện chưa có lịch mở cho nhóm này. Bạn hãy đăng ký tư vấn để cô Minh Thư sắp xếp lớp mới.":
    "No classes are open in this group yet. Book a consultation so Ms. Minh Thu can arrange a new class.",
  "Lịch khai giảng các lớp tiếng Anh cô Minh Thư": "Opening timetable for Ms. Minh Thu's English classes",
  "Chưa có lịch khai giảng": "No opening timetable yet",
  "Hiện chưa có lịch khai giảng nào được công bố.": "No opening classes have been announced yet.",
  "Lọc lịch khai giảng theo chương trình": "Filter timetable by programme",
  "Thông tin chi tiết lớp học": "Class details",
  "Lịch học dự kiến": "Planned schedule",
  "Ngày khai giảng": "Start date",
  "Sĩ số hiện tại": "Current class size",
  "Chương trình liên kết": "Linked programme",
  "Học phí gắn kèm": "Associated tuition",
  "Liên hệ cô Thư để biết chi tiết mức phí.": "Contact Ms. Thu for exact fee details.",
  "Đặt lịch học thử trước": "Book a trial class first",

  // /tuition
  "Học phí (MOD-15)": "Tuition (MOD-15)",
  "Bảng học phí tham khảo": "Tuition fee guide",
  "Bảng học phí tham khảo theo chương trình và hình thức học tại lớp cô Minh Thư.":
    "Reference tuition table by programme and format at Ms. Minh Thu's class.",
  "Mức học phí đọc trực tiếp từ cấu hình gói học phí của hệ thống, minh bạch theo từng chương trình và hình thức.":
    "Tuition rates are read directly from the system's fee configuration, clear for each programme and format.",
  "Chu kỳ": "Billing cycle",
  "Mức phí (mẫu)": "Fee (sample)",
  "Quyền lợi đi kèm": "Included benefits",
  "Lưu ý thanh toán": "Payment note",
  "Phụ huynh không thanh toán trực tiếp trên trang công khai. Sau khi cô Minh Thư duyệt hồ sơ ghi danh, hệ thống sẽ gửi liên kết xác nhận khoản phí riêng tư qua tin nhắn/email.":
    "Parents do not pay directly on public pages. Once Ms. Minh Thu approves the enrolment, the system sends a private fee confirmation link via text or email.",
  "Hỏi thêm về học phí": "Ask about tuition",
  "Bảng so sánh học phí": "Tuition comparison table",

  // /admissions/* & AdmissionForm
  "Cổng tuyển sinh & Ghi danh": "Admissions & enrolment portal",
  "Chọn hình thức tuyển sinh: tư vấn, học thử, kiểm tra đầu vào hoặc ghi danh.":
    "Choose an admissions option: consultation, trial class, placement test or enrolment.",
  "Chọn bước phù hợp với nhu cầu của gia đình. Mọi yêu cầu đều được cô Minh Thư xem xét trực tiếp.":
    "Pick the step that fits your family's needs. Every request is reviewed directly by Ms. Minh Thu.",
  "Lưu ý (BR-ACC-002):": "Note (BR-ACC-002):",
  "Nền tảng không cho phép tự đăng ký tài khoản LMS trực tiếp tại đây. Sau khi hồ sơ ghi danh được duyệt, tài khoản học viên và phụ huynh sẽ được cấp riêng.":
    "The platform does not allow self-registering LMS accounts here. Once an enrolment is approved, student and parent accounts are issued separately.",
  "Bốn lựa chọn tuyển sinh": "Four admissions options",
  "1. Đặt lịch tư vấn": "1. Book a consultation",
  "Trao đổi mục tiêu học tập, độ tuổi và thời gian rảnh để cô Minh Thư gợi ý lộ trình.":
    "Discuss learning goals, age and availability so Ms. Minh Thu can suggest a path.",
  "2. Đăng ký học thử": "2. Book a trial class",
  "Trải nghiệm một buổi học phù hợp để bé hoặc học viên làm quen với cách giảng dạy.":
    "Experience a suitable session so the learner can get used to the teaching style.",
  "3. Kiểm tra đầu vào": "3. Placement test",
  "Đánh giá nhanh năng lực hiện tại (Online hoặc Offline) trước khi xếp lớp.":
    "Quick assessment of current level (Online or Offline) before class placement.",
  "Đặt lịch kiểm tra": "Book a test",
  "4. Gửi hồ sơ ghi danh": "4. Submit enrolment",
  "Chọn lớp đang tuyển để gửi hồ sơ chờ cô Minh Thư duyệt và kích hoạt tài khoản.":
    "Pick an open class and submit your application for Ms. Minh Thu's approval and account activation.",
  "Ghi danh ngay": "Enrol now",
  "Tuyển sinh · Tư vấn": "Admissions · Consultation",
  "Đăng ký tư vấn lộ trình": "Book a path consultation",
  "Gửi yêu cầu tư vấn lộ trình học tiếng Anh cùng cô Minh Thư.":
    "Send a request for an English learning path consultation with Ms. Minh Thu.",
  "Tuyển sinh · Học thử": "Admissions · Trial class",
  "Đăng ký buổi học thử": "Book a trial session",
  "Đăng ký học thử": "Book a trial class",
  "Đăng ký buổi học thử và chọn khung giờ mong muốn.":
    "Register for a trial session and choose your preferred time slot.",
  "Tuyển sinh · Đầu vào": "Admissions · Placement",
  "Đăng ký kiểm tra đầu vào": "Book a placement test",
  "Kiểm tra đầu vào": "Placement test",
  "Đặt lịch kiểm tra đầu vào để xếp đúng lớp theo trình độ.":
    "Schedule a placement test to join the right class for your level.",
  "Quy trình kiểm tra đầu vào (25–30 phút)": "Placement test process (25–30 minutes)",
  "Đánh giá nhanh từ vựng, ngữ pháp cơ bản và đọc hiểu ngắn.":
    "Quick check of vocabulary, core grammar and short reading comprehension.",
  "Trao đổi trực tiếp 5–10 phút để kiểm tra phản xạ nghe nói.":
    "5–10 minute live conversation to check listening and speaking reflexes.",
  "Cô Minh Thư tư vấn lớp học phù hợp ngay sau buổi kiểm tra.":
    "Ms. Minh Thu recommends the right class right after the test.",
  "Tuyển sinh · Ghi danh": "Admissions · Enrolment",
  "Gửi hồ sơ ghi danh lớp học": "Submit class enrolment",
  "Gửi hồ sơ ghi danh": "Submit enrolment",
  "Chọn lớp học và gửi hồ sơ ghi danh chờ cô Minh Thư duyệt.":
    "Choose a class and submit an enrolment application for Ms. Minh Thu's approval.",
  "Đăng ký tư vấn lộ trình học": "Book a learning path consultation",
  "Gửi yêu cầu tư vấn": "Send consultation request",
  "Cô Minh Thư sẽ liên hệ trao đổi về mục tiêu học tập và gợi ý lớp phù hợp.":
    "Ms. Minh Thu will contact you to discuss learning goals and suggest a suitable class.",
  "Gửi yêu cầu học thử": "Send trial request",
  "Chọn khung giờ mong muốn; cô Thư sẽ xác nhận lịch học thử qua điện thoại/Zalo.":
    "Pick a preferred slot; Ms. Thu will confirm the trial schedule via phone or Zalo.",
  "Đặt lịch kiểm tra đầu vào": "Book placement test",
  "Đánh giá nhanh năng lực hiện tại để xếp đúng lớp, không cần tạo tài khoản LMS.":
    "Quickly assess your current level for accurate placement without creating an LMS account.",
  "Hồ sơ sẽ chuyển sang trạng thái chờ cô Minh Thư duyệt trước khi kích hoạt tài khoản học viên.":
    "Your application will wait for Ms. Minh Thu's approval before a student account is activated.",
  "Biểu mẫu đang ở chế độ giao diện mẫu (chưa kết nối máy chủ). Gửi biểu mẫu":
    "This form is in sample preview mode (not connected to a server). Submitting",
  "không tự tạo tài khoản LMS": "does not create an LMS account",
  "; cô Minh Thư sẽ duyệt và cấp tài khoản sau khi xác nhận.":
    "; Ms. Minh Thu will approve and issue an account after confirmation.",
  "Họ và tên phụ huynh / học viên": "Parent / student full name",
  "Ví dụ: Nguyễn Minh An": "e.g. Nguyen Minh An",
  "Số điện thoại liên hệ": "Contact phone number",
  "Ví dụ: 0912345678": "e.g. 0912345678",
  "Email (không bắt buộc)": "Email (optional)",
  "Độ tuổi / Khối lớp hiện tại": "Current age / grade",
  "Ví dụ: Lớp 4 (9 tuổi) hoặc Lớp 8": "e.g. Grade 4 (age 9) or Grade 8",
  "Chọn lớp muốn ghi danh": "Select class to enrol in",
  "Chương trình quan tâm": "Programme of interest",
  "Chưa rõ, cần cô Thư tư vấn thêm": "Not sure yet, need Ms. Thu's advice",
  "Khung giờ học thử mong muốn": "Preferred trial time slot",
  "Tối Thứ 2 - Thứ 4 (18:00 - 19:30)": "Mon & Wed evenings (18:00 - 19:30)",
  "Tối Thứ 3 - Thứ 5 (18:00 - 19:30)": "Tue & Thu evenings (18:00 - 19:30)",
  "Chiều Thứ 7 (14:00 - 15:30)": "Saturday afternoon (14:00 - 15:30)",
  "Chủ nhật (09:00 - 10:30)": "Sunday morning (09:00 - 10:30)",
  "Hình thức kiểm tra đầu vào": "Placement test format",
  "Trực tuyến (Online)": "Online",
  "Trực tiếp tại lớp (Offline)": "In-person (Offline)",
  "Ghi chú thêm (mục tiêu hoặc lịch rảnh)": "Additional notes (goals or availability)",
  "Ví dụ: Bé muốn cải thiện phát âm, rảnh các buổi tối trong tuần...":
    "e.g. Wants to improve pronunciation, free on weekday evenings...",
  "Tôi đồng ý cho lớp học cô Minh Thư lưu thông tin liên hệ tạm thời để tư vấn/xếp lớp theo":
    "I consent to Ms. Minh Thu's class storing my contact details temporarily for consultation and placement under the",
  "Vui lòng nhập họ và tên (tối thiểu 2 ký tự).": "Please enter a full name (at least 2 characters).",
  "Vui lòng nhập số điện thoại hợp lệ (9–11 chữ số).": "Please enter a valid phone number (9–11 digits).",
  "Vui lòng nhập độ tuổi hoặc khối lớp hiện tại.": "Please enter current age or grade.",
  "Vui lòng xác nhận đồng ý để cô Thư liên hệ xử lý hồ sơ tuyển sinh.":
    "Please confirm consent so Ms. Thu can contact you about this application.",
  "Đã ghi nhận yêu cầu (Giao diện mẫu)": "Request recorded (Sample UI)",
  "Thông tin chỉ mô phỏng luồng xác nhận tại trình duyệt, chưa gửi về máy chủ.":
    "This only simulates the confirmation flow in the browser and has not been sent to a server.",
  "Đóng thông báo": "Close notice",
  "Mã tham chiếu mẫu:": "Sample reference code:",
  "Nguồn:": "Source:",
  "Người liên hệ: {name} ({phone}). Trạng thái: Chờ cô Minh Thư xem xét và phản hồi.":
    "Contact: {name} ({phone}). Status: Awaiting Ms. Minh Thu's review and response.",

  // /admissions/payment/[token]
  "Thông tin khoản phí": "Fee details",
  "Xem thông tin khoản phí học tập (giao diện xem trước).": "View tuition fee details (preview interface).",
  "Xác nhận khoản phí (MOD-15 / MOD-16)": "Fee confirmation (MOD-15 / MOD-16)",
  "Thông tin thanh toán học phí": "Tuition payment details",
  "Liên kết thanh toán không hợp lệ hoặc đã hết hạn. Vui lòng liên hệ cô Minh Thư để nhận liên kết mới.":
    "This payment link is invalid or has expired. Please contact Ms. Minh Thu for a new link.",
  "HS-PAY-01 · Tóm tắt khoản phí (Mẫu)": "HS-PAY-01 · Fee summary (Sample)",
  "Đây là giao diện xem trước (Mock UI preview). Không thực hiện giao dịch thật, không nhúng script thanh toán bên thứ ba; dự kiến áp dụng":
    "This is a mock UI preview. No real transaction is made and no third-party payment script is loaded; planned headers are",
  "và": "and",
  "khi triển khai máy chủ.": "when deployed on the server.",
  "Mã tham chiếu hồ sơ": "Application reference code",
  "Lớp đăng ký (Mẫu)": "Enrolled class (Sample)",
  "Số tiền cần xác nhận (Mẫu)": "Amount to confirm (Sample)",
  "1.600.000 đ": "1,600,000 VND",
  "HS-PAY-02 · Hướng dẫn chuyển khoản (Sandbox)": "HS-PAY-02 · Bank transfer guide (Sandbox)",
  "Thông tin tài khoản nhận học phí sẽ hiển thị tại đây khi kết nối cổng thanh toán thật của cô Minh Thư.":
    "Receiving account details will appear here once connected to Ms. Minh Thu's live payment gateway.",
  "Khung QR chuyển khoản (Mẫu)": "Transfer QR placeholder (Sample)",
  "Nội dung chuyển khoản mẫu:": "Sample transfer reference:",

  // /blog & /blog/[slug]
  "Tin tức & Chia sẻ": "News & articles",
  "Bài viết phương pháp & Thông báo": "Teaching methods & announcements",
  "Bài viết phương pháp học tiếng Anh, kinh nghiệm ôn tập và thông báo lớp học.":
    "Articles on English learning methods, study tips and class announcements.",
  "Chưa có bài viết trong chuyên mục này": "No articles in this category yet",
  "Cô Minh Thư sẽ sớm cập nhật thêm bài chia sẻ mới.": "Ms. Minh Thu will add new articles soon.",
  "Chưa có bài viết xuất bản": "No published articles yet",
  "Chuyên mục bài viết hiện chưa có nội dung mới.": "There are no new articles in this section yet.",
  "Khám phá chương trình": "Explore programmes",
  "Lọc bài viết theo chuyên mục": "Filter articles by category",
  "Cần tư vấn lộ trình?": "Need path advice?",
  "Đặt lịch trao đổi hoặc học thử để cô Minh Thư hỗ trợ trực tiếp.":
    "Book a chat or trial class for direct support from Ms. Minh Thu.",
  "Xem bài viết khác": "See other articles",

  // /faq
  "Giải đáp": "Answers",
  "Câu hỏi thường gặp (FAQ)": "Frequently asked questions (FAQ)",
  "Giải đáp về tuyển sinh, hình thức học, học phí và tài khoản phụ huynh.":
    "Answers on admissions, class formats, tuition and parent accounts.",
  "Chọn nhóm chủ đề bên dưới để xem giải đáp chi tiết. Hỗ trợ điều hướng bàn phím đầy đủ.":
    "Select a topic below to view detailed answers. Full keyboard navigation is supported.",
  "Học tập": "Learning",
  "Nhóm câu hỏi thường gặp": "FAQ categories",

  // /about
  "Hồ sơ giáo viên và phương pháp giảng dạy tại lớp tiếng Anh cô Minh Thư.":
    "Teacher profile and teaching approach at Ms. Minh Thu's English class.",
  "Về giáo viên": "About the teacher",
  "Giới thiệu về": "About",
  "HS-ABOUT-01 · Hồ sơ & Phương pháp giảng dạy": "HS-ABOUT-01 · Profile & teaching approach",
  "Lớp học áp dụng lộ trình rõ ràng cho từng độ tuổi (Thiếu nhi, THCS 6–9, IELTS), kết hợp rèn luyện trực tiếp cùng cô và ôn tập có hướng dẫn trên nền tảng LMS.":
    "Classes follow a clear path for each age group (Kids, Lower Secondary 6–9, IELTS), combining live teaching with guided LMS review.",
  "HS-ABOUT-02 · Chứng chỉ & Kinh nghiệm (Chờ xác minh D-31)":
    "HS-ABOUT-02 · Credentials & experience (Pending D-31)",
  "Theo quy tắc minh bạch, hệ thống không hiển thị bằng cấp hoặc số liệu chưa được cô Minh Thư xác nhận. Các mục dưới đây đang ở trạng thái khung chờ:":
    "For transparency, unverified qualifications or figures are never shown. The items below are placeholders awaiting confirmation:",
  "Khung chờ ảnh chân dung chính thức (D-31).": "Placeholder for official portrait (D-31).",
  "Khung chờ ảnh đại diện giáo viên": "Placeholder for teacher portrait",
  "Đặt lịch tư vấn cùng cô Thư": "Book a consultation with Ms. Thu",
  "Xem các chương trình học": "View programmes",

  // /achievements
  "Thành tích và phản hồi học viên đã có sự đồng ý công bố.":
    "Student achievements and feedback published with consent.",
  "Ghi nhận tiến bộ": "Progress highlights",
  "Thành tích học viên (Có đồng ý công bố)": "Student achievements (Published with consent)",
  "Tuân thủ BR-PRO-005: chỉ hiển thị các ghi nhận đã có ConsentEvent từ phụ huynh/học viên.":
    "Compliant with BR-PRO-005: only items with a recorded parent/student ConsentEvent are shown.",
  "Có đồng ý": "Consented",
  "Chưa có thành tích công bố": "No published achievements yet",
  "Chỉ các thành tích đã có sự đồng ý công bố (ConsentEvent) mới hiển thị tại đây.":
    "Only achievements with publication consent (ConsentEvent) appear here.",
  "Hiện chưa có mục thành tích nào đủ điều kiện đồng ý công bố.":
    "No achievements currently meet the publication consent requirement.",

  // /gallery
  "Thư viện hình ảnh": "Photo gallery",
  "Khoảnh khắc lớp học": "Class moments",
  "Khoảnh khắc lớp học đã có sự đồng ý công bố.": "Class moments published with consent.",
  "Thư viện hình ảnh (Có đồng ý công bố)": "Photo gallery (Published with consent)",
  "Tuân thủ BR-PRO-005: chỉ hiển thị hình ảnh đã có ConsentEvent. Nhấn vào từng khung ảnh để xem phóng to (Lightbox).":
    "Compliant with BR-PRO-005: only images with a recorded ConsentEvent are shown. Tap any card to enlarge (Lightbox).",
  "Đóng ảnh": "Close photo",
  "Chưa có hình ảnh công bố": "No published photos yet",
  "Chỉ các hình ảnh có sự đồng ý công bố của phụ huynh/học viên mới hiển thị tại đây.":
    "Only photos with parent/student publication consent appear here.",
  "Chưa có ảnh lớp học": "No class photos yet",
  "Thư viện ảnh đang chờ cập nhật hình ảnh đã được xác nhận đồng ý.":
    "The gallery is awaiting photos with confirmed publication consent.",

  // /contact
  "Kết nối": "Connect",
  "Liên hệ lớp học cô Minh Thư": "Contact Ms. Minh Thu's class",
  "Kênh liên hệ trực tiếp Zalo, Facebook, điện thoại và gửi tin nhắn nhanh.":
    "Direct channels via Zalo, Facebook, phone and quick message form.",
  "HS-CON-02 · Gửi tin nhắn nhanh": "HS-CON-02 · Send a quick message",
  "Gửi tin nhắn": "Send message",
  "HS-CON-01 · Kênh liên hệ trực tiếp": "HS-CON-01 · Direct contact channels",
  "Phụ trách:": "Teacher:",
  "Điện thoại:": "Phone:",
  "Nhắn tin qua Zalo": "Message on Zalo",
  "Trang Facebook lớp học": "Class Facebook page",
  "Địa điểm:": "Location:",
  "Giờ hỗ trợ:": "Support hours:",
  "Vui lòng nhập đầy đủ họ tên, số điện thoại hợp lệ và nội dung tin nhắn.":
    "Please enter your full name, a valid phone number and your message.",
  "Đã ghi nhận tin nhắn mẫu của {name}. Cô Minh Thư sẽ phản hồi qua số {phone} khi hệ thống kết nối máy chủ.":
    "Sample message from {name} recorded. Ms. Minh Thu will reply to {phone} once connected to the server.",
  "Họ và tên": "Full name",
  "Ví dụ: Trần Thu Hà": "e.g. Tran Thu Ha",
  "Số điện thoại": "Phone number",
  "Nội dung cần trao đổi": "Your message",
  "Nhập câu hỏi hoặc khung giờ bạn muốn cô Thư gọi lại...":
    "Enter your question or a good time for Ms. Thu to call back...",

  // /preview
  "Học thử mẫu": "Sample lesson",
  "Trải nghiệm từ vựng, mini quiz và bài đọc mẫu bằng dữ liệu minh họa.":
    "Try sample vocabulary, a mini quiz and a short reading with demo data.",
  "Trải nghiệm thử (MOD-09)": "Try a sample (MOD-09)",
  "Xem thử nội dung học tập mẫu": "Preview sample learning content",
  "Dữ liệu minh họa giúp phụ huynh và học viên hình dung cách học trên LMS mà không cần tài khoản hay lưu dữ liệu cá nhân (chờ D-33).":
    "Demo data helps parents and learners see how the LMS works without an account or storing personal data (pending D-33).",
  "Muốn trải nghiệm một buổi học trực tiếp cùng cô Minh Thư?":
    "Want to experience a live class with Ms. Minh Thu?",
  "Đăng ký học thử ngay": "Book a trial class now",
  "Từ vựng": "Vocabulary",
  "Game mẫu": "Sample game",
  "Mini Quiz mẫu (không lưu điểm)": "Sample Mini Quiz (ungraded)",
  "Chính xác!": "Correct!",
  "Chưa đúng rồi, bạn thử chọn lại nhé!": "Not quite right — try another option!",
  "Bài đọc mẫu": "Sample reading",
  "Câu hỏi:": "Question:",
  "Ẩn gợi ý trả lời": "Hide suggested answer",
  "Xem gợi ý trả lời": "Show suggested answer",
  "Chọn nội dung học thử mẫu": "Choose sample learning content",

  // /legal/privacy & /legal/terms
  "Pháp lý · Luật 91/2025 (T-013)": "Legal · Law 91/2025 (T-013)",
  "Chính sách bảo vệ dữ liệu cá nhân & trẻ em": "Personal & children's data protection policy",
  "Chính sách bảo vệ dữ liệu cá nhân và trẻ em theo Luật 91/2025.":
    "Personal and children's data protection policy under Law 91/2025.",
  "Cập nhật mẫu: 01/12/2026": "Sample updated: 01/12/2026",
  "1. Mục đích thu thập và xử lý dữ liệu": "1. Purpose of data collection & processing",
  "Thông tin phụ huynh và học viên gửi qua biểu mẫu tuyển sinh chỉ được dùng để tư vấn lộ trình, sắp xếp buổi học thử, kiểm tra đầu vào, quản lý lớp học và thông báo tiến độ học tập.":
    "Information submitted by parents and learners via admissions forms is used only for path consultation, scheduling trial classes or placement tests, class management and progress updates.",
  "2. Bảo vệ dữ liệu trẻ em & Sự đồng ý công bố": "2. Children's data protection & publication consent",
  "Đối với học viên dưới 16 tuổi, mọi hoạt động đăng ký và công bố hình ảnh/thành tích đều yêu cầu sự đồng ý rõ ràng của phụ huynh hoặc người giám hộ hợp pháp":
    "For learners under 16, all registrations and publication of photos or achievements require explicit consent from a parent or legal guardian",
  "Hệ thống không công khai dữ liệu cá nhân học sinh trên các trang công cộng.":
    "The system never publishes students' personal data on public pages.",
  "3. Lưu trữ & Quyền rút lại đồng ý": "3. Retention & right to withdraw consent",
  "Phụ huynh có quyền yêu cầu xem, chỉnh sửa hoặc rút lại sự đồng ý xử lý/công bố dữ liệu bất kỳ lúc nào thông qua":
    "Parents may request to view, edit or withdraw consent to data processing or publication at any time via",
  "trang Liên hệ": "the Contact page",
  "của lớp học cô Minh Thư.": "of Ms. Minh Thu's class.",
  "Pháp lý": "Legal",
  "Điều khoản sử dụng nền tảng": "Platform terms of use",
  "Điều khoản sử dụng cổng thông tin và nền tảng học tập cô Minh Thư.":
    "Terms of use for Ms. Minh Thu's portal and learning platform.",
  "1. Phạm vi sử dụng": "1. Scope of use",
  "Cổng thông tin này cung cấp thông tin chương trình học, lịch khai giảng và tiếp nhận yêu cầu tuyển sinh cho lớp tiếng Anh của cô Minh Thư. Tài khoản học tập LMS chỉ được cấp sau khi hồ sơ được duyệt.":
    "This portal provides programme information, opening schedules and admissions intake for Ms. Minh Thu's English class. LMS learning accounts are issued only after application approval.",
  "2. Trách nhiệm bảo mật tài khoản": "2. Account security responsibilities",
  "Học viên và phụ huynh giữ bí mật thông tin đăng nhập được cấp, không chia sẻ bài học hoặc tài liệu nội bộ ra bên ngoài khi chưa có sự đồng ý của giáo viên.":
    "Learners and parents must keep their login credentials confidential and must not share lessons or internal materials externally without the teacher's consent.",
  "3. Liên hệ hỗ trợ": "3. Support contact",
  "Mọi thắc mắc về điều khoản hoặc quyền riêng tư vui lòng gửi qua":
    "For any questions about these terms or privacy, please reach out via",
  "Liên hệ & Pháp lý": "Contact & Legal",

  // mock.ts data
  "Tiếng Anh Thiếu nhi": "Kids English",
  "Luyện thi IELTS": "IELTS Preparation",
  "Lộ trình học qua hình ảnh, trò chơi tương tác và hoạt động kể chuyện giúp các bé tiếp thu tự nhiên, không áp lực.":
    "A path through pictures, interactive games and storytelling so young learners absorb English naturally without pressure.",
  "Luyện phát âm chuẩn ngay từ buổi đầu qua Phonics": "Build accurate pronunciation from day one with Phonics",
  "Từ vựng theo chủ đề gần gũi kết hợp Flashcard & mini game":
    "Everyday themed vocabulary with flashcards and mini games",
  "Báo cáo tiến độ định kỳ gửi phụ huynh theo từng Unit":
    "Regular unit-by-unit progress reports sent to parents",
  "Chào hỏi, giới thiệu bản thân và đồ dùng học tập": "Greet, introduce yourself and name classroom objects",
  "Mô tả sự vật bằng câu đơn hoàn chỉnh": "Describe objects using complete simple sentences",
  "Kể về gia đình và hoạt động hằng ngày": "Talk about family and daily routines",
  "Hệ thống hóa kiến thức sách giáo khoa kết hợp luyện 4 kỹ năng, giúp học sinh nắm chắc nền tảng và chuẩn bị kỳ thi chuyển cấp.":
    "Organises schoolbook knowledge alongside 4-skill practice, building a solid base for entrance exams.",
  "Bám sát chuyên đề ngữ pháp và từ vựng từng khối lớp 6–9":
    "Aligned with grammar and vocabulary topics for each grade (6–9)",
  "Luyện đọc hiểu, viết đoạn văn và sửa lỗi chi tiết":
    "Reading comprehension, paragraph writing and detailed error correction",
  "Kiểm tra định kỳ có nhận xét cá nhân hóa từ giáo viên":
    "Periodic assessments with personalised teacher feedback",
  "Phân biệt và vận dụng chính xác các thì cơ bản": "Distinguish and accurately use core tenses",
  "Đọc lướt tìm ý chính và trả lời câu hỏi suy luận":
    "Skim for main ideas and answer inference questions",
  "Viết đoạn văn 100–120 từ mạch lạc, đúng ngữ pháp":
    "Write coherent, grammatically accurate 100–120 word paragraphs",
  "Lộ trình tinh gọn theo từng mức nền tảng, tập trung chiến lược làm bài, chấm chữa Writing/Speaking kỹ lưỡng.":
    "Streamlined path by starting level, focusing on test strategies and thorough Writing/Speaking feedback.",
  "Kiểm tra đầu vào để xếp lớp đúng trình độ hiện tại":
    "Placement test to join a class matching your current level",
  "Chữa bài Writing Task 1 & Task 2 chi tiết theo tiêu chí chấm thi":
    "Detailed Writing Task 1 & 2 feedback mapped to official band descriptors",
  "Phòng thi thử mô phỏng áp lực thời gian thực tế": "Timed mock tests simulating real exam conditions",
  "Nắm chắc dạng bài Gap-fill, Matching, True/False/Not Given":
    "Master Gap-fill, Matching and True/False/Not Given tasks",
  "Lập dàn ý logic và triển khai luận điểm rõ ràng": "Outline logically and develop clear arguments",
  "Phản xạ tự nhiên cho Part 1, Part 2 và Part 3": "Natural speaking fluency for Parts 1, 2 and 3",
  "Dự kiến 15/01/2027": "Expected 15/01/2027",
  "Phù hợp cho bé mới làm quen tiếng Anh.": "Ideal for young learners new to English.",
  "Dự kiến 20/01/2027": "Expected 20/01/2027",
  "Lớp tương tác trực tiếp qua phòng học trực tuyến.": "Live interactive sessions via online classroom.",
  "Dự kiến 18/01/2027": "Expected 18/01/2027",
  "Củng cố ngữ pháp trọng tâm và kỹ năng đọc viết.": "Strengthens core grammar plus reading and writing skills.",
  "Dự kiến 22/01/2027": "Expected 22/01/2027",
  "Luyện đề tổng hợp và rà soát lỗi sai thường gặp.": "Full practice papers and review of common mistakes.",
  "Dự kiến 25/01/2027": "Expected 25/01/2027",
  "Yêu cầu làm bài kiểm tra đầu vào trước khi xếp lớp.": "Requires a placement test before class assignment.",
  "Kèm 1–1 theo mục tiêu riêng": "1-to-1 goal-based coaching",
  "Linh hoạt theo lịch học viên & cô Thư": "Flexible to learner & Ms. Thu's schedule",
  "Nhận lịch hàng tuần": "Weekly intake",
  "Áp dụng cho Thiếu nhi, THCS hoặc IELTS cần lộ trình cá nhân.":
    "Available for Kids, Lower Secondary or IELTS learners needing a custom path.",
  "Tài liệu học tập tại lớp": "In-class learning materials",
  "Tài khoản ôn tập trên LMS": "LMS review account",
  "Báo cáo tiến độ cho phụ huynh": "Parent progress reports",
  "1.400.000 đ / tháng (mẫu)": "1,400,000 VND / month (sample)",
  "Lớp trực tuyến sĩ số nhỏ": "Small-group online class",
  "Kho flashcard & mini game": "Flashcard & mini-game library",
  "Giáo trình chuyên đề ngữ pháp": "Topic-based grammar workbook",
  "Bài tập & chấm chữa trên LMS": "LMS exercises & teacher marking",
  "Đánh giá định kỳ cuối tháng": "End-of-month progress assessment",
  "Học trực tuyến tương tác": "Interactive online lessons",
  "Bài tập luyện đề trên LMS": "LMS exam-practice assignments",
  "Theo dõi tiến độ cùng phụ huynh": "Joint progress tracking with parents",
  "Kiểm tra đầu vào 4 kỹ năng": "4-skill placement test",
  "Chữa Writing & Speaking chi tiết": "Detailed Writing & Speaking feedback",
  "Phòng thi thử trực tuyến": "Online mock test room",
  "Theo yêu cầu (1–1)": "Custom (1-to-1)",
  "Theo gói 10 buổi": "Per 10-session pack",
  "Liên hệ tư vấn cụ thể (mẫu)": "Contact for details (sample)",
  "Giáo án thiết kế riêng": "Customised lesson plan",
  "Lịch học linh hoạt": "Flexible schedule",
  "Theo sát tiến độ từng buổi": "Session-by-session progress tracking",
  "Bằng cấp, chứng chỉ chuyên môn (đang chờ xác nhận D-31)":
    "Qualifications & teaching certificates (pending D-31 confirmation)",
  "Số năm kinh nghiệm giảng dạy chính thức (đang chờ xác nhận D-31)":
    "Official years of teaching experience (pending D-31 confirmation)",
  "Ảnh chân dung chính thức của giáo viên (đang chờ cung cấp)":
    "Official teacher portrait photo (pending)",
  "Giờ học Phonics cùng thẻ hình (Mẫu)": "Phonics lesson with picture cards (Sample)",
  "Minh họa hoạt động lớp Thiếu nhi — ảnh thật sẽ cập nhật khi có sự đồng ý công bố.":
    "Illustration of a Kids class activity — real photos will be added once consent is granted.",
  "Thảo luận nhóm THCS (Mẫu)": "Lower Secondary group discussion (Sample)",
  "Minh họa giờ luyện nói theo cặp của học sinh THCS.":
    "Illustration of Lower Secondary pair-speaking practice.",
  "Phòng luyện tập từ vựng (Mẫu)": "Vocabulary practice corner (Sample)",
  "Minh họa góc tự luyện Flashcard trên LMS của cô Minh Thư.":
    "Illustration of the self-paced Flashcard corner on Ms. Minh Thu's LMS.",
  "Hoạt động LMS": "LMS activities",
  "Chữa bài Writing IELTS (Mẫu)": "IELTS Writing feedback (Sample)",
  "Minh họa buổi hướng dẫn lập dàn ý và sửa lỗi bài viết.":
    "Illustration of an essay outlining and error-correction session.",
  "4 phút đọc": "4 min read",
  "Ở lứa tuổi tiểu học, việc tạo cảm giác an toàn và vui vẻ khi phát âm quan trọng hơn việc ghi nhớ thật nhiều quy tắc ngữ pháp.":
    "At primary age, feeling safe and joyful when speaking matters far more than memorising lots of grammar rules.",
  "Phụ huynh có thể cùng con nghe một đoạn hội thoại ngắn 10 phút mỗi tối hoặc ôn lại 5 thẻ từ vựng trên hệ thống LMS mà không cần kiểm tra gắt gao.":
    "Parents can listen to a 10-minute dialogue together each evening or review 5 LMS flashcards without strict quizzing.",
  "Khi bé được khích lệ đúng lúc, phản xạ nghe nói sẽ hình thành tự nhiên theo từng tuần.":
    "With timely encouragement, listening and speaking reflexes grow naturally week by week.",
  "5 phút đọc": "5 min read",
  "Nhiều học sinh lớp 6–9 gặp khó khăn khi làm bài kiểm tra vì nhớ công thức nhưng chưa hiểu ngữ cảnh sử dụng.":
    "Many Grade 6–9 students struggle in tests because they memorise formulas without understanding context.",
  "Tại lớp học của cô Minh Thư, mỗi chuyên đề ngữ pháp đều đi kèm ví dụ thực tế, bài tập sửa lỗi sai và phần luyện viết ngắn.":
    "In Ms. Minh Thu's class, every grammar topic comes with real-life examples, error-correction drills and short writing practice.",
  "Việc làm bài tập trên LMS giúp giáo viên phát hiện sớm lỗi lặp lại để hỗ trợ kịp thời.":
    "Completing LMS exercises helps the teacher spot recurring mistakes early and step in promptly.",
  "3 phút đọc": "3 min read",
  "Bài kiểm tra đầu vào được thiết kế để phản ánh trung thực khả năng Nghe, Đọc, Viết và trao đổi ngắn của học viên.":
    "The placement test is designed to accurately reflect your Listening, Reading, Writing and short speaking skills.",
  "Bạn chỉ cần chuẩn bị thiết bị ổn định (nếu kiểm tra online), tai nghe và tinh thần thoải mái.":
    "You just need a stable device (if taking it online), headphones and a relaxed mindset.",
  "Sau buổi kiểm tra, cô Thư sẽ tư vấn lộ trình lớp học và tài liệu phù hợp với mục tiêu của bạn.":
    "After the test, Ms. Thu will recommend the right class path and materials for your goals.",
  "Phụ huynh theo dõi việc học của con như thế nào?": "How do parents track their child's learning?",
  "Mỗi phụ huynh có chế độ Phụ huynh riêng trên LMS để xem lịch học, điểm chuyên cần, kết quả bài tập và trao đổi với cô Minh Thư.":
    "Each parent has a dedicated Parent view on the LMS to check timetables, attendance, homework results and message Ms. Minh Thu.",
  "Địa chỉ lớp học (đang cập nhật theo thông tin xác nhận của cô Minh Thư)":
    "Class address (to be updated upon Ms. Minh Thu's confirmation)",
  "Thứ 2 – Chủ nhật · 08:30 – 20:30": "Mon – Sun · 08:30 – 20:30",
  "Tự tin": "Confident",
  "Ham học hỏi, tò mò": "Curious, eager to learn",
  "Sự tiến bộ": "Progress",
  "Chọn từ phù hợp để hoàn thành câu: \"Every small step helps you make ____.\"":
    "Choose the right word to complete the sentence: \"Every small step helps you make ____.\"",
  "\"make progress\" là cụm từ cố định mang nghĩa \"tiến bộ\".":
    "\"make progress\" is a fixed collocation meaning to improve or advance.",
  "Minh làm gì mỗi sáng thứ Bảy?": "What does Minh do every Saturday morning?",
  "Đọc một truyện tiếng Anh ngắn và ghi lại 3 từ mới yêu thích.":
    "Reads a short English story and writes down 3 favourite new words.",
  // T-067 teacher info from cô Thư's posters
  "HS-ABOUT-02 · Chứng chỉ & Kinh nghiệm": "HS-ABOUT-02 · Credentials & experience",
  "Thông tin chứng chỉ và kinh nghiệm do cô Minh Thư cung cấp. Còn chờ bổ sung:":
    "Credentials and experience as provided by Ms. Minh Thu. Still to come:",
  "Lịch học tại lớp:": "In-class schedule:",
  "Truyền cảm hứng học tập – Đào tạo bài bản – Tiến bộ mỗi ngày.": "Inspire learning, teach it properly, improve every day.",
  "IELTS 7.0 · Chứng chỉ TESOL · 4 năm kinh nghiệm giảng dạy": "IELTS 7.0 · TESOL certificate · 4 years of teaching",
  "Xã An Phước, Đồng Nai": "An Phuoc commune, Dong Nai",
  "Sáng 8:00 – 11:00 · Thứ 3 – Thứ 5 hoặc Thứ 6 – Thứ 7": "Mornings 8:00 – 11:00 · Tue – Thu or Fri – Sat",
  "Thứ 3 – Thứ 5 · 8:00 – 9:30 sáng": "Tue – Thu · 8:00 – 9:30 am",
  "Thứ 6 – Thứ 7 · 9:30 – 11:00 sáng": "Fri – Sat · 9:30 – 11:00 am",
  "Làm quen tiếng Anh tự nhiên": "Get used to English naturally",
  "Phát triển đủ 4 kỹ năng": "Build all 4 skills",
  "Học qua trò chơi và hoạt động": "Learn through games and activities",
  "Bám sát chương trình lớp 6–9": "Follows the grade 6–9 programme",
  "Củng cố ngữ pháp, từ vựng": "Strengthens grammar and vocabulary",
  "Luyện kiểm tra, thi chuyển cấp": "Practice for school tests and the grade 10 entrance exam",
  "Lộ trình theo mục tiêu": "A path set by your target",
  "Luyện đủ 4 kỹ năng": "Practice all 4 skills",
  "Chiến lược làm bài hiệu quả": "Effective test strategies",

  // T-069 (/about)
  "Thông tin do cô Minh Thư cung cấp (poster tuyển sinh, 10/12/2026).":
    "Details provided by Ms. Minh Thu (admissions poster, 10/12/2026).",
  "Giáo viên phụ trách & sáng lập lớp học": "Lead teacher & class founder",
  "Truyền cảm hứng học tập – Đào tạo bài bản – Tiến bộ mỗi ngày":
    "Inspire learning – Structured training – Progress every day",
  "Lớp tiếng Anh THCS, Thiếu nhi và IELTS tại Xã An Phước, Đồng Nai. Cô trực tiếp đứng lớp, dạy Offline, Online và kèm 1–1.":
    "Lower Secondary, Kids and IELTS English classes in An Phuoc commune, Dong Nai. Taught directly by Ms. Thu — Offline, Online and 1-to-1.",
  "Chứng chỉ giảng dạy tiếng Anh": "English teaching certificate",
  "4 năm": "4 years",
  "Kinh nghiệm giảng dạy": "Teaching experience",
  "Điểm nổi bật chuyên môn": "Teaching credentials",
  "Nhắn Zalo": "Message on Zalo",
  "(mở tab mới)": "(opens in a new tab)",
  "Một buổi học cùng cô": "A class session with Ms. Thu",
  "Phương châm của lớp": "Our class motto",
  "Nguyên tắc của lớp": "How the class works",
  "Những hoạt động thực tế diễn ra trong giờ học tại lớp cô Minh Thư.":
    "Real activities that happen during lessons in Ms. Minh Thu's class.",
  "Bước {n}/{total}": "Step {n}/{total}",
  "Từ vựng chủ đề phương tiện giao thông được ôn bằng thẻ hình trên bảng và trò chơi đập tay cùng cô.":
    "Transport vocabulary is reviewed with flashcards on the board and a high-five game with the teacher.",
  "Đọc sách tranh cùng cô": "Reading picture books together",
  "Cô ngồi cùng các bạn nhỏ, đọc sách tranh tiếng Anh để bé làm quen tiếng Anh một cách tự nhiên.":
    "Sitting on the floor with young learners, reading English picture books so children absorb the language naturally.",
  "Luyện tập trên giấy và trên máy": "Practice on paper and on screen",
  "Tô màu phiếu từ vựng song song với bài học trên máy tính, để bé luyện đủ nghe, nói, đọc, viết.":
    "Colouring vocabulary worksheets alongside on-screen lessons so students practise listening, speaking, reading and writing.",
  "Nhóm nhỏ, gần gũi": "Small, close-knit groups",
  "Mỗi lớp 10–15 học sinh, nhóm nhỏ nhằm đảm bảo chất lượng dạy và học.":
    "Small classes of 10–15 students to ensure personal attention and teaching quality.",
  "Câu chuyện của cô": "Her story",
  "Chờ cô Thư viết": "Waiting for Ms. Thu's words",
  "Đội dự án không viết thay cô. Mục này sẽ hiển thị lời chia sẻ trực tiếp của cô Thư theo 4 câu hỏi dưới đây (D-53):":
    "The project team does not write on the teacher's behalf. This section will display Ms. Thu's own answers to these 4 questions (D-53):",
  "Vì sao cô chọn dạy tiếng Anh cho các bạn nhỏ và học sinh THCS?":
    "Why did you choose to teach English to young learners and secondary students?",
  "Cô bắt đầu mở lớp từ khi nào, ở đâu?":
    "When and where did you first open your class?",
  "Một học sinh hay khoảnh khắc nào khiến cô nhớ nhất?":
    "Is there a student or moment you remember most?",
  "Cô mong học sinh mang theo điều gì sau khi học cùng cô?":
    "What do you hope students take with them after learning with you?",
  "Cách cô dạy": "How she teaches",
  "Điều cô giữ trong mỗi buổi học": "What Ms. Thu keeps in every lesson",
  "Học tại đây bạn sẽ được": "What learners gain here",
  "Nguyên tắc {n}": "Principle {n}",
  "Nhóm nhỏ nhằm đảm bảo chất lượng dạy - học":
    "Small groups to ensure teaching and learning quality",
  "Bám sát chương trình học theo sách giáo khoa":
    "Aligned closely with the school textbook curriculum",
  "Tập trung mở rộng kỹ năng cần thiết":
    "Focused on expanding essential language skills",
  "Nắm vững ngữ pháp và từ vựng theo chương trình":
    "Master curriculum grammar and vocabulary",
  "Phát triển 4 kỹ năng Nghe – Nói – Đọc – Viết":
    "Develop all 4 skills: Listening, Speaking, Reading and Writing",
  "Tiến bộ rõ rệt qua từng giai đoạn":
    "Visible progress across each learning stage",
  "Chuẩn bị tốt cho các bài kiểm tra và kỳ thi":
    "Solid preparation for school tests and exams",
  "Tự tin sử dụng tiếng Anh trong học tập và cuộc sống":
    "Use English confidently in study and everyday life",
  "Ba chương trình": "Three programmes",
  "Lời nhắn thật": "Real messages",
  "Xem thêm lời nhắn": "See more messages",
  "Lớp ở đâu, khi nào": "Where & when classes run",
  "Offline · Online · Kèm 1–1": "Offline · Online · 1-to-1",
  "Sáng 8:00 – 9:30 và 9:30 – 11:00 · Thứ 3 – Thứ 5 hoặc Thứ 6 – Thứ 7":
    "Mornings 8:00 – 9:30 & 9:30 – 11:00 · Tue – Thu or Fri – Sat",
  "Học trực tiếp tại Xã An Phước, Đồng Nai":
    "In-person classes in An Phuoc commune, Dong Nai",
  "Đăng ký tư vấn & học thử": "Book a consultation & trial",
  "Lời học viên": "From a student",
  "Lời phụ huynh": "From a parent",
  "Học cùng cô 2 năm": "Studied with Ms. Thu for 2 years",
  "Học cùng cô nhiều năm": "Studied with Ms. Thu for years",
  "Đặt lịch tư vấn": "Book a consultation",
  "10–15 học sinh/lớp": "10–15 students/class",
  "Địa điểm": "Location",
  // T-070 class formats + weekly timetable
  // class formats comparison highlights
  "Cả 3 hình thức:": "All 3 formats:",
  "Tại lớp": "In class",
  "10–15 học sinh": "10–15 students",
  "Mỗi lớp": "Per class",
  "Buổi sáng": "Mornings",
  "8:00 – 9:30 hoặc 9:30 – 11:00": "8:00 – 9:30 or 9:30 – 11:00",
  "Tại nhà": "At home",
  "Qua máy tính hoặc máy tính bảng": "On a computer or tablet",
  "Nhóm nhỏ": "Small group",
  "Sĩ số chờ cô Thư xác nhận": "Class size to be confirmed by Ms. Thu",
  "Theo lịch từng lớp": "Set per class",
  "Xem bảng Lịch khai giảng": "See the class start dates",
  "Tại lớp hoặc trực tuyến": "In class or online",
  "Chờ cô Thư xác nhận": "To be confirmed by Ms. Thu",
  "Linh hoạt": "Flexible",
  "Theo lịch học viên và cô Thư": "Arranged between learner and Ms. Thu",
  "Cả 3 chương trình Thiếu nhi, THCS và IELTS đều có 3 hình thức học. Chọn hình thức hợp với lịch và cách học của con.":
    "All 3 programmes (Kids, Secondary and IELTS) come in 3 formats. Pick the one that fits your child's schedule and way of learning.",
  "Phù hợp khi": "A good fit when",
  "Ở nhà cần chuẩn bị": "What you need at home",
  "Tư vấn hình thức này": "Ask about this format",
  "Xem lịch lớp": "See class times",
  "So sánh nhanh 3 hình thức": "The 3 formats side by side",
  "Kéo ngang để xem đủ cột trên điện thoại.": "On a phone, swipe sideways to see every column.",
  "Chọn hình thức học": "Choose a class format",
  "Học ở đâu": "Where",
  "Phụ huynh theo dõi": "Parents follow progress",
  "Học trực tiếp tại lớp": "In-person classes",
  "Cô và các bạn học cùng nhau trong một phòng học.": "Ms. Thu and the children learn together in one classroom.",
  "Lớp học tại Xã An Phước, Đồng Nai": "Classroom in An Phuoc commune, Dong Nai",
  "Buổi sáng 8:00 – 9:30 hoặc 9:30 – 11:00": "Mornings 8:00 – 9:30 or 9:30 – 11:00",
  "Tiến độ cập nhật qua chế độ Phụ huynh trên LMS": "Progress updates in Parent Mode on the LMS",
  "Bé cần môi trường lớp học và bạn bè cùng học": "Your child does best in a classroom with friends",
  "Sửa phát âm và luyện phản xạ nói trực tiếp với cô": "Pronunciation and speaking practice face to face with Ms. Thu",
  "Học tại nhà qua phòng học trực tuyến, vẫn có cô và các bạn.": "Learn from home in an online classroom, still with Ms. Thu and classmates.",
  "Tại nhà, qua máy tính hoặc máy tính bảng": "At home, on a computer or tablet",
  "Nhóm nhỏ (sĩ số chờ cô Thư xác nhận)": "Small group (size to be confirmed by Ms. Thu)",
  "Theo lịch từng lớp trong bảng Lịch khai giảng": "Per class, see the class schedule",
  "Gia đình ở xa hoặc muốn tiết kiệm thời gian di chuyển": "You live far away or want to save travel time",
  "Kết hợp bài tập và trò chơi tương tác trên LMS": "Homework and interactive games on the LMS",
  "Máy tính hoặc máy tính bảng có camera": "A computer or tablet with a camera",
  "Tai nghe có micro": "A headset with a microphone",
  "Mạng internet ổn định": "A stable internet connection",
  "Một cô, một học viên, giáo án thiết kế riêng theo mục tiêu.": "One teacher, one learner, lessons planned around one goal.",
  "Tại lớp hoặc trực tuyến (chờ cô Thư xác nhận)": "In class or online (to be confirmed by Ms. Thu)",
  "1 học viên": "1 learner",
  "Linh hoạt theo lịch học viên và cô Thư": "Flexible, set by the learner and Ms. Thu",
  "Cần lộ trình riêng hoặc luyện thi theo mục tiêu": "You need a personal path or exam prep for a target",
  "Muốn cô theo sát từng buổi học": "You want Ms. Thu to follow every lesson closely",
  "Thứ 2": "Monday",
  "Thứ 3": "Tuesday",
  "Thứ 4": "Wednesday",
  "Thứ 5": "Thursday",
  "Thứ 6": "Friday",
  "Thứ 7": "Saturday",
  "T2": "Mon",
  "T3": "Tue",
  "T4": "Wed",
  "T5": "Thu",
  "T6": "Fri",
  "T7": "Sat",
  "CN": "Sun",
  "Không có lớp": "No class",
  "Lọc theo hình thức học": "Filter by class format",
  "{n} lớp": "{n} classes",
  "Thời khóa biểu theo tuần": "Weekly timetable",
  "Lớp có lịch linh hoạt": "Classes with a flexible schedule",
  "Lịch học trong tuần": "This week's timetable",
  "3 hình thức khác nhau thế nào?": "How do the 3 formats differ?",
  "Mỗi màu là một hình thức học. Bấm vào buổi học để xem chi tiết, đăng ký hoặc thêm vào lịch của bạn.":
    "Each colour is one class format. Tap a lesson to see details, enrol or add it to your own calendar.",
  "Bảng lịch khai giảng": "Class start dates",

  // T-072
  "Sắp khai giảng": "Upcoming openings",
  "Xem trên lịch": "Show on calendar",
  "Tháng trước": "Previous month",
  "Tháng sau": "Next month",
  "Hôm nay": "Today",
  "Kỳ trước": "Previous period",
  "Kỳ sau": "Next period",
  "Ngày": "Day",
  "3 ngày": "3 days",
  "Tuần": "Week",
  "Tháng": "Month",
  "Lịch trình": "Agenda",
  "Bộ lọc": "Filters",
  "Bộ lọc lịch học": "Schedule filters",
  "Chế độ xem lịch": "Calendar view",
  "Hình thức": "Format",
  "Chương trình": "Programme",
  "Tất cả chương trình": "All programmes",
  "Lớp kèm 1-1: lịch linh hoạt": "1-on-1 tutoring: flexible schedule",
  "Học viên và cô Minh Thư thống nhất giờ học riêng theo tuần.":
    "Students and Ms. Minh Thu arrange weekly lesson times together.",
  "Không có buổi học nào trong khoảng thời gian này":
    "No lessons in this period",
  "Bạn đã tắt hết bộ lọc hình thức hoặc chương trình.":
    "All format or programme filters are turned off.",
  "Thử chuyển sang tuần khai giảng hoặc mở rộng bộ lọc.":
    "Try jumping to an opening week or broadening your filters.",
  "Nhảy tới khai giảng tiếp theo": "Jump to next opening",
  "Đặt lại bộ lọc": "Reset filters",
  "buổi nữa": "more",
  "Xem 4 tuần tiếp": "Show next 4 weeks",
  "Lặp lại": "Repeats",
  "Lặp lại:": "Repeats:",
  "Khai giảng": "Opening",
  "Buổi khai giảng": "Opening session",
  "{taken}/{total} chỗ đã đăng ký": "{taken}/{total} seats taken",
  "Còn {n}/{total} chỗ": "{n}/{total} seats left",
  "Giờ học": "Time",
  "Học trực tuyến (link gửi sau khi ghi danh)":
    "Online (link sent after enrolment)",
  "Lớp mẫu – MS MINH THƯ. Lịch có thể thay đổi, xác nhận khi ghi danh.":
    "Sample class – MS MINH THU. Schedule may change and is confirmed on enrolment.",
  "Thêm vào Google Calendar": "Add to Google Calendar",
  "Tải .ics": "Download .ics",
  "Xem chi tiết lớp": "View class details",
  "Phím tắt": "Keyboard shortcuts",

  // T-073
  "Hai lối vào hành trình": "Two ways to begin",
  "Các bước tuyển sinh": "Admissions steps",
  "Hành trình ghi danh · 7 bước": "Enrolment journey · 7 steps",
  "Bước": "Step",
  "Xem bước": "Go to step",
  "Có thể bỏ qua": "Optional",
  "Gia đình thực hiện": "Family action",
  "Cô Minh Thư thực hiện": "Ms. Minh Thu action",
  "Chưa biết con hợp lớp nào?": "Not sure which class fits?",
  "Bắt đầu từ bước tư vấn, cô Minh Thư sẽ gợi ý lộ trình.":
    "Start with a consultation and Ms. Minh Thu will suggest a path.",
  "Đã chọn được lớp?": "Already picked a class?",
  "Đi thẳng tới bước ghi danh.": "Go straight to enrolment.",
  "Tư vấn": "Consultation",
  "Gia đình để lại thông tin, cô Minh Thư liên hệ lại để hỏi mục tiêu, độ tuổi và thời gian rảnh của con.":
    "Share your details and Ms. Minh Thu will follow up on your child's goals, age, and availability.",
  "Cần: tên phụ huynh, số điện thoại hoặc Zalo, tuổi hoặc lớp của con":
    "Needed: parent name, phone or Zalo, and your child's age or grade",
  "Không mất phí, không cần tạo tài khoản":
    "Free of charge, no account required",
  "Học thử / Kiểm tra": "Trial / Placement",
  "Học thử hoặc kiểm tra đầu vào": "Trial lesson or placement check",
  "Con học thử một buổi để làm quen cách dạy, hoặc làm bài kiểm tra ngắn để cô biết trình độ hiện tại.":
    "Your child joins a trial lesson or takes a short check so Ms. Thu can gauge their current level.",
  "Chọn một trong hai hoặc cả hai, tùy gia đình":
    "Choose one or both, whichever your family prefers",
  "Có thể học thử hoặc kiểm tra trực tiếp tại lớp hoặc trực tuyến":
    "Available either in person at class or online",
  "Có thể bỏ qua nếu cô Minh Thư thấy đã đủ thông tin để xếp lớp":
    "Optional if Ms. Minh Thu already has enough information to place your child",
  "Chọn lớp và gửi hồ sơ ghi danh": "Pick a class and submit enrolment",
  "Gia đình chọn lớp đang tuyển phù hợp và gửi hồ sơ ghi danh để cô Minh Thư xem xét.":
    "Choose an open class and submit your enrolment form for Ms. Minh Thu to review.",
  "Xem lịch khai giảng và số chỗ còn lại trước khi chọn":
    "Check opening dates and remaining seats before choosing",
  "Gia đình đã biết lớp muốn học có thể bắt đầu từ bước này":
    "Families who already know their target class can start here",
  "Xem lịch khai giảng": "View opening schedule",
  "Cô duyệt": "Teacher review",
  "Cô Minh Thư duyệt và xếp lớp": "Ms. Minh Thu reviews & places",
  "Cô xem hồ sơ, xác nhận lớp phù hợp với con và gửi cho gia đình thông báo xếp lớp kèm khoản học phí.":
    "Ms. Thu reviews the form, confirms the right class, and sends the placement notice with tuition details.",
  "Nếu lớp chưa phù hợp, cô sẽ liên hệ để gợi ý lớp khác":
    "If the class isn't the right fit, she will contact you to suggest another",
  "Đóng học phí qua đường dẫn riêng": "Pay tuition via private link",
  "Gia đình nhận một đường dẫn thanh toán riêng, chỉ dành cho hồ sơ của con, và đóng học phí theo hướng dẫn trên đó.":
    "Your family receives a private payment link for your child's enrolment and follows the instructions there.",
  "Đường dẫn chỉ được gửi riêng cho gia đình, không đăng công khai":
    "The link is sent privately to your family and never published",
  "Học phí từng chương trình có ở trang Học phí":
    "Tuition by programme is listed on the Tuition page",
  "Xem học phí": "View tuition",
  "Nhận tài khoản": "Account setup",
  "Nhận tài khoản học tập": "Receive learning account",
  "Sau khi học phí được xác nhận, cô Minh Thư cấp tài khoản cho học viên và phụ huynh. Gia đình mở đường dẫn kích hoạt và đặt mật khẩu.":
    "Once tuition is confirmed, Ms. Minh Thu issues student and parent accounts. Open the activation link and set a password.",
  "Tài khoản chỉ được cấp sau khi ghi danh, không tự đăng ký trên trang này":
    "Accounts are issued only after enrolment — self-signup is not open here",
  "Đường dẫn kích hoạt dùng một lần và có hạn 72 giờ":
    "The activation link is single-use and valid for 72 hours",
  "Buổi học đầu": "First lesson",
  "Bắt đầu buổi học đầu tiên": "Start the first lesson",
  "Con vào lớp theo lịch đã xếp. Phụ huynh theo dõi lịch học, bài tập và tiến độ của con trên LMS.":
    "Your child joins class on schedule. Parents track lessons, homework, and progress on the LMS.",
  "Câu hỏi thường gặp": "Frequently asked questions",
  "Xem tất cả câu hỏi": "View all questions",

  // T-074
  "Học phí rõ ràng theo từng chương trình và hình thức học, quy ra từng buổi để gia đình dễ so sánh.":
    "Clear tuition by programme and class format, with per-lesson estimates for easy comparison.",
  "Nguyên tắc thu học phí": "Tuition principles",
  "Đóng theo tháng hoặc theo khóa": "Pay monthly or by course",
  "Chỉ đóng sau khi cô Minh Thư duyệt hồ sơ": "Pay only after Ms. Minh Thu approves enrolment",
  "Đóng qua đường dẫn riêng gửi cho gia đình": "Pay via a private link sent to your family",
  "Chọn chương trình học phí": "Select tuition programme",
  "từ": "from",
  "buổi": "lesson",
  "báo giá riêng": "custom quote",
  "tháng": "month",
  "khóa": "course",
  "gói": "package",
  "Kèm 1–1": "1-on-1",
  "Báo giá theo mục tiêu": "Quoted by learning goal",
  "mẫu": "sample",
  "Gói": "Package",
  "Hỏi học phí kèm 1–1": "Ask about 1-on-1 tuition",
  "Cả hai hình thức đều có:": "Both formats include:",
  "Ví dụ chi phí": "Sample cost scenarios",
  "Thời gian (số buổi)": "Duration (lessons)",
  "Tổng": "Total",
  "Tính từ học phí mẫu; học phí thực tế cô Minh Thư báo khi xếp lớp.":
    "Based on sample tuition; Ms. Minh Thu confirms actual tuition upon placement.",
  "Học phí đóng thế nào": "How tuition payment works",
  "Xem bảng so sánh tất cả gói": "View comparison table for all plans",
  "Bảng so sánh học phí tất cả các gói": "Tuition comparison table for all plans",
  "Học phí (mẫu)": "Tuition (sample)",
  "Hỏi cô về học phí": "Ask Ms. Thu about tuition",
  "Xem cả hành trình ghi danh": "View full enrolment journey",

  // T-075: article body content (mock.ts ARTICLES). UI strings of the article page go in Anti's block below.
  "Mỗi ngày một chút ở nhà": "A little every day at home",
  "Tranh vẽ một cuốn sách mở có hình quả táo và chiếc ô tô, bên cạnh là bút chì và xấp thẻ từ vựng.":
    "Drawing of an open picture book showing an apple and a car, next to a pencil and a stack of vocabulary cards.",
  "Sách tranh và thẻ từ vựng là đủ cho 10 phút mỗi tối.": "A picture book and vocabulary cards are enough for 10 minutes each evening.",
  "Khen đúng lúc": "Praise at the right moment",
  "Mỗi chuyên đề gồm 3 phần": "Every topic has 3 parts",
  "Tại lớp học của cô Minh Thư, mỗi chuyên đề ngữ pháp đều đi kèm:": "In Ms. Minh Thu's class, every grammar topic comes with:",
  "Ví dụ thực tế": "Real-life examples",
  "Bài tập sửa lỗi sai": "Error-correction exercises",
  "Phần luyện viết ngắn": "Short writing practice",
  "Tranh vẽ một cậu bé ngồi trên ghế gỗ, ôm cuốn sách, tay chống cằm suy nghĩ.":
    "Drawing of a boy sitting on a wooden stool, holding a book, resting his chin on his hand in thought.",
  "Hiểu ngữ cảnh trước, nhớ công thức sau.": "Understand the context first, remember the rule second.",
  "Phát hiện lỗi sớm": "Catching mistakes early",
  "Tranh vẽ một lớp học nhỏ: cô giáo chỉ vào các thẻ hình trên bảng, bốn bạn nhỏ ngồi quanh bàn tròn với sách mở.":
    "Drawing of a small class: the teacher points at picture cards on the board while four children sit around a round table with open books.",
  "Bài kiểm tra gồm những phần nào": "What the test covers",
  "Trao đổi ngắn với cô Thư": "A short conversation with Ms. Thu",
  "Video mẫu: buổi kiểm tra đầu vào gồm những phần nào": "Sample video: what the placement test covers",
  "Video mẫu: buổi kiểm tra đầu vào gồm những phần nào.": "Sample video: what the placement test covers.",
  "Phần Nghe.": "Listening.",
  "Phần Đọc.": "Reading.",
  "Phần Viết.": "Writing.",
  "Trao đổi ngắn với cô Thư.": "A short conversation with Ms. Thu.",
  "Sau buổi kiểm tra, cô Thư tư vấn lộ trình lớp học và tài liệu phù hợp.":
    "After the test, Ms. Thu recommends a suitable class path and materials.",
  "Video minh họa, không có tiếng. Lời thoại đầy đủ nằm ngay bên dưới.": "Illustrative video with no sound. The full transcript is right below.",
  "Bạn cần chuẩn bị gì": "What to bring",
  "Thiết bị ổn định (nếu kiểm tra online)": "A reliable device (if testing online)",
  "Tinh thần thoải mái, không cần ôn tủ trước": "A relaxed mind; no cramming needed",
  "Danh sách chuẩn bị trước buổi kiểm tra đầu vào": "Placement test preparation checklist",
  "Một trang, in ra để đánh dấu từng mục trước buổi kiểm tra.": "One page. Print it and tick each item before the test.",
  "Sau buổi kiểm tra": "After the test",
  "Chưa chắc nên chọn lớp nào?": "Not sure which class to choose?",
  "Bạn có thể đăng ký tư vấn trước. Cô Thư sẽ trao đổi trực tiếp và đề xuất lớp phù hợp.":
    "You can book a consultation first. Ms. Thu will talk with you and suggest a suitable class.",

  // T-083 article covers (mock.ts ARTICLES)
  "Tranh vẽ cô giáo chỉ con đường làm bằng sách lên đồi, ba bạn nhỏ, lớn dần theo từng chặng, đang bước lên.":
    "Illustration of a teacher pointing to a path of books up a hill, with three children, each older than the last, walking up it.",
  "Tranh vẽ phụ huynh và bé cùng đọc sách tranh trên sofa, bên cạnh là xấp thẻ từ vựng.":
    "Illustration of a parent and child reading a picture book on a sofa, with a stack of word cards beside them.",
  "Ảnh cuốn vở ghi chép có giấy note ba màu và bút dạ quang.":
    "Photo of an open notebook with three coloured sticky tabs and highlighter pens.",
  "Ảnh bàn học với tai nghe, bút chì, giấy kẻ dòng và đồng hồ, chuẩn bị cho buổi kiểm tra.":
    "Photo of a desk with headphones, pencils, lined paper and a watch, ready for a test.",
  // T-075 UI
  "Trong bài này": "In this article",
  "Trong bài này ({n} mục)": "In this article ({n} sections)",
  "Xem lời thoại": "View transcript",
  "Tải xuống": "Download",
  "Tải xuống {title} ({format}, {size})": "Download {title} ({format}, {size})",
  "Sao chép liên kết": "Copy link",
  "Đã sao chép liên kết": "Link copied",
  "Chia sẻ:": "Share:",
  "Đường dẫn bài viết": "Article link",
  "Bài viết liên quan": "Related articles",
  "Cập nhật": "Updated",
  "Thời lượng": "Duration",
  "Tiếng Việt": "Vietnamese",
  "Đường dẫn": "Breadcrumb",
  "Cô Minh Thư": "Ms. Minh Thu",
  "Mục lục và tư vấn": "Table of contents and consultation",
  "Minh họa lớp học tiếng Anh nhẹ nhàng cho trẻ nhỏ.":
    "Illustration of a gentle English class for young children.",
  "Minh họa góc ôn tập ngữ pháp THCS trực tuyến.":
    "Illustration of an online lower-secondary grammar study corner.",

  // T-078: FAQ content (mock.ts FAQS) written by Claude
  "Xem các bước ghi danh": "See the enrolment steps",
  "So sánh các hình thức học": "Compare the ways to learn",
  "Có được học thử trước khi ghi danh không?": "Can my child try a lesson before enrolling?",
  "Có. Bạn gửi yêu cầu học thử tại mục Tuyển sinh, cô Thư sẽ liên hệ để hẹn buổi học phù hợp.":
    "Yes. Send a trial request in the Admissions section and Ms. Thu will contact you to arrange a suitable lesson.",
  "Buổi kiểm tra đầu vào gồm những phần nào?": "What does the placement test include?",
  "Bài kiểm tra gồm Nghe, Đọc, Viết và trao đổi ngắn với cô Thư. Bạn không cần ôn tủ trước. Sau buổi kiểm tra, cô Thư sẽ tư vấn lộ trình lớp học phù hợp.":
    "The test covers Listening, Reading, Writing and a short conversation with Ms. Thu. No cramming is needed. Afterwards, Ms. Thu recommends a suitable class path.",
  "Lớp học trực tiếp ở đâu, vào giờ nào?": "Where and when are in-person classes held?",
  "Lớp học tại Xã An Phước, Đồng Nai. Các lớp trực tiếp học buổi sáng, 8:00 – 9:30 hoặc 9:30 – 11:00. Lịch của từng lớp có trong bảng Lịch khai giảng.":
    "Classes are held in An Phuoc Commune, Dong Nai. In-person classes run in the morning, 8:00 – 9:30 or 9:30 – 11:00. Each class's timetable is on the Class schedule page.",
  "Mỗi lớp có bao nhiêu học sinh?": "How many students are in each class?",
  "Lớp trực tiếp có 10–15 học sinh. Lớp trực tuyến học theo nhóm nhỏ, sĩ số đang chờ cô Thư xác nhận. Kèm 1–1 chỉ có một học viên.":
    "In-person classes have 10–15 students. Online classes are small groups; the exact size is awaiting Ms. Thu's confirmation. 1-on-1 tutoring has a single student.",
  "Học trực tuyến cần chuẩn bị gì?": "What does my child need for online lessons?",
  "Học viên cần máy tính hoặc máy tính bảng có kết nối ổn định và tai nghe. Đường dẫn vào lớp được gửi sau khi ghi danh.":
    "A computer or tablet with a reliable connection, and headphones. The class link is sent after enrolment.",
  "Khi nào phải đóng học phí?": "When do I pay tuition?",
  "Chỉ sau khi cô Thư duyệt hồ sơ ghi danh. Phụ huynh nhận đường dẫn thanh toán riêng qua tin nhắn hoặc email.":
    "Only after Ms. Thu approves the enrolment. Parents receive a private payment link by message or email.",
  "Phụ huynh liên hệ cô Thư bằng cách nào?": "How can parents contact Ms. Thu?",
  "Gọi hoặc nhắn Zalo số 0898.548.633, hoặc gửi tin nhắn tại trang Liên hệ.":
    "Call or message on Zalo at 0898.548.633, or send a message on the Contact page.",
  "Trang Liên hệ": "Contact page",

  // T-077 UI
  "Thông tin chính": "Key details",
  "Sĩ số hiện tại: {taken}/{total}": "Current seats: {taken}/{total}",
  "Còn {n} chỗ": "{n} seats left",
  "Các buổi học sắp tới": "Upcoming sessions",
  "Thêm cả lịch học vào:": "Add the full schedule to:",
  "Tải tệp .ics": "Download .ics file",
  "Lịch linh hoạt, cô Thư xếp theo lịch của học viên":
    "Flexible schedule, arranged with Ms. Thu around the learner's availability",
  "Lớp học diễn ra thế nào": "How the class works",
  "So sánh với hình thức khác": "Compare with other formats",
  "Xem cả lộ trình {program}": "View full {program} path",
  "Lớp khác cùng chương trình": "Other classes in this programme",
  "≈ {price} / buổi": "≈ {price} / lesson",
  "Chỉ đóng học phí sau khi cô Thư duyệt hồ sơ":
    "Pay tuition only after Ms. Thu approves your enrolment",
  "Đăng ký nhanh": "Quick enrolment",
  "Chủ nhật": "Sunday",
  "Lịch linh hoạt": "Flexible schedule",
  "Hằng tuần vào Thứ 3, Thứ 5": "Weekly on Tuesday, Thursday",
  "Hằng tuần vào Thứ 6, Thứ 7": "Weekly on Friday, Saturday",
  "Hằng tuần vào Thứ 7, Chủ nhật": "Weekly on Saturday, Sunday",
  "Hằng tuần vào Thứ 2, Thứ 5": "Weekly on Monday, Thursday",

  // T-078 UI
  "Để lại thông tin hoặc mở trang Tuyển sinh để chọn tư vấn, học thử, kiểm tra đầu vào.":
    "Leave your details or open Admissions to choose a consultation, trial lesson, or placement check.",
  "Gửi ảnh bài tập hoặc câu hỏi": "Send homework photos or questions",
  "Xem hoạt động lớp": "See class activities",
  "Không tạo tài khoản LMS tự động.": "No LMS account is created automatically.",
  "Sau khi bạn gửi": "After you send",
  "Địa chỉ lớp học": "Class address",
  "Câu hỏi hay gặp": "Common questions",
  "Thông tin hỗ trợ": "Support information",
  "Tìm câu hỏi": "Search questions",
  "Không tìm thấy câu hỏi phù hợp": "No matching questions found",
  "Thử từ khóa khác hoặc liên hệ trực tiếp với cô Minh Thư.":
    "Try another keyword or contact Ms. Minh Thu directly.",
  "Hỏi cô qua Zalo": "Ask Ms. Thu on Zalo",
  "Gửi câu hỏi": "Send a question",
  "Chưa thấy câu trả lời?": "Didn't find your answer?",
  "Liên hệ trực tiếp để cô Minh Thư giải đáp theo độ tuổi và mục tiêu của con.":
    "Contact Ms. Minh Thu directly for answers tailored to your child's age and goals.",
  "Sao chép liên kết tới câu hỏi này": "Copy link to this question",
  "{n} câu trả lời về tuyển sinh, học tập, học phí và phụ huynh.":
    "{n} answers on admissions, learning, tuition, and parents.",
  "Ví dụ: học phí, học thử, online": "e.g. tuition, trial, online",
  "Tìm thấy {n} câu hỏi": "Found {n} questions",

  // T-080
  "Ba chương trình, một lộ trình theo từng độ tuổi":
    "Three programmes, one progression by age",
  "Tiếng Anh Thiếu nhi → THCS (Lớp 6 – 9) → IELTS nối tiếp nhau.":
    "Kids English → Lower Secondary (Grades 6–9) → IELTS, one step after another.",
  "Con bạn đang học…": "Your child is currently in…",
  "Lộ trình nối tiếp": "Connected progression",
  "Thông tư 32/2018/TT-BGDĐT": "Circular 32/2018/TT-BGDDT",
  "So sánh 3 chương trình": "Compare the 3 programmes",
  "Nhịp học": "Weekly pace",
  "Học phí từ": "Tuition from",
  "Chưa chắc chọn chương trình nào?": "Not sure which programme fits?",
  "Tiểu học": "Primary",
  "Bậc 1 (A1)": "Level 1 (A1)",
  "Bậc 2 (A2)": "Level 2 (A2)",
  "Theo mục tiêu band": "By target band",
  "Gợi ý: {name}": "Suggested: {name}",
  "{sessions} buổi/tuần": "{sessions} sessions/week",
  "Từ {price} / buổi (mẫu)": "From {price} / lesson (sample)",
  "{n} lớp đang mở": "{n} open classes",
  "Xem chương trình": "View programme",
  "Học viên nói gì": "What learners say",
  "Đọc cảm nhận của học viên": "Read learner feedback",
  "Xem thư viện ảnh": "View photo gallery",
  "Bắt đầu thế nào": "How to get started",
  "Chương trình khác": "Other programmes",
  "Kiểm tra đầu vào (Nghe, Đọc, Viết và trao đổi ngắn)":
    "Placement check (Listening, Reading, Writing and a short chat)",
  "Cô Thư tư vấn lớp phù hợp": "Ms. Thu recommends a suitable class",
  "Ghi danh và nhận đường dẫn thanh toán": "Enrol and receive your payment link",
  "Gọi {phone}": "Call {phone}",
  "Con sẽ học gì": "What your child will learn",
  "Ví dụ 3 chủ đề đầu tiên": "First 3 sample topics",
  "Theo dõi tiến bộ": "Track progress",
  "Phụ huynh theo dõi thế nào": "How parents stay updated",
  "Xem chi tiết học phí": "View full tuition details",
  "Lớp đang mở": "Open classes",
  "Nhắn cô": "Message Ms. Thu",
  "Chưa có lớp mở. Để lại thông tin, cô Thư báo khi có lớp mới.":
    "No open classes yet. Leave your details and Ms. Thu will let you know when a new class opens.",
  "Nhìn nhanh": "At a glance",
  "Độ tuổi": "Age group",
  "Khai giảng gần nhất": "Next opening",
  "Lịch học theo dữ liệu mẫu": "Schedule based on sample data",
  "{sessions} buổi/tuần · {minutes} phút/buổi":
    "{sessions} sessions/week · {minutes} min/session",
  "Đặt trong chuẩn chung": "In the wider framework",
  "Ở trường": "At school",
  "Chuẩn quốc tế cho thiếu nhi": "International benchmark for children",
  "Cambridge English có 3 cấp cho 6–12 tuổi: Pre A1 Starters, A1 Movers, A2 Flyers.":
    "Cambridge English offers 3 levels for ages 6–12: Pre A1 Starters, A1 Movers, A2 Flyers.",
  "Lớp bám sát chương trình lớp 6–9": "Classes align with the Grade 6–9 curriculum",
  "Bài thi IELTS gồm gì": "What the IELTS test covers",
  "Mỗi module trong lộ trình luyện một phần của bài thi.":
    "Each module in the path focuses on one part of the test.",
  "Nội dung": "Content",
  "Tiểu học (lớp 1 – 5)": "Primary (Grades 1–5)",
  "THCS (lớp 6 – 9)": "Lower Secondary (Grades 6–9)",
  "Lớp 10 trở lên / người đi làm": "Grade 10+ / working adults",
  "Bậc 1": "Level 1",
  "Chương trình tiếng Anh phổ thông 2018 đặt mục tiêu hết lớp 5 đạt Bậc 1 theo Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam.":
    "Vietnam's 2018 General Education English curriculum targets Level 1 by the end of Grade 5 on the 6-level Foreign Language Framework.",
  "Bậc 2": "Level 2",
  "Chương trình tiếng Anh phổ thông 2018 đặt mục tiêu hết lớp 9 đạt Bậc 2 theo Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam.":
    "Vietnam's 2018 General Education English curriculum targets Level 2 by the end of Grade 9 on the 6-level Foreign Language Framework.",
  "khoảng 30 phút": "about 30 minutes",
  "4 phần ghi âm, trả lời câu hỏi trong khi nghe.":
    "4 recorded parts; answer questions while listening.",
  "60 phút": "60 minutes",
  "3 bài đọc dài với nhiều dạng câu hỏi.":
    "3 long reading passages with varied question types.",
  "2 bài: Task 1 và Task 2 (bài luận).":
    "2 tasks: Task 1 and Task 2 (essay).",
  "11 – 14 phút": "11–14 minutes",
  "Trò chuyện trực tiếp với giám khảo, gồm 3 phần.":
    "Face-to-face conversation with an examiner, in 3 parts.",

  // T-079 UI
  "Khoảnh khắc trong giờ học của cô Thư và các bạn. Ảnh chỉ được đăng khi phụ huynh đã đồng ý.":
    "Moments from Ms. Thu's classes. Photos are published only with parent consent.",
  "Muốn xem lớp học thật?": "Want to see a real class?",
  "Thành tích & cảm nhận": "Achievements & feedback",
  "Lời của học viên và phụ huynh gửi cô Thư, đăng nguyên văn và đã ẩn tên.":
    "Messages sent to Ms. Thu by learners and parents, published verbatim with names removed.",
  "Cảm nhận nổi bật": "Featured feedback",
  "Cô Thư đang tổng hợp thành tích của học viên. Thành tích chỉ được đăng khi học viên và phụ huynh đồng ý.":
    "Ms. Thu is compiling learner achievements. Achievements are published only with learner and parent consent.",

  // T-081 UI
  "Tiếp theo": "Next",
  "Học thử thuộc bước tư vấn": "Trial lesson is part of the consultation step",
  "Xem cả hành trình": "View full journey",
  "Bạn cần chuẩn bị": "What to prepare",
  "Sau khi gửi": "After you submit",
  "Cần hỏi nhanh?": "Need a quick answer?",
  "Họ tên và số điện thoại người liên hệ": "Contact name and phone number",
  "Thông tin học viên (họ tên, năm sinh, lớp hiện tại)":
    "Learner details (full name, birth year, current grade)",
  "Khung giờ thuận tiện": "Preferred time slot",
  "Góc học trực tuyến với máy tính bảng và tai nghe":
    "Online study setup with a tablet and headphones",
  "Bước {n} / 7 trong hành trình ghi danh": "Step {n} of 7 in the enrolment journey",
  "Hướng dẫn chuẩn bị và hỗ trợ": "Preparation guide and support",

  // T-082 UI
  "Tóm tắt": "Summary",
  "Câu hỏi về dữ liệu của bạn?": "Questions about your data?",
  "Đối với học viên dưới 16 tuổi, mọi hoạt động đăng ký và công bố hình ảnh/thành tích đều yêu cầu sự đồng ý rõ ràng của phụ huynh hoặc người giám hộ hợp pháp.":
    "For learners under 16, every enrolment and publication of photos or achievements requires explicit consent from a parent or legal guardian.",
  "Thông tin dùng để tư vấn, xếp lớp và thông báo tiến độ học":
    "Information is used for consultation, placement, and progress updates",
  "Trẻ dưới 16 tuổi cần phụ huynh đồng ý trước khi đăng ký hoặc đăng ảnh":
    "Learners under 16 require parent consent before enrolling or publishing photos",
  "Phụ huynh có thể xem, sửa hoặc rút lại đồng ý bất cứ lúc nào":
    "Parents may view, update, or withdraw consent at any time",
  "Trang công khai giới thiệu chương trình và nhận yêu cầu; tài khoản LMS cấp sau khi duyệt":
    "Public pages introduce programmes and accept requests; LMS accounts are issued after approval",
  "Học viên và phụ huynh giữ bí mật đăng nhập và không chia sẻ tài liệu nội bộ":
    "Learners and parents keep login details private and do not share internal materials",
  "Mọi thắc mắc về điều khoản gửi qua trang Liên hệ":
    "Questions about these terms can be sent through the Contact page",

  // T-109 Interactive Roadmap UI & Data
  "Ví dụ chủ đề": "Sample topics",
  "Lộ trình học theo chặng": "Step-by-step learning roadmap",
  "Lộ trình tham khảo": "Reference roadmap",
  "Các chặng trong lộ trình": "Roadmap stages",
  "Gợi ý bắt đầu": "Recommended start",
  "Ai học": "Who it is for",
  "Đích": "Target",
  "Kiểm tra": "Checkpoint",
  "Sau chặng này làm được": "What you can do after this stage",
  "Trọng tâm ở lớp": "In-class focus",
  "Chặng trước": "Previous stage",
  "Chặng tiếp theo": "Next stage",
  "≈ {hours} giờ": "≈ {hours} hrs",
  "≈ {hours} giờ · ≈ {months} tháng": "≈ {hours} hrs · ≈ {months} months",
  "≈ {hours} giờ · ≈ {months} tháng với nhịp {sessions} buổi/tuần":
    "≈ {hours} hrs · ≈ {months} months at {sessions} sessions/week",
  "Chương trình GDPT môn Tiếng Anh 2018 (Thông tư 32/2018/TT-BGDĐT)":
    "2018 General Education English Curriculum (Circular 32/2018/TT-BGDDT)",
  "British Council: Cambridge English Starters, Movers, Flyers":
    "British Council: Cambridge English Starters, Movers, Flyers",
  "Cambridge English: Guided learning hours": "Cambridge English: Guided learning hours",
  "Cambridge University Press: How long does it take to learn a language?":
    "Cambridge University Press: How long does it take to learn a language?",
  "IELTS: IELTS and the CEFR": "IELTS: IELTS and the CEFR",
  "British Council: IELTS test format": "British Council: IELTS test format",
  "Ba chặng theo khung Cambridge cho thiếu nhi (Pre A1 → A1 → A2), khớp mục tiêu Bậc 1 cuối tiểu học của Bộ GD&ĐT.":
    "Three stages aligned to Cambridge Young Learners (Pre A1 → A1 → A2), matching MOET Level 1 by the end of primary school.",
  "Bé đang ở đâu?": "Where is your child now?",
  "Bé chưa học tiếng Anh": "New to English",
  "Bé đã biết chào hỏi, màu sắc, con vật": "Knows greetings, colours & animals",
  "Bé đọc được câu chuyện ngắn": "Can read short stories",
  "Pre A1": "Pre A1",
  "Làm quen: nghe, nhận biết và nói câu đầu tiên": "First steps: listen, recognise and speak",
  "Thường 6 – 8 tuổi, chưa học hoặc mới làm quen": "Typically ages 6–8, beginner",
  "Pre A1 (tương đương Cambridge Starters)": "Pre A1 (Cambridge Starters level)",
  "Nhận biết màu sắc, đồ vật, con vật quen thuộc": "Recognise familiar colours, objects and animals",
  "Trả lời câu hỏi rất đơn giản về bản thân": "Answer very simple questions about themselves",
  "Viết câu trả lời một từ cho câu hỏi cơ bản": "Write one-word answers to basic questions",
  "Phát âm và ngữ âm qua bài hát, hình ảnh": "Pronunciation and phonics through songs and visuals",
  "Từ vựng chủ đề lớp học, gia đình, con vật": "Vocabulary for classroom, family and animals",
  "Phản xạ nghe – làm theo chỉ dẫn trong lớp": "Listening response and following class instructions",
  "Cô Thư đánh giá nghe – nói cuối chặng trước khi lên chặng tiếp theo":
    "Ms. Thu's end-of-stage listening & speaking check before advancing",
  "A1": "A1",
  "Giao tiếp trong tình huống quen thuộc": "Communicate in familiar situations",
  "Thường 8 – 11 tuổi": "Typically ages 8–11",
  "A1 (tương đương Cambridge Movers, Bậc 1 Việt Nam)": "A1 (Cambridge Movers / Vietnam Level 1)",
  "Hiểu chỉ dẫn cơ bản bằng tiếng Anh": "Understand basic instructions in English",
  "Điền mẫu đơn đơn giản, trả lời câu hỏi về bản thân": "Fill in simple forms and answer personal questions",
  "Nghe hoặc đọc truyện thiếu nhi và ghi lại thông tin đơn giản (ngày, giờ, tên)":
    "Listen to or read children's stories and note simple facts (days, times, names)",
  "Câu đơn hoàn chỉnh, thì hiện tại đơn và hiện tại tiếp diễn":
    "Complete simple sentences, present simple and present continuous",
  "Kể về gia đình, trường lớp, hoạt động hằng ngày": "Talk about family, school and daily routines",
  "Đọc truyện tranh ngắn, viết câu ngắn": "Read short picture stories and write short sentences",
  "Bài đánh giá 4 kỹ năng cuối chặng, báo kết quả cho phụ huynh":
    "End-of-stage 4-skill assessment with report to parents",
  "A2": "A2",
  "Kể chuyện, so sánh và dùng thì quá khứ": "Tell stories, compare and use past tenses",
  "Thường 9 – 12 tuổi, đã học khoảng 2 – 3 năm": "Typically ages 9–12, with 2–3 years of prior study",
  "A2 (tương đương Cambridge Flyers)": "A2 (Cambridge Flyers level)",
  "Nêu điểm khác nhau giữa hai câu chuyện hoặc hai bức tranh":
    "Describe differences between two stories or pictures",
  "Viết hoặc kể một câu chuyện ngắn": "Write or tell a short story",
  "Đặt câu hỏi và dùng thì quá khứ": "Ask questions and use the past tense",
  "Thì quá khứ đơn, so sánh tính từ": "Past simple tense and comparative adjectives",
  "Viết đoạn kể chuyện ngắn theo tranh": "Write short picture-based narrative paragraphs",
  "Chuẩn bị chuyển cấp lên chương trình THCS": "Prepare for transition to Lower Secondary",
  "Đánh giá cuối chặng và tư vấn lộ trình THCS cho phụ huynh":
    "End-of-stage review and Lower Secondary pathway advice for parents",
  "Tiếp theo: Tiếng Anh THCS": "Next: Lower Secondary English",
  "Bốn chặng theo từng lớp, bám chủ điểm của chương trình Tiếng Anh 2018, hướng tới Bậc 2 (A2) khi hết lớp 9.":
    "Four grade-by-grade stages following the 2018 English Curriculum towards Level 2 (A2) by Grade 9.",
  "Con đang học lớp mấy?": "Which grade is your child in?",
  "Lớp 6": "Grade 6",
  "Lớp 7": "Grade 7",
  "Lớp 8": "Grade 8",
  "Lớp 9": "Grade 9",
  "Nối tiếp tiểu học, vững nền câu và thì": "Bridge from primary, solid sentence & tense foundation",
  "Học sinh lớp 6": "Grade 6 students",
  "Củng cố Bậc 1, bắt đầu hướng tới Bậc 2": "Consolidate Level 1, start building towards Level 2",
  "Nói và viết về trường, nơi sinh sống, bạn bè": "Speak and write about school, hometown and friends",
  "Dùng đúng các thì cơ bản trong câu đơn": "Use core tenses accurately in simple sentences",
  "Chủ đề gợi ý: Ngôi trường của tôi, Nơi tôi sinh sống, Lễ hội, Các thành phố trên thế giới":
    "Suggested topics: My School, My Neighbourhood, Festivals, Cities of the World",
  "Phân biệt và vận dụng các thì cơ bản": "Distinguish and apply core tenses",
  "Đối chiếu điểm kiểm tra trên lớp và bài đánh giá của cô mỗi học kỳ":
    "Cross-check school test scores with Ms. Thu's termly assessment",
  "Đọc hiểu có chiến lược": "Strategic reading comprehension",
  "Học sinh lớp 7": "Grade 7 students",
  "Hướng tới A2": "Building towards A2",
  "Đọc lướt tìm ý chính, trả lời câu hỏi suy luận": "Skim for main ideas and answer inference questions",
  "Trao đổi thông tin về sở thích, sức khoẻ, ăn uống": "Exchange information on hobbies, health and food",
  "Chủ đề gợi ý: Sở thích, Những vấn đề về sức khoẻ, Âm nhạc và nghệ thuật, Các quốc gia nói tiếng Anh":
    "Suggested topics: Hobbies, Health Issues, Music & Arts, English-Speaking Countries",
  "Chiến lược đọc: đọc lướt, đọc tìm chi tiết": "Reading strategies: skimming and scanning",
  "Viết đoạn văn mạch lạc": "Write coherent paragraphs",
  "Học sinh lớp 8": "Grade 8 students",
  "A2 vững (mốc tham khảo: A2 Key for Schools)": "Solid A2 (benchmark: A2 Key for Schools)",
  "Viết đoạn văn 100 – 120 từ mạch lạc, đúng ngữ pháp":
    "Write coherent 100–120 word paragraphs with accurate grammar",
  "Mô tả đơn giản bản thân, môi trường xung quanh": "Describe yourself and your surroundings simply",
  "Chủ đề gợi ý: Tuổi thiếu niên, Phong tục và tập quán, Bảo vệ môi trường, Khoa học và công nghệ":
    "Suggested topics: Teenagers, Customs & Traditions, Protecting the Environment, Science & Technology",
  "Câu ghép, câu điều kiện loại 1, mệnh đề quan hệ": "Compound sentences, first conditionals and relative clauses",
  "Tổng ôn và sẵn sàng thi chuyển cấp": "Comprehensive review & Grade 10 entrance readiness",
  "Học sinh lớp 9": "Grade 9 students",
  "Bậc 2 (A2) theo chương trình 2018": "Level 2 (A2) under the 2018 Curriculum",
  "Hiểu câu và cấu trúc thường dùng trong giao tiếp cơ bản":
    "Understand common sentences and expressions in everyday communication",
  "Trao đổi thông tin về chủ đề đơn giản, quen thuộc hằng ngày":
    "Exchange information on simple, familiar daily topics",
  "Chủ đề gợi ý: Cuộc sống đô thị, Việt Nam – xưa và nay, Nghề nghiệp tương lai, Tiếng Anh trên thế giới":
    "Suggested topics: City Life, Vietnam Then & Now, Future Careers, English Around the World",
  "Ôn theo cấu trúc đề tuyển sinh lớp 10 do Sở GD&ĐT công bố hằng năm":
    "Practise with the annual provincial Grade 10 entrance exam format",
  "Thi thử theo cấu trúc đề tuyển sinh, tư vấn hướng tiếp theo":
    "Mock entrance exam and advice on next-step study options",
  "Tiếp theo: Luyện thi IELTS": "Next: IELTS Preparation",
  "Bốn chặng theo band mục tiêu, quy đổi sang khung CEFR theo IELTS. Mỗi bậc CEFR thường cần khoảng 100 – 200 giờ học có hướng dẫn.":
    "Four stages by target band, mapped to CEFR via IELTS. Each CEFR level typically requires ~100–200 guided learning hours.",
  "Bạn đang ở band nào?": "What is your current band?",
  "Chưa biết / chưa thi": "Not sure / haven't taken it",
  "Dưới 4.0": "Below 4.0",
  "4.0 – 5.0": "4.0 – 5.0",
  "5.5 – 6.5": "5.5 – 6.5",
  "Đầu vào": "Placement",
  "Kiểm tra đầu vào và chốt band mục tiêu": "Placement check & target band plan",
  "Mọi học viên mới": "All new learners",
  "Biết band hiện tại và chặng bắt đầu": "Know your current band and starting stage",
  "Biết điểm mạnh, điểm yếu theo từng kỹ năng": "Identify strengths and gaps across each skill",
  "Có mục tiêu band và thời hạn rõ ràng": "Set a clear target band and timeline",
  "Bài kiểm tra Nghe, Đọc, Viết và trao đổi ngắn": "Listening, Reading, Writing check and short speaking chat",
  "Làm quen 4 phần thi: Listening 30 phút, Reading 60 phút, Writing 60 phút, Speaking 11 – 14 phút":
    "Get familiar with all 4 papers: Listening 30m, Reading 60m, Writing 60m, Speaking 11–14m",
  "Cô Thư tư vấn chặng phù hợp sau buổi kiểm tra":
    "Ms. Thu recommends the right starting stage after your check",
  "Nền tảng: ngữ pháp, từ vựng và dạng bài": "Foundation: grammar, vocabulary & task types",
  "Band dưới 4.0 hoặc mất gốc": "Below Band 4.0 or rebuilding basics",
  "B1 (khoảng band 4.0 – 5.0)": "B1 (approx. Band 4.0 – 5.0)",
  "Viết câu và đoạn đúng ngữ pháp": "Write grammatically accurate sentences and paragraphs",
  "Ngữ pháp và từ vựng nền tảng": "Core grammar and foundation vocabulary",
  "Phát âm và phản xạ Speaking Part 1": "Pronunciation and Speaking Part 1 fluency",
  "Thi thử Listening và Reading cuối chặng": "End-of-stage Listening & Reading mock test",
  "Tăng tốc: chiến lược làm bài và Writing": "Acceleration: exam strategies & Writing",
  "Band 4.0 – 5.0": "Band 4.0 – 5.0",
  "B2 (khoảng band 5.5 – 6.5)": "B2 (approx. Band 5.5 – 6.5)",
  "Writing Task 1 và Task 2 (Task 2 tính gấp đôi Task 1)":
    "Writing Task 1 & Task 2 (Task 2 carries twice the weight of Task 1)",
  "Chấm chữa Writing/Speaking theo tiêu chí chấm của IELTS":
    "Writing/Speaking feedback against official IELTS band descriptors",
  "Thi thử 4 kỹ năng, chấm Writing/Speaking chi tiết":
    "4-skill mock test with detailed Writing/Speaking feedback",
  "7.0+": "7.0+",
  "Về đích: band 7.0 trở lên": "Finish line: Band 7.0 and above",
  "Band 5.5 – 6.5, cần 7.0+": "Band 5.5 – 6.5, aiming for 7.0+",
  "C1 (band 7.0 – 8.0)": "C1 (Band 7.0 – 8.0)",
  "Viết và nói với lập luận chặt, từ vựng chính xác":
    "Write and speak with tight reasoning and precise vocabulary",
  "Làm trọn đề thi trong thời gian thật (khoảng 2 giờ 45 phút)":
    "Complete full mock tests under real timing (~2h 45m)",
  "Nâng độ chính xác ngữ pháp và độ rộng từ vựng": "Refine grammatical accuracy and lexical range",
  "Thi thử trọn đề theo thời gian thật": "Full timed mock tests",
  "Thi thử trọn đề, tư vấn thời điểm đăng ký thi":
    "Full mock test and advice on when to book the official exam",
};
