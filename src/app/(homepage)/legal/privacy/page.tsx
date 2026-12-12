import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/shared/i18n/T";
import styles from "@/sites/homepage/Homepage.module.css";
import { LegalPage } from "@/sites/homepage/legal/LegalPage";

export const metadata: Metadata = {
  title: "Chính sách bảo vệ dữ liệu",
  description: "Chính sách bảo vệ dữ liệu cá nhân và trẻ em theo Luật 91/2025.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Pháp lý"
      title="Chính sách bảo vệ dữ liệu cá nhân & trẻ em"
      updatedLabel="Cập nhật mẫu: 01/12/2026"
      summaryItems={[
        "Thông tin dùng để tư vấn, xếp lớp và thông báo tiến độ học",
        "Trẻ dưới 16 tuổi cần phụ huynh đồng ý trước khi đăng ký hoặc đăng ảnh",
        "Phụ huynh có thể xem, sửa hoặc rút lại đồng ý bất cứ lúc nào",
      ]}
      sections={[
        {
          id: "muc-dich",
          title: "1. Mục đích thu thập và xử lý dữ liệu",
          body: (
            <p style={{ margin: 0 }}>
              <T>
                Thông tin phụ huynh và học viên gửi qua biểu mẫu tuyển sinh chỉ được dùng để tư vấn lộ trình, sắp xếp buổi học thử, kiểm tra đầu vào, quản lý lớp học và thông báo tiến độ học tập.
              </T>
            </p>
          ),
        },
        {
          id: "tre-em",
          title: "2. Bảo vệ dữ liệu trẻ em & Sự đồng ý công bố",
          body: (
            <p style={{ margin: 0 }}>
              <T>
                Đối với học viên dưới 16 tuổi, mọi hoạt động đăng ký và công bố hình ảnh/thành tích đều yêu cầu sự đồng ý rõ ràng của phụ huynh hoặc người giám hộ hợp pháp.
              </T>{" "}
              <T>Hệ thống không công khai dữ liệu cá nhân học sinh trên các trang công cộng.</T>
            </p>
          ),
        },
        {
          id: "rut-dong-y",
          title: "3. Lưu trữ & Quyền rút lại đồng ý",
          body: (
            <p style={{ margin: 0 }}>
              <T>
                Phụ huynh có quyền yêu cầu xem, chỉnh sửa hoặc rút lại sự đồng ý xử lý/công bố dữ liệu bất kỳ lúc nào thông qua
              </T>{" "}
              <Link href="/contact" className={styles.strongLink}>
                <T>trang Liên hệ</T>
              </Link>{" "}
              <T>của lớp học cô Minh Thư.</T>
            </p>
          ),
        },
      ]}
    />
  );
}
