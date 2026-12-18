"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Suspense,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Compass } from "lucide-react";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import type { ProgramSlug } from "../mock";
import { hoursPerWeek, rangeText, type ProgramFacts } from "./programModel";
import {
  estimateMonths,
  ROADMAP_SOURCES,
  ROADMAPS,
  stepForEntry,
  type RoadmapStep,
} from "./programRoadmap";
import styles from "./Programs.module.css";

function formatRange(pair: readonly [number, number]): string {
  return pair[0] === pair[1] ? String(pair[0]) : `${pair[0]} – ${pair[1]}`;
}

function RoadmapStepSync({
  validIds,
  onInitialStep,
}: {
  validIds: readonly string[];
  onInitialStep: (stepId: string) => void;
}) {
  const searchParams = useSearchParams();
  const stepParam = searchParams.get("step");
  const validRef = useRef(validIds);
  const cbRef = useRef(onInitialStep);
  const syncedRef = useRef<string | null>(null);

  useEffect(() => {
    validRef.current = validIds;
    cbRef.current = onInitialStep;
  }, [validIds, onInitialStep]);

  useEffect(() => {
    if (stepParam && stepParam !== syncedRef.current && validRef.current.includes(stepParam)) {
      syncedRef.current = stepParam;
      cbRef.current(stepParam);
    }
  }, [stepParam]);

  return null;
}

