"use client";

import { Compass, HeartHandshake, Sparkles } from "lucide-react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { Reveal } from "@/shared/motion";
import styles from "./HighlightsShowcase.module.css";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

interface HighlightItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  mascot: "lulu" | "mimi" | "bobo";
  mascotLabel: string;
  toneClass: string;
  Icon: typeof Compass;
}

// Three equal tones (ADR-010): pink = path/brand, mint = learning, sky = parents/info.
const HIGHLIGHTS: readonly HighlightItem[] = [
  {
    id: "path",
    tag: "Lộ trình rõ ràng",
    title: "Lộ trình theo 3 thế giới",
    description: "Thiếu nhi, THCS (6–9) và IELTS trong lớp 1–1 hoặc nhóm nhỏ 10–15 học sinh.",
    mascot: "lulu",
    mascotLabel: "Lulu minh họa lộ trình 3 thế giới",
    toneClass: styles.tonePink,
    Icon: Compass,
  },
  {
    id: "skills",
    tag: "Tương tác mỗi ngày",
    title: "Học sinh động qua 4 kỹ năng",
    description: "Kết hợp bài trên lớp với Flashcard, Mini Games và luyện tập tại nhà.",
    mascot: "mimi",
    mascotLabel: "Mimi minh họa học 4 kỹ năng",
    toneClass: styles.toneMint,
    Icon: Sparkles,
  },
  {
    id: "parent",
    tag: "Minh bạch hàng tuần",
    title: "Phụ huynh đồng hành rõ ràng",
    description: "Theo dõi chuyên cần, bài tập, điểm số và nhận xét từ cô Thư hàng tuần.",
    mascot: "bobo",
    mascotLabel: "Bobo minh họa phụ huynh đồng hành",
    toneClass: styles.toneSky,
    Icon: HeartHandshake,
  },
];

/** Three pillars as stops on a little adventure map: a dotted trail links numbered sticker cards. */
export function HighlightsShowcase() {
  const t = useT();
  return (
    <section className={styles.section} aria-labelledby="highlights-showcase-title">
      <div className={styles.header}>
        <h2 id="highlights-showcase-title" className={styles.title}>
          <T>Ba trụ cột tại lớp học cô Minh Thư</T>
        </h2>
        <p className={styles.subtitle}>
          <T>Thiết kế riêng cho học sinh Việt Nam: lộ trình vừa sức, thực hành đều đặn và kết nối chặt chẽ cùng gia đình.</T>
          <span className={styles.draftNote}><T>Bản nháp nội dung, chờ cô Thư duyệt</T></span>
        </p>
      </div>

      <div className={styles.map}>
        <svg className={styles.trail} viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M40 70 C 220 10, 330 200, 600 150 S 980 20, 1160 90" />
        </svg>

        <ol className={styles.stops}>
          {HIGHLIGHTS.map((item, index) => {
            const Icon = item.Icon;
            return (
              <Reveal as="li" key={item.id} staggerIndex={index} className={`${styles.stop} ${item.toneClass}`}>
                <div className={styles.bubble}>
                  <span aria-hidden="true" className={styles.ring} />
                  <MascotFigure name={item.mascot} size={120} label={t(item.mascotLabel)} className={styles.mascot} />
                  <span className={styles.number} aria-hidden="true">
                    {index + 1}
                  </span>
                </div>

                <article className={styles.card}>
                  <span className={styles.badge}>
                    <Icon size={14} aria-hidden="true" />
                    <T>{item.tag}</T>
                  </span>
                  <h3 className={styles.cardTitle}><T>{item.title}</T></h3>
                  <p className={styles.cardDesc}><T>{item.description}</T></p>
                  <span aria-hidden="true" className={styles.sparkle}>
                    <Sparkles size={18} />
                  </span>
                </article>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
