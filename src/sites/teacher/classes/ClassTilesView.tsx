"use client";

import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { Input } from "@/shared/components/ui/Input";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import {
  MOCK_ATTENDANCE_BY_SESSION,
  MOCK_OBLIGATIONS,
  MOCK_SESSIONS,
  MOCK_STUDENTS,
  MOCK_SUBMISSIONS,
  SAMPLE_TODAY,
  type StudioClass,
} from "../mock";
import studioStyles from "../studio.module.css";
import { ClassMorphSheet } from "./ClassMorphSheet";
import { ClassTile } from "./ClassTile";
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

const PROGRAMS: readonly { value: "ALL" | StudioClass["program"]; label: string }[] = [
  { value: "ALL", label: "Mọi chương trình" },
  { value: "KIDS", label: "Thiếu nhi" },
  { value: "SECONDARY", label: "THCS" },
  { value: "IELTS", label: "IELTS" },
];

const MORPH_NAME = "class-morph";

/**
 * Tile <-> sheet morph with the native View Transitions API: the tile and the open sheet share one
 * view-transition-name, so the browser animates one into the other. No API or reduced motion: plain swap.
 */
function withMorph(tile: HTMLElement | null, opening: boolean, update: () => void) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };
  if (!tile || !doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return;
  }
  if (opening) tile.style.viewTransitionName = MORPH_NAME;
  const vt = doc.startViewTransition(() => {
    flushSync(update);
    // Only one element may hold the name in each snapshot: the sheet when open, the tile when closed.
    tile.style.viewTransitionName = opening ? "" : MORPH_NAME;
  });
  vt.finished.finally(() => {
    tile.style.viewTransitionName = "";
  });
}

export function ClassTilesView({
  classes,
  onCreateNew,
}: {
  classes: readonly (StudioClass & { cancelled?: boolean })[];
  onCreateNew: () => void;
}) {
  const t = useT();
  const [query, setQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<"ALL" | LifecycleStage>("ALL");
  const [programFilter, setProgramFilter] = useState<"ALL" | StudioClass["program"]>("ALL");
  const [openId, setOpenId] = useState<string | null>(null);
  const openCls = openId ? classes.find((c) => c.id === openId) : undefined;
  const tileEl = (id: string) => document.querySelector<HTMLElement>(`[data-class-tile="${id}"]`);

  const stageOf = (c: StudioClass & { cancelled?: boolean }): LifecycleStage =>
    c.cancelled ? "CANCELLED" : lifecycleStage(c, SAMPLE_TODAY);

  const sortedAndFiltered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...classes]
      .filter((c) => {
        const st = stageOf(c);
        if (stageFilter === "ALL" && st === "CANCELLED") return false;
        if (stageFilter !== "ALL" && st !== stageFilter) return false;
        if (programFilter !== "ALL" && c.program !== programFilter) return false;
        if (q && !`${c.code} ${c.name}`.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        const ia = STAGE_ORDER.indexOf(stageOf(a));
        const ib = STAGE_ORDER.indexOf(stageOf(b));
        if (ia !== ib) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        return a.code.localeCompare(b.code);
      });
  }, [classes, query, stageFilter, programFilter]);

  return (
    <div className={styles.page}>
      {/* One row of filters: search + two selects (simplified 2026-12-10, owner) */}
      <div className={styles.filterRow}>
        <div className={styles.filterSearch}>
          <Input
            label={t("Tìm lớp")}
            placeholder={t("Nhập mã hoặc tên lớp...")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className={studioStyles.filterSelect}
          aria-label={t("Lọc theo giai đoạn")}
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value as "ALL" | LifecycleStage)}
        >
          <option value="ALL">{t("Mọi giai đoạn")}</option>
          {[...STAGE_ORDER, "CANCELLED" as const].map((st) => (
            <option key={st} value={st}>
              {`${t(STAGE_LABEL[st])} (${classes.filter((c) => stageOf(c) === st).length})`}
            </option>
          ))}
        </select>
        <select
          className={studioStyles.filterSelect}
          aria-label={t("Lọc theo chương trình")}
          value={programFilter}
          onChange={(e) => setProgramFilter(e.target.value as "ALL" | StudioClass["program"])}
        >
          {PROGRAMS.map((p) => (
            <option key={p.value} value={p.value}>
              {t(p.label)}
            </option>
          ))}
        </select>
        <p className={`${studioStyles.muted} ${styles.num} ${styles.filterCount}`} aria-live="polite">
          {t("{n} lớp", { n: sortedAndFiltered.length })}
        </p>
      </div>

      <div className={styles.tilesGrid}>
        {sortedAndFiltered.map((cls) => {
          const st = stageOf(cls);
          return (
            <ClassTile
              key={cls.id}
              cls={cls}
              stage={st}
              facts={classFacts(cls, CLASS_DATA, SAMPLE_TODAY)}
              onOpen={() => withMorph(tileEl(cls.id), true, () => setOpenId(cls.id))}
            />
          );
        })}

        <button type="button" className={styles.tileAddBtn} onClick={onCreateNew}>
          <Plus size={20} aria-hidden="true" />
          <span>
            <T>Tạo lớp mới</T>
          </span>
        </button>
      </div>

      {openCls ? (
        <ClassMorphSheet
          cls={openCls}
          stage={stageOf(openCls)}
          onClose={() => withMorph(tileEl(openCls.id), false, () => setOpenId(null))}
        />
      ) : null}
    </div>
  );
}
