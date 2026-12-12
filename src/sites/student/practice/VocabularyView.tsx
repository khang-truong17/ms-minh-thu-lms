"use client";

import { ArrowLeft, ArrowRight, Check, RotateCw, Volume2 } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { sampleVocabularyCards, sampleVocabularySets } from "../mock";
import { nextCardIndex } from "./practiceLogic";
import styles from "./practice.module.css";

export function FlashcardDeck({ setId }: { setId: string }) {
  const t = useT();
  const cards = sampleVocabularyCards.filter((c) => c.setId === setId);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastery, setMastery] = useState<Record<string, "MASTERED" | "NEED_REVIEW">>({});
  const [audioStatus, setAudioStatus] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  if (cards.length === 0) {
    return (
      <EmptyState
        mascot="coco"
        title={t("Bộ từ vựng đang cập nhật")}
        message={t("Bộ từ vựng cho Unit này đang được cô Thư cập nhật.")}
        actionLabel={t("Quay lại bài giảng")}
        actionHref="/learn/student/lessons"
      />
    );
  }

  const card = cards[Math.min(index, cards.length - 1)];

  function go(delta: -1 | 1) {
    setFlipped(false);
    setAudioStatus(null);
    if (delta === 1 && index >= cards.length - 1) {
      setFinished(true);
      return;
    }
    setIndex((prev) => nextCardIndex(prev, cards.length, delta));
  }

  function handleDeckKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  }

  function handleSpeak() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(card.term);
      utter.lang = "en-US";
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
      setAudioStatus(t("Đang phát âm \"{term}\"", { term: card.term }));
    } else {
      setAudioStatus(t("Phát âm mẫu: {term} ({phonetic})", { term: card.term, phonetic: card.phonetic }));
    }
  }

  if (finished) {
    const masteredCount = cards.filter((c) => mastery[c.id] === "MASTERED").length;
    return (
      <Card tone="mint">
        <div style={{ display: "grid", justifyItems: "center", gap: "var(--space-3)", textAlign: "center" }}>
          <MascotFigure name="coco" size={80} label={t("Coco chúc mừng em")} />
          <h2 className={styles.cardTitle}>
            {t("Em đã ôn xong {count} từ!", { count: cards.length })}
          </h2>
          <p className={styles.muted}>
            {t("Đã nhớ: {mastered}/{total} từ. Không sao nếu còn từ cần ôn lại, mình cùng ôn tiếp nhé!", {
              mastered: masteredCount,
              total: cards.length,
            })}
          </p>
          <Button
            variant="primary"
            onClick={() => {
              setIndex(0);
              setFlipped(false);
              setFinished(false);
            }}
          >
            <T>Ôn lại</T>
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className={styles.stack} onKeyDown={handleDeckKeyDown}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "var(--space-2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
          <MascotFigure name="coco" size={48} />
          <span className={styles.muted}>
            {t("Thẻ {current}/{total}", { current: index + 1, total: cards.length })} ·{" "}
            <T>Phím tắt:</T> <strong>Space/Enter</strong> <T>lật thẻ,</T> <strong>← / →</strong> <T>chuyển thẻ</T>
          </span>
        </div>
        {mastery[card.id] ? (
          <span className={`${styles.badge} ${mastery[card.id] === "MASTERED" ? styles.badgeSuccess : styles.badgeWarn}`}>
            {mastery[card.id] === "MASTERED" ? <T>Đã nhớ</T> : <T>Cần ôn lại</T>}
          </span>
        ) : null}
      </div>

      <div className={styles.flashcardScene}>
        <button
          type="button"
          className={`${styles.flashcardBtn} ${flipped ? styles.flashcardFlipped : ""}`}
          aria-pressed={flipped}
          aria-label={
            flipped
              ? t("Mặt sau: {meaning}. Bấm để lật lại", { meaning: t(card.meaningVi) })
              : t("Mặt trước: {term}. Bấm để xem nghĩa", { term: card.term })
          }
          onClick={() => setFlipped((prev) => !prev)}
        >
          {!flipped ? (
            <div className={styles.flashcardFace}>
              <p className={styles.termText}>{card.term}</p>
              <p className={styles.muted}>{card.phonetic}</p>
              <span className={styles.badge}><T>Bấm hoặc nhấn Space để lật thẻ</T></span>
            </div>
          ) : (
            <div className={`${styles.flashcardFace} ${styles.flashcardBack}`}>
              <p className={styles.termText}>{t(card.meaningVi)}</p>
              <p style={{ margin: 0, fontWeight: 600 }}>
                <T>Ví dụ:</T> {card.example}
              </p>
            </div>
          )}
        </button>
      </div>

      {audioStatus ? <StatusBanner kind="info">{audioStatus}</StatusBanner> : null}

      <div className={styles.actionsRow} style={{ justifyContent: "center" }}>
        <Button variant="accent" onClick={handleSpeak}>
          <Volume2 size={18} aria-hidden /> <T>Nghe phát âm</T>
        </Button>
        <Button variant="accent" onClick={() => setFlipped((prev) => !prev)}>
          <RotateCw size={18} aria-hidden /> <T>Lật thẻ</T>
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            setMastery((prev) => ({ ...prev, [card.id]: "NEED_REVIEW" }));
            go(1);
          }}
        >
          <T>Cần ôn lại</T>
        </Button>
        <Button
          variant="primary"
          onClick={() => {
            setMastery((prev) => ({ ...prev, [card.id]: "MASTERED" }));
            go(1);
          }}
        >
          <Check size={18} aria-hidden /> <T>Đã nhớ</T>
        </Button>
      </div>

      <div className={styles.actionsRow} style={{ justifyContent: "space-between" }}>
        <Button variant="ghost" onClick={() => go(-1)} disabled={index === 0}>
          <ArrowLeft size={18} aria-hidden /> <T>Thẻ trước</T>
        </Button>
        <Button variant="ghost" onClick={() => go(1)}>
          {index >= cards.length - 1 ? <T>Hoàn thành</T> : <T>Thẻ sau</T>} <ArrowRight size={18} aria-hidden />
        </Button>
      </div>
    </div>
  );
}

export function VocabularyView() {
  const t = useT();
  const [selectedSetId, setSelectedSetId] = useState(sampleVocabularySets[0].id);

  return (
    <>
      <StudentPageHeader
        eyebrow={t("Từ vựng & Flashcard · R-S04A-09")}
        title={t("Học từ vựng cùng Coco")}
        subtitle={t("Điều khiển 100% bằng bàn phím. Ghi chú: Sổ tay từ vựng cá nhân làm sau MVP (IA §4).")}
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="coco"
            title={t("Bộ từ vựng đang cập nhật")}
            message={t("Bộ từ vựng cho Unit này đang được cô Thư cập nhật.")}
            actionLabel={t("Quay lại bài giảng")}
            actionHref="/learn/student/lessons"
          />
        }
      >
        <div className={styles.stack}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }} role="group" aria-label={t("Chọn bộ từ vựng")}>
            {sampleVocabularySets.map((set) => (
              <Button
                key={set.id}
                variant={selectedSetId === set.id ? "accent" : "outline"}
                aria-pressed={selectedSetId === set.id}
                onClick={() => setSelectedSetId(set.id)}
              >
                {t(set.title)}
              </Button>
            ))}
          </div>

          <FlashcardDeck key={selectedSetId} setId={selectedSetId} />
        </div>
      </StudentStateGate>
    </>
  );
}
