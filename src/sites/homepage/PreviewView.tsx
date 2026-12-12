"use client";

import { useState } from "react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card, cycleThreeTones } from "@/shared/components/ui/Card";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";
import { HomepageStateGate } from "./HomepageStateGate";
import { PREVIEW_QUIZ, PREVIEW_READING, PREVIEW_VOCAB } from "./mock";
import styles from "./Homepage.module.css";

export function PreviewView() {
  const t = useT();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showReadingAnswer, setShowReadingAnswer] = useState(false);

  const items: TabItem[] = [
    {
      value: "vocab",
      label: t("Từ vựng"),
      content: (
        <div className={styles.grid3}>
          {PREVIEW_VOCAB.map((v, idx) => (
            <Card key={v.word} tone={cycleThreeTones(idx)}>
              <div className={styles.section} style={{ gap: "var(--space-2)" }}>
                <h3 style={{ fontSize: "var(--text-xl-size)", fontWeight: 800 }}>{v.word}</h3>
                <p className={styles.mutedText} style={{ margin: 0 }}>
                  {v.phonetic}
                </p>
                <p style={{ margin: 0, fontWeight: 700 }}><T>{v.meaning}</T></p>
                <p className={styles.mutedText} style={{ margin: 0 }}>
                  “{v.example}”
                </p>
              </div>
            </Card>
          ))}
        </div>
      ),
    },
    {
      value: "game",
      label: t("Game mẫu"),
      content: (
        <Card tone="mint">
          <div className={styles.section} style={{ gap: "var(--space-3)" }}>
            <h3 style={{ fontSize: "var(--text-lg-size)", fontWeight: 800 }}>
              <T>Mini Quiz mẫu (không lưu điểm)</T>
            </h3>
            <p style={{ margin: 0 }}><T>{PREVIEW_QUIZ.question}</T></p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
              {PREVIEW_QUIZ.options.map((opt) => (
                <Button
                  key={opt}
                  variant={selectedOption === opt ? "primary" : "secondary"}
                  onClick={() => setSelectedOption(opt)}
                >
                  {opt}
                </Button>
              ))}
            </div>
            {selectedOption ? (
              <StatusBanner kind={selectedOption === PREVIEW_QUIZ.answer ? "success" : "warning"}>
                {selectedOption === PREVIEW_QUIZ.answer
                  ? `${t("Chính xác!")} ${t(PREVIEW_QUIZ.explanation)}`
                  : t("Chưa đúng rồi, bạn thử chọn lại nhé!")}
              </StatusBanner>
            ) : null}
          </div>
        </Card>
      ),
    },
    {
      value: "reading",
      label: t("Bài đọc mẫu"),
      content: (
        <Card tone="sky">
          <div className={styles.section} style={{ gap: "var(--space-3)" }}>
            <h3 style={{ fontSize: "var(--text-lg-size)", fontWeight: 800 }}>
              {PREVIEW_READING.title}
            </h3>
            <p style={{ margin: 0, lineHeight: 1.65 }}>{PREVIEW_READING.passage}</p>
            <p style={{ margin: 0, fontWeight: 700 }}><T>Câu hỏi:</T> <T>{PREVIEW_READING.question}</T></p>
            <div>
              <Button variant="secondary" onClick={() => setShowReadingAnswer((prev) => !prev)}>
                {showReadingAnswer ? t("Ẩn gợi ý trả lời") : t("Xem gợi ý trả lời")}
              </Button>
            </div>
            {showReadingAnswer ? (
              <StatusBanner kind="info"><T>{PREVIEW_READING.answer}</T></StatusBanner>
            ) : null}
          </div>
        </Card>
      ),
    },
  ];

  return (
    <HomepageStateGate>
      <div className={styles.pageStack}>
        <div className={styles.pageHeader}>
          <div>
            <p className={styles.eyebrow}><T>Trải nghiệm thử (MOD-09)</T></p>
            <h1 className={styles.pageTitle}><T>Xem thử nội dung học tập mẫu</T></h1>
            <p className={styles.pageLead}>
              <T>Dữ liệu minh họa giúp phụ huynh và học viên hình dung cách học trên LMS mà không cần tài khoản hay lưu dữ liệu cá nhân (chờ D-33).</T>
            </p>
          </div>
          <SampleDataBadge />
        </div>

        <Card>
          <Tabs items={items} ariaLabel={t("Chọn nội dung học thử mẫu")} />
        </Card>

        <Card tone="sky">
          <div className={styles.pageHeader} style={{ alignItems: "center" }}>
            <p style={{ margin: 0, fontWeight: 700 }}>
              <T>Muốn trải nghiệm một buổi học trực tiếp cùng cô Minh Thư?</T>
            </p>
            <ButtonLink href="/admissions/trial" variant="primary">
              <T>Đăng ký học thử ngay</T>
            </ButtonLink>
          </div>
        </Card>
      </div>
    </HomepageStateGate>
  );
}
