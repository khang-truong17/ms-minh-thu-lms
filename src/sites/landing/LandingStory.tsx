"use client";

import { Compass, HeartHandshake, Sparkles, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { T } from "@/shared/i18n/T";
import { StatsBlock } from "./LandingStats";
import styles from "./Story.module.css";

type Chapter = {
  id: string;
  mascot: "lulu" | "mimi" | "bobo";
  tone: "pink" | "mint" | "sky";
  Icon: LucideIcon;
  kicker: string;
  title: string;
  body: string;
  fact: string;
};

// Same facts as the former LS-03 banner, three pillars and LS-18 numbers, retold as one story. No new claims.
const CHAPTERS: readonly Chapter[] = [
  {
    id: "path",
    mascot: "lulu",
    tone: "pink",
    Icon: Compass,
    kicker: "Chương 1 · Lộ trình rõ ràng",
    title: "Bé bắt đầu ở thế giới vừa với mình",
    body: "Mỗi bạn nhỏ vào một trong 3 thế giới: Thiếu nhi, THCS (6–9) hoặc IELTS. Bé học 1–1 hoặc trong nhóm nhỏ 10–15 bạn, nên cô Thư theo sát được từng bạn.",
    fact: "3 thế giới · lớp 1–1 hoặc 10–15 bạn",
  },
  {
    id: "skills",
    mascot: "mimi",
    tone: "mint",
    Icon: Sparkles,
    kicker: "Chương 2 · Tương tác mỗi ngày",
    title: "Mỗi tuần một bước, đủ cả 4 kỹ năng",
    body: "Trên lớp, bé nghe, nói, đọc, viết cùng cô và các bạn. Về nhà, bé ôn lại bằng Flashcard, Mini Games và bài tự luyện vừa sức.",
    fact: "Nghe · Nói · Đọc · Viết",
  },
  {
    id: "parent",
    mascot: "bobo",
    tone: "sky",
    Icon: HeartHandshake,
    kicker: "Chương 3 · Minh bạch hàng tuần",
    title: "Ba mẹ cùng đồng hành",
    body: "Mỗi tuần, ba mẹ xem chuyên cần, bài tập, điểm số và nhận xét của cô Thư, để cả nhà cùng thấy bé tiến bộ.",
    fact: "Nhận xét từ cô Thư mỗi tuần",
  },
];

const TONE = { pink: styles.tonePink, mint: styles.toneMint, sky: styles.toneSky } as const;

/**
 * LS-03 story: replaces the separate entrance banner, three pillars and numbers sections.
 * Desktop: a sticky "storybook page" shows the mascot of the chapter in view; the text column scrolls normally (no scroll hijack).
 * Mobile: each chapter carries its own mascot. Mascots are decorative; the chapter text carries the meaning.
 */
export function StorySection() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>("[data-chapter]");
    if (!items?.length) return;
    // a chapter becomes active when it crosses the middle band of the viewport
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.chapter));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="ls-03" className={styles.section} aria-labelledby="ls-03-title">
      <div className={styles.inner}>
        <header className={styles.prologue}>
          <p className={styles.eyebrow}>
            <T>Câu chuyện của bé ở lớp cô Minh Thư</T>
          </p>
          <h2 id="ls-03-title" className={styles.title}>
            <T>Bước vào Thế giới Tiếng Anh nhẹ nhàng và có lộ trình</T>
          </h2>
          <p className={styles.lead}>
            <T>Học tiếng Anh không cần áp lực học vẹt hay ganh đua điểm số. Lớp học của cô Minh Thư kết nối giờ học trực tiếp trên lớp với bài tự luyện vừa sức tại nhà để học sinh tiến bộ đều đặn mỗi tuần.</T>
          </p>
          <p className={styles.draftNote}>
            <T>Bản nháp nội dung, chờ cô Thư duyệt</T>
          </p>
        </header>

        <div className={styles.book}>
          <div aria-hidden="true" className={styles.stage}>
            <div className={`${styles.page} ${TONE[CHAPTERS[active].tone]}`}>
              {CHAPTERS.map((c, i) => (
                <span key={c.id} className={styles.stageMascot} data-active={i === active || undefined}>
                  <MascotFigure name={c.mascot} size={200} />
                </span>
              ))}
              <span className={styles.pageNumber}>{active + 1} / {CHAPTERS.length}</span>
            </div>
            <ol className={styles.dots}>
              {CHAPTERS.map((c, i) => (
                <li key={c.id} data-active={i === active || undefined} className={TONE[c.tone]} />
              ))}
            </ol>
          </div>

          <ol ref={listRef} className={styles.chapters}>
            {CHAPTERS.map((c, i) => {
              const Icon = c.Icon;
              return (
                <li
                  key={c.id}
                  data-chapter={i}
                  data-active={i === active || undefined}
                  className={`${styles.chapter} ${TONE[c.tone]}`}
                >
                  <span aria-hidden="true" className={styles.node}>
                    {i + 1}
                  </span>
                  <article className={styles.card}>
                    <span aria-hidden="true" className={styles.inlineMascot}>
                      <MascotFigure name={c.mascot} size={88} />
                    </span>
                    <p className={styles.kicker}>
                      <Icon size={16} aria-hidden="true" /> <T>{c.kicker}</T>
                    </p>
                    <h3 className={styles.chapterTitle}>
                      <T>{c.title}</T>
                    </h3>
                    <p className={styles.body}>
                      <T>{c.body}</T>
                    </p>
                    <p className={styles.fact}>
                      <T>{c.fact}</T>
                    </p>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>

        <div className={styles.epilogue}>
          <h3 className={styles.epilogueTitle}>
            <T>Hành trang bé mang theo</T>
          </h3>
          <p className={styles.lead}>
            <T>Một thế giới tiếng Anh nhỏ, đủ đầy cho mỗi bạn nhỏ.</T>
          </p>
          <StatsBlock />
        </div>
      </div>
    </section>
  );
}
