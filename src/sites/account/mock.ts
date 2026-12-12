/**
 * SAMPLE DATA ONLY (labelled "Dữ liệu mẫu" on screen). Not real user accounts or sessions.
 * Shapes mirror S03 Account Center entities (docs/UX-UI/S03_AUTH/README.md) until backend APIs exist.
 */

export type SampleAccountRole = "student_account" | "teacher_admin";
/** user_accounts.status (DATA_MODEL §5.3) */
export type SampleAccountStatus = "ACTIVE" | "PENDING_ACTIVATION" | "LOCKED" | "DEACTIVATED";

export interface SampleAccount {
  username: string;
  role: SampleAccountRole;
  status: SampleAccountStatus;
  displayName: string;
  /** studio code (HV-…), matches MOCK_STUDENTS in src/sites/teacher/mock.ts where the learner exists there */
  studentCode?: string;
  className?: string;
  /** null = adult learner with no guardian (pays for themselves, D-39) */
  guardian?: { name: string; relation: string } | null;
  mustChangePassword: boolean;
  redirectTo: string;
  /** what this account lets a tester try */
  purpose: string;
}

/**
 * One shared password for every sample account, shown on the draft login page.
 * shortcut: demo-only credentials checked in the browser; remove this list and the login hint when the auth API (Codex) ships.
 */
export const SAMPLE_PASSWORD = "Mau@2026";

/** One account per role and per account state, so every login path can be tried. All people are invented. */
export const sampleAccounts: readonly SampleAccount[] = [
  {
    username: "cothu.gv",
    role: "teacher_admin",
    status: "ACTIVE",
    displayName: "Cô Minh Thư",
    mustChangePassword: false,
    redirectTo: "/studio",
    purpose: "Giáo viên kiêm quản trị: vào Studio quản lý lớp, tuyển sinh, chấm bài",
  },
  {
    username: "minhan.hs",
    role: "student_account",
    status: "ACTIVE",
    displayName: "Nguyễn Minh An",
    className: "Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu",
    guardian: { name: "Nguyễn Thị Lan", relation: "Mẹ" },
    mustChangePassword: false,
    redirectTo: "/auth/choose-mode",
    purpose: "Học sinh THCS có phụ huynh: chọn chế độ Học sinh hoặc Phụ huynh (mã PIN 246810)",
  },
  {
    username: "baongoc.hs",
    role: "student_account",
    status: "ACTIVE",
    displayName: "Nguyễn Bảo Ngọc",
    studentCode: "HV-2026-011",
    className: "KIDS-02 · Starters",
    guardian: { name: "Nguyễn Văn Hùng", relation: "Bố" },
    mustChangePassword: false,
    redirectTo: "/auth/choose-mode",
    purpose: "Học sinh nhỏ lớp Thiếu nhi, phụ huynh theo dõi",
  },
  {
    username: "quangminh.hv",
    role: "student_account",
    status: "ACTIVE",
    displayName: "Phạm Quang Minh",
    studentCode: "HV-2026-022",
    className: "IELTS-1V1 · Coaching",
    guardian: null,
    mustChangePassword: false,
    redirectTo: "/auth/choose-mode",
    purpose: "Học viên người lớn học IELTS kèm 1-1, tự đóng học phí",
  },
  {
    username: "tanphat.hs",
    role: "student_account",
    status: "ACTIVE",
    displayName: "Trần Tấn Phát",
    className: "THCS-7A · Grammar & Speaking",
    guardian: { name: "Trần Thị Mai", relation: "Mẹ" },
    mustChangePassword: true,
    redirectTo: "/auth/reset-password?token=demo-reset-2026",
    purpose: "Cô Thư vừa cấp lại mật khẩu: bắt buộc đổi mật khẩu khi đăng nhập",
  },
  {
    username: "ducmanh.hs",
    role: "student_account",
    status: "PENDING_ACTIVATION",
    displayName: "Trần Đức Mạnh",
    studentCode: "HV-2026-014",
    className: "THCS-7A · Grammar & Speaking",
    guardian: { name: "Trần Văn Toàn", relation: "Bố" },
    mustChangePassword: false,
    redirectTo: "/auth/activate?token=demo-activate-2026",
    purpose: "Vừa ghi danh, chưa kích hoạt: đăng nhập bị chặn, phải mở link kích hoạt",
  },
  {
    username: "minhanh.hv",
    role: "student_account",
    status: "LOCKED",
    displayName: "Lê Minh Anh",
    studentCode: "HV-2026-019",
    className: "IELTS-65 · Target 6.5",
    guardian: null,
    mustChangePassword: false,
    redirectTo: "",
    purpose: "Tài khoản đang bị khóa: đăng nhập báo liên hệ cô Thư",
  },
  {
    username: "giabao.hs",
    role: "student_account",
    status: "DEACTIVATED",
    displayName: "Võ Gia Bảo",
    className: "KIDS-01 · Movers (khóa cũ)",
    guardian: { name: "Võ Thu Hà", relation: "Mẹ" },
    mustChangePassword: false,
    redirectTo: "",
    purpose: "Đã thôi học: tài khoản ngừng hoạt động, dữ liệu học tập vẫn giữ",
  },
];

