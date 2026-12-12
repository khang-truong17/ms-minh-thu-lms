"use client";

import { ArrowRight, GraduationCap, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { ClassGallery } from "@/shared/components/marketing/ClassGallery";
import { PhotoCta } from "@/shared/components/marketing/PhotoCta";
import { PhotoStack } from "@/shared/components/marketing/PhotoStack";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState, Skeleton } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import {
  ACHIEVEMENTS_SEED,
  LANDING_CONTACT,
  PROGRAM_WORLDS,
  TEACHING_FORMATS,
  getConsentedAchievements,
  type AchievementItem,
  type LandingPageState,
} from "./landingData";
import { LandingHero } from "./LandingHero";
import { MascotClassroom } from "./LandingClassroom";
import { StorySection } from "./LandingStory";
import { CredentialsSection, FeedbackSection } from "./LandingTrust";
import { CREDENTIALS, FEEDBACK } from "./trustData";
import { UnitPathSection } from "./LandingUnitPath";
import { CheerCornerSection } from "./LandingCheerCorner";
import {
  LandingAdmissionSection,
  LandingMiniPlayground,
  PlatformPreviewCarousel,
  SkillTabsShowcase,
} from "./LandingInteractiveSections";
import { LandingPreloader } from "./LandingPreloader";
import { LandingRevealObserver } from "./LandingRevealObserver";
import styles from "./Landing.module.css";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

const THREE_TONES = ["pink", "mint", "sky"] as const;

const WORLD_PHOTOS: Record<string, { src: string; position?: string }> = {
  kids: { src: "/illustrations/photo/hero/play.webp", position: "78% 60%" },
  secondary: { src: "/illustrations/photo/grammar-notebook.webp" },
  ielts: { src: "/illustrations/photo/ielts-prep-desk.webp" },
};

