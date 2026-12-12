"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { Input } from "@/shared/components/ui/Input";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import {
  MOCK_ATTENDANCE_BY_SESSION,
  MOCK_CLASSES,
  MOCK_OBLIGATIONS,
  MOCK_SESSIONS,
  MOCK_STUDENTS,
  MOCK_SUBMISSIONS,
  SAMPLE_TODAY,
} from "../mock";
import studioStyles from "../studio.module.css";
import { ClassRailItem } from "./ClassRailItem";
import {
  STAGE_LABEL,
  STAGE_ORDER,
  classFacts,
  lifecycleStage,
  type LifecycleStage,
} from "./classModel";
import styles from "./classes.module.css";

const CLASS_DATA = {
  sessions: MOCK_SESSIONS,
  attendanceBySession: MOCK_ATTENDANCE_BY_SESSION,
  students: MOCK_STUDENTS,
  submissions: MOCK_SUBMISSIONS,
  obligations: MOCK_OBLIGATIONS,
};

export function ClassRail({ onSelect }: { onSelect?: () => void }) {
  const t = useT();
  const params = useParams<{ classId?: string }>();
  const activeId = params?.classId;
  const [query, setQuery] = useState("");
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOCK_CLASSES.filter((c) => {
      if (q && !`${c.code} ${c.name}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query]);

  const flatOrdered = useMemo(() => {
    const out: { cls: (typeof MOCK_CLASSES)[number]; stage: LifecycleStage }[] = [];
    for (const st of STAGE_ORDER) {
      for (const c of filtered) {
        if (lifecycleStage(c, SAMPLE_TODAY) === st) out.push({ cls: c, stage: st });
      }
    }
    return out;
  }, [filtered]);

  const defaultFocusIdx = Math.max(
    0,
    flatOrdered.findIndex((x) => x.cls.id === activeId),
  );

  function moveFocus(fromIdx: number, dir: -1 | 1) {
    if (flatOrdered.length === 0) return;
    const nextIdx = (fromIdx + dir + flatOrdered.length) % flatOrdered.length;
    itemRefs.current[nextIdx]?.focus();
  }

  let runningIndex = 0;

  return (
    <div className={styles.railWrap}>
      <Link href="/studio/classes" className={studioStyles.kpiLink}>
        ← <T>Tất cả lớp</T>
      </Link>

      <Input
        label={t("Tìm lớp")}
        placeholder={t("Nhập mã hoặc tên lớp...")}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <nav aria-label={t("Danh sách lớp")}>
        {STAGE_ORDER.map((st) => {
          const group = flatOrdered.filter((x) => x.stage === st);
          if (group.length === 0) return null;
          return (
            <div key={st}>
              <p className={styles.railGroupTitle}>
                <T>{STAGE_LABEL[st]}</T> · <span className={styles.num}>{group.length}</span>
              </p>
              <ul className={styles.railList}>
                {group.map(({ cls }) => {
                  const idx = runningIndex++;
                  return (
                    <ClassRailItem
                      key={cls.id}
                      cls={cls}
                      stage={st}
                      facts={classFacts(cls, CLASS_DATA, SAMPLE_TODAY)}
                      active={cls.id === activeId}
                      tabIndex={idx === defaultFocusIdx ? 0 : -1}
                      onFocusMove={(dir) => moveFocus(idx, dir)}
                      onSelect={onSelect}
                      linkRef={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                    />
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>
    </div>
  );
}
