import Link from "next/link";
import { CONTACT_INFO } from "./mock";
import styles from "./Homepage.module.css";
import { T } from "@/shared/i18n/T";

export function HomepageFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div>
          <p
            className={styles.brand}
            style={{ marginBottom: "var(--space-2)", color: "var(--color-semantic-text-accent-mint)" }}
          >
            MS. MINH THƯ
          </p>
          <p style={{ margin: "0 0 var(--space-2)", fontSize: "var(--text-sm-size)" }}>
            <em>Little Steps, Big Dreams</em> <T>— Lớp học tiếng Anh Thiếu nhi, THCS và IELTS của cô Minh Thư.</T>
          </p>
          <p style={{ margin: 0, fontSize: "var(--text-sm-size)" }}>
            <T>Không hỗ trợ tự đăng ký tài khoản LMS trực tiếp; mọi hồ sơ tuyển sinh được cô Thư duyệt trước khi cấp tài khoản.</T>
          </p>
        </div>

        <div>
          <h2 className={styles.footerColTitle}><T>Chương trình & Lớp học</T></h2>
          <ul className={styles.footerList}>
            <li>
              <Link href="/programs" className={styles.footerLink}>
                <T>Chương trình học</T>
              </Link>
            </li>
            <li>
              <Link href="/classes" className={styles.footerLink}>
                <T>Hình thức lớp học</T>
              </Link>
            </li>
            <li>
              <Link href="/classes/schedule" className={styles.footerLink}>
                <T>Lịch khai giảng</T>
              </Link>
            </li>
            <li>
              <Link href="/tuition" className={styles.footerLink}>
                <T>Học phí tham khảo</T>
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={styles.footerColTitle}><T>Tuyển sinh & Hỗ trợ</T></h2>
          <ul className={styles.footerList}>
            <li>
              <Link href="/admissions" className={styles.footerLink}>
                <T>Cổng tuyển sinh</T>
              </Link>
            </li>
            <li>
              <Link href="/preview" className={styles.footerLink}>
                <T>Học thử mẫu (Preview)</T>
              </Link>
            </li>
            <li>
              <Link href="/faq" className={styles.footerLink}>
                <T>Câu hỏi thường gặp</T>
              </Link>
            </li>
            <li>
              <Link href="/blog" className={styles.footerLink}>
                <T>Bài viết & Chia sẻ</T>
              </Link>
            </li>
            <li>
              <Link href="/achievements" className={styles.footerLink}>
                <T>Thành tích học viên</T>
              </Link>
            </li>
            <li>
              <Link href="/gallery" className={styles.footerLink}>
                <T>Hình ảnh lớp học</T>
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={styles.footerColTitle}><T>Liên hệ & Pháp lý</T></h2>
          <ul className={styles.footerList}>
            <li>
              <a href={CONTACT_INFO.phoneHref} className={styles.footerLink}>
                <T>ĐT:</T> <T>{CONTACT_INFO.phoneDisplay}</T>
              </a>
            </li>
            <li>
              <a
                href={CONTACT_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerLink}
              >
                <T>Zalo tư vấn</T>
              </a>
            </li>
            <li>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerLink}
              >
                <T>Facebook lớp học</T>
              </a>
            </li>
            <li>
              <Link href="/contact" className={styles.footerLink}>
                <T>Gửi tin nhắn liên hệ</T>
              </Link>
            </li>
            <li>
              <Link href="/legal/privacy" className={styles.footerLink}>
                <T>Chính sách bảo vệ dữ liệu</T>
              </Link>
            </li>
            <li>
              <Link href="/legal/terms" className={styles.footerLink}>
                <T>Điều khoản sử dụng</T>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <span><T>© 2026 Lớp tiếng Anh cô Minh Thư. Dữ liệu giao diện mẫu đang chờ hoàn thiện nội dung xác minh.</T></span>
        <span>
          <Link href="/welcome" prefetch={false} className={styles.footerLink}>
            <T>Khám phá trang kể chuyện (/welcome)</T>
          </Link>
        </span>
      </div>
    </footer>
  );
}
