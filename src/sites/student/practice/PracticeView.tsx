"use client";

import { useState } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { AudioRecorder } from "@/shared/components/media/AudioRecorder";
import { MediaPlayer } from "@/shared/components/media/MediaPlayer";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Textarea } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { samplePracticeActivities, type PracticeSkill } from "../mock";
import styles from "./practice.module.css";

const SKILLS: {
  id: PracticeSkill;
  label: string;
  mascot: "bobo" | "pipi" | "lulu" | "fifi";
  subtitle: string;
}[] = [
  { id: "listening", label: "Listening · Bobo", mascot: "bobo", subtitle: "Luyện nghe" },
  { id: "speaking", label: "Speaking · Pipi", mascot: "pipi", subtitle: "Luyện nói" },
  { id: "reading", label: "Reading · Lulu", mascot: "lulu", subtitle: "Luyện đọc" },
  { id: "writing", label: "Writing · Fifi", mascot: "fifi", subtitle: "Luyện viết" },
];

export function PracticeView() {
  const t = useT();
  const [skill, setSkill] = useState<PracticeSkill>("listening");
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>({});
  const [writingDraft, setWritingDraft] = useState("");

  const activeSkillMeta = SKILLS.find((s) => s.id === skill) ?? SKILLS[0];
  const activities = samplePracticeActivities.filter((a) => a.skill === skill);

  return (
    <>
      <StudentPageHeader
        eyebrow={t("Luyện 4 kỹ năng · R-S04A-08")}
        title={t("Góc tự luyện 4 kỹ năng")}
        subtitle={t("Góc tự luyện — không tính vào Tiến độ hay Kết quả (D-36). Không phạt streak.")}
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa có bài tự luyện")}
            message={t("Chưa có bài tự luyện cho kỹ năng này.")}
            actionLabel={t("Chọn kỹ năng khác")}
            onAction={() => setSkill("listening")}
          />
        }
      >
        <div className={styles.stack}>
          <StatusBanner kind="info">
            <strong><T>Góc tự luyện — không tính vào Tiến độ hay Kết quả.</T></strong>{" "}
            <T>Em cứ thoải mái luyện tập theo tốc độ của mình nhé!</T>
          </StatusBanner>

          <div className={styles.grid4} role="group" aria-label={t("Chọn kỹ năng tự luyện")}>
            {SKILLS.map((item) => {
              const selected = item.id === skill;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.skillBtn} ${selected ? styles.skillBtnActive : ""}`}
                  aria-pressed={selected}
                  onClick={() => setSkill(item.id)}
                >
                  <MascotFigure name={item.mascot} size={56} />
                  <strong>{item.label}</strong>
                  <span className={styles.muted}>{t(item.subtitle)}</span>
                </button>
              );
            })}
          </div>

          {activities.length === 0 ? (
            <EmptyState
              mascot="mimi"
              title={t("Chưa có bài tự luyện")}
              message={t("Chưa có bài tự luyện cho kỹ năng này.")}
              actionLabel={t("Chọn kỹ năng khác")}
              onAction={() => setSkill("listening")}
            />
          ) : (
            <div className={styles.stack}>
              {activities.map((act) => {
                const done = Boolean(completedIds[act.id]);
                return (
                  <Card key={act.id} tone="mint">
                    <div className={styles.metaRow}>
                      <span className={`${styles.badge} ${styles.badgeMint}`}>{t(act.unitLabel)}</span>
                      <span className={`${styles.badge} ${styles.badgeMint}`}>{t(act.durationLabel)}</span>
                    </div>
                    <h2 className={styles.cardTitle}>{t(act.title)}</h2>
                    <p className={styles.muted}>{t(act.description)}</p>
                    <p style={{ margin: "var(--space-3) 0" }}>{t(act.promptText)}</p>

                    {act.audioUrl ? (
                      <div style={{ marginBottom: "var(--space-3)" }}>
                        <MediaPlayer src={act.audioUrl} kind="audio" title={t(act.title)} />
                      </div>
                    ) : null}

                    {act.skill === "speaking" ? (
                      <div style={{ marginBottom: "var(--space-3)" }}>
                        <AudioRecorder title={t("Thử nói và nghe lại")} />
                      </div>
                    ) : null}

                    {act.skill === "writing" ? (
                      <div style={{ marginBottom: "var(--space-3)" }}>
                        <Textarea
                          label={t("Viết thử câu của em")}
                          rows={3}
                          value={writingDraft}
                          onChange={(e) => setWritingDraft(e.target.value)}
                          placeholder="There is..."
                        />
                      </div>
                    ) : null}

                    {done ? (
                      <StatusBanner kind="success">
                        <strong>
                          {t("{label} khen ngợi:", { label: activeSkillMeta.label })}
                        </strong>{" "}
                        <T>Tuyệt vời! Em đã hoàn thành bài tự luyện này.</T>
                      </StatusBanner>
                    ) : null}

                    <div className={styles.actionsRow}>
                      <Button
                        variant={done ? "accent" : "primary"}
                        onClick={() => setCompletedIds((prev) => ({ ...prev, [act.id]: !done }))}
                      >
                        {done ? <T>Luyện lại</T> : <T>Hoàn thành bài tự luyện</T>}
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </StudentStateGate>
    </>
  );
}
