/**
 * The admissions journey shown on /admissions (T-073), in parents' words.
 * Source of truth: docs/UX-UI/User_Flows.md §2 and DATA_MODEL §5.1 (NEW → CONTACTED → SCHEDULED → ASSESSED → OFFERED → CONVERTED).
 * Do not add promises (reply times, prices, guarantees) here without an owner decision.
 */

export type Actor = "family" | "teacher";

export interface JourneyAction {
  label: string;
  href: string;
}

export interface JourneyStep {
  id: string;
  /** short label for the overview stepper */
  short: string;
  title: string;
  /** who acts in this step */
  actor: Actor;
  summary: string;
  /** what the family prepares or receives */
  details: string[];
  /** steps a family may skip, with when */
  optional?: string;
  actions: JourneyAction[];
}

export const ACTOR_LABEL: Readonly<Record<Actor, string>> = {
  family: "Gia đình thực hiện",
  teacher: "Cô Minh Thư thực hiện",
};

export const JOURNEY_STEPS: readonly JourneyStep[] = [
  {
    id: "tu-van",
    short: "Tư vấn",
    title: "Đặt lịch tư vấn",
    actor: "family",
    summary: "Gia đình để lại thông tin, cô Minh Thư liên hệ lại để hỏi mục tiêu, độ tuổi và thời gian rảnh của con.",
    details: [
      "Cần: tên phụ huynh, số điện thoại hoặc Zalo, tuổi hoặc lớp của con",
      "Không mất phí, không cần tạo tài khoản",
    ],
    actions: [{ label: "Đăng ký tư vấn", href: "/admissions/consultation" }],
  },
  {
    id: "danh-gia",
    short: "Học thử / Kiểm tra",
    title: "Học thử hoặc kiểm tra đầu vào",
    actor: "family",
    summary: "Con học thử một buổi để làm quen cách dạy, hoặc làm bài kiểm tra ngắn để cô biết trình độ hiện tại.",
    details: [
      "Chọn một trong hai hoặc cả hai, tùy gia đình",
      "Có thể học thử hoặc kiểm tra trực tiếp tại lớp hoặc trực tuyến",
    ],
    optional: "Có thể bỏ qua nếu cô Minh Thư thấy đã đủ thông tin để xếp lớp",
    actions: [
      { label: "Đăng ký học thử", href: "/admissions/trial" },
      { label: "Đặt lịch kiểm tra", href: "/admissions/placement-test" },
    ],
  },
  {
    id: "ghi-danh",
    short: "Ghi danh",
    title: "Chọn lớp và gửi hồ sơ ghi danh",
    actor: "family",
    summary: "Gia đình chọn lớp đang tuyển phù hợp và gửi hồ sơ ghi danh để cô Minh Thư xem xét.",
    details: [
      "Xem lịch khai giảng và số chỗ còn lại trước khi chọn",
      "Gia đình đã biết lớp muốn học có thể bắt đầu từ bước này",
    ],
    actions: [
      { label: "Ghi danh ngay", href: "/admissions/enroll" },
      { label: "Xem lịch khai giảng", href: "/classes/schedule" },
    ],
  },
  {
    id: "duyet",
    short: "Cô duyệt",
    title: "Cô Minh Thư duyệt và xếp lớp",
    actor: "teacher",
    summary: "Cô xem hồ sơ, xác nhận lớp phù hợp với con và gửi cho gia đình thông báo xếp lớp kèm khoản học phí.",
    details: [
      "Nếu lớp chưa phù hợp, cô sẽ liên hệ để gợi ý lớp khác",
    ],
    actions: [],
  },
  {
    id: "hoc-phi",
    short: "Học phí",
    title: "Đóng học phí qua đường dẫn riêng",
    actor: "family",
    summary: "Gia đình nhận một đường dẫn thanh toán riêng, chỉ dành cho hồ sơ của con, và đóng học phí theo hướng dẫn trên đó.",
    details: [
      "Đường dẫn chỉ được gửi riêng cho gia đình, không đăng công khai",
      "Học phí từng chương trình có ở trang Học phí",
    ],
    actions: [{ label: "Xem học phí", href: "/tuition" }],
  },
  {
    id: "tai-khoan",
    short: "Nhận tài khoản",
    title: "Nhận tài khoản học tập",
    actor: "teacher",
    summary: "Sau khi học phí được xác nhận, cô Minh Thư cấp tài khoản cho học viên và phụ huynh. Gia đình mở đường dẫn kích hoạt và đặt mật khẩu.",
    details: [
      "Tài khoản chỉ được cấp sau khi ghi danh, không tự đăng ký trên trang này",
      "Đường dẫn kích hoạt dùng một lần và có hạn 72 giờ",
    ],
    actions: [],
  },
  {
    id: "buoi-dau",
    short: "Buổi học đầu",
    title: "Bắt đầu buổi học đầu tiên",
    actor: "family",
    summary: "Con vào lớp theo lịch đã xếp. Phụ huynh theo dõi lịch học, bài tập và tiến độ của con trên LMS.",
    details: [],
    actions: [],
  },
];

/** The two ways in: families who still need advice, and families who already picked a class. */
export const JOURNEY_ENTRIES = [
  {
    id: "chua-chon",
    title: "Chưa biết con hợp lớp nào?",
    text: "Bắt đầu từ bước tư vấn, cô Minh Thư sẽ gợi ý lộ trình.",
    startsAt: "tu-van",
  },
  {
    id: "da-chon",
    title: "Đã chọn được lớp?",
    text: "Đi thẳng tới bước ghi danh.",
    startsAt: "ghi-danh",
  },
] as const;
