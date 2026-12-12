"use client";

import { CheckCircle2, Circle, Download, FileText } from "lucide-react";
import { useState } from "react";
import { MediaPlayer } from "@/shared/components/media/MediaPlayer";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { sampleLessons } from "../mock";
import styles from "./core.module.css";

export function LessonDetailView({ lessonId }: { lessonId: string }) {
  const t = useT();
  const lesson = sampleLessons.find((item) => item.id === lessonId);
  const [completedActs, setCompletedActs] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    lesson?.activities.forEach((act) => {
      initial[act.id] = act.completed;
    });
    return initial;
  });

  if (!lesson) {
    return (
      <Card>
        <StatusBanner kind="error">
          <strong><T>403 / 404 · Không tìm thấy bài giảng thuộc lớp em đang ghi danh.</T></strong>
        </StatusBanner>
        <div className={styles.actionsRow}>
          <ButtonLink href="/learn/student/lessons" variant="primary">
            <T>Quay lại danh sách bài giảng</T>
          </ButtonLink>
        </div>
      </Card>
    );
  }

  return (
    <>
      <StudentPageHeader
        eyebrow={`${t(lesson.className)} · ${t(lesson.unitTitle)}`}
        title={t(lesson.title)}
        subtitle={t(lesson.sessionLabel)}
        actions={
          <ButtonLink href="/learn/student/lessons" variant="secondary">
            <T>Danh sách bài giảng</T>
          </ButtonLink>
        }
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa có tài liệu")}
            message={t("Bài giảng chưa có tài liệu đính kèm.")}
            actionLabel={t("Quay lại bài giảng")}
            actionHref="/learn/student/lessons"
          />
        }
      >
        <div className={styles.lessonLayout}>
          <div className={styles.stack}>
            <Card>
              <MediaPlayer
                src={lesson.mediaSignedUrl}
                kind={lesson.mediaKind}
                title={t(lesson.title)}
                expiresAt={lesson.mediaExpiresAt}
                onRefreshUrl={async () => `${lesson.mediaSignedUrl}&refreshed=${Date.now()}`}
              />
              {!lesson.recordingEnabled ? (
                <p className={styles.muted} style={{ marginTop: "var(--space-3)" }}>
                  <T>Lưu ý (D-06): Bản ghi buổi học trực tiếp hiện đang tắt theo cấu hình của cô Minh Thư.</T>
                </p>
              ) : null}
            </Card>

            <Card>
              <h2 className={styles.cardTitle}><T>Mục tiêu bài học</T></h2>
              <ul className={styles.list}>
                {lesson.objectives.map((obj) => (
                  <li key={obj} className={styles.listRow}>
                    <span>{t(obj)}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className={styles.stack}>
            <Card>
              <h2 className={styles.cardTitle}><T>Tài liệu đính kèm</T></h2>
              {lesson.resources.length === 0 ? (
                <p className={styles.muted}><T>Bài giảng chưa có tài liệu đính kèm.</T></p>
              ) : (
                <ul className={styles.list}>
                  {lesson.resources.map((res) => (
                    <li key={res.id} className={styles.listRow}>
                      <div>
                        <div className={styles.listRowTitle}>
                          <FileText size={15} aria-hidden style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
                          {t(res.title)}
                        </div>
                        <div className={styles.muted}>{res.kind} · {res.sizeLabel}</div>
                      </div>
                      {res.downloadable ? (
                        <a
                          href={res.signedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.linkAnchor}
                        >
                          <Download size={15} aria-hidden style={{ verticalAlign: "text-bottom", marginRight: 4 }} />
                          <T>Tải về</T>
                        </a>
                      ) : (
                        <span className={styles.badge}><T>Chỉ xem</T></span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card>
              <h2 className={styles.cardTitle}><T>Hoạt động trong bài</T></h2>
              <ul className={styles.list}>
                {lesson.activities.map((act) => {
                  const done = Boolean(completedActs[act.id]);
                  return (
                    <li key={act.id} className={styles.listRow}>
                      <div>
                        <div className={styles.listRowTitle}>{t(act.title)}</div>
                        <div className={styles.muted}>{act.kind} · {t(act.durationLabel)}</div>
                      </div>
                      <Button
                        variant={done ? "secondary" : "outline"}
                        onClick={() => setCompletedActs((prev) => ({ ...prev, [act.id]: !done }))}
                        aria-pressed={done}
                      >
                        {done ? <CheckCircle2 size={16} aria-hidden /> : <Circle size={16} aria-hidden />}
                        {done ? <T>Đã xong</T> : <T>Đánh dấu xong</T>}
                      </Button>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </div>
        </div>
      </StudentStateGate>
    </>
  );
}
