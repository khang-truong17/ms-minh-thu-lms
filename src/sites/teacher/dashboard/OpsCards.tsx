"use client";

import Link from "next/link";
import { useI18n } from "@/shared/i18n/I18nProvider";
import { MOCK_AUDIT_EVENTS, MOCK_STUDENTS, SAMPLE_TODAY } from "../mock";
import charts from "./dashboard.module.css";
import { auditTone, packageRows, recentAudit } from "./ops";
import styles from "./ops.module.css";

const R = 16;
const C = 2 * Math.PI * R;

/** Progress ring; the number beside it carries the meaning, so the ring is decorative. */
function Ring({ pct, warn }: { pct: number; warn: boolean }) {
  return (
    <svg className={styles.ring} data-warn={warn || undefined} viewBox="0 0 40 40" aria-hidden="true">
      <circle className={styles.ringTrack} cx="20" cy="20" r={R} />
      {pct > 0 ? (
        <circle
          className={styles.ringBar}
          cx="20"
          cy="20"
          r={R}
          strokeDasharray={`${(pct / 100) * C} ${C}`}
          transform="rotate(-90 20 20)"
        />
      ) : null}
      <text x="20" y="20" className={styles.ringText} dominantBaseline="central" textAnchor="middle">
        {pct}%
      </text>
    </svg>
  );
}

/** Second dashboard row: who needs a renewal reminder, and what happened lately. */
export function OpsCards() {
  const { t } = useI18n();
  const packages = packageRows(MOCK_STUDENTS);
  const events = recentAudit(MOCK_AUDIT_EVENTS);
  const when = (at: string) => {
    const time = at.slice(11, 16);
    return at.slice(0, 10) === SAMPLE_TODAY
      ? t("Hôm nay {time}", { time })
      : `${time} · ${at.slice(8, 10)}/${at.slice(5, 7)}`;
  };

  return (
    <div className={charts.grid}>
      <section className={charts.card} aria-labelledby="ops-packages">
        <h2 id="ops-packages" className={charts.cardTitle}>
          {t("Gói học của học viên")}
        </h2>
        <p className={`${charts.cardSub} ${styles.sub}`}>{t("Ai sắp hết buổi xếp trước, để kịp nhắc phụ huynh gia hạn")}</p>
        <ul className={styles.list}>
          {packages.map((p) => (
            <li key={p.id} className={styles.pkg}>
              <Ring pct={p.pct} warn={p.renew} />
              <span className={styles.pkgText}>
                <span className={styles.name}>{p.name}</span>
                <span className={styles.meta}>{p.className}</span>
              </span>
              <span className={styles.pkgRight}>
                <span className={styles.left}>{t("Còn {n}/{total} buổi", { n: p.left, total: p.total })}</span>
                {p.renew ? <span className={styles.renew}>{t("Nhắc gia hạn")}</span> : null}
              </span>
            </li>
          ))}
        </ul>
        <Link href="/studio/students" className={styles.more}>
          {t("Xem tất cả học viên")}
        </Link>
      </section>

      <section className={charts.card} aria-labelledby="ops-activity">
        <h2 id="ops-activity" className={charts.cardTitle}>
          {t("Hoạt động gần đây")}
        </h2>
        <p className={`${charts.cardSub} ${styles.sub}`}>{t("Từ nhật ký thao tác (audit)")}</p>
        <ol className={styles.timeline}>
          {events.map((e) => (
            <li key={e.id} className={styles.event} data-tone={auditTone(e.action)}>
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.eventBody}>
                <span className={styles.eventHead}>
                  <span className={styles.name}>{e.summary}</span>
                  <time className={styles.meta} dateTime={e.occurredAt.replace(" ", "T")}>
                    {when(e.occurredAt)}
                  </time>
                </span>
                <span className={styles.meta}>{e.actor}</span>
              </span>
            </li>
          ))}
        </ol>
        <Link href="/studio/settings" className={styles.more}>
          {t("Mở nhật ký đầy đủ")}
        </Link>
      </section>
    </div>
  );
}
