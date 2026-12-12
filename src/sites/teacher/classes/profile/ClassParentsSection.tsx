"use client";

import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { T } from "@/shared/i18n/T";
import { MOCK_GUARDIANS } from "../../mock";
import studioStyles from "../../studio.module.css";
import type { ClassFacts } from "../classModel";
import styles from "../classes.module.css";

export function ClassParentsSection({ facts }: { facts: ClassFacts }) {
  const studentNames = new Set(facts.students.map((s) => s.fullName));
  const guardians = MOCK_GUARDIANS.filter((g) => studentNames.has(g.studentName));

  return (
    <section id="parents" className={styles.profileSection} aria-labelledby="parents-heading">
      <div className={studioStyles.rowBetween}>
        <h2 id="parents-heading" className={studioStyles.cardTitle}>
          <T>Phụ huynh</T>
        </h2>
        <ButtonLink href="/studio/notifications" variant="secondary">
          <T>Gửi thông báo cho lớp</T>
        </ButtonLink>
      </div>
      <Card>
        {guardians.length === 0 ? (
          <p className={studioStyles.muted} style={{ margin: 0 }}>
            <T>Chưa có thông tin phụ huynh của lớp này.</T>
          </p>
        ) : (
          <ul className={styles.todayList}>
            {guardians.map((g) => (
              <li key={g.id} className={styles.todayRow}>
                <span>
                  <strong>{g.name}</strong> ({g.relation} · {g.studentName})
                </span>
                <span className={`${studioStyles.muted} ${styles.num}`}>
                  {g.phone}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </section>
  );
}
