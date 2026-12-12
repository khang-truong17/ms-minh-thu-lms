"use client";

import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Mic,
  PenTool,
  RotateCcw,
} from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { AdmissionWizard } from "@/shared/components/admissions/AdmissionWizard";
import {
  ADVENTURE_STAGES,
  MASCOTS,
  PLATFORM_PREVIEWS,
  PLAYGROUND_QUESTIONS,
  SKILL_TABS,
  UPCOMING_CLASSES,
  checkPlaygroundAnswer,
  type MascotId,
} from "./landingData";
import styles from "./Landing.module.css";
import { ContactChannels } from "../homepage/ContactChannels";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

const SKILL_ICON = {
  listening: Headphones,
  speaking: Mic,
  reading: BookOpen,
  writing: PenTool,
} as const;

/** LS-05 Character Universe (6 DRAFT mascots, INT-03, MOT-05) */
export function MascotShowcaseGrid() {
  const t = useT();
  const [selectedId, setSelectedId] = useState<MascotId>("mimi");
  const activeMascot = MASCOTS.find((m) => m.id === selectedId) ?? MASCOTS[0];

  return (
    <section id="ls-05" className={styles.sectionSky} aria-labelledby="ls-05-title">
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <h2 id="ls-05-title" className={styles.sectionTitle}>
            <T>Vũ trụ nhân vật đồng hành (DRAFT)</T>
          </h2>
          <p className={styles.sectionSubtitle}>
            <T>6 người bạn đồng hành gắn với từng kỹ năng học tập. Toàn bộ hình ảnh hiện là bản nháp nội bộ chờ duyệt D-18.</T>
          </p>
        </div>

        <div className={styles.mascotGrid}>
          {MASCOTS.map((mascot) => {
            const isExpanded = mascot.id === selectedId;
            return (
              <button
                key={mascot.id}
                type="button"
                data-mascot-card="true"
                className={styles.mascotCard}
                aria-expanded={isExpanded}
                aria-controls="mascot-detail-panel"
                onClick={() => setSelectedId(mascot.id)}
              >
                <MascotFigure name={mascot.id} size={84} label={mascot.alt} />
                <span className={styles.mascotName}><T>{mascot.name}</T></span>
                <span className={styles.mascotRole}><T>{mascot.role}</T></span>
                <span className={styles.draftBadge}>DRAFT</span>
              </button>
            );
          })}
        </div>

        <div id="mascot-detail-panel" className={styles.mascotDetailPanel} role="region" aria-live="polite">
          <MascotFigure name={activeMascot.id} size={72} label={t(activeMascot.alt)} />
          <div>
            <h3 style={{ margin: "0 0 var(--space-1)" }}>
              <T>{activeMascot.name}</T> · <T>{activeMascot.species}</T> (<T>{activeMascot.skillFocus}</T>)
            </h3>
            <p style={{ margin: 0, color: "var(--color-semantic-text-secondary)", maxWidth: "60ch" }}>
              <T>{activeMascot.description}</T>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** LS-07 Four-Skill Adventure (INT-05, MOT-07, ARIA tablist/tabpanel) */
export function SkillTabsShowcase() {
  const t = useT();
  const items: TabItem[] = SKILL_TABS.map((skill) => {
    const Icon = SKILL_ICON[skill.id];
    return {
      value: skill.id,
      label: (
        <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-2)" }}>
          <Icon size={18} aria-hidden="true" />
          <span><T>{skill.label}</T></span>
        </span>
      ),
      content: (
        <Card tone="white">
          <div className={styles.skillPanel}>
            <MascotFigure
              name={skill.mascotId}
              size={104}
              label={t("{name} bản nháp (DRAFT) phụ trách {skill}", { name: skill.mascotName, skill: t(skill.label) })}
            />
            <div>
              <h3 style={{ margin: "0 0 var(--space-2)" }}>
                <T>{skill.mascotName}</T> · <T>{skill.headline}</T>
              </h3>
              <ul className={styles.skillPoints}>
                <li>
                  <strong><T>Trên lớp:</T></strong> <T>{skill.classroomPractice}</T>
                </li>
                <li>
                  <strong><T>Tại nhà:</T></strong> <T>{skill.homePractice}</T>
                </li>
              </ul>
            </div>
          </div>
        </Card>
      ),
    };
  });

  return (
    <section id="ls-07" className={styles.sectionMint} aria-labelledby="ls-07-title">
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <h2 id="ls-07-title" className={styles.sectionTitle}>
            <T>Hành trình rèn luyện 4 kỹ năng</T>
          </h2>
          <p className={styles.sectionSubtitle}>
            <T>Chọn từng kỹ năng bằng chuột hoặc phím mũi tên để xem cách kết hợp giữa lớp học và tự luyện tại nhà.</T>
          </p>
        </div>

        <Tabs items={items} defaultValue="listening" ariaLabel={t("4 kỹ năng tiếng Anh")} />
      </div>
    </section>
  );
}

/** LS-08 Interactive Playground (INT-06, MOT-08, 100% keyboard, mock data only) */
export function LandingMiniPlayground() {
  const t = useT();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const question = PLAYGROUND_QUESTIONS[questionIndex] ?? PLAYGROUND_QUESTIONS[0];
  const isCorrect = selectedOption !== null ? checkPlaygroundAnswer(question, selectedOption) : null;

  function handleReset() {
    setSelectedOption(null);
  }

  function handleNext() {
    setSelectedOption(null);
    setQuestionIndex((prev) => (prev + 1) % PLAYGROUND_QUESTIONS.length);
  }

  return (
    <section id="ls-08" className={styles.section} aria-labelledby="ls-08-title">
      <div className={styles.inner}>
        <div className={styles.playgroundBox}>
          <div className={styles.playgroundHeader}>
            <div>
              <h2 id="ls-08-title" className={styles.sectionTitle}>
                <T>Thử ngay một câu hỏi mẫu cùng Coco</T>
              </h2>
              <p className={styles.sectionSubtitle}>
                <T>Trải nghiệm tương tác nhẹ nhàng bằng bàn phím hoặc chạm — không lưu dữ liệu cá nhân.</T>
              </p>
            </div>
            <SampleDataBadge />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", flexWrap: "wrap" }}>
            <MascotFigure
              name={isCorrect ? "mimi" : "coco"}
              size={72}
              label={t("Coco và Mimi đồng hành trong câu hỏi mẫu")}
            />
            <div>
              <p style={{ margin: "0 0 var(--space-1)", fontWeight: 700, fontSize: "var(--text-lg-size)" }}>
                <T>Câu</T> {questionIndex + 1}/{PLAYGROUND_QUESTIONS.length}: <T>{question.prompt}</T>
              </p>
              <p style={{ margin: 0, color: "var(--color-semantic-text-secondary)", fontSize: "var(--text-sm-size)" }}>
                <T>{question.hint}</T>
              </p>
            </div>
          </div>

          <div className={styles.playgroundOptions} role="group" aria-label={t("Các lựa chọn trả lời")}>
            {question.options.map((opt) => {
              const isPicked = selectedOption === opt.id;
              const optionCorrect = isPicked && opt.id === question.correctOptionId;
              const optionWrong = isPicked && opt.id !== question.correctOptionId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isPicked}
                  className={`${styles.playgroundOption} ${
                    optionCorrect ? styles.playgroundOptionCorrect : ""
                  } ${optionWrong ? styles.playgroundOptionWrong : ""}`}
                  onClick={() => setSelectedOption(opt.id)}
                >
                  <span style={{ fontWeight: 700 }}><T>{opt.label}</T></span>
                  <span style={{ fontSize: "var(--text-sm-size)", color: "var(--color-semantic-text-secondary)" }}>
                    <T>{opt.detail}</T>
                  </span>
                </button>
              );
            })}
          </div>

          {selectedOption !== null ? (
            <div style={{ display: "grid", gap: "var(--space-3)" }}>
              <StatusBanner kind={isCorrect ? "success" : "warning"}>
                {t(isCorrect ? question.correctFeedback : question.retryFeedback)}
              </StatusBanner>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)" }}>
                <Button variant="secondary" onClick={handleReset}>
                  <RotateCcw size={16} aria-hidden="true" />
                  <span><T>Thử lại</T></span>
                </Button>
                <Button variant="primary" onClick={handleNext}>
                  <span><T>Câu mẫu tiếp theo</T></span>
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** LS-09 Learning Adventure Map (INT-07, MOT-09, Escape closes detail) */
export function AdventureMapPreview() {
  const [activeStep, setActiveStep] = useState<number | null>(1);
  const currentStage = ADVENTURE_STAGES.find((s) => s.step === activeStep) ?? null;

  function onStageKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === "Escape") {
      setActiveStep(null);
    }
  }

  return (
    <section id="ls-09" className={styles.sectionSubtle} aria-labelledby="ls-09-title" onKeyDown={onStageKeyDown}>
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <h2 id="ls-09-title" className={styles.sectionTitle}>
            <T>Bản đồ lộ trình học theo Unit</T>
          </h2>
          <p className={styles.sectionSubtitle}>
            <T>Mỗi Unit đi qua 4 chặng rõ ràng, nhận sao khích lệ theo nỗ lực và không phạt streak khi nghỉ ốm.</T>
          </p>
        </div>

        <div className={styles.mapWrapper}>
          <svg className={styles.mapSvg} viewBox="0 0 900 64" aria-hidden="true" preserveAspectRatio="none">
            <path
              data-map-path="true"
              className={styles.mapPath}
              d="M 40 44 Q 220 8, 450 36 T 860 22"
            />
          </svg>

          <ol className={styles.stageList}>
            {ADVENTURE_STAGES.map((stage) => {
              const isOpen = activeStep === stage.step;
              return (
                <li key={stage.step} data-stage-card="true">
                  <button
                    type="button"
                    className={styles.stageBtn}
                    aria-expanded={isOpen}
                    aria-controls="adventure-stage-detail"
                    onClick={() => setActiveStep(isOpen ? null : stage.step)}
                  >
                    <span className={styles.stageStepBadge}>{stage.step}</span>
                    <span style={{ fontWeight: 700, fontSize: "var(--text-lg-size)" }}><T>{stage.title}</T></span>
                    <span style={{ fontSize: "var(--text-sm-size)", color: "var(--color-semantic-text-secondary)" }}>
                      <T>{stage.shortLabel}</T>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {currentStage ? (
            <div id="adventure-stage-detail" className={styles.mascotDetailPanel} role="region" aria-live="polite">
              <div>
                <h3 style={{ margin: "0 0 var(--space-1)" }}>
                  <T>Chặng</T> {currentStage.step}: <T>{currentStage.title}</T>
                </h3>
                <p style={{ margin: "0 0 var(--space-2)", color: "var(--color-semantic-text-secondary)" }}>
                  <T>{currentStage.description}</T>
                </p>
                <p style={{ margin: 0, fontWeight: 600, color: "var(--color-semantic-text-brand-strong)" }}>
                  <CheckCircle2 size={16} aria-hidden="true" style={{ verticalAlign: "text-bottom" }} />{" "}
                  <T>{currentStage.rewardNote}</T>
                </p>
              </div>
              <div style={{ marginLeft: "auto", alignSelf: "flex-start" }}>
                <Button variant="ghost" onClick={() => setActiveStep(null)}>
                  <T>Đóng (Esc)</T>
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** LS-12 Platform Preview (INT-08, labeled mock data) */
export function PlatformPreviewCarousel() {
  const t = useT();
  const [slideIndex, setSlideIndex] = useState(0);
  const current = PLATFORM_PREVIEWS[slideIndex] ?? PLATFORM_PREVIEWS[0];

  function prevSlide() {
    setSlideIndex((prev) => (prev - 1 + PLATFORM_PREVIEWS.length) % PLATFORM_PREVIEWS.length);
  }

  function nextSlide() {
    setSlideIndex((prev) => (prev + 1) % PLATFORM_PREVIEWS.length);
  }

  return (
    <section id="ls-12" className={styles.sectionSubtle} aria-labelledby="ls-12-title">
      <div className={styles.inner}>
        <div className={styles.previewHeader}>
          <div>
            <h2 id="ls-12-title" className={styles.sectionTitle}>
              <T>Xem trước không gian học tập</T>
            </h2>
            <p className={styles.sectionSubtitle}>
              <T>Chuyển giữa 3 góc nhìn Student Mode, Parent Mode và Teacher Studio.</T>
            </p>
          </div>
          <span className={styles.draftBadge}><T>Hình minh họa (dữ liệu giả)</T></span>
        </div>

        <div className={styles.previewTabs} role="tablist" aria-label={t("Chế độ xem trước nền tảng")}>
          {PLATFORM_PREVIEWS.map((slide, idx) => {
            const selected = idx === slideIndex;
            return (
              <Button
                key={slide.id}
                role="tab"
                aria-selected={selected}
                variant={selected ? "primary" : "secondary"}
                onClick={() => setSlideIndex(idx)}
              >
                <T>{slide.label}</T>
              </Button>
            );
          })}
        </div>

        <div
          data-parallax-frame="true"
          className={styles.previewFrame}
          role="tabpanel"
          aria-label={t(current.title)}
          style={{ marginTop: "var(--space-4)" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--space-3)", flexWrap: "wrap" }}>
            <span style={{ fontWeight: 700, color: "var(--color-semantic-text-brand-strong)" }}>
              <T>{current.label}</T> · <T>Hình minh họa (dữ liệu giả)</T>
            </span>
            <SampleDataBadge />
          </div>

          <div className={styles.skillPanel}>
            <MascotFigure
              name={current.mascotId}
              size={96}
              label={t("Hình minh họa (dữ liệu giả) cho {view} cùng nhân vật bản nháp", { view: t(current.label) })}
            />
            <div>
              <h3 style={{ margin: "0 0 var(--space-2)" }}><T>{current.title}</T></h3>
              <p style={{ margin: "0 0 var(--space-3)", color: "var(--color-semantic-text-secondary)" }}>
                <T>{current.description}</T>
              </p>
              <ul className={styles.skillPoints}>
                {current.highlights.map((item) => (
                  <li key={item}><T>{item}</T></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.previewControls}>
          <span style={{ fontSize: "var(--text-sm-size)", color: "var(--color-semantic-text-secondary)" }}>
            {t("Màn hình {n} / {total}", { n: slideIndex + 1, total: PLATFORM_PREVIEWS.length })}
          </span>
          <div style={{ display: "flex", gap: "var(--space-2)" }}>
            <Button variant="outline" aria-label={t("Màn hình trước")} onClick={prevSlide}>
              <ChevronLeft size={18} aria-hidden="true" />
              <span><T>Trước</T></span>
            </Button>
            <Button variant="outline" aria-label={t("Màn hình tiếp theo")} onClick={nextSlide}>
              <span><T>Sau</T></span>
              <ChevronRight size={18} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** LS-13 Enrollment CTA (INT-09): the shared admission form, source S01 · LS-13 */
export function LandingAdmissionSection() {
  const t = useT();

  return (
    <section id="ls-13" className={styles.sectionSky} aria-labelledby="ls-13-title">
      <div className={styles.inner}>
        <div className={styles.enrollGrid}>
          <div>
            <h2 id="ls-13-title" className={styles.sectionTitle}>
              <T>Đăng ký tư vấn & học thử cùng cô Minh Thư</T>
            </h2>
            <p className={styles.sectionSubtitle}>
              <T>Để lại thông tin hoặc mở trang Tuyển sinh để chọn tư vấn, học thử, kiểm tra đầu vào. Không tạo tài khoản LMS tự động.</T>
            </p>

            <ul className={styles.classList} aria-label={t("Các lớp dự kiến sắp mở (dữ liệu mẫu)")}>
              {UPCOMING_CLASSES.map((cls) => (
                <li key={cls.id} className={styles.classItem}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-2)", flexWrap: "wrap" }}>
                    <strong><T>{cls.name}</T></strong>
                    <SampleDataBadge />
                  </div>
                  <p style={{ margin: "var(--space-1) 0 0", fontSize: "var(--text-sm-size)", color: "var(--color-semantic-text-secondary)" }}>
                    <T>{cls.program}</T> · <T>{cls.schedule}</T> · <T>{cls.format}</T>
                  </p>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: "var(--space-4)" }}>
              <ContactChannels titleAs="h3" />
            </div>

            <p className={styles.enrollMore}>
              <ButtonLink href="/admissions" variant="outline">
                <T>Mở trang Tuyển sinh đầy đủ</T>
              </ButtonLink>
            </p>
          </div>

          <AdmissionWizard sourceSite="S01" sourceSection="LS-13" titleAs="h3" title="Phiếu đăng ký tư vấn & học thử" />
        </div>
      </div>
    </section>
  );
}
