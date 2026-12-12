"use client";

import { CalendarClock, CalendarDays, CalendarPlus, CalendarX, Check } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { ScheduleListView } from "@/shared/components/schedule/ScheduleListView";
import type { ScheduleItem } from "@/shared/components/schedule/scheduleListLogic";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Dialog } from "@/shared/components/ui/Dialog";
import { Input } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { PageStats } from "../components/PageParts";
import { MOCK_CLASSES, MOCK_SESSIONS, SAMPLE_TODAY, type StudioSession } from "../mock";
import styles from "../studio.module.css";

function hasOverlap(
  existing: StudioSession[],
  date: string,
  startTime: string,
  endTime: string,
): StudioSession | undefined {
  return existing.find(
    (s) =>
      s.status !== "CANCELLED" &&
      s.date === date &&
      startTime < s.endTime &&
      endTime > s.startTime,
  );
}

export function ScheduleView() {
  const t = useT();
  const [sessions, setSessions] = useState<StudioSession[]>(MOCK_SESSIONS);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [classId, setClassId] = useState(MOCK_CLASSES[0]?.id ?? "cls-01");
  const [title, setTitle] = useState(() => t("Buổi học bù / Định kỳ"));
  const [date, setDate] = useState(SAMPLE_TODAY);
  const [startTime, setStartTime] = useState("18:30");
  const [endTime, setEndTime] = useState("20:00");
  const [makeupForId, setMakeupForId] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [banner, setBanner] = useState<string | null>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  const scheduleItems: ScheduleItem[] = useMemo(
    () =>
      sessions.map((s) => ({
        id: s.id,
        title: `${s.className} · ${s.title}${s.makeupForSessionId ? t(" (Buổi bù)") : ""}`,
        type: "class",
        status:
          s.status === "CANCELLED"
            ? "cancelled"
            : s.status === "DONE"
              ? "completed"
              : "upcoming",
        dateLabel: s.date,
        timeRange: `${s.startTime}–${s.endTime}`,
        teacherName: t("Cô Minh Thư"),
        roomLabel: s.roomOrUrl,
        meeting_url: s.format === "ONLINE" ? s.roomOrUrl : undefined,
      })),
    [sessions, t],
  );

  function handleAddSession() {
    setFormError(null);
    if (startTime >= endTime) {
      setFormError(t("Giờ kết thúc phải sau giờ bắt đầu."));
      return;
    }
    const conflict = hasOverlap(sessions, date, startTime, endTime);
    if (conflict) {
      setFormError(
        t(
          'Trùng giờ dạy (C-24) với buổi "{className} ({startTime}–{endTime})". Dữ liệu form được giữ nguyên để bạn chỉnh lại.',
          { className: conflict.className, startTime: conflict.startTime, endTime: conflict.endTime },
        ),
      );
      return;
    }
    const cls = MOCK_CLASSES.find((c) => c.id === classId);
    const created: StudioSession = {
      id: `ses-${Date.now()}`,
      classId,
      className: cls ? `${cls.code} · ${cls.name}` : t("Lớp học"),
      title: title.trim() || t("Buổi học mới"),
      date,
      startTime,
      endTime,
      format: cls?.format === "ONLINE" ? "ONLINE" : "OFFLINE",
      roomOrUrl: cls?.roomOrUrl ?? t("Phòng 101"),
      status: "SCHEDULED",
      makeupForSessionId: makeupForId || undefined,
    };
    setSessions((prev) => [...prev, created]);
    setDialogOpen(false);
    setBanner(
      t('Đã lưu buổi học "{title}" ngày {date} ({startTime}–{endTime}).', {
        title: created.title,
        date: created.date,
        startTime: created.startTime,
        endTime: created.endTime,
      }),
    );
    window.requestAnimationFrame(() => bannerRef.current?.focus());
  }

  function handleCancelSession(id: string) {
    setSessions((prev) => prev.map((s) => (s.id === id ? { ...s, status: "CANCELLED" } : s)));
    setBanner(t("Đã hủy buổi học và cập nhật lịch."));
  }

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-05 · Lịch dạy & Kiểm tra trùng giờ</T>
          </p>
          <h1 className={styles.title}>
            <T>Lịch dạy cô Minh Thư</T>
          </h1>
          <p className={styles.subtitle}>
            <T>Chặn chồng giờ dạy trên cùng 1 giáo viên (C-24) và hỗ trợ gắn buổi bù (makeup_for_session_id).</T>
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => {
            setFormError(null);
            setDialogOpen(true);
          }}
        >
          <CalendarPlus size={16} aria-hidden /> <T>Tạo lịch / Buổi bù</T>
        </Button>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Buổi hôm nay"), value: sessions.filter((s) => s.date === SAMPLE_TODAY && s.status !== "CANCELLED").length, icon: CalendarDays },
          { label: t("Đã lên lịch"), value: sessions.filter((s) => s.status === "SCHEDULED").length, icon: CalendarClock },
          { label: t("Đã dạy"), value: sessions.filter((s) => s.status === "DONE").length, icon: Check },
          { label: t("Hủy hoặc dời"), value: sessions.filter((s) => s.status === "CANCELLED" || s.status === "MOVED").length, icon: CalendarX },
        ]}
      />

      {banner ? (
        <div ref={bannerRef} tabIndex={-1}>
          <StatusBanner kind="success">{banner}</StatusBanner>
        </div>
      ) : null}

      <div className={styles.grid2}>
        <ScheduleListView title={t("Danh sách buổi học")} items={scheduleItems} />

        <Card tone="sky">
          <h2 className={`${styles.sectionTitle} ${styles.skySectionAccent}`}>
            <T>Thao tác nhanh trên buổi học</T>
          </h2>
          <div className={styles.stack}>
            {sessions.map((s) => (
              <div key={s.id} className={styles.rowBetween}>
                <div>
                  <strong>{s.className}</strong>
                  <p className={styles.muted}>
                    {s.date} · {s.startTime}–{s.endTime} · {s.status}
                  </p>
                </div>
                {s.status === "SCHEDULED" ? (
                  <Button variant="outline" onClick={() => handleCancelSession(s.id)}>
                    <T>Hủy buổi</T>
                  </Button>
                ) : null}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title={t("Tạo buổi học / Buổi bù")}
        footer={
          <>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              <T>Đóng</T>
            </Button>
            <Button variant="primary" onClick={handleAddSession}>
              <T>Lưu lịch dạy</T>
            </Button>
          </>
        }
      >
        <div className={styles.stack}>
          {formError ? <StatusBanner kind="error">{formError}</StatusBanner> : null}

          <div className={styles.formGrid}>
            <div>
              <label className={styles.muted} htmlFor="sch-cls">
                <T>Lớp học</T>
              </label>
              <select
                id="sch-cls"
                className={styles.filterSelect}
                style={{ width: "100%" }}
                value={classId}
                onChange={(e) => setClassId(e.target.value)}
              >
                {MOCK_CLASSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} · {c.name}
                  </option>
                ))}
              </select>
            </div>

            <Input label={t("Ngày học")} type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            <Input
              label={t("Giờ bắt đầu")}
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
            <Input
              label={t("Giờ kết thúc")}
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />

            <div className={styles.fullSpan}>
              <Input label={t("Nội dung buổi học")} value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div className={styles.fullSpan}>
              <label className={styles.muted} htmlFor="sch-makeup">
                <T>Bù cho buổi (tùy chọn · makeup_for_session_id)</T>
              </label>
              <select
                id="sch-makeup"
                className={styles.filterSelect}
                style={{ width: "100%" }}
                value={makeupForId}
                onChange={(e) => setMakeupForId(e.target.value)}
              >
                <option value="">{t("Không phải buổi bù")}</option>
                {sessions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.date} · {s.className}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
