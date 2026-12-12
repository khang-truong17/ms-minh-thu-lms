import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/shared/i18n/T";
import styles from "@/sites/homepage/Homepage.module.css";
import { LegalPage } from "@/sites/homepage/legal/LegalPage";

export const metadata: Metadata = {
  title: "Điều khoản sử dụng",
  description: "Điều khoản sử dụng cổng thông tin và nền tảng học tập cô Minh Thư.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Pháp lý"
      title="Điều khoản sử dụng nền tảng"
      updatedLabel="Cập nhật mẫu: 01/12/2026"
      summaryItems={[
        "Trang công khai giới thiệu chương trình và nhận yêu cầu; tài khoản LMS cấp sau khi duyệt",
        "Học viên và phụ huynh giữ bí mật đăng nhập và không chia sẻ tài liệu nội bộ",
        "Mọi thắc mắc về điều khoản gửi qua trang Liên hệ",
      ]}
      sections={[
        {
          id: "pham-vi",
          title: "1. Phạm vi sử dụng",
          body: (
            <p style={{ margin: 0 }}>
              <T>
                Cổng thông tin này cung cấp thông tin chương trình học, lịch khai giảng và tiếp nhận yêu cầu tuyển sinh cho lớp tiếng Anh của cô Minh Thư. Tài khoản học tập LMS chỉ được cấp sau khi hồ sơ được duyệt.
              </T>
            </p>
          ),
        },
        {
          id: "bao-mat",
          title: "2. Trách nhiệm bảo mật tài khoản",
          body: (
            <p style={{ margin: 0 }}>
              <T>
                Học viên và phụ huynh giữ bí mật thông tin đăng nhập được cấp, không chia sẻ bài học hoặc tài liệu nội bộ ra bên ngoài khi chưa có sự đồng ý của giáo viên.
              </T>
            </p>
          ),
        },
        {
          id: "lien-he",
          title: "3. Liên hệ hỗ trợ",
          body: (
            <p style={{ margin: 0 }}>
              <T>Mọi thắc mắc về điều khoản hoặc quyền riêng tư vui lòng gửi qua</T>{" "}
              <Link href="/contact" className={styles.strongLink}>
                <T>trang Liên hệ</T>
              </Link>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