function LandingFooter() {
  return (
    <footer id="ls-15" className={styles.footer} aria-labelledby="ls-15-title">
      <div className={styles.inner}>
        <div className={styles.footerGrid}>
          <div>
            <h2
              id="ls-15-title"
              style={{
                fontSize: "var(--text-xl-size)",
                marginBottom: "var(--space-2)",
                color: "var(--color-semantic-text-accent-mint)",
              }}
            >
              {LANDING_CONTACT.brandName}
            </h2>
            <p style={{ margin: 0, color: "var(--color-semantic-text-secondary)", maxWidth: "44ch" }}>
              <T>Không gian học Tiếng Anh ấm áp, minh bạch giữa giáo viên, học sinh và phụ huynh.</T>
            </p>
          </div>

          <div>
            <h3 style={{ fontSize: "var(--text-base-size)", margin: 0 }}><T>Liên kết nhanh</T></h3>
            <ul className={styles.footerList}>
              <li>
                <Link href="/" className={styles.footerLink}>
                  <T>Website chính (S02)</T>
                </Link>
              </li>
              <li>
                <Link href="/admissions" className={styles.footerLink}>
                  <T>Tuyển sinh & Học thử</T>
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className={styles.footerLink}>
                  <T>Đăng nhập cổng học tập</T>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: "var(--text-base-size)", margin: 0 }}><T>Liên hệ & Pháp lý</T></h3>
            <p style={{ margin: "var(--space-2) 0 0", fontSize: "var(--text-sm-size)", color: "var(--color-semantic-text-secondary)" }}>
              <T>{LANDING_CONTACT.note}</T>
            </p>
            <ul className={styles.footerList}>
              <li>
                <Link href={LANDING_CONTACT.contactHref} className={styles.footerLink}>
                  <T>Trang liên hệ</T>
                </Link>
              </li>
              <li>
                <Link href={LANDING_CONTACT.privacyHref} className={styles.footerLink}>
                  <T>Chính sách quyền riêng tư</T>
                </Link>
              </li>
              <li>
                <Link href={LANDING_CONTACT.termsHref} className={styles.footerLink}>
                  <T>Điều khoản sử dụng</T>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function LandingView({
  state = "default",
  achievements = ACHIEVEMENTS_SEED,
  today = null,
}: {
  state?: LandingPageState;
  achievements?: readonly AchievementItem[];
  /** YYYY-MM-DD (Vietnam) used to pick holiday/event hero slides; null shows evergreen slides only */
  today?: string | null;
}) {
  const t = useT();
  const consentedAchievements = state === "empty" ? [] : getConsentedAchievements(achievements);

  if (state === "loading") {
    return (
      <div className={styles.page}>
        <LandingHero />
        <div className={styles.inner}>
          <div className={styles.skeletonStack} aria-label={t("Đang tải nội dung Landing")}>
            <Skeleton height={36} width="55%" label={t("Đang tải tiêu đề phần")} />
            <Skeleton height={160} radius="xl" />
            <Skeleton height={220} radius="xl" />
          </div>
        </div>
        <LandingFooter />
      </div>
    );
  }

  if (state === "forbidden") {
    return (
      <div className={styles.page}>
        <LandingHero />
        <div className={styles.inner} style={{ paddingTop: "var(--space-8)", paddingBottom: "var(--space-12)" }}>
          <StatusBanner kind="warning">
            <T>Bạn không có quyền xem bản xem trước nội bộ (Draft Mode). Trang công khai vẫn sẵn sàng tại Website chính.</T>
          </StatusBanner>
          <div style={{ marginTop: "var(--space-4)", display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
            <ButtonLink href="/" variant="primary">
              <T>Về Website chính</T>
            </ButtonLink>
            <ButtonLink href="/auth/login" variant="secondary">
              <T>Đăng nhập tài khoản</T>
            </ButtonLink>
          </div>
        </div>
        <LandingFooter />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* LS-01 Preloader */}
      <LandingPreloader visible={state === "default"} />

      <LandingRevealObserver>
        {/* LS-02 Immersive Hero */}
        <LandingHero today={today} />

        {state === "error" ? (
          <div className={styles.inner} style={{ paddingTop: "var(--space-6)" }}>
            <StatusBanner kind="error">
              <T>Không thể tải dữ liệu lớp học động lúc này. Nội dung tĩnh vẫn hiển thị đầy đủ — bạn có thể</T>{" "}
              <Link href="/welcome"><T>tải lại trang</T></Link>.
            </StatusBanner>
          </div>
        ) : null}

        {state === "empty" ? (
          <div className={styles.inner} style={{ paddingTop: "var(--space-6)" }}>
            <EmptyState
              mascot="mimi"
              title={t("Đang ở chế độ dữ liệu trống (Empty State)")}
              message={t("Các mục thành tích (LS-11) tự động ẩn khi chưa có bản ghi đồng ý công bố.")}
              actionLabel={t("Xem bản đầy đủ")}
              actionHref="/welcome"
            />
          </div>
        ) : null}

        {/* LS-03 story: entrance banner + three pillars + LS-18 numbers, told as one story */}
        <StorySection />

        {/* LS-04 Meet Ms. Minh Thu: credentials as stated by cô Thư on her 2026-12-10 posters; scans pending (D-31) */}
        <section id="ls-04" className={styles.sectionMint} aria-labelledby="ls-04-title">
          <div className={styles.inner}>
            <div className={styles.teacherGrid} data-reveal="true">
              <div className={styles.teacherPortrait}>
                <MascotFigure
                  name="mimi"
                  size={120}
                  label={t("Khung giới thiệu cô Minh Thư đang chờ cập nhật ảnh chính thức")}
                />
                <span className={styles.draftBadge}><T>Ảnh chân dung chính thức đang chờ cập nhật</T></span>
              </div>

              <div>
                <h2 id="ls-04-title" className={styles.sectionTitle}>
                  <T>Gặp gỡ cô Minh Thư</T>
                </h2>
                <p className={styles.sectionSubtitle}>
                  <T>Truyền cảm hứng học tập – Đào tạo bài bản – Tiến bộ mỗi ngày. Cô Minh Thư trực tiếp giảng dạy lớp nhóm nhỏ, bám sát chương trình sách giáo khoa và mở rộng kỹ năng cần thiết.</T>
                </p>
                <ul className={styles.teacherMeta}>
                  <li><T>Phương pháp: Giải thích cặn kẽ, sửa lỗi nhẹ nhàng, khuyến khích phản xạ tự nhiên.</T></li>
                  <li><T>Kết nối gia đình: Cập nhật tiến độ học tập định kỳ qua Parent Mode.</T></li>
                  <li><T>IELTS 7.0 · Chứng chỉ TESOL · 4 năm kinh nghiệm giảng dạy.</T></li>
                  <li><T>Học trực tiếp tại Xã An Phước, Đồng Nai; có lớp Online và kèm 1–1.</T></li>
                </ul>
                <ButtonLink href="/about" variant="secondary">
                  <T>Xem thêm về cô Minh Thư</T>
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        {/* LS-16 Credentials (D-31: verified only) */}
        <CredentialsSection items={CREDENTIALS} />

        {/* LS-05 Character Universe */}
        <MascotClassroom />

        {/* LS-21 Class photo gallery (D-49: real photos only with consent) */}
        <section id="ls-21" className={styles.sectionSubtle} aria-labelledby="ls-21-title">
          <div className={styles.inner}>
            <ClassGallery headingId="ls-21-title" />
          </div>
        </section>

        {/* LS-06 Three Learning Worlds: sticky intro + stacking photo cards (Edefy layout) */}
        <section id="ls-06" className={styles.sectionSubtle} aria-labelledby="ls-06-title">
          <div className={styles.inner}>
            <PhotoStack
              intro={
                <div className={styles.sectionHeader}>
                  <h2 id="ls-06-title" className={styles.sectionTitle}>
                    <T>3 Thế giới học tập theo từng lứa tuổi</T>
                  </h2>
                  <p className={styles.sectionSubtitle}>
                    <T>Mỗi chương trình có nhịp độ, tài liệu và mục tiêu riêng phù hợp với học sinh.</T>
                  </p>
                </div>
              }
              items={PROGRAM_WORLDS.map((world) => ({
                id: world.id,
                photo: WORLD_PHOTOS[world.id] ?? WORLD_PHOTOS.kids,
                eyebrow: world.ageRange,
                title: world.title,
                summary: world.summary,
                href: world.href,
                ctaLabel: world.ctaLabel,
              }))}
            />
          </div>
        </section>

        {/* LS-07 Four-Skill Adventure */}
        <SkillTabsShowcase />

        {/* LS-08 Interactive Playground */}
        <LandingMiniPlayground />

        {/* LS-09 Learning Adventure Map */}
        <UnitPathSection />

        {/* LS-19 Cheer corner + weekly star board (T-023 effects, D-44) */}
        <CheerCornerSection />


        {/* LS-10 Teaching Formats */}
        <section id="ls-10" className={styles.sectionMint} aria-labelledby="ls-10-title">
          <div className={styles.inner}>
            <div className={styles.sectionHeader}>
              <h2 id="ls-10-title" className={styles.sectionTitle}>
                <T>Hình thức lớp học linh hoạt</T>
              </h2>
              <p className={styles.sectionSubtitle}>
                <T>Tổ chức lớp 1–1 và nhóm nhỏ 10–15 học sinh (trạng thái chi tiết theo xác nhận D-06).</T>
              </p>
            </div>

            <div className={styles.threeColGrid}>
              {TEACHING_FORMATS.map((fmt, idx) => (
                <Card
                  key={fmt.id}
                  tone={THREE_TONES[idx % 3]}
                  data-format-card="true"
                  className={`${styles.worldCard} ${styles.formatCard}`}
                >
                  <div>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-2)", fontWeight: 700, color: "var(--color-semantic-text-brand-strong)", fontSize: "var(--text-sm-size)" }}>
                      {fmt.id === "one-on-one" ? (
                        <GraduationCap size={18} aria-hidden="true" />
                      ) : (
                        <Users size={18} aria-hidden="true" />
                      )}
                      <T>{fmt.groupSize}</T>
                    </span>
                    <h3 style={{ margin: "var(--space-2) 0", fontSize: "var(--text-xl-size)" }}><T>{fmt.title}</T></h3>
                    <p style={{ margin: 0, color: "var(--color-semantic-text-secondary)" }}><T>{fmt.summary}</T></p>
                  </div>
                  <Link href={fmt.href} className={styles.worldLink}>
                    <span><T>{fmt.ctaLabel}</T></span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* LS-11 Student Achievements (BR-PRO-005: hidden entirely when no consented items exist) */}
        {consentedAchievements.length > 0 ? (
          <section id="ls-11" className={styles.sectionSky} aria-labelledby="ls-11-title">
            <div className={styles.inner}>
              <div className={styles.sectionHeader}>
                <h2 id="ls-11-title" className={styles.sectionTitle}>
                  <T>Ghi nhận tiến bộ của học sinh</T>
                </h2>
                <p className={styles.sectionSubtitle}>
                  <T>Chỉ hiển thị các chia sẻ đã có sự đồng ý công bố của phụ huynh và học sinh.</T>
                </p>
              </div>
              <div className={styles.threeColGrid}>
                {consentedAchievements.map((item, idx) => (
                  <Card key={item.id} tone={THREE_TONES[idx % 3]} data-achievement-card="true">
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-1)", fontSize: "var(--text-xs-size)", fontWeight: 700 }}>
                      <ShieldCheck size={14} aria-hidden="true" />
                      <T>Đã có đồng ý công bố</T>
                    </span>
                    <h3 style={{ margin: "var(--space-2) 0 var(--space-1)" }}><T>{item.studentLabel}</T></h3>
                    <p style={{ margin: 0, color: "var(--color-semantic-text-secondary)" }}>
                      <T>{item.program}</T> · <T>{item.summary}</T>
                    </p>
                  </Card>
                ))}
              </div>
              <div style={{ marginTop: "var(--space-5)" }}>
                <ButtonLink href="/achievements" variant="secondary">
                  <T>Xem thêm thành tích</T>
                </ButtonLink>
              </div>
            </div>
          </section>
        ) : null}

        {/* LS-17 Student & parent feedback photos (ADR-005, BR-PRO-005: consent only) */}
        <FeedbackSection items={FEEDBACK} />

        {/* LS-12 Platform Preview */}
        <PlatformPreviewCarousel />

        {/* LS-13 Enrollment CTA */}
        <LandingAdmissionSection />

        {/* LS-14 Enter Main Website */}
        <section id="ls-14" className={styles.section} aria-labelledby="ls-14-title">
          <div className={styles.inner}>
            <PhotoCta photo="/illustrations/photo/hero/consult.webp">
              <h2 id="ls-14-title" className={styles.sectionTitle}>
                <T>Muốn xem đầy đủ lịch khai giảng, học phí và thông tin tuyển sinh?</T>
              </h2>
              <p className={styles.sectionSubtitle}>
                <T>Chuyển sang Website chính thức của lớp học cô Minh Thư bất cứ lúc nào.</T>
              </p>
              <ButtonLink href="/" variant="primary">
                <T>Vào Website chính</T>
              </ButtonLink>
            </PhotoCta>
          </div>
        </section>
      </LandingRevealObserver>

      {/* LS-15 Creative Footer (always rendered) */}
      <LandingFooter />
    </div>
  );
}
