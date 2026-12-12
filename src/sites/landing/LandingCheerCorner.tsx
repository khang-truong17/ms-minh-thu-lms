"use client";

import {
  BookPlus,
  CalendarSync,
  CheckCircle2,
  CloudSun,
  Crown,
  Footprints,
  HeartHandshake,
  MessageCircleQuestion,
  Mic,
  RotateCcw,
  Star,
  Trophy,
} from "lucide-react";
import { useState } from "react";
import { flushSync } from "react-dom";
import { AssetMotionStage } from "@/shared/components/brand/AssetMotionStage";
import type { EffectAssetName, MimiPose } from "@/shared/components/brand/assetCatalog";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { useReducedMotion } from "@/shared/motion";
import { MASCOTS, type MascotId } from "./landingData";
import { boardWithTry, SAMPLE_LEADERS, SAMPLE_WEEK_LABEL, TRY_ENTRY, type RankedEntry } from "./leaderboardData";
import landing from "./Landing.module.css";
import styles from "./CheerCorner.module.css";
import board from "./Leaderboard.module.css";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

interface Moment {
  id: string;
  label: string;
  Icon: typeof Mic;
  mascot: MascotId;
  pose?: MimiPose;
  effect: EffectAssetName;
  cheer: string;
  tone: "pink" | "mint" | "sky";
  /** sample star value; the real star rules wait for D-29. Trying again is worth more than getting it right. */
  stars: number;
}

/** One learning moment per effect in the T-023 kit; the cheer text always carries the meaning, the effect only decorates. */
const MOMENTS: readonly Moment[] = [
  { id: "correct", label: "Trả lời đúng", Icon: CheckCircle2, mascot: "mimi", pose: "celebration", effect: "confetti", cheer: "Chính xác rồi, giỏi quá!", tone: "pink", stars: 1 },
  { id: "speak", label: "Đọc to một câu", Icon: Mic, mascot: "pipi", effect: "motion-lines", cheer: "Giọng đọc rõ ràng lắm, mình đọc thêm câu nữa nhé.", tone: "mint", stars: 1 },
  { id: "word", label: "Học thêm từ mới", Icon: BookPlus, mascot: "coco", effect: "sparkles", cheer: "Thêm một từ mới vào bộ sưu tập của bé rồi.", tone: "sky", stars: 1 },
  { id: "retry", label: "Thử lại sau khi sai", Icon: HeartHandshake, mascot: "lulu", effect: "hearts", cheer: "Sai một chút không sao cả, mình cùng thử lại nhé.", tone: "pink", stars: 2 },
  { id: "homework", label: "Xong bài về nhà", Icon: Trophy, mascot: "mimi", pose: "encouragement", effect: "reward-burst", cheer: "Hoàn thành rồi, bé nhận thêm một ngôi sao khích lệ.", tone: "mint", stars: 1 },
  { id: "next", label: "Sang chặng mới", Icon: Footprints, mascot: "bobo", effect: "footprints", cheer: "Đi tiếp thôi, chặng mới đang chờ bé.", tone: "sky", stars: 2 },
  { id: "ask", label: "Đặt câu hỏi", Icon: MessageCircleQuestion, mascot: "fifi", effect: "speech-bubble", cheer: "Câu hỏi hay quá, mình cùng tìm hiểu nhé.", tone: "pink", stars: 1 },
  { id: "rest", label: "Nghỉ ốm một hôm", Icon: CloudSun, mascot: "mimi", pose: "guidance", effect: "cloud-puff", cheer: "Nghỉ ngơi cho khỏe nhé, sao của bé vẫn còn nguyên.", tone: "mint", stars: 0 },
];

const TONE = { pink: styles.tonePink, mint: styles.toneMint, sky: styles.toneSky } as const;

/** podium order on screen: 2nd, 1st, 3rd */
const PODIUM_ORDER = [1, 0, 2];
const PODIUM_TONE = [board.gold, board.silver, board.bronze];

function Stars({ n }: { n: number }) {
  return (
    <span className={board.stars}>
      <Star size={16} aria-hidden="true" />
      {n}
      <span className="visually-hidden"> <T>sao</T></span>
    </span>
  );
}

/** "+N" that floats up from the visitor's entry after each gain; the caller remounts it per gain with `key` */
function Gain({ n }: { n: number }) {
  if (n === 0) return null;
  return (
    <span aria-hidden="true" className={board.gain}>
      +{n} <Star size={14} />
    </span>
  );
}

/**
 * LS-19 "Góc cổ vũ & Bảng sao tuần": the former cheer corner (LS-19) and weekly leaderboard (LS-20, D-44) in one section.
 * Tapping a learning moment plays one mascot cheer, gives the visitor's sample child its stars,
 * and the board re-ranks with a short slide (View Transitions where supported; instant under reduced motion).
 */
