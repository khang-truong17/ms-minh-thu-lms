"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Filter, HelpCircle } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { Dialog } from "@/shared/components/ui/Dialog";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { useI18n, useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { FORMAT_GUIDES, getFormatGuide } from "../classFormats";
import { TONE_CLASS } from "../formats/FormatKit";
import type { ClassFormat, ClassItem, ProgramSlug } from "../mock";
import { AgendaList } from "./AgendaList";
import styles from "./Calendar.module.css";
import {
  addDays,
  dayMonth,
  expandEvents,
  nextOpening,
  parseIso,
  stepAnchor,
  todayInVietnam,
  viewRange,
  type CalendarEvent,
  type CalendarView,
  type IsoDate,
} from "./calendarModel";
import { EventDialog, ShortcutsDialog } from "./EventDialog";
import { MiniMonth } from "./MiniMonth";
import { MonthGrid, type ViewportKind } from "./MonthGrid";
import { TimeGrid } from "./TimeGrid";
import { UpcomingOpenings } from "./UpcomingOpenings";

const DESKTOP_VIEWS: readonly { id: CalendarView; label: string }[] = [
  { id: "day", label: "Ngày" },
  { id: "week", label: "Tuần" },
  { id: "month", label: "Tháng" },
  { id: "agenda", label: "Lịch trình" },
];

const MOBILE_VIEWS: readonly { id: CalendarView; label: string }[] = [
  { id: "agenda", label: "Lịch trình" },
  { id: "day", label: "Ngày" },
  { id: "3day", label: "3 ngày" },
  { id: "month", label: "Tháng" },
];

const CLASS_FORMATS: readonly ClassFormat[] = FORMAT_GUIDES.map((g) => g.id);

const PROGRAMS: readonly { id: ProgramSlug; label: string }[] = [
  { id: "kids", label: "Thiếu nhi" },
  { id: "secondary", label: "THCS" },
  { id: "ielts", label: "IELTS" },
];
const VALID_VIEWS = new Set<CalendarView>(["day", "3day", "week", "month", "agenda"]);
const ISO_RE = /^\d{4}-\d{2}-\d{2}$/;

function detectViewport(): ViewportKind {
  if (typeof window === "undefined") return "desktop";
  if (window.innerWidth < 768) return "mobile";
  if (window.innerWidth < 1024) return "tablet";
  return "desktop";
}

function buildDaySpan(from: IsoDate, to: IsoDate): IsoDate[] {
  const days: IsoDate[] = [];
  let cur = from;
  while (cur <= to && days.length < 180) {
    days.push(cur);
    cur = addDays(cur, 1);
  }
  return days;
}