function StepDetailContent({
  step,
  facts,
  isLast,
  nextProgram,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: {
  step: RoadmapStep;
  facts: ProgramFacts;
  isLast: boolean;
  nextProgram?: { label: string; slug: ProgramSlug };
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}) {
  const t = useT();
  const hpw = hoursPerWeek(facts);
  const hours = formatRange(step.hours);
  const months = estimateMonths(step.hours, hpw);
  const sessions = rangeText(facts.sessionsPerWeek);
  const isUnderOneMonth = step.hours[1] < hpw * 4.33;

  const durationText = isUnderOneMonth
    ? t("≈ {hours} giờ", { hours })
    : sessions
      ? t("≈ {hours} giờ · ≈ {months} tháng với nhịp {sessions} buổi/tuần", {
          hours,
          months: formatRange(months),
          sessions,
        })
      : t("≈ {hours} giờ · ≈ {months} tháng", {
          hours,
          months: formatRange(months),
        });

  return (
    <div className={styles.roadmapPanelBody}>
      <div className={styles.roadmapPanelHead}>
        <span className={styles.roadmapMarkerPill}>
          <T>{step.marker}</T>
        </span>
        <h4 className={styles.roadmapStepTitle}>
          <T>{step.title}</T>
        </h4>
      </div>

      <dl className={styles.roadmapMetaGrid}>
        <div className={styles.roadmapMetaItem}>
          <dt><T>Ai học</T></dt>
          <dd><T>{step.forWho}</T></dd>
        </div>
        <div className={styles.roadmapMetaItem}>
          <dt><T>Đích</T></dt>
          <dd><T>{step.target}</T></dd>
        </div>
        <div className={styles.roadmapMetaItem}>
          <dt><T>Thời lượng</T></dt>
          <dd className={styles.num}>{durationText}</dd>
        </div>
        <div className={styles.roadmapMetaItem}>
          <dt><T>Kiểm tra</T></dt>
          <dd><T>{step.checkpoint}</T></dd>
        </div>
      </dl>

      <div className={styles.roadmapCols}>
        <div className={styles.roadmapCol}>
          <h5 className={styles.roadmapColTitle}>
            <T>Sau chặng này làm được</T>
          </h5>
          <ul className={styles.checkList}>
            {step.canDo.map((item) => (
              <li key={item} className={styles.checkItem}>
                <Check size={16} className={styles.checkIcon} aria-hidden="true" />
                <span><T>{item}</T></span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.roadmapCol}>
          <h5 className={styles.roadmapColTitle}>
            <T>Trọng tâm ở lớp</T>
          </h5>
          <ul className={styles.roadmapFocusList}>
            {step.focus.map((item) => (
              <li key={item} className={styles.roadmapFocusItem}>
                <T>{item}</T>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.roadmapPanelFoot}>
        <div className={styles.roadmapNavBtns}>
          <button
            type="button"
            className={styles.roadmapNavBtn}
            onClick={onPrev}
            disabled={!hasPrev}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <T>Chặng trước</T>
          </button>
          <button
            type="button"
            className={styles.roadmapNavBtn}
            onClick={onNext}
            disabled={!hasNext}
          >
            <T>Chặng tiếp theo</T>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>

        {isLast && nextProgram && (
          <Link href={`/programs/${nextProgram.slug}`} className={styles.roadmapNextCard}>
            <Compass size={16} aria-hidden="true" />
            <span><T>{nextProgram.label}</T></span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        )}
      </div>

      <p className={styles.roadmapSources}>
        <T>Nguồn:</T>{" "}
        {step.sources.map((srcId, i) => {
          const src = ROADMAP_SOURCES[srcId];
          return (
            <span key={src.id}>
              {i > 0 && " · "}
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.roadmapSourceLink}
              >
                <T>{src.label}</T>
              </a>
            </span>
          );
        })}
      </p>
    </div>
  );
}

export function ProgramRoadmap({
  slug,
  facts,
}: {
  slug: ProgramSlug;
  facts: ProgramFacts;
}) {
  const t = useT();
  const baseId = useId();
  const roadmap = ROADMAPS[slug];
  const steps = roadmap.steps;
  const validIds = steps.map((s) => s.id);

  const [activeId, setActiveId] = useState<string>(steps[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(steps[0].id);
  const [selectedEntry, setSelectedEntry] = useState<string | null>(null);
  const [recommendedId, setRecommendedId] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileTriggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    steps.findIndex((s) => s.id === activeId),
  );
  const activeStep = steps[activeIndex] ?? steps[0];

  function syncUrl(stepId: string) {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("step", stepId);
    window.history.replaceState(null, "", url.toString());
  }

  function selectStep(stepId: string) {
    setActiveId(stepId);
    setMobileOpenId(stepId);
    syncUrl(stepId);
  }

  function handleEntrySelect(optionLabel: string) {
    setSelectedEntry(optionLabel);
    const chosen = stepForEntry(roadmap, optionLabel);
    setRecommendedId(chosen.id);
    selectStep(chosen.id);
  }

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") {
      nextIdx = (idx + 1) % steps.length;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + steps.length) % steps.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = steps.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const target = steps[nextIdx];
      selectStep(target.id);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  const progressPct = steps.length > 1 ? (activeIndex / (steps.length - 1)) * 100 : 100;
  const trackStyle = {
    "--step-count": steps.length,
    "--step-progress": `${progressPct}%`,
  } as CSSProperties;

  return (
    <div className={styles.roadmapWrap}>
      <Suspense fallback={null}>
        <RoadmapStepSync
          validIds={validIds}
          onInitialStep={(id) => {
            setActiveId(id);
            setMobileOpenId(id);
          }}
        />
      </Suspense>

      <div className={styles.roadmapHeader}>
        <div className={styles.roadmapTitleRow}>
          <h3 className={styles.subTitle}>
            <T>Lộ trình học theo chặng</T>
          </h3>
          <span className={styles.roadmapDraftBadge}>
            <T>Lộ trình tham khảo</T>
          </span>
        </div>
        <p className={styles.mutedText}>
          <T>{roadmap.intro}</T>
        </p>
      </div>

      {/* Entry level picker */}
      <div className={styles.roadmapEntryBox}>
        <span className={styles.roadmapEntryLabel}>
          <T>{roadmap.entryQuestion}</T>
        </span>
        <div
          className={styles.roadmapEntryChips}
          role="group"
          aria-label={t(roadmap.entryQuestion)}
        >
          {roadmap.entryOptions.map((opt) => {
            const pressed = selectedEntry === opt.label;
            return (
              <button
                key={opt.label}
                type="button"
                aria-pressed={pressed}
                className={styles.roadmapChip}
                onClick={() => handleEntrySelect(opt.label)}
              >
                <T>{opt.label}</T>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop (>= 700px): WAI-ARIA Tabs + Progress Track */}
      <div className={styles.roadmapDesktop}>
        <div
          className={styles.roadmapTrack}
          style={trackStyle}
          role="tablist"
          aria-label={t("Các chặng trong lộ trình")}
        >
          <div className={styles.roadmapTrackLine} aria-hidden="true">
            <div className={styles.roadmapTrackFill} />
          </div>
          {steps.map((step, idx) => {
            const isSelected = step.id === activeStep.id;
            const isPassed = idx <= activeIndex;
            const isRecommended = recommendedId === step.id;
            const tabId = `${baseId}-tab-${step.id}`;
            const panelId = `${baseId}-panel`;

            return (
              <button
                key={step.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                className={styles.roadmapStepBtn}
                data-selected={isSelected ? "true" : undefined}
                data-passed={isPassed ? "true" : undefined}
                onClick={() => selectStep(step.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <span className={styles.roadmapNodeDot} aria-hidden="true">
                  {idx + 1}
                </span>
                <span className={styles.roadmapStepMarker}>
                  <T>{step.marker}</T>
                </span>
                <span className={styles.roadmapStepName}>
                  <T>{step.title}</T>
                </span>
                {isRecommended && (
                  <span className={styles.roadmapRecBadge}>
                    <T>Gợi ý bắt đầu</T>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div
          key={activeStep.id}
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeStep.id}`}
          className={styles.roadmapPanel}
        >
          <StepDetailContent
            step={activeStep}
            facts={facts}
            isLast={activeIndex === steps.length - 1}
            nextProgram={roadmap.next}
            hasPrev={activeIndex > 0}
            hasNext={activeIndex < steps.length - 1}
            onPrev={() => {
              if (activeIndex > 0) {
                const nextIdx = activeIndex - 1;
                selectStep(steps[nextIdx].id);
                window.requestAnimationFrame(() => tabRefs.current[nextIdx]?.focus());
              }
            }}
            onNext={() => {
              if (activeIndex < steps.length - 1) {
                const nextIdx = activeIndex + 1;
                selectStep(steps[nextIdx].id);
                window.requestAnimationFrame(() => tabRefs.current[nextIdx]?.focus());
              }
            }}
          />
        </div>
      </div>

      {/* Mobile (< 700px): Vertical Disclosure Accordion (1 open at a time) */}
      <div className={styles.roadmapMobile}>
        {steps.map((step, idx) => {
          const isOpen = mobileOpenId === step.id;
          const isRecommended = recommendedId === step.id;
          const mobilePanelId = `${baseId}-mobile-panel-${step.id}`;

          return (
            <div key={step.id} className={styles.roadmapMobileItem} data-open={isOpen ? "true" : undefined}>
              <button
                ref={(el) => {
                  mobileTriggerRefs.current[idx] = el;
                }}
                type="button"
                className={styles.roadmapMobileTrigger}
                aria-expanded={isOpen}
                aria-controls={mobilePanelId}
                onClick={() => {
                  if (isOpen) {
                    setMobileOpenId(null);
                  } else {
                    selectStep(step.id);
                  }
                }}
              >
                <span className={styles.roadmapNodeDot} aria-hidden="true">
                  {idx + 1}
                </span>
                <span className={styles.roadmapMobileHeadText}>
                  <span className={styles.roadmapStepMarker}>
                    <T>{step.marker}</T>
                  </span>
                  <span className={styles.roadmapStepName}>
                    <T>{step.title}</T>
                  </span>
                  {isRecommended && (
                    <span className={styles.roadmapRecBadge}>
                      <T>Gợi ý bắt đầu</T>
                    </span>
                  )}
                </span>
                <ChevronDown
                  size={18}
                  className={styles.roadmapChevron}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div id={mobilePanelId} className={styles.roadmapMobileBody}>
                  <StepDetailContent
                    step={step}
                    facts={facts}
                    isLast={idx === steps.length - 1}
                    nextProgram={roadmap.next}
                    hasPrev={idx > 0}
                    hasNext={idx < steps.length - 1}
                    onPrev={() => {
                      if (idx > 0) {
                        const nextIdx = idx - 1;
                        selectStep(steps[nextIdx].id);
                        window.requestAnimationFrame(() => mobileTriggerRefs.current[nextIdx]?.focus());
                      }
                    }}
                    onNext={() => {
                      if (idx < steps.length - 1) {
                        const nextIdx = idx + 1;
                        selectStep(steps[nextIdx].id);
                        window.requestAnimationFrame(() => mobileTriggerRefs.current[nextIdx]?.focus());
                      }
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
