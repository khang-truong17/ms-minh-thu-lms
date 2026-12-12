"use client";

import { CheckCircle2, Gamepad2, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { useState } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { ReorderControls } from "@/shared/components/ui/ReorderControls";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import {
  samplePictureMatchPairs,
  sampleQuickQuizQuestions,
  sampleSentenceBuilderItems,
} from "../mock";
import { FlashcardDeck } from "./VocabularyView";
import { isPictureMatchSolved, joinSentenceWords, scoreQuickQuiz } from "./practiceLogic";
import styles from "./practice.module.css";

type GameKind = "flashcard" | "picture-match" | "quick-quiz" | "sentence-builder";

const GAMES: { id: GameKind; title: string; subtitle: string }[] = [
  { id: "flashcard", title: "1. Flashcard", subtitle: "Lật thẻ & ôn nghĩa từ vựng" },
  { id: "picture-match", title: "2. Picture Match", subtitle: "Chọn từ ở cột trái → chọn gợi ý ở cột phải" },
  { id: "quick-quiz", title: "3. Quick Quiz", subtitle: "Trả lời nhanh 3 câu hỏi vui" },
  { id: "sentence-builder", title: "4. Sentence Builder", subtitle: "Sắp xếp từ thành câu đúng (phím Lên/Xuống)" },
];

function PictureMatchGame({ onComplete }: { onComplete: () => void }) {
  const t = useT();
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const clues = [...samplePictureMatchPairs].reverse();
  const solved = isPictureMatchSolved(samplePictureMatchPairs, matchedIds);

  function handleCluePick(clueId: string) {
    if (!selectedWordId) {
      setFeedback(t("Em hãy chọn 1 từ ở cột bên trái trước nhé."));
      return;
    }
    if (selectedWordId === clueId) {
      const next = [...matchedIds, clueId];
      setMatchedIds(next);
      setSelectedWordId(null);
      setFeedback(t("Chính xác! Tiếp tục ghép cặp tiếp theo nhé."));
      if (isPictureMatchSolved(samplePictureMatchPairs, next)) {
        onComplete();
      }
    } else {
      setFeedback(t("Chưa khớp rồi, em thử chọn cặp khác nhé — không sao cả!"));
    }
  }

  return (
    <div className={styles.stack}>
      <p className={styles.muted}>
        <T>Hướng dẫn bàn phím (WCAG 2.5.7): Dùng Tab + Enter/Space để chọn 1 từ ở cột trái, sau đó chọn gợi ý tương ứng ở cột phải.</T>
      </p>
      {feedback ? <StatusBanner kind={solved ? "success" : "info"}>{feedback}</StatusBanner> : null}
      <div className={styles.matchGrid}>
        <div className={styles.matchCol} role="group" aria-label={t("Cột từ vựng")}>
          {samplePictureMatchPairs.map((pair) => {
            const matched = matchedIds.includes(pair.id);
            const selected = selectedWordId === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                disabled={matched}
                aria-pressed={selected}
                className={`${styles.choiceBtn} ${selected ? styles.choiceBtnSelected : ""} ${matched ? styles.choiceBtnMatched : ""}`}
                onClick={() => setSelectedWordId(pair.id)}
              >
                {pair.word} {matched ? "✓" : ""}
              </button>
            );
          })}
        </div>
        <div className={styles.matchCol} role="group" aria-label={t("Cột gợi ý nghĩa")}>
          {clues.map((pair) => {
            const matched = matchedIds.includes(pair.id);
            return (
              <button
                key={pair.id}
                type="button"
                disabled={matched}
                className={`${styles.choiceBtn} ${matched ? styles.choiceBtnMatched : ""}`}
                onClick={() => handleCluePick(pair.id)}
              >
                {t(pair.clue)} ({t(pair.meaningVi)})
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function QuickQuizGame({ onComplete }: { onComplete: () => void }) {
  const t = useT();
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const result = scoreQuickQuiz(sampleQuickQuizQuestions, selected);

  return (
    <div className={styles.stack}>
      {sampleQuickQuizQuestions.map((q, idx) => (
        <fieldset key={q.id} className={styles.questionBlock} style={{ border: "none" }}>
          <legend style={{ fontWeight: 700, marginBottom: "var(--space-1)" }}>
            {t("Câu {index}:", { index: idx + 1 })} {t(q.prompt)}
          </legend>
          {q.options.map((opt, optIdx) => (
            <label key={opt} className={styles.radioLabel}>
              <input
                type="radio"
                name={q.id}
                checked={selected[q.id] === optIdx}
                onChange={() => {
                  setSelected((prev) => ({ ...prev, [q.id]: optIdx }));
                  setSubmitted(false);
                }}
              />
              <span>{opt}</span>
            </label>
          ))}
          {submitted ? (
            <p className={styles.muted}>
              {selected[q.id] === q.correctIndex
                ? t(q.encouragement)
                : t("Gợi ý: Đáp án đúng là \"{answer}\".", { answer: q.options[q.correctIndex] })}
            </p>
          ) : null}
        </fieldset>
      ))}
      <div className={styles.actionsRow}>
        <Button
          variant="primary"
          onClick={() => {
            setSubmitted(true);
            onComplete();
          }}
        >
          {t("Kiểm tra đáp án ({correct}/{total})", { correct: result.correct, total: result.total })}
        </Button>
      </div>
    </div>
  );
}

function SentenceBuilderGame({ onComplete }: { onComplete: () => void }) {
  const t = useT();
  const item = sampleSentenceBuilderItems[0];
  const [words, setWords] = useState<string[]>(item.words);
  const [checked, setChecked] = useState(false);

  const built = joinSentenceWords(words);
  const isCorrect = built === item.correctSentence;

  return (
    <div className={styles.stack}>
      <p style={{ margin: 0 }}>
        <T>Nghĩa gợi ý:</T> <strong>{t(item.hintVi)}</strong>
      </p>
      <p className={styles.muted}>
        <T>Dùng nút Lên / Xuống (hoặc phím mũi tên) để sắp xếp các từ thành câu hoàn chỉnh — không cần kéo thả.</T>
      </p>
      <ReorderControls
        items={words}
        getItemKey={(w, i) => `${w}-${i}`}
        getItemLabel={(w) => w}
        renderItem={(w) => <strong>{w}</strong>}
        onReorder={(next) => {
          setWords(next);
          setChecked(false);
        }}
        ariaLabel={t("Sắp xếp từ thành câu")}
      />
      <p className={styles.muted}>
        <T>Câu hiện tại:</T> <strong>{built}</strong>
      </p>
      {checked ? (
        <StatusBanner kind={isCorrect ? "success" : "info"}>
          {isCorrect
            ? t("Tuyệt vời! Em đã ghép đúng câu hoàn chỉnh.")
            : t("Gần đúng rồi! Câu mẫu là: \"{sentence}\"", { sentence: item.correctSentence })}
        </StatusBanner>
      ) : null}
      <div className={styles.actionsRow}>
        <Button
          variant="primary"
          onClick={() => {
            setChecked(true);
            if (isCorrect) onComplete();
          }}
        >
          <T>Kiểm tra câu</T>
        </Button>
      </div>
    </div>
  );
}

export function MiniGameRunner() {
  const t = useT();
  const [activeGame, setActiveGame] = useState<GameKind | null>(null);
  const [paused, setPaused] = useState(false);
  const [completed, setCompleted] = useState(false);

  if (!activeGame) {
    return (
      <div className={styles.grid2}>
        {GAMES.map((game) => (
          <Card key={game.id} tone="mint">
            <div className={styles.metaRow}>
              <span className={`${styles.badge} ${styles.badgeMint}`}>
                <Gamepad2 size={13} aria-hidden /> Mini Game
              </span>
            </div>
            <h2 className={styles.cardTitle}>{game.title}</h2>
            <p className={styles.muted}>{t(game.subtitle)}</p>
            <div className={styles.actionsRow}>
              <Button
                variant="accent"
                onClick={() => {
                  setActiveGame(game.id);
                  setPaused(false);
                  setCompleted(false);
                }}
              >
                <Play size={16} aria-hidden /> <T>Chơi ngay</T>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  const meta = GAMES.find((g) => g.id === activeGame) ?? GAMES[0];

  return (
    <Card className={styles.gameContainer}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "var(--space-2)" }}>
        <h2 className={styles.cardTitle} style={{ margin: 0 }}>{meta.title}</h2>
        <div style={{ display: "flex", gap: "var(--space-2)" }}>
          <Button variant="accent" onClick={() => setPaused((p) => !p)}>
            {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
            {paused ? <T>Tiếp tục</T> : <T>Tạm dừng</T>}
          </Button>
          <Button variant="outline" onClick={() => setActiveGame(null)}>
            <T>Thoát game</T>
          </Button>
        </div>
      </div>

      {paused ? (
        <StatusBanner kind="info">
          <T>Trò chơi đang tạm dừng. Bấm</T> <strong><T>Tiếp tục</T></strong> <T>khi em sẵn sàng nhé!</T>
        </StatusBanner>
      ) : completed ? (
        <Card tone="mint">
          <div style={{ display: "grid", justifyItems: "center", gap: "var(--space-3)", textAlign: "center" }}>
            <MascotFigure name="mimi" size={72} />
            <h3 className={styles.cardTitle}>
              <Sparkles size={18} aria-hidden style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
              <T>Hoàn thành trò chơi! +2 sao khích lệ</T>
            </h3>
            <p className={styles.muted}><T>Em làm rất tốt! Không có trừ sao hay phạt streak khi chơi lại.</T></p>
            <div className={styles.actionsRow}>
              <Button variant="primary" onClick={() => setCompleted(false)}>
                <RotateCcw size={16} aria-hidden /> <T>Chơi lại</T>
              </Button>
              <Button variant="secondary" onClick={() => setActiveGame(null)}>
                <T>Chọn game khác</T>
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <>
          {activeGame === "flashcard" && (
            <div className={styles.stack}>
              <FlashcardDeck setId="vset-u4" />
              <div>
                <Button variant="primary" onClick={() => setCompleted(true)}>
                  <CheckCircle2 size={16} aria-hidden /> <T>Nhận sao khích lệ</T>
                </Button>
              </div>
            </div>
          )}
          {activeGame === "picture-match" && <PictureMatchGame onComplete={() => setCompleted(true)} />}
          {activeGame === "quick-quiz" && <QuickQuizGame onComplete={() => setCompleted(true)} />}
          {activeGame === "sentence-builder" && <SentenceBuilderGame onComplete={() => setCompleted(true)} />}
        </>
      )}
    </Card>
  );
}

export function GamesView() {
  const t = useT();
  return (
    <>
      <StudentPageHeader
        eyebrow="Mini Games · R-S04A-10"
        title={t("Trò chơi ôn bài")}
        subtitle={t("4 mẫu game hỗ trợ bàn phím 100%, tắt hiệu ứng động khi bật reduced-motion và không phạt đứt chuỗi ngày học (BR-PRO-010).")}
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa có trò chơi")}
            message={t("Chưa có trò chơi nào được mở cho lớp này.")}
            actionLabel={t("Mở Hành trình")}
            actionHref="/learn/student/adventure"
          />
        }
      >
        <MiniGameRunner />
      </StudentStateGate>
    </>
  );
}
