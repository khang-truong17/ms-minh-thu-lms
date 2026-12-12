"use client";

import { Card } from "@/shared/components/ui/Card";
import { T } from "@/shared/i18n/T";
import { MOCK_COURSES, type StudioClass } from "../../mock";
import studioStyles from "../../studio.module.css";
import type { LifecycleStage } from "../classModel";
import styles from "../classes.module.css";

export function ClassCurriculumSection({
  cls,
  stage,
}: {
  cls: StudioClass;
  stage: LifecycleStage;
}) {
  const course = MOCK_COURSES.find((c) => c.program === cls.program);

  return (
    <section id="curriculum" className={styles.profileSection} aria-labelledby="curriculum-heading">
      <h2 id="curriculum-heading" className={studioStyles.cardTitle}>
        <T>Chương trình học</T>
      </h2>
      <Card>
        {!course || course.units.length === 0 ? (
          <p className={studioStyles.muted} style={{ margin: 0 }}>
            <T>Chưa có chương trình học gắn với lớp này.</T>
          </p>
        ) : (
          <div className={studioStyles.stack}>
            <p className={studioStyles.muted} style={{ margin: 0 }}>
              {course.title} (v{course.versionNo})
            </p>
            <ul className={styles.taskList}>
              {course.units.map((u) => {
                const isSummit = u.stationKind === "SUMMIT_EXAM";
                const highlight = isSummit && stage === "GRADUATING";
                return (
                  <li
                    key={u.id}
                    className={`${styles.taskRow} ${highlight ? styles.summitHighlight : ""}`}
                  >
                    <span>
                      <strong>
                        {u.position}. {u.title}
                      </strong>
                      {isSummit && (
                        <>
                          {" "}
                          <span
                            className={`${studioStyles.badge} ${studioStyles.badgeWarning}`}
                            style={{ textTransform: "none" }}
                          >
                            <T>Kiểm tra cuối khóa</T>
                          </span>
                        </>
                      )}
                    </span>
                    <span className={`${studioStyles.muted} ${styles.num}`}>
                      <T vars={{ count: u.lessonCount }}>{"{count} buổi"}</T>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </Card>
    </section>
  );
}
