"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronRight, ClipboardCheck, Compass } from "lucide-react";
import Link from "next/link";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";
import { useReducedMotion } from "@/shared/motion";
import { AdmissionJourney } from "./admissions/AdmissionJourney.tsx";
import { JOURNEY_ENTRIES, JOURNEY_STEPS } from "./admissions/admissionJourney";
import { JourneyOverview } from "./admissions/JourneyOverview";
import admissionsStyles from "./admissions/Admissions.module.css";
import { ContactChannels } from "./ContactChannels";
import styles from "./Homepage.module.css";
import { HomepageStateGate } from "./HomepageStateGate";
import { FAQS } from "./mock";

const SHORT_FAQ_QUESTIONS = new Set([
  "Tôi có thể tự đăng ký tài khoản học viên ngay trên web không?",
  "Làm sao để biết bé hoặc học viên phù hợp với lớp nào?",
  "Học phí được thu theo chu kỳ nào và thanh toán ra sao?",
]);

const SHORT_FAQS = FAQS.filter((item) => SHORT_FAQ_QUESTIONS.has(item.question));

export function AdmissionsHubView() {
  const t = useT();
  const reducedMotion = useReducedMotion();

  const [activeStepId, setActiveStepId] = useState<string>(JOURNEY_STEPS[0].id);
  const [openSteps, setOpenSteps] = useState<Set<string>>(
    () => new Set(["tu-van", "ghi-danh"]),
  );
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const headingRefs = useRef<Record<string, HTMLHeadingElement | null>>({});
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const elements = JOURNEY_STEPS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    function syncActiveFromViewport() {
      const targetLine = 190;
      let bestId = elements[0].id;
      let bestScore = Number.POSITIVE_INFINITY;
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 80 || rect.top > window.innerHeight - 40) continue;
        const dist = Math.abs(rect.top - targetLine);
        if (dist < bestScore) {
          bestScore = dist;
          bestId = el.id;
        }
      }
      setActiveStepId(bestId);
    }

    let rafId = 0;
    function onScroll() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncActiveFromViewport();
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver(() => syncActiveFromViewport(), {
        threshold: [0, 0.25, 0.5],
      });
      for (const el of elements) observer.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const handleToggleStep = useCallback((stepId: string, isOpen: boolean) => {
    setOpenSteps((prev) => {
      if (prev.has(stepId) === isOpen) return prev;
      const next = new Set(prev);
      if (isOpen) next.add(stepId);
      else next.delete(stepId);
      return next;
    });
  }, []);

  const handleJumpToStep = useCallback(
    (stepId: string) => {
      setActiveStepId(stepId);
      setOpenSteps((prev) => {
        if (prev.has(stepId)) return prev;
        const next = new Set(prev);
        next.add(stepId);
        return next;
      });
      setHighlightedId(stepId);
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
      highlightTimerRef.current = window.setTimeout(() => setHighlightedId(null), 1200);

      const target = document.getElementById(stepId);
      if (target) {
        target.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
      window.requestAnimationFrame(() => {
        headingRefs.current[stepId]?.focus({ preventScroll: true });
      });
    },
    [reducedMotion],
  );

  return (
    <HomepageStateGate>
      <div className={admissionsStyles.hubStack}>
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.pageTitle}>
              <T>Cổng tuyển sinh & Ghi danh</T>
            </h1>
            <p className={styles.pageLead}>
              <T>
                Chọn bước phù hợp với nhu cầu của gia đình. Mọi yêu cầu đều được cô Minh Thư xem xét trực tiếp.
              </T>
            </p>
          </div>
          <SampleDataBadge />
        </div>

        <section
          className={admissionsStyles.entriesGrid}
          aria-label={t("Hai lối vào hành trình")}
        >
          {JOURNEY_ENTRIES.map((entry, idx) => {
            const stepNum =
              JOURNEY_STEPS.findIndex((s) => s.id === entry.startsAt) + 1;
            const isMint = idx === 1;
            const Icon = isMint ? ClipboardCheck : Compass;

            return (
              <article
                key={entry.id}
                className={`${admissionsStyles.entryCard} ${
                  isMint ? admissionsStyles.entryCardMint : ""
                }`}
              >
                <div className={admissionsStyles.entryTop}>
                  <span className={admissionsStyles.entryIconWrap} aria-hidden="true">
                    <Icon size={32} />
                  </span>
                  <div className={admissionsStyles.entryTextWrap}>
                    <h2 className={admissionsStyles.entryTitle}>
                      <T>{entry.title}</T>
                    </h2>
                    <p className={admissionsStyles.entryDesc}>
                      <T>{entry.text}</T>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className={admissionsStyles.entryBtn}
                  onClick={() => handleJumpToStep(entry.startsAt)}
                >
                  <span>{`${t("Xem bước")} ${stepNum}: ${t(JOURNEY_STEPS[stepNum - 1].title)}`}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </section>

        <JourneyOverview
          activeId={activeStepId}
          onJumpToStep={handleJumpToStep}
        />

        <AdmissionJourney
          openSteps={openSteps}
          highlightedId={highlightedId}
          headingRefs={headingRefs}
          onToggleStep={handleToggleStep}
        />

        <section
          className={admissionsStyles.faqSection}
          aria-labelledby="admissions-faq-title"
        >
          <div className={admissionsStyles.faqHeader}>
            <h2 id="admissions-faq-title" className={admissionsStyles.journeyHeading}>
              <T>Câu hỏi thường gặp</T>
            </h2>
            <Link href="/faq" className={styles.strongLink}>
              <T>Xem tất cả câu hỏi</T>
            </Link>
          </div>

          <div className={admissionsStyles.faqList}>
            {SHORT_FAQS.map((faq) => (
              <details key={faq.id} className={admissionsStyles.detailsBox}>
                <summary className={admissionsStyles.detailsSummary}>
                  <ChevronRight
                    size={16}
                    className={admissionsStyles.detailsChevron}
                    aria-hidden="true"
                  />
                  <T>{faq.question}</T>
                </summary>
                <p className={admissionsStyles.faqAnswer}>
                  <T>{faq.answer}</T>
                </p>
              </details>
            ))}
          </div>
        </section>

        <ContactChannels />
      </div>
    </HomepageStateGate>
  );
}
