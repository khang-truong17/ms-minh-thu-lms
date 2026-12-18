import {
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { MascotFigure } from "@/shared/components/brand";
import { ButtonLink } from "@/shared/components/ui/Button";
import { T } from "@/shared/i18n/T";
import { CONTACT_INFO } from "./mock";
import styles from "./Homepage.module.css";

export function HomepageFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        <div className={styles.footerBrandGroup}>
          <span className={styles.footerBrandMark} aria-hidden="true">
            <BookOpen size={20} strokeWidth={2} />
          </span>
          <div>
            <p className={styles.footerBrandTitle}>MS. MINH THƯ</p>
            <p className={styles.footerBrandSub}>
              <em>Little Steps, Big Dreams</em>{" "}
              <T>— Lớp học tiếng Anh Thiếu nhi, THCS và IELTS của cô Minh Thư.</T>
            </p>
          </div>
        </div>

        <div className={styles.footerTopActions}>
          <ButtonLink href="/admissions/consultation" variant="primary">
            <CalendarCheck size={16} strokeWidth={2} aria-hidden="true" />
            <T>Đặt lịch tư vấn</T>
          </ButtonLink>
          <a
            href={CONTACT_INFO.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footerQuickLink}
          >
            <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
            <T>Zalo tư vấn</T>
          </a>
        </div>
      </div>

      <div className={styles.footerGrid}>
        <div className={styles.footerInfoCard}>
          <div className={styles.footerInfoHeader}>
            <MascotFigure name="mimi" pose="welcome" size={44} className={styles.footerMascot} />
            <div>
              <h2 className={styles.footerInfoHeading}>
                <T>Thông tin lớp học</T>
              </h2>
              <p className={styles.footerInfoTeacher}>
                <T>{CONTACT_INFO.teacherName}</T>
              </p>
            </div>
          </div>

          <ul className={styles.footerMetaList}>
            <li className={styles.footerMetaItem}>
              <MapPin size={15} strokeWidth={2} className={styles.footerMetaIcon} aria-hidden="true" />
              <span><T>{CONTACT_INFO.address}</T></span>
            </li>
            <li className={styles.footerMetaItem}>
              <Clock size={15} strokeWidth={2} className={styles.footerMetaIcon} aria-hidden="true" />
              <span><T>{CONTACT_INFO.workingHours}</T></span>
            </li>
          </ul>

          <div className={styles.footerTrustNote}>
            <ShieldCheck size={16} strokeWidth={2} className={styles.footerTrustIcon} aria-hidden="true" />
            <p>
              <T>Không hỗ trợ tự đăng ký tài khoản LMS trực tiếp; mọi hồ sơ tuyển sinh được cô Thư duyệt trước khi cấp tài khoản.</T>
            </p>
          </div>
        </div>

        <nav aria-labelledby="footer-col-programs">
          <h2 id="footer-col-programs" className={styles.footerColTitle}>
            <span className={styles.footerColIcon} aria-hidden="true">
              <BookOpen size={14} strokeWidth={2.2} />
            </span>
            <T>Chương trình & Lớp học</T>
          </h2>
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
        </nav>

        <nav aria-labelledby="footer-col-admissions">
          <h2 id="footer-col-admissions" className={styles.footerColTitle}>
            <span className={styles.footerColIcon} aria-hidden="true">
              <Compass size={14} strokeWidth={2.2} />
            </span>
            <T>Tuyển sinh & Hỗ trợ</T>
          </h2>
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
        </nav>

        <nav aria-labelledby="footer-col-contact">
          <h2 id="footer-col-contact" className={styles.footerColTitle}>
            <span className={styles.footerColIcon} aria-hidden="true">
              <Phone size={14} strokeWidth={2.2} />
            </span>
            <T>Liên hệ & Pháp lý</T>
          </h2>
          <ul className={styles.footerList}>
            <li>
              <a href={CONTACT_INFO.phoneHref} className={styles.footerLink}>
                <T>ĐT:</T> {CONTACT_INFO.phoneDisplay}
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
        </nav>
      </div>

      <div className={styles.footerBottom}>
        <span className={styles.footerCopyright}>
          <T>© 2026 Lớp tiếng Anh cô Minh Thư. Dữ liệu giao diện mẫu đang chờ hoàn thiện nội dung xác minh.</T>
        </span>
        <Link href="/welcome" prefetch={false} className={styles.footerStoryPill}>
          <Sparkles size={14} strokeWidth={2} aria-hidden="true" />
          <T>Khám phá trang kể chuyện</T>
          <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    </footer>
  );
}