export const sampleActivateToken = {
  token: "demo-activate-2026",
  username: "ducmanh.hs",
  displayName: "Trần Đức Mạnh",
} as const;

export const sampleResetToken = {
  token: "demo-reset-2026",
  username: "tanphat.hs",
} as const;

export interface AccountProfile {
  username: string;
  fullName: string;
  roleLabel: string;
  statusLabel: string;
  className: string;
  guardianName: string;
  verifiedEmail: string;
  verifiedPhone: string;
}

export const sampleProfile: AccountProfile = {
  username: "minhan.hs",
  fullName: "Nguyễn Minh An",
  roleLabel: "Tài khoản Học sinh & Phụ huynh",
  statusLabel: "Đang hoạt động",
  className: "Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu",
  guardianName: "Nguyễn Thị Lan (Phụ huynh)",
  verifiedEmail: "lan***@example.com",
  verifiedPhone: "090***456",
};

export const sampleParentCredential = {
  demoPin: "246810",
  maxAttempts: 5,
  lockMinutes: 15,
  sessionMinutes: 20,
} as const;

export type SessionKind = "auth" | "parent";

export interface SessionItem {
  id: string;
  kind: SessionKind;
  parentOfAuthId?: string;
  deviceLabel: string;
  ipPrefix: string;
  createdAt: string;
  lastActiveAt: string;
  activeMode: "STUDENT" | "PARENT" | "TEACHER";
  isCurrent: boolean;
}

export const sampleSessions: readonly SessionItem[] = [
  {
    id: "sess-auth-current",
    kind: "auth",
    deviceLabel: "Chrome trên Windows · Thiết bị này",
    ipPrefix: "113.161.xxx.xxx",
    createdAt: "08/12/2026 08:15",
    lastActiveAt: "Vừa xong",
    activeMode: "STUDENT",
    isCurrent: true,
  },
  {
    id: "sess-auth-ipad",
    kind: "auth",
    deviceLabel: "Safari trên iPad gia đình",
    ipPrefix: "113.161.xxx.xxx",
    createdAt: "07/12/2026 19:30",
    lastActiveAt: "07/12/2026 21:05",
    activeMode: "PARENT",
    isCurrent: false,
  },
  {
    id: "sess-parent-ipad",
    kind: "parent",
    parentOfAuthId: "sess-auth-ipad",
    deviceLabel: "Phiên Phụ huynh (liên kết Safari iPad)",
    ipPrefix: "113.161.xxx.xxx",
    createdAt: "07/12/2026 19:32",
    lastActiveAt: "07/12/2026 20:50",
    activeMode: "PARENT",
    isCurrent: false,
  },
];
