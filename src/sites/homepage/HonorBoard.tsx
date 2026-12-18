"use client";

import {
  Award,
  BookOpen,
  ClipboardCheck,
  Crown,
  Ear,
  FileCheck2,
  Flame,
  Gamepad2,
  Layers,
  Mic,
  PenLine,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BADGE_TIER_ASSETS, SampleDataBadge, StreakFlame } from "@/shared/components/brand";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import {
  formatUpdatedTime,
  initials,
  isHonorEmpty,
  layoutSlots,
  leaders,
  topScorers,
  type HonorCategoryIcon,
  type HonorProgram,
  type HonorSnapshot,
} from "./honorBoard";
import styles from "./HonorBoard.module.css";

const TONES = ["pink", "mint", "sky"] as const;

const CATEGORY_ICONS: Readonly<Record<HonorCategoryIcon, LucideIcon>> = {
  ear: Ear,
  mic: Mic,
  book: BookOpen,
  pen: PenLine,
  cards: Layers,
  game: Gamepad2,
  homework: ClipboardCheck,
  badge: Award,
  streak: Flame,
};

const PROGRAM_LABEL: Readonly<Record<HonorProgram, string>> = {
  kids: "Thiếu nhi",
  thcs: "THCS",
  ielts: "IELTS",
};