export function CheerCornerSection() {
  const t = useT();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<Moment | null>(null);
  const [trigger, setTrigger] = useState(0);
  const [tryStars, setTryStars] = useState(TRY_ENTRY.stars);
  const mascot = MASCOTS.find((m) => m.id === (active?.mascot ?? "mimi"));

  const ranked = boardWithTry(SAMPLE_LEADERS, tryStars);
  const podium = ranked.slice(0, 3);
  const rest = ranked.slice(3);
  const me = ranked.find((e) => e.id === TRY_ENTRY.id);

  function withSlide(update: () => void) {
    if (reduced || typeof document === "undefined" || !("startViewTransition" in document)) return update();
    document.startViewTransition(() => flushSync(update));
  }

  function play(m: Moment) {
    withSlide(() => {
      setActive(m);
      setTrigger((k) => k + 1);
      setTryStars((s) => s + m.stars);
    });
  }

  function reset() {
    withSlide(() => {
      setActive(null);
      setTrigger(0);
      setTryStars(TRY_ENTRY.stars);
    });
  }

  // each entry keeps one view-transition name, so it slides between podium and list as ranks change
  const slide = (e: RankedEntry) => ({ viewTransitionName: `lb-${e.id}` });
  const isMe = (e: RankedEntry) => e.id === TRY_ENTRY.id || undefined;

  return (
    <section id="ls-19" className={landing.sectionSky} aria-labelledby="ls-19-title">
      {/* old anchor of the weekly leaderboard keeps working */}
      <span id="ls-20" aria-hidden="true" />
      <div className={landing.inner}>
        <div className={landing.sectionHeader}>
          <h2 id="ls-19-title" className={landing.sectionTitle}>
            <T>Góc cổ vũ & Bảng sao tuần</T>
          </h2>
          <p className={landing.sectionSubtitle}>
            <T>Bấm một khoảnh khắc học tập: các bạn nhỏ cổ vũ, bé nhận sao và leo lên bảng tuần. Thử lại sau khi sai được nhiều sao hơn trả lời đúng.</T>{" "}
            <SampleDataBadge />
          </p>
        </div>

        <div className={styles.layout}>
          <div className={styles.play}>
            <div id="cheer-stage" className={`${styles.stage} ${TONE[active?.tone ?? "sky"]}`}>
              <span aria-hidden="true" className={styles.spot} />
              <AssetMotionStage
                key={active?.id ?? "idle"}
                effect={active?.effect}
                effectSize={240}
                triggerKey={trigger}
                motionMode={active?.mascot === "mimi" ? "wave" : "hop"}
                floatEffect={active?.effect === "cloud-puff" || active?.effect === "hearts"}
                className={styles.motion}
              >
                <MascotFigure name={active?.mascot ?? "mimi"} pose={active?.pose ?? "welcome"} size={140} />
              </AssetMotionStage>

              <p className={styles.bubble} role="status" aria-live="polite">
                {active && mascot && me ? (
                  <>
                    <span className={styles.speaker}><T>{mascot.name}</T></span>
                    <T>{active.cheer}</T>
                    <span className={styles.result}>
                      {active.stars > 0
                        ? t("+{n} sao · bé đang hạng {rank}/{total}", { n: active.stars, rank: me.rank, total: ranked.length })
                        : t("Sao giữ nguyên · bé vẫn hạng {rank}/{total}", { rank: me.rank, total: ranked.length })}
                    </span>
                  </>
                ) : (
                  t("Chọn một khoảnh khắc bên dưới, Mimi đang chờ cổ vũ bé.")
                )}
              </p>
            </div>

            <ul className={styles.moments} aria-label={t("Khoảnh khắc học tập")}>
              {MOMENTS.map((m) => {
                const Icon = m.Icon;
                return (
                  <li key={m.id}>
                    <button
                      type="button"
                      className={`${styles.moment} ${TONE[m.tone]}`}
                      aria-pressed={active?.id === m.id}
                      aria-controls="cheer-stage"
                      onClick={() => play(m)}
                    >
                      <span aria-hidden="true" className={styles.momentIcon}>
                        <Icon size={18} />
                      </span>
                      <span className={styles.momentLabel}><T>{m.label}</T></span>
                      <span className={styles.momentStars}>
                        {m.stars > 0 ? `+${m.stars}` : "0"}
                        <Star size={12} aria-hidden="true" />
                        <span className="visually-hidden"> <T>sao</T></span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={board.board}>
            <div className={board.meta}>
              <span className={board.week}><T>{SAMPLE_WEEK_LABEL}</T></span>
              <span className={board.reset}>
                <CalendarSync size={16} aria-hidden="true" />
                <T>Làm mới mỗi thứ Hai, ai cũng bắt đầu lại từ 0 sao</T>
              </span>
            </div>

            <ol className={board.podium} aria-label={t("Ba bạn dẫn đầu")}>
              {PODIUM_ORDER.map((i) => {
                const e = podium[i];
                if (!e) return null;
                return (
                  <li key={e.id} className={`${board.step} ${PODIUM_TONE[i]}`} data-place={i + 1} data-you={isMe(e)} style={slide(e)}>
                    {i === 0 && <Crown size={24} aria-hidden="true" className={board.crown} />}
                    <MascotFigure name={e.avatar} size={i === 0 ? 80 : 64} className={board.avatar} />
                    <span className={board.name}><T>{e.name}</T></span>
                    <Stars n={e.stars} />
                    {isMe(e) && trigger > 0 && <Gain key={trigger} n={active?.stars ?? 0} />}
                    <span className={board.block}>
                      <span className="visually-hidden"><T>Hạng</T> </span>
                      {e.rank}
                    </span>
                  </li>
                );
              })}
            </ol>

            <ol className={board.list} aria-label={t("Các bạn tiếp theo")}>
              {rest.map((e) => (
                <li key={e.id} className={board.row} data-you={isMe(e)} style={slide(e)}>
                  <span className={board.rowRank}>
                    <span className="visually-hidden"><T>Hạng</T> </span>
                    {e.rank}
                  </span>
                  <MascotFigure name={e.avatar} size={36} />
                  <span className={board.rowName}><T>{e.name}</T></span>
                  {isMe(e) && trigger > 0 && <Gain key={trigger} n={active?.stars ?? 0} />}
                  <Stars n={e.stars} />
                </li>
              ))}
            </ol>

            {trigger > 0 ? (
              <button type="button" className={board.again} onClick={reset}>
                <RotateCcw size={16} aria-hidden="true" /> <T>Chơi lại từ đầu</T>
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
