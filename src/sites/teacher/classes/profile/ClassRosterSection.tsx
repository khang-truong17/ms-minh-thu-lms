"use client";

import { Card } from "@/shared/components/ui/Card";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import type { AccountStatus } from "../../mock";
import studioStyles from "../../studio.module.css";
import type { ClassFacts } from "../classModel";
import styles from "../classes.module.css";

const ACCOUNT_LABEL: Readonly<Record<AccountStatus, string>> = {
  ACTIVE: "Đang hoạt động",
  PENDING_ACTIVATION: "Chờ kích hoạt",
  DEACTIVATED: "Đã tạm ngưng",
  LOCKED: "Đang khóa",
};

export function ClassRosterSection({ facts }: { facts: ClassFacts }) {
  const t = useT();
  return (
    <section id="students" className={styles.profileSection} aria-labelledby="students-heading">
      <h2 id="students-heading" className={studioStyles.cardTitle}>
        <T>Học viên</T>
      </h2>
      <Card>
        {facts.students.length === 0 ? (
          <p className={studioStyles.muted} style={{ margin: 0 }}>
            <T>Chưa có học viên nào trong lớp này.</T>
          </p>
        ) : (
          <div className={styles.tableScroll} tabIndex={0} role="region" aria-label={t("Học viên")}>
            <table className={styles.simpleTable}>
              <thead>
                <tr>
                  <th><T>Học viên</T></th>
                  <th><T>Tài khoản</T></th>
                  <th><T>Số buổi</T></th>
                  <th><T>Phụ huynh</T></th>
                  <th><T>Hoạt động gần nhất</T></th>
                </tr>
              </thead>
              <tbody>
                {facts.students.map((st) => {
                  const left = Math.max(0, st.sessionsTotal - st.sessionsUsed);
                  return (
                    <tr key={st.id}>
                      <td>
                        <strong>{st.fullName}</strong>
                      </td>
                      <td>
                        <T>{ACCOUNT_LABEL[st.accountStatus]}</T>
                      </td>
                      <td className={styles.num}>
                        {st.sessionsUsed}/{st.sessionsTotal}{" "}
                        {left <= 4 && (
                          <span
                            className={`${studioStyles.badge} ${studioStyles.badgeWarning}`}
                            style={{ textTransform: "none" }}
                          >
                            <T>Sắp hết buổi</T>
                          </span>
                        )}
                      </td>
                      <td>{st.parentName}</td>
                      <td className={styles.num}>{st.lastActiveAt}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </section>
  );
}