/** One-shot count-up on intersection; renders final value immediately under reduced motion. */
function HonorCountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now() + 120;
        const tick = (now: number) => {
          const p = Math.min(1, Math.max(0, (now - start) / 1100));
          const eased = 1 - (1 - p) ** 3;
          setShown(Math.round(value * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className={styles.countWrap}>
      <span aria-hidden="true">{shown}</span>
      <span className="visually-hidden">{value}</span>
    </span>
  );
}

export function HonorBoard({
  snapshot,
  status = "live",
  className = "",
}: {
  snapshot: HonorSnapshot;
  status?: "live" | "stale";
  className?: string;
}) {
  const t = useT();
  const gridRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const prevScoresRef = useRef<Map<string, number>>(new Map());
  const [risingKeys, setRisingKeys] = useState<Set<string>>(new Set());

  useEffect(() => {
    const el = gridRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80) {
      const raf = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting || (entry && entry.boundingClientRect.top < window.innerHeight)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "80px 0px 80px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Track score increases between snapshots for one-shot row highlight
  useEffect(() => {
    const nextMap = new Map<string, number>();
    const increased = new Set<string>();
    for (const cat of snapshot.categories) {
      for (const entry of cat.scores) {
        const key = `${cat.id}:${entry.studentId}`;
        nextMap.set(key, entry.score);
        const prev = prevScoresRef.current.get(key);
        if (prev !== undefined && entry.score > prev) {
          increased.add(key);
        }
      }
    }
    prevScoresRef.current = nextMap;
    if (increased.size > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = window.requestAnimationFrame(() => setRisingKeys(increased));
      const timer = window.setTimeout(() => setRisingKeys(new Set()), 900);
      return () => {
        window.cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    }
    return undefined;
  }, [snapshot]);

  const updatedTime = formatUpdatedTime(snapshot.updatedAt);
  const empty = isHonorEmpty(snapshot);
  const slots = layoutSlots(snapshot.categories, snapshot.students);

  const toggleExpand = (catId: string) => {
    setExpanded((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  return (
    <div className={`${styles.board} ${className}`}>
      <header className={styles.header}>
        <div className={styles.titleBlock}>
          <p className={styles.kicker}>
            <Sparkles size={14} aria-hidden="true" />
            <T>Vinh danh mỗi tuần</T>
          </p>
          <h2 id="hs-honor-title" className={styles.title}>
            <T>Bảng vàng tuần này</T>
          </h2>
          <div className={styles.metaRow}>
            <span className={styles.weekPill}>
              <T>{snapshot.weekLabel}</T>
            </span>
            <span role="status" className={status === "stale" ? styles.staleMeta : styles.liveMeta}>
              {status === "live" && <span className={styles.liveDot} aria-hidden="true" />}
              {status === "stale"
                ? t("Chưa cập nhật được, đang hiện dữ liệu lúc {time}", { time: updatedTime })
                : t("Cập nhật lúc {time}", { time: updatedTime })}
            </span>
            <SampleDataBadge />
          </div>
        </div>

        <dl className={styles.totalsStrip} aria-label={t("Tổng kết cả lớp tuần này")}>
          <div className={styles.totalTile} data-tone="pink" data-step="0">
            <dt className={styles.totalLabel}>
              <FileCheck2 size={15} aria-hidden="true" />
              <T>Bài đã nộp</T>
            </dt>
            <dd className={styles.totalValue}>
              <HonorCountUp value={snapshot.totals.submissions} />
            </dd>
          </div>
          <div className={styles.totalTile} data-tone="mint" data-step="1">
            <dt className={styles.totalLabel}>
              <Award size={15} aria-hidden="true" />
              <T>Huy hiệu đã trao</T>
            </dt>
            <dd className={styles.totalValue}>
              <HonorCountUp value={snapshot.totals.badges} />
            </dd>
          </div>
          <div className={styles.totalTile} data-tone="sky" data-step="2">
            <dt className={styles.totalLabel}>
              <Flame size={15} aria-hidden="true" />
              <T>Giữ chuỗi</T>
            </dt>
            <dd className={styles.totalValue}>
              <HonorCountUp value={snapshot.totals.streakKeepers} />
            </dd>
          </div>
        </dl>
      </header>

      {empty ? (
        <div className={styles.emptyBanner} role="status">
          <Sparkles size={20} aria-hidden="true" />
          <p>
            <T>Tuần mới vừa bắt đầu, bảng vàng sẽ sáng dần khi các bạn nộp bài</T>
          </p>
        </div>
      ) : (
        <div ref={gridRef} className={styles.grid}>
          {slots.map(({ category: cat, slot, span, tabletSpan }, idx) => {
            const tone = TONES[idx % TONES.length];
            const Icon = CATEGORY_ICONS[cat.icon] ?? Award;
            const { rows, moreCount } = topScorers(cat, snapshot.students, 5);
            const { lead, rest } = leaders(rows, 3);
            const headingId = `honor-cat-${cat.id}`;
            const isExpanded = Boolean(expanded[cat.id]);
            const leadChipText = lead.length > 1 ? "Đồng dẫn đầu" : "Dẫn đầu";
            const isFeature = slot === "feature";
            const isTall = slot === "tall";
            const isMini = slot === "mini";
            const twoColRest = isFeature || span >= 8;
            const leadAvatarSize = isFeature ? 96 : 64;

            return (
              <section
                key={cat.id}
                aria-labelledby={headingId}
                className={styles.card}
                data-tone={tone}
                data-slot={slot}
                data-two-col-rest={twoColRest ? "true" : "false"}
                data-visible={visible ? "true" : "false"}
                style={
                  {
                    "--card-delay": `${Math.min(idx, 8) * 45}ms`,
                    "--span-desktop": span,
                    "--span-tablet": tabletSpan,
                  } as CSSProperties
                }
              >
                {isMini ? (
                  <div className={styles.miniRow}>
                    <span className={styles.catIcon} aria-hidden="true">
                      <Icon size={16} strokeWidth={2.2} />
                    </span>
                    <div className={styles.miniText}>
                      <h3 id={headingId} className={styles.miniTitle}>
                        <T>{cat.title}</T>
                      </h3>
                      <span className={styles.miniHint}>
                        <T>Chưa có bạn nào, cố lên nhé</T>
                      </span>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className={styles.cardHead}>
                      <div className={styles.cardTitleGroup}>
                        <span className={styles.catIcon} aria-hidden="true">
                          <Icon size={16} strokeWidth={2.2} />
                        </span>
                        <h3 id={headingId} className={styles.catTitle}>
                          <T>{cat.title}</T>
                        </h3>
                      </div>
                      <span className={styles.unitPill}>
                        <T>{cat.unit}</T>
                      </span>
                    </div>

                    <ol className={styles.honorList}>
                      <li
                        className={[
                          styles.spotlight,
                          lead.length > 1 ? styles.spotlightMulti : "",
                          isFeature ? styles.spotlightFeature : "",
                          isTall ? styles.spotlightTall : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        data-count={lead.length}
                      >
                        {lead.map((row) => {
                          const isRising = risingKeys.has(`${cat.id}:${row.student.id}`);
                          return (
                            <div
                              key={row.student.id}
                              className={[
                                styles.leaderCard,
                                isRising ? styles.rowRising : "",
                              ]
                                .filter(Boolean)
                                .join(" ")}
                            >
                              <div className={styles.leaderMain}>
                                <div
                                  className={styles.leaderAvatarSlot}
                                  style={{ width: leadAvatarSize, height: leadAvatarSize }}
                                >
                                  <div
                                    className={styles.leaderAvatarWrap}
                                    style={{ width: leadAvatarSize, height: leadAvatarSize }}
                                  >
                                    {row.student.avatarUrl ? (
                                      <Image
                                        src={row.student.avatarUrl}
                                        alt=""
                                        width={leadAvatarSize}
                                        height={leadAvatarSize}
                                        className={styles.avatarImg}
                                      />
                                    ) : (
                                      <span
                                        className={
                                          isFeature ? styles.leaderInitialsLg : styles.leaderInitials
                                        }
                                        aria-hidden="true"
                                      >
                                        {initials(row.student.name)}
                                      </span>
                                    )}
                                  </div>
                                  <span className={styles.crownBadge} aria-hidden="true">
                                    <Crown size={isFeature ? 15 : 13} strokeWidth={2.4} />
                                  </span>
                                </div>

                                <div className={styles.leaderContent}>
                                  <span className={styles.leadChip}>
                                    <T>{leadChipText}</T>
                                  </span>
                                  <span className={styles.leaderName}>
                                    <T>{row.student.name}</T>
                                  </span>
                                  <span
                                    className={styles.programPill}
                                    data-program={row.student.program}
                                  >
                                    <T>{PROGRAM_LABEL[row.student.program]}</T>
                                  </span>

                                  <div className={styles.leaderScoreRow}>
                                    {cat.icon === "badge" && (
                                      <Image
                                        src={BADGE_TIER_ASSETS["collector"].gold}
                                        alt=""
                                        width={isFeature ? 26 : 22}
                                        height={isFeature ? 26 : 22}
                                        unoptimized
                                        className={styles.inlineBadge}
                                      />
                                    )}
                                    {cat.icon === "streak" && (
                                      <StreakFlame
                                        size={isTall ? 34 : 19}
                                        className={styles.inlineFlame}
                                      />
                                    )}
                                    <span className={styles.leaderScore}>
                                      <strong>{row.score}</strong>{" "}
                                      <span className={styles.leaderUnit}>
                                        <T>{cat.unit}</T>
                                      </span>
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </li>

                      {rest.length > 0 && (
                        <li className={styles.restGroup}>
                          <ul className={styles.restList}>
                            {rest.map((row, rIdx) => {
                              const isRising = risingKeys.has(`${cat.id}:${row.student.id}`);
                              const hiddenOnMobile = !isExpanded && rIdx >= 2;

                              return (
                                <li
                                  key={row.student.id}
                                  className={[
                                    styles.studentRow,
                                    isRising ? styles.rowRising : "",
                                    hiddenOnMobile ? styles.mobileHidden : "",
                                  ]
                                    .filter(Boolean)
                                    .join(" ")}
                                >
                                  <div className={styles.avatarWrap}>
                                    {row.student.avatarUrl ? (
                                      <Image
                                        src={row.student.avatarUrl}
                                        alt=""
                                        width={32}
                                        height={32}
                                        className={styles.avatarImg}
                                      />
                                    ) : (
                                      <span className={styles.avatarInitials} aria-hidden="true">
                                        {initials(row.student.name)}
                                      </span>
                                    )}
                                  </div>

                                  <div className={styles.studentInfo}>
                                    <span className={styles.studentName}>
                                      <T>{row.student.name}</T>
                                    </span>
                                    <span
                                      className={styles.programPill}
                                      data-program={row.student.program}
                                    >
                                      <T>{PROGRAM_LABEL[row.student.program]}</T>
                                    </span>
                                  </div>

                                  <span className={styles.scoreWrap}>
                                    {cat.icon === "badge" && (
                                      <Image
                                        src={BADGE_TIER_ASSETS["collector"].gold}
                                        alt=""
                                        width={16}
                                        height={16}
                                        unoptimized
                                        className={styles.inlineBadge}
                                      />
                                    )}
                                    {cat.icon === "streak" && (
                                      <StreakFlame size={14} className={styles.inlineFlame} />
                                    )}
                                    <span className={styles.scoreText}>
                                      <strong>{row.score}</strong> <T>{cat.unit}</T>
                                    </span>
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        </li>
                      )}
                    </ol>

                    {rest.length > 2 && (
                      <button
                        type="button"
                        className={styles.expandBtn}
                        aria-expanded={isExpanded}
                        onClick={() => toggleExpand(cat.id)}
                      >
                        <T>{isExpanded ? "Thu gọn" : "Xem thêm"}</T>
                      </button>
                    )}

                    {moreCount > 0 && (
                      <p className={styles.moreText}>
                        {t("+{n} bạn khác", { n: moreCount })}
                      </p>
                    )}
                  </>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
