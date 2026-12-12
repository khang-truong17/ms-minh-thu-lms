/** S03 Account Center UI strings (D-46). Keys are the Vietnamese source text. */
export const ACCOUNT: Record<string, string> = {
  // AccountViewShell & PasswordField
  "Quay lại đăng nhập": "Back to log in",
  "Bạn không có quyền truy cập trang này hoặc phiên làm việc không hợp lệ.":
    "You do not have permission to access this page or your session is invalid.",
  "Ẩn": "Hide",
  "Hiện": "Show",
  "Ẩn {label}": "Hide {label}",
  "Hiện {label}": "Show {label}",

  // Validation messages (accountLogic.ts)
  "Vui lòng nhập tên đăng nhập": "Please enter your username",
  "Vui lòng nhập mật khẩu": "Please enter your password",
  "Vui lòng nhập mật khẩu mới": "Please enter a new password",
  "Mật khẩu cần ít nhất 8 ký tự": "Password must be at least 8 characters",
  "Vui lòng nhập lại mật khẩu mới": "Please confirm your new password",
  "Mật khẩu xác nhận không khớp": "Passwords do not match",
  "Vui lòng nhập tên đăng nhập hoặc email": "Please enter your username or email",
  "Vui lòng nhập mã xác thực phụ huynh": "Please enter the parent verification code",
  "Mã xác thực cần ít nhất 4 ký tự": "Verification code must be at least 4 characters",

  // LoginForm
  "Dành cho học sinh, phụ huynh và giáo viên lớp Ms. Minh Thư.":
    "For students, parents, and teachers at Ms. Minh Thư's classes.",
  "Bạn đã đăng nhập trên thiết bị này.": "You are already logged in on this device.",
  "Vào lớp học": "Go to classroom",
  "Tên đăng nhập hoặc mật khẩu không đúng": "Incorrect username or password",
  "Đăng nhập thành công. Đang chuyển hướng...": "Logged in successfully. Redirecting...",
  "Tên đăng nhập": "Username",
  "Ví dụ: minhan.hs": "e.g. minhan.hs",
  "Mật khẩu": "Password",
  "Đang đăng nhập...": "Logging in...",
  "Quên mật khẩu?": "Forgot password?",
  "Tài khoản mẫu:": "Sample accounts:",
  "Học sinh/Phụ huynh": "Student/Parent",
  "hoặc": "or",
  "Giáo viên": "Teacher",
  "với mật khẩu bất kỳ.": "with any password.",
  "Chưa có tài khoản?": "Don't have an account?",
  "Đăng ký tư vấn / học thử": "Book a consultation / trial class",

  // ActivateAccountForm
  "Kích hoạt tài khoản": "Activate account",
  "Đặt mật khẩu mới cho tài khoản được cô Thư cấp.":
    "Set a new password for the account provided by Ms. Thư.",
  "Đang kiểm tra và kích hoạt tài khoản...": "Verifying and activating account...",
  "Liên kết kích hoạt không hợp lệ hoặc đã hết hạn. Vui lòng liên hệ cô Thư để cấp lại.":
    "This activation link is invalid or has expired. Please contact Ms. Thư for a new one.",
  "Xem thử với token mẫu:": "Try with sample token:",
  "Mở liên kết kích hoạt mẫu": "Open sample activation link",
  "Kích hoạt thành công. Em có thể đăng nhập bằng mật khẩu vừa tạo.":
    "Activation successful. You can now log in with your new password.",
  "Đi đến trang đăng nhập": "Go to log in",
  "Tài khoản kích hoạt:": "Activating account:",
  "Mật khẩu mới": "New password",
  "Tối thiểu 8 ký tự, dễ nhớ nhưng không dùng ngày sinh.":
    "At least 8 characters, easy to remember but not your date of birth.",
  "Xác nhận mật khẩu mới": "Confirm new password",
  "Đang kích hoạt...": "Activating...",

  // ForgotPasswordForm
  "Quên mật khẩu": "Forgot password",
  "Nhập tên đăng nhập hoặc email đã xác minh để nhận liên kết đặt lại (hiệu lực 30 phút).":
    "Enter your username or verified email to receive a reset link (valid for 30 minutes).",
  "Hệ thống đang bận, vui lòng thử lại sau ít phút":
    "The system is busy, please try again in a few minutes",
  "Nếu thông tin khớp với hệ thống, hướng dẫn đặt lại mật khẩu đã được gửi.":
    "If the details match our records, password reset instructions have been sent.",
  "Tên đăng nhập hoặc email": "Username or email",
  "Ví dụ: minhan.hs hoặc lan@example.com": "e.g. minhan.hs or lan@example.com",
  "Đang gửi...": "Sending...",
  "Gửi hướng dẫn đặt lại": "Send reset instructions",

  // ResetPasswordForm
  "Đặt lại mật khẩu": "Reset password",
  "Tạo mật khẩu mới cho tài khoản của bạn. Mọi phiên đăng nhập cũ sẽ được đăng xuất.":
    "Create a new password for your account. All previous sessions will be logged out.",
  "Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.":
    "This password reset link is invalid or has expired.",
  "Yêu cầu liên kết mới": "Request a new link",
  "Mở liên kết đặt lại mẫu": "Open sample reset link",
  "Đặt lại mật khẩu thành công. Vui lòng đăng nhập lại.":
    "Password reset successful. Please log in again.",
  "Đăng nhập ngay": "Log in now",
  "Mật khẩu tối thiểu 8 ký tự.": "Minimum 8 characters.",
  "Đang lưu...": "Saving...",
  "Lưu mật khẩu mới": "Save new password",

  // ModeSelector
  "Chọn chế độ": "Choose mode",
  "Tài khoản {fullName} ({username})": "Account {fullName} ({username})",
  "Không thể chuyển chế độ, vui lòng thử lại": "Could not switch mode, please try again",
  "Đang tải danh sách chế độ": "Loading available modes",
  "Chế độ Học sinh": "Student Mode",
  "Vào lớp học, xem bài giảng, làm bài tập về nhà và theo dõi hành trình leo núi cùng Mimi.":
    "Enter your classroom, watch lessons, complete homework, and track your climb with Mimi.",
  "Đang vào lớp...": "Entering classroom...",
  "Vào Chế độ Học sinh": "Enter Student Mode",
  "Chế độ Phụ huynh": "Parent Mode",
  "Xem báo cáo tiến độ, lịch học và học phí của con. Yêu cầu xác thực riêng, không làm bài thay học sinh.":
    "View your child's progress reports, schedule, and tuition. Requires separate verification; read-only for coursework.",
  "Đang chuyển...": "Switching...",
  "Vào Chế độ Phụ huynh": "Enter Parent Mode",

  // ParentVerifyForm
  "Xác thực Phụ huynh": "Parent verification",
  "Nhập mã PIN / OTP để mở Chế độ Phụ huynh (hiệu lực 20 phút).":
    "Enter your PIN / OTP to unlock Parent Mode (valid for 20 minutes).",
  "Mã xác thực không đúng": "Incorrect verification code",
  "Xác thực thành công (phiên {minutes} phút). Đang chuyển sang Chế độ Phụ huynh...":
    "Verified ({minutes}-minute session). Switching to Parent Mode...",
  "Đã nhập sai {max} lần. Chức năng xác thực tạm khóa {minutes} phút.":
    "Too many failed attempts ({max}). Verification is locked for {minutes} minutes.",
  "Mã xác thực không đúng. Còn {remaining} lần thử.":
    "Incorrect verification code. {remaining} attempts remaining.",
  "Tài khoản chưa cài khóa phụ huynh, vui lòng liên hệ cô Thư để thiết lập.":
    "Parent lock is not set up on this account yet. Please contact Ms. Thư.",
  "Quay lại chọn chế độ": "Back to mode selection",
  "Đã nhập sai {max} lần. Vui lòng thử lại sau":
    "Too many failed attempts ({max}). Please try again in",
  "{minutes} phút {seconds} giây": "{minutes} min {seconds} sec",
  "Mã PIN / OTP Phụ huynh": "Parent PIN / OTP",
  "Cho phép dán mã từ trình quản lý mật khẩu hoặc email.":
    "Pasting from a password manager or email is supported.",
  "Đang xác thực...": "Verifying...",
  "Xác nhận": "Confirm",
  "Mã PIN mẫu:": "Sample PIN:",
  "nhập sai 5 lần để thử khóa 15 phút": "enter wrong 5 times to test the 15-minute lock",
  "Quên PIN? Liên hệ cô Thư khôi phục tại": "Forgot PIN? Ask Ms. Thư to reset it at",

  // AccountProfileView
  "Hồ sơ tài khoản": "Account profile",
  "Đang tải hồ sơ tài khoản": "Loading account profile",
  "Chưa có thông tin liên hệ dự phòng": "No backup contact information on file",
  "Họ và tên": "Full name",
  "Vai trò": "Role",
  "Trạng thái": "Status",
  "Phụ huynh liên kết": "Linked parent",
  "Liên hệ đã xác minh": "Verified contact",
  "Tài khoản Học sinh & Phụ huynh": "Student & Parent account",
  "Đang hoạt động": "Active",
  "Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu": "Grade 6 English · Tue – Fri class",
  "Nguyễn Thị Lan (Phụ huynh)": "Nguyễn Thị Lan (Parent)",
  "Quản lý phiên đăng nhập": "Manage login sessions",
  "Chuyển về chế độ Học sinh (có quyền sửa)": "Switch back to Student view (editable)",
  "Xem thử chế độ Phụ huynh (chỉ đọc)": "Preview Parent Mode (read-only)",
  "Chế độ Phụ huynh (PM) chỉ có quyền xem hồ sơ. Để đổi mật khẩu, vui lòng chuyển sang tài khoản chính hoặc liên hệ cô Thư.":
    "Parent Mode (PM) can only view the profile. To change the password, switch to the primary account or contact Ms. Thư.",
  "Đổi mật khẩu & liên hệ dự phòng": "Change password & backup contact",
  "Không thể lưu thay đổi, vui lòng thử lại": "Could not save changes, please try again",
  "Đã cập nhật hồ sơ": "Profile updated",
  "Email liên hệ dự phòng": "Backup email",
  "Mật khẩu hiện tại": "Current password",
  "Mật khẩu mới (nếu muốn đổi)": "New password (optional)",
  "Tối thiểu 8 ký tự.": "Minimum 8 characters.",
  "Lưu thay đổi": "Save changes",

  // SessionList
  "Theo dõi thiết bị đang đăng nhập và thu hồi phiên không còn sử dụng.":
    "Monitor signed-in devices and revoke sessions you no longer use.",
  "Không thể thu hồi phiên, vui lòng thử lại": "Could not revoke session, please try again",
  "Đã đăng xuất phiên đã chọn": "Selected session logged out",
  "Đã đăng xuất tất cả phiên khác": "All other sessions logged out",
  "Thiết bị & Phiên": "Device & Session",
  "Thiết bị": "Device",
  "Phiên hiện tại": "Current session",
  "Chế độ": "Mode",
  "Hoạt động": "Activity",
  "Tạo: {time}": "Created: {time}",
  "Gần nhất: {time}": "Last active: {time}",
  "Vừa xong": "Just now",
  "Thao tác": "Action",
  "Đang dùng": "In use",
  "Đăng xuất phiên này": "Log out this session",
  "Đang tải danh sách phiên": "Loading sessions",
  "Chỉ còn phiên hiện tại": "Only current session remains",
  "Không có phiên đăng nhập nào khác đang hoạt động.": "No other active login sessions.",
  "Quay về hồ sơ": "Back to profile",
  "Quay về hồ sơ tài khoản": "Back to account profile",
  "Đăng xuất tất cả phiên khác": "Log out all other sessions",
  "Danh sách phiên đăng nhập": "Login sessions",
  "Đăng xuất": "Log out",
  "Đăng xuất tất cả phiên khác?": "Log out all other sessions?",
  "Đăng xuất phiên này?": "Log out this session?",
  "Mọi phiên trên thiết bị khác (bao gồm phiên Phụ huynh liên kết) sẽ bị thu hồi ngay.":
    "All sessions on other devices (including linked Parent sessions) will be revoked immediately.",
  'Phiên "{device}" và mọi phiên Phụ huynh con liên kết sẽ bị thu hồi.':
    'Session "{device}" and any linked Parent sessions will be revoked.',
  "Chrome trên Windows · Thiết bị này": "Chrome on Windows · This device",
  "Safari trên iPad gia đình": "Safari on family iPad",
  "Phiên Phụ huynh (liên kết Safari iPad)": "Parent session (linked to Safari iPad)",
  // T-061 sample accounts
  "Tài khoản chưa được kích hoạt. Mở link kích hoạt cô Minh Thư đã gửi qua Zalo/email.": "This account is not activated yet. Open the activation link Ms. Minh Thu sent by Zalo/email.",
  "Mở link kích hoạt mẫu": "Open the sample activation link",
  "Tài khoản mẫu để xem thử": "Sample accounts to try",
  "Dữ liệu giả, không phải học viên thật. Mật khẩu chung:": "Invented data, not real learners. Shared password:",
  "Điền sẵn": "Fill in",
  "Chưa kích hoạt": "Not activated",
  "Ngừng hoạt động": "Deactivated",
  "Tài khoản đang tạm khóa. Vui lòng liên hệ cô Minh Thư để mở khóa.": "This account is locked. Please contact Ms. Minh Thu to unlock it.",
  "Tài khoản đã ngừng hoạt động. Liên hệ cô Minh Thư nếu muốn học lại; kết quả học tập cũ vẫn được giữ.": "This account is deactivated. Contact Ms. Minh Thu to study again; past learning records are kept.",
  "Phải đổi mật khẩu": "Must change password",
  "Điền sẵn tài khoản {name}": "Fill in account {name}",
  "Giáo viên kiêm quản trị: vào Studio quản lý lớp, tuyển sinh, chấm bài": "Teacher and admin: opens Studio to run classes, admissions and grading",
  "Học sinh THCS có phụ huynh: chọn chế độ Học sinh hoặc Phụ huynh (mã PIN 246810)": "Lower-secondary student with a parent: choose Student or Parent mode (PIN 246810)",
  "Học sinh nhỏ lớp Thiếu nhi, phụ huynh theo dõi": "Young learner in a Kids class, followed by a parent",
  "Học viên người lớn học IELTS kèm 1-1, tự đóng học phí": "Adult IELTS learner in 1-to-1 coaching, pays their own fees",
  "Cô Thư vừa cấp lại mật khẩu: bắt buộc đổi mật khẩu khi đăng nhập": "Ms. Thu just reset the password: must change it on login",
  "Vừa ghi danh, chưa kích hoạt: đăng nhập bị chặn, phải mở link kích hoạt": "Just enrolled, not activated: login is blocked until the activation link is opened",
  "Tài khoản đang bị khóa: đăng nhập báo liên hệ cô Thư": "Locked account: login says to contact Ms. Thu",
  "Đã thôi học: tài khoản ngừng hoạt động, dữ liệu học tập vẫn giữ": "Left the class: account deactivated, learning records kept",
};
