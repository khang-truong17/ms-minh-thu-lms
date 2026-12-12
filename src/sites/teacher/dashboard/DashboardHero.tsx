"use client";

import {
  CalendarDays,
  ClipboardCheck,
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
  UserPlus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/shared/i18n/I18nProvider";
import { Reveal } from "@/shared/motion";
import { buildFeed } from "../components/notificationFeed";
import {
  MOCK_ADMISSIONS,
  MOCK_SESSIONS,
  MOCK_SUBMISSIONS,
  MOCK_TRANSACTIONS,
  SAMPLE_TODAY,
} from "../mock";
import { TodayKpiCard } from "./TodaySchedule";
import styles from "./hero.module.css";
import { WEATHER_PLACE, describeWeather, type Weather, type WeatherIcon } from "./weather";

const WEATHER_ICON: Record<WeatherIcon, LucideIcon> = {
  sun: Sun,
  moon: Moon,
  "cloud-sun": CloudSun,
  "cloud-moon": CloudMoon,
  cloud: Cloud,
  fog: CloudFog,
  drizzle: CloudDrizzle,
  rain: CloudRain,
  snow: CloudSnow,
  storm: CloudLightning,
};

/** Current weather from our cached /api/weather; null while loading or when the provider is down. */
function useWeather() {
  const [weather, setWeather] = useState<Weather | null>(null);
  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/weather", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((w: Weather | null) => setWeather(w))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);
  return weather;
}

// T-090 art (Codex): the fictional storybook teacher (T-071) at her desk; top-right left empty for the weather badge.
const SCENE = {
  day: "/illustrations/storybook/studio/teacher-at-work-day.webp",
  evening: "/illustrations/storybook/studio/teacher-at-work-evening.webp",
};

function Tile({
  href,
  tone,
  icon: Icon,
  label,
  value,
  hint,
}: {
  href: string;
  tone: "pink" | "sky";
  icon: LucideIcon;
  label: string;
  value: number;
  hint: string;
}) {
  return (
    <Link href={href} className={styles.tile} data-tone={tone}>
      <span className={styles.tileHead}>
        <span className={styles.tileLabel}>{label}</span>
        <Icon size={18} aria-hidden="true" />
      </span>
      <span className={styles.tileValue}>{value}</span>
      <span className={styles.tileHint}>{hint}</span>
    </Link>
  );
}

/** Dashboard top (owner reference 2026-12-11): greeting row, then one scene card beside a 2×2 tile grid. */
export function DashboardHero() {
  const { t, locale } = useI18n();
  const today = new Date(`${SAMPLE_TODAY}T00:00:00`);
  const intl = locale === "en" ? "en-GB" : "vi-VN";
  const weekday = new Intl.DateTimeFormat(intl, { weekday: "long" }).format(today);
  const monthYear = new Intl.DateTimeFormat(intl, { month: "long", year: "numeric" }).format(today);
  const fullDate = new Intl.DateTimeFormat(intl, { day: "2-digit", month: "2-digit", year: "numeric" }).format(today);

  const todaySessions = MOCK_SESSIONS.filter((s) => s.date === SAMPLE_TODAY);
  const unread = buildFeed().filter((f) => f.important).length;
  const weather = useWeather();
  const sky = weather ? describeWeather(weather.code, weather.isDay) : null;
  const SkyIcon = sky ? WEATHER_ICON[sky.icon] : null;

  return (
    <div className={styles.wrap}>
      <header className={styles.head}>
        <div>
          <h1 className={styles.title}>{t("Xin chào cô Minh Thư")}</h1>
          <p className={styles.sub}>
            {t("Hôm nay có {count} buổi dạy.", { count: todaySessions.length })}{" "}
            {unread > 0 ? (
              <>
                {t("Cô có")}{" "}
                <Link href="/studio/notifications" className={styles.alertLink}>
                  {t("{n} việc cần xử lý", { n: unread })}
                </Link>
              </>
            ) : (
              t("Không có việc tồn đọng.")
            )}
          </p>
        </div>
        <span className={styles.dateChip}>
          <CalendarDays size={16} aria-hidden="true" />
          {t("Hôm nay ({date})", { date: fullDate })}
        </span>
      </header>

      <section className={styles.hero} aria-label={t("Việc cần xử lý ngay")}>
        <div className={styles.scene}>
          <Image src={SCENE.day} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className={styles.sceneDay} priority />
          <Image src={SCENE.evening} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className={styles.sceneEvening} />
          {/* Weather where the reference has it; the date stays until the weather arrives (or if it fails) */}
          {weather && sky && SkyIcon ? (
            <p className={styles.dateBadge}>
              <SkyIcon size={28} aria-hidden="true" className={styles.skyIcon} />
              <span className={styles.dateDay}>{weather.tempC}°C</span>
              <span className={styles.dateText}>
                <span className={styles.skyLabel}>{t(sky.label)}</span>
                <span>{t(WEATHER_PLACE.label)}</span>
              </span>
            </p>
          ) : (
            <p className={styles.dateBadge}>
              <span className={styles.dateDay}>{String(today.getDate()).padStart(2, "0")}</span>
              <span className={styles.dateText}>
                <span className={styles.weekday}>{weekday}</span>
                <span>{monthYear}</span>
              </span>
            </p>
          )}
          {weather ? (
            <a className={styles.credit} href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">
              {t("Thời tiết: {src}", { src: "Open-Meteo" })}
            </a>
          ) : null}
        </div>

        <div className={styles.tiles}>
          <Reveal staggerIndex={0}>
            <Tile
              href="/studio/admissions"
              tone="pink"
              icon={UserPlus}
              label={t("Đơn tuyển sinh mới")}
              value={MOCK_ADMISSIONS.filter((a) => a.status === "NEW").length}
              hint={t("Trạng thái NEW · Mở hàng đợi")}
            />
          </Reveal>
          <Reveal staggerIndex={1}>
            {/* Today's sessions folded into this tile (owner, 2026-12-11) */}
            <TodayKpiCard sessions={todaySessions} className={styles.tile} />
          </Reveal>
          <Reveal staggerIndex={2}>
            <Tile
              href="/studio/grading"
              tone="sky"
              icon={ClipboardCheck}
              label={t("Bài chờ chấm")}
              value={MOCK_SUBMISSIONS.filter((s) => s.status !== "PUBLISHED").length}
              hint={t("Writing & Speaking chờ phản hồi")}
            />
          </Reveal>
          <Reveal staggerIndex={3}>
            <Tile
              href="/studio/tuition"
              tone="pink"
              icon={Wallet}
              label={t("Học phí cần rà soát")}
              value={MOCK_TRANSACTIONS.filter((x) => x.status === "REVIEW").length}
              hint={t("Hàng REVIEW (Sandbox / Manual)")}
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