export function ClassCalendar({ classes }: { classes: readonly ClassItem[] }) {
  const { locale } = useI18n();
  const t = useT();

  const [hydrated, setHydrated] = useState(false);
  const [today, setToday] = useState<IsoDate | null>(null);
  const [viewport, setViewport] = useState<ViewportKind>("desktop");
  const [view, setView] = useState<CalendarView>("week");
  const [anchor, setAnchor] = useState<IsoDate>("2026-12-10");
  const [formats, setFormats] = useState<Set<ClassFormat>>(() => new Set(CLASS_FORMATS));
  const [program, setProgram] = useState<"all" | ProgramSlug>("all");
  const [agendaWeeks, setAgendaWeeks] = useState(4);

  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Hydrate URL params, todayInVietnam, and responsive viewport on mount.
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const vp = detectViewport();
      setViewport(vp);
      const vnToday = todayInVietnam();
      setToday(vnToday);

      const params = new URLSearchParams(window.location.search);
      const vParam = params.get("v") as CalendarView | null;
      const dParam = params.get("d");
      const fParam = params.get("f");
      const pParam = params.get("p");

      if (vParam && VALID_VIEWS.has(vParam)) {
        if (vp === "mobile" && vParam === "week") setView("agenda");
        else if (vp !== "mobile" && vParam === "3day") setView("week");
        else setView(vParam);
      } else {
        setView(vp === "mobile" ? "agenda" : "week");
      }

      if (dParam && ISO_RE.test(dParam) && !Number.isNaN(parseIso(dParam))) {
        setAnchor(dParam);
      } else {
        setAnchor(vnToday);
      }

      if (fParam !== null) {
        const parsed = fParam
          .split(",")
          .filter((x): x is ClassFormat => (CLASS_FORMATS as readonly string[]).includes(x));
        if (parsed.length > 0) setFormats(new Set(parsed));
      }

      if (pParam && PROGRAMS.some((p) => p.id === pParam)) {
        setProgram(pParam as ProgramSlug);
      }

      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    function onResize() {
      const vp = detectViewport();
      setViewport(vp);
      setView((prev) => {
        if (vp === "mobile" && prev === "week") return "agenda";
        if (vp !== "mobile" && prev === "3day") return "week";
        return prev;
      });
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Sync URL query params without triggering Next.js router navigation.
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams(window.location.search);
    params.set("v", view);
    params.set("d", anchor);
    if (formats.size === CLASS_FORMATS.length) params.delete("f");
    else params.set("f", Array.from(formats).join(","));
    if (program === "all") params.delete("p");
    else params.set("p", program);
    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  }, [hydrated, view, anchor, formats, program]);

  // Keyboard shortcuts (§11).
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (selectedEvent || shortcutsOpen || mobileFiltersOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === "t") {
        e.preventDefault();
        setAnchor(todayInVietnam());
      } else if (key === "d" || key === "1") {
        e.preventDefault();
        setView("day");
      } else if (key === "w" || key === "2") {
        e.preventDefault();
        setView(viewport === "mobile" ? "3day" : "week");
      } else if (key === "m" || key === "3") {
        e.preventDefault();
        setView("month");
      } else if (key === "a" || key === "4") {
        e.preventDefault();
        setView("agenda");
      } else if (key === "n" || key === "j") {
        e.preventDefault();
        setAnchor((a) => stepAnchor(view, a, 1));
      } else if (key === "p" || key === "k") {
        e.preventDefault();
        setAnchor((a) => stepAnchor(view, a, -1));
      } else if (e.key === "?") {
        e.preventDefault();
        setShortcutsOpen(true);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedEvent, shortcutsOpen, mobileFiltersOpen, view, viewport]);

  const classById = useMemo(() => new Map(classes.map((c) => [c.id, c])), [classes]);

  const filteredClasses = useMemo(
    () =>
      classes.filter(
        (c) => formats.has(c.format) && (program === "all" || c.programSlug === program),
      ),
    [classes, formats, program],
  );

  const openingDates = useMemo(() => {
    const set = new Set<IsoDate>();
    for (const c of filteredClasses) {
      if (c.startsOn) set.add(c.startsOn);
    }
    return set;
  }, [filteredClasses]);

  const range = useMemo(() => {
    const base = viewRange(view, anchor);
    if (view === "agenda") {
      return { from: anchor, to: addDays(anchor, agendaWeeks * 7 - 1) };
    }
    return base;
  }, [view, anchor, agendaWeeks]);

  const days = useMemo(() => buildDaySpan(range.from, range.to), [range]);

  const events = useMemo(
    () => expandEvents(filteredClasses, range.from, range.to),
    [filteredClasses, range],
  );

  const tag = locale === "en" ? "en-GB" : "vi-VN";
  const periodTitle = useMemo(() => {
    if (view === "day") {
      return new Intl.DateTimeFormat(tag, {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(parseIso(anchor)));
    }
    if (view === "month") {
      return new Intl.DateTimeFormat(tag, {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(parseIso(anchor)));
    }
    const fmt = new Intl.DateTimeFormat(tag, {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
    return `${fmt.format(new Date(parseIso(range.from)))} – ${fmt.format(
      new Date(parseIso(range.to)),
    )}`;
  }, [view, anchor, range, tag]);

  function toggleFormat(fmt: ClassFormat) {
    setFormats((prev) => {
      const next = new Set(prev);
      if (next.has(fmt)) next.delete(fmt);
      else next.add(fmt);
      return next;
    });
  }

  function handleJump(date: IsoDate) {
    setAnchor(date);
    setAgendaWeeks(4);
    setView((prev) => (prev === "month" ? (viewport === "mobile" ? "3day" : "week") : prev));
  }

  function renderFilterControls(idPrefix: string) {
    return (
      <>
        <div className={styles.filterGroup}>
          <h3 className={styles.filterTitle}>
            <T>Hình thức</T>
          </h3>
          {CLASS_FORMATS.map((fmt) => {
            const guide = getFormatGuide(fmt);
            const checked = formats.has(fmt);
            return (
              <label key={fmt} className={styles.checkLabel}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleFormat(fmt)}
                />
                <span className={`${styles.swatch} ${TONE_CLASS[guide.tone]}`} aria-hidden="true" />
                <span>{t(guide.short)}</span>
              </label>
            );
          })}
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor={`${idPrefix}-program`} className={styles.filterTitle}>
            <T>Chương trình</T>
          </label>
          <select
            id={`${idPrefix}-program`}
            className={styles.select}
            value={program}
            onChange={(e) => setProgram(e.target.value as "all" | ProgramSlug)}
          >
            <option value="all">{t("Tất cả chương trình")}</option>
            {PROGRAMS.map((p) => (
              <option key={p.id} value={p.id}>
                {t(p.label)}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.flexBanner}>
          <strong>
            <T>Lớp kèm 1-1: lịch linh hoạt</T>
          </strong>
          <span>
            <T>Học viên và cô Minh Thư thống nhất giờ học riêng theo tuần.</T>
          </span>
        </div>
      </>
    );
  }

  const nextOp = useMemo(
    () => (events.length === 0 ? nextOpening(filteredClasses, anchor) : null),
    [events.length, filteredClasses, anchor],
  );

  const viewTabs = viewport === "mobile" ? MOBILE_VIEWS : DESKTOP_VIEWS;
  const effectiveToday = today ?? ("" as IsoDate);

  return (
    <div className={styles.page}>
      <UpcomingOpenings classes={classes} today={today} onJump={handleJump} />

      <div className={styles.shell}>
        <aside className={styles.sidebar} aria-label={t("Bộ lọc lịch học")}>
          <MiniMonth
            key={anchor.slice(0, 7)}
            anchor={anchor}
            today={effectiveToday}
            openingDates={openingDates}
            onSelectDate={(d) => {
              setAnchor(d);
              setView("day");
            }}
          />
          {renderFilterControls("sidebar")}
        </aside>

        <div className={styles.mainPanel}>
          <div className={styles.tabletFilters}>{renderFilterControls("tablet")}</div>

          <div className={styles.toolbar}>
            <div className={styles.toolbarLeft}>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setAnchor(today ?? todayInVietnam())}
              >
                <T>Hôm nay</T>
              </Button>
              <button
                type="button"
                className={styles.iconBtn}
                aria-label={t("Kỳ trước")}
                onClick={() => setAnchor((a) => stepAnchor(view, a, -1))}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.iconBtn}
                aria-label={t("Kỳ sau")}
                onClick={() => setAnchor((a) => stepAnchor(view, a, 1))}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
              <h2 className={styles.periodTitle} aria-live="polite">
                {periodTitle.charAt(0).toUpperCase() + periodTitle.slice(1)}
              </h2>
            </div>

            <div className={styles.toolbarRight}>
              <button
                type="button"
                className={styles.mobileFilterBtn}
                onClick={() => setMobileFiltersOpen(true)}
              >
                <Filter size={16} aria-hidden="true" />
                <T>Bộ lọc</T>
              </button>

              <div className={styles.viewSwitcher} role="group" aria-label={t("Chế độ xem lịch")}>
                {viewTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={styles.viewBtn}
                    aria-pressed={view === tab.id}
                    onClick={() => setView(tab.id)}
                  >
                    <T>{tab.label}</T>
                  </button>
                ))}
              </div>

              <button
                type="button"
                className={styles.iconBtn}
                aria-label={t("Phím tắt")}
                onClick={() => setShortcutsOpen(true)}
              >
                <HelpCircle size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          {events.length === 0 ? (
            <div className={styles.emptyJumpWrap}>
              <EmptyState
                title={<T>Không có buổi học nào trong khoảng thời gian này</T>}
                message={
                  filteredClasses.length === 0 ? (
                    <T>Bạn đã tắt hết bộ lọc hình thức hoặc chương trình.</T>
                  ) : (
                    <T>Thử chuyển sang tuần khai giảng hoặc mở rộng bộ lọc.</T>
                  )
                }
              />
              {nextOp && (
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => setAnchor(nextOp.date)}
                >
                  {`${t("Nhảy tới khai giảng tiếp theo")} (${dayMonth(nextOp.date)})`}
                </Button>
              )}
              {filteredClasses.length === 0 && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setFormats(new Set(CLASS_FORMATS));
                    setProgram("all");
                  }}
                >
                  <T>Đặt lại bộ lọc</T>
                </Button>
              )}
            </div>
          ) : view === "month" ? (
            <MonthGrid
              anchor={anchor}
              events={events}
              today={effectiveToday}
              viewport={viewport}
              onSelectEvent={setSelectedEvent}
              onSelectDay={(d) => {
                setAnchor(d);
                setView("day");
              }}
            />
          ) : view === "agenda" ? (
            <AgendaList
              days={days}
              events={events}
              classById={classById}
              onSelectEvent={setSelectedEvent}
              onLoadMore={() => setAgendaWeeks((w) => w + 4)}
            />
          ) : (
            <TimeGrid
              days={days}
              events={events}
              today={effectiveToday}
              onSelectEvent={setSelectedEvent}
            />
          )}
        </div>
      </div>

      <Dialog
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        title={<T>Bộ lọc</T>}
        closeLabel={t("Đóng")}
      >
        <div className={styles.dialogBody}>{renderFilterControls("mobile")}</div>
      </Dialog>

      <EventDialog
        event={selectedEvent}
        cls={selectedEvent ? classById.get(selectedEvent.classId) : undefined}
        onClose={() => setSelectedEvent(null)}
      />

      <ShortcutsDialog open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
    </div>
  );
}
