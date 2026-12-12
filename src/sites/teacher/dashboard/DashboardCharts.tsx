"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  CalendarRange,
  Globe,
  GraduationCap,
  Heart,
  MousePointerClick,
  Sigma,
  Trophy,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { Tabs } from "@/shared/components/ui/Tabs";
import { useI18n } from "@/shared/i18n/I18nProvider";
import { MOCK_CLASSES } from "../mock";
import studioStyles from "../studio.module.css";
import {
  MONTHS,
  SAMPLE_METRICS,
  donutSegments,
  learnersByProgram,
  monthLabel,
  niceTicks,
  pctChange,
  seriesSummary,
  sum,
} from "./metrics";
import styles from "./dashboard.module.css";

// Forms follow the dataviz method (palette validated for CVD; legend for 2+ series; table view for every chart).
// Layout ideas from Sneat's card pages (owner, 2026-12-11): one big tabbed chart with a summary panel, then
// three different card types. Donut only for a share of <= 4 parts, gauge only for a single 0–100% value;
// both carry their numbers as text so nothing is read from angle alone.

/** One hue per metric (identity), the same in its stat tile and its chart; f1–f4 = funnel ramp. */
type Hue = "s1" | "s2" | "s3" | "s4" | "s5" | "f1" | "f2" | "f3" | "f4";
type Series = { label: string; values: readonly number[]; color: Hue };
type Fmt = (v: number) => string;

const RANGES = [6, 12] as const;

/** Arrow keys move the highlighted month; pointer hover does the same. */
function useActiveIndex(n: number) {
  const [active, setActive] = useState<number | null>(null);
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    setActive((i) => Math.min(n - 1, Math.max(0, (i ?? n - 1) + (e.key === "ArrowLeft" ? -1 : 1))));
  };
  return { active, setActive, onKeyDown };
}

const xPct = (i: number, n: number) => ((i + 0.5) / n) * 100;

function Frame({
  ticks,
  fmtTick,
  labels,
  ariaLabel,
  active,
  setActive,
  onKeyDown,
  tooltip,
  children,
}: {
  ticks: number[];
  fmtTick: Fmt;
  labels: string[];
  ariaLabel: string;
  active: number | null;
  setActive: (i: number | null) => void;
  onKeyDown: (e: KeyboardEvent) => void;
  tooltip: ReactNode;
  children: ReactNode;
}) {
  const top = ticks.at(-1)!;
  const n = labels.length;
  return (
    <div className={styles.frame}>
      <div className={styles.yAxis} aria-hidden="true">
        {ticks.map((tk) => (
          <span key={tk} style={{ bottom: `${(tk / top) * 100}%` }}>
            {fmtTick(tk)}
          </span>
        ))}
      </div>
      <div
        className={styles.plot}
        tabIndex={0}
        role="group"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        onFocus={() => setActive(n - 1)}
        onBlur={() => setActive(null)}
        onPointerLeave={() => setActive(null)}
      >
        {ticks.map((tk) => (
          <span key={tk} className={styles.gridline} style={{ bottom: `${(tk / top) * 100}%` }} aria-hidden="true" />
        ))}
        {active !== null ? (
          <span className={styles.crosshair} style={{ left: `${xPct(active, n)}%` }} aria-hidden="true" />
        ) : null}
        {children}
        <div className={styles.hitRow} aria-hidden="true">
          {labels.map((l, i) => (
            <span key={l} onPointerEnter={() => setActive(i)} onPointerDown={() => setActive(i)} />
          ))}
        </div>
        {active !== null ? (
          <div
            className={styles.tooltip}
            data-side={xPct(active, n) > 60 ? "left" : "right"}
            style={{ left: `${xPct(active, n)}%` }}
            role="status"
          >
            {tooltip}
          </div>
        ) : null}
      </div>
      <div className={styles.xAxis} aria-hidden="true">
        {labels.map((l, i) => (
          <span key={l} style={{ left: `${xPct(i, n)}%` }} data-odd={(n - 1 - i) % 2 === 1 || undefined}>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

function TooltipBody({ title, rows }: { title: string; rows: { label: string; value: string; color?: Series["color"] }[] }) {
  return (
    <>
      <span className={styles.tipTitle}>{title}</span>
      {rows.map((r) => (
        <span key={r.label} className={styles.tipRow}>
          {r.color ? <i className={styles.lineKey} data-color={r.color} aria-hidden="true" /> : null}
          <strong>{r.value}</strong> {r.label}
        </span>
      ))}
    </>
  );
}

function DataTable({ caption, labels, series, fmt }: { caption: string; labels: string[]; series: Series[]; fmt: Fmt }) {
  const { t } = useI18n();
  return (
    <details className={styles.tableView}>
      <summary>{t("Xem bảng số liệu")}</summary>
      <div className={styles.tableScroll}>
        <table>
          <caption className={styles.srOnly}>{caption}</caption>
          <thead>
            <tr>
              <th scope="col">{t("Tháng")}</th>
              {series.map((s) => (
                <th key={s.label} scope="col">
                  {s.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labels.map((l, i) => (
              <tr key={l}>
                <th scope="row">{l}</th>
                {series.map((s) => (
                  <td key={s.label}>{fmt(s.values[i])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function LineChart({ title, labels, series, fmt }: { title: string; labels: string[]; series: Series[]; fmt: Fmt }) {
  const { t } = useI18n();
  const n = labels.length;
  const ticks = niceTicks(Math.max(...series.flatMap((s) => s.values)));
  const top = ticks.at(-1)!;
  const y = (v: number) => 100 - (v / top) * 100;
  const { active, setActive, onKeyDown } = useActiveIndex(n);
  const shown = active ?? n - 1;
  const gid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <>
      <ul className={styles.legend}>
        {series.map((s) => (
          <li key={s.label}>
            <i className={styles.lineKey} data-color={s.color} aria-hidden="true" />
            {s.label}
            <strong className={styles.legendValue}>{fmt(s.values[n - 1])}</strong>
          </li>
        ))}
      </ul>
      <Frame
        ticks={ticks}
        fmtTick={fmt}
        labels={labels}
        ariaLabel={t("{title}. Dùng phím mũi tên trái phải để xem từng tháng", { title })}
        active={active}
        setActive={setActive}
        onKeyDown={onKeyDown}
        tooltip={
          <TooltipBody
            title={labels[shown]}
            rows={series.map((s) => ({ label: s.label, value: fmt(s.values[shown]), color: s.color }))}
          />
        }
      >
        <svg className={styles.svg} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {series.map((s) => {
            const pts = s.values.map((v, i) => `${xPct(i, n)},${y(v)}`);
            return (
              <g key={s.label} data-color={s.color}>
                <defs>
                  <linearGradient id={`${gid}-${s.color}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" className={styles.stopTop} />
                    <stop offset="1" className={styles.stopBottom} />
                  </linearGradient>
                </defs>
                <path
                  className={styles.area}
                  fill={`url(#${gid}-${s.color})`}
                  d={`M${xPct(0, n)},100 L${pts.join(" L")} L${xPct(n - 1, n)},100 Z`}
                />
                <polyline className={styles.line} points={pts.join(" ")} />
              </g>
            );
          })}
        </svg>
        {series.map((s) => (
          <span
            key={s.label}
            className={styles.dot}
            data-color={s.color}
            style={{ left: `${xPct(shown, n)}%`, bottom: `${(s.values[shown] / top) * 100}%` }}
            aria-hidden="true"
          />
        ))}
      </Frame>
      <DataTable caption={title} labels={labels} series={series} fmt={fmt} />
    </>
  );
}

function ColumnChart({
  title,
  labels,
  series,
  fmt,
  fmtTick = fmt,
}: {
  title: string;
  labels: string[];
  series: Series;
  fmt: Fmt;
  fmtTick?: Fmt;
}) {
  const { t } = useI18n();
  const n = labels.length;
  const ticks = niceTicks(Math.max(...series.values));
  const top = ticks.at(-1)!;
  const { active, setActive, onKeyDown } = useActiveIndex(n);
  const shown = active ?? n - 1;

  return (
    <div data-color={series.color}>
      <Frame
        ticks={ticks}
        fmtTick={fmtTick}
        labels={labels}
        ariaLabel={t("{title}. Dùng phím mũi tên trái phải để xem từng tháng", { title })}
        active={active}
        setActive={setActive}
        onKeyDown={onKeyDown}
        tooltip={<TooltipBody title={labels[shown]} rows={[{ label: series.label, value: fmt(series.values[shown]) }]} />}
      >
        {series.values.map((v, i) => (
          <span
            key={labels[i]}
            className={styles.column}
            data-current={i === n - 1 || undefined}
            data-active={i === active || undefined}
            style={{ left: `${xPct(i, n)}%`, height: `${(v / top) * 100}%`, width: `min(24px, ${60 / n}%)` }}
            aria-hidden="true"
          >
            {i === n - 1 ? <span className={styles.columnValue}>{fmtTick(v)}</span> : null}
          </span>
        ))}
      </Frame>
      <DataTable caption={title} labels={labels} series={[series]} fmt={fmt} />
    </div>
  );
}

/** Horizontal bars for ranked or ordered steps (funnel); one colour, value at the bar tip. */
function BarList({ rows, fmt }: { rows: { label: string; value: number; note?: string; color: Hue }[]; fmt: Fmt }) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <ul className={styles.barList}>
      {rows.map((r) => (
        <li key={r.label} data-color={r.color}>
          <span className={styles.barLabel}>
            {r.label}
            {r.note ? <span className={studioStyles.muted}> · {r.note}</span> : null}
          </span>
          <span className={styles.barTrack}>
            <span className={styles.bar} style={{ width: `${(r.value / max) * 100}%` }} />
            <strong className={styles.barValue}>{fmt(r.value)}</strong>
          </span>
        </li>
      ))}
    </ul>
  );
}

function StatTile({
  label,
  value,
  delta,
  vsLabel,
  fmt,
  color,
  icon: Icon,
}: {
  color?: Hue;
  fmt?: Fmt;
  label: string;
  value: string;
  delta?: number | null;
  vsLabel?: string;
  icon: LucideIcon;
}) {
  const { t } = useI18n();
  return (
    <div className={styles.stat} data-color={color}>
      <span className={styles.statIcon} aria-hidden="true">
        <Icon size={20} />
      </span>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.statValue}>{value}</span>
      {delta != null ? (
        <span className={styles.delta} data-dir={delta >= 0 ? "up" : "down"}>
          {delta >= 0 ? <ArrowUpRight size={14} aria-hidden="true" /> : <ArrowDownRight size={14} aria-hidden="true" />}
          {t("{sign}{n}% so với {month}", { sign: delta >= 0 ? "+" : "", n: fmt ? fmt(delta) : delta, month: vsLabel ?? "" })}
        </span>
      ) : null}
    </div>
  );
}

function ChartCard({
  title,
  subtitle,
  className = "",
  children,
}: {
  title: string;
  subtitle?: string;
  className?: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <section className={`${styles.card} ${className}`} aria-labelledby={id}>
      <h3 id={id} className={styles.cardTitle}>
        {title}
      </h3>
      {subtitle ? <p className={`${studioStyles.muted} ${styles.cardSub}`}>{subtitle}</p> : null}
      {children}
    </section>
  );
}

/** Summary row in the main card's side panel (Sneat "Report" panel). */
function SummaryRow({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <li className={styles.sumRow}>
      <span className={styles.sumIcon} aria-hidden="true">
        <Icon size={18} />
      </span>
      <span className={styles.sumText}>
        <span className={styles.sumLabel}>{label}</span>
        <strong className={styles.sumValue}>{value}</strong>
      </span>
    </li>
  );
}

/** 270° gauge for one 0–100% value; the number in the middle is the reading. */
function Gauge({ pct, label }: { pct: number; label: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const arc = 0.75 * c;
  return (
    <svg className={styles.gauge} viewBox="0 0 140 140" role="img" aria-label={`${label}: ${pct}%`}>
      <circle className={styles.gaugeTrack} cx="70" cy="70" r={r} strokeDasharray={`${arc} ${c}`} transform="rotate(135 70 70)" />
      <circle
        className={styles.gaugeBar}
        cx="70"
        cy="70"
        r={r}
        strokeDasharray={`${(Math.min(100, Math.max(0, pct)) / 100) * arc} ${c}`}
        transform="rotate(135 70 70)"
      />
      <text x="70" y="66" textAnchor="middle" className={styles.gaugeValue}>
        {pct}%
      </text>
      <text x="70" y="88" textAnchor="middle" className={styles.gaugeLabel}>
        {label}
      </text>
    </svg>
  );
}

/** Donut for a share of a few parts; each slice is also a labelled row with its number and %. */
function Donut({ rows, total, totalLabel }: { rows: { label: string; value: number; color: Hue }[]; total: string; totalLabel: string }) {
  const r = 44;
  const c = 2 * Math.PI * r;
  const segs = donutSegments(rows.map((x) => x.value));
  return (
    <svg className={styles.donut} viewBox="0 0 120 120" aria-hidden="true">
      <circle className={styles.donutTrack} cx="60" cy="60" r={r} />
      {rows.map((row, i) =>
        segs[i].length > 0 ? (
          <circle
            key={row.label}
            data-color={row.color}
            className={styles.donutSeg}
            cx="60"
            cy="60"
            r={r}
            strokeDasharray={`${segs[i].length * c} ${c}`}
            strokeDashoffset={-segs[i].offset * c}
            transform="rotate(-90 60 60)"
          />
        ) : null,
      )}
      <text x="60" y="58" textAnchor="middle" className={styles.donutValue}>
        {total}
      </text>
      <text x="60" y="76" textAnchor="middle" className={styles.donutLabel}>
        {totalLabel}
      </text>
    </svg>
  );
}

export function DashboardCharts() {
  const { t, locale } = useI18n();
  const [range, setRange] = useState<(typeof RANGES)[number]>(12);
  const nf = new Intl.NumberFormat(locale === "en" ? "en-GB" : "vi-VN", { maximumFractionDigits: 1 });
  const fmtInt: Fmt = (v) => nf.format(v);
  const fmtMillion: Fmt = (v) => t("{n} triệu đ", { n: nf.format(v / 1e6) }).replace(/ /g, " ");
  const pct1 = (a: number, b: number) => (b ? Math.round((a / b) * 1000) / 10 : 0);

  const from = MONTHS.length - range;
  const pick = (xs: readonly number[]) => xs.slice(from);
  const labels = MONTHS.slice(from).map(monthLabel);
  const m = SAMPLE_METRICS;
  const last = MONTHS.length - 1;
  const prevMonth = monthLabel(MONTHS[last - 1]);
  const delta = (xs: readonly number[]) => pctChange(xs[last], xs[last - 1]);

  const byProgram = learnersByProgram(MOCK_CLASSES);
  const learners = sum(Object.values(byProgram));
  const programs = [
    { label: t("Thiếu nhi"), value: byProgram.KIDS, color: "s4" as Hue },
    { label: t("THCS"), value: byProgram.SECONDARY, color: "s3" as Hue },
    { label: t("IELTS"), value: byProgram.IELTS, color: "s5" as Hue },
  ].sort((a, b) => b.value - a.value);

  const forms = sum(pick(m.formSubmissions));
  const enrolled = sum(pick(m.enrolments));
  const funnel = [
    { label: t("Xem landing page"), value: sum(pick(m.landingVisits)) },
    { label: t("Gửi phiếu đăng ký"), value: forms },
    { label: t("Học thử"), value: sum(pick(m.trialLessons)) },
    { label: t("Nhập học"), value: enrolled },
  ].map((r, i, arr) => ({
    ...r,
    color: `f${i + 1}` as Hue,
    note: i === 0 ? undefined : t("{n}% bước trước", { n: nf.format(pct1(r.value, arr[i - 1].value)) }),
  }));

  // Main chart tabs: one metric at a time, same hue as its stat tile.
  const tabs: { value: string; label: string; primary: readonly number[]; fmt: Fmt; chart: ReactNode }[] = [
    {
      value: "revenue",
      label: t("Doanh thu"),
      primary: pick(m.revenueVnd),
      fmt: fmtMillion,
      chart: (
        <ColumnChart
          title={t("Doanh thu đã xác nhận")}
          labels={labels}
          fmt={fmtMillion}
          fmtTick={(v) => nf.format(v / 1e6)}
          series={{ label: t("Doanh thu"), values: pick(m.revenueVnd), color: "s3" }}
        />
      ),
    },
    {
      value: "traffic",
      label: t("Lượt truy cập"),
      primary: pick(m.websiteVisits),
      fmt: fmtInt,
      chart: (
        <LineChart
          title={t("Lượt truy cập theo tháng")}
          labels={labels}
          fmt={fmtInt}
          series={[
            { label: t("Website"), values: pick(m.websiteVisits), color: "s1" },
            { label: t("Landing page"), values: pick(m.landingVisits), color: "s2" },
          ]}
        />
      ),
    },
    {
      value: "followers",
      label: t("Người theo dõi"),
      primary: pick(m.newFollowers),
      fmt: fmtInt,
      chart: (
        <ColumnChart
          title={t("Người theo dõi mới")}
          labels={labels}
          fmt={fmtInt}
          series={{ label: t("Người theo dõi mới"), values: pick(m.newFollowers), color: "s4" }}
        />
      ),
    },
    {
      value: "completions",
      label: t("Hoàn thành khóa"),
      primary: pick(m.completions),
      fmt: fmtInt,
      chart: (
        <ColumnChart
          title={t("Học viên hoàn thành khóa")}
          labels={labels}
          fmt={fmtInt}
          series={{ label: t("Hoàn thành khóa"), values: pick(m.completions), color: "s5" }}
        />
      ),
    },
  ];
  const [tab, setTab] = useState(tabs[0].value);
  const current = tabs.find((x) => x.value === tab) ?? tabs[0];
  const summary = seriesSummary(current.primary);

  return (
    <section className={styles.root} aria-labelledby="biz-charts-title">
      <div className={styles.head}>
        <div>
          <h2 id="biz-charts-title" className={studioStyles.sectionTitle}>
            {t("Số liệu kinh doanh & học tập")}
          </h2>
          <p className={`${studioStyles.muted} ${styles.cardSub}`}>
            {t("Theo tháng, tính tới hết tháng {month}", { month: monthLabel(MONTHS[last]) })}
          </p>
        </div>
        <div className={styles.headRight}>
          <SampleDataBadge />
          <select
            className={studioStyles.filterSelect}
            aria-label={t("Khoảng thời gian")}
            value={range}
            onChange={(e) => setRange(Number(e.target.value) as (typeof RANGES)[number])}
          >
            {RANGES.map((r) => (
              <option key={r} value={r}>
                {t("{n} tháng gần nhất", { n: r })}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.stats}>
        <StatTile icon={Globe} color="s1" label={t("Lượt truy cập website")} value={fmtInt(m.websiteVisits[last])} delta={delta(m.websiteVisits)} vsLabel={prevMonth} fmt={fmtInt} />
        <StatTile icon={MousePointerClick} color="s2" label={t("Lượt xem landing page")} value={fmtInt(m.landingVisits[last])} delta={delta(m.landingVisits)} vsLabel={prevMonth} fmt={fmtInt} />
        <StatTile icon={Heart} color="s4" label={t("Người theo dõi mới")} value={fmtInt(m.newFollowers[last])} delta={delta(m.newFollowers)} vsLabel={prevMonth} fmt={fmtInt} />
        <StatTile icon={Wallet} color="s3" label={t("Doanh thu đã xác nhận")} value={fmtMillion(m.revenueVnd[last])} delta={delta(m.revenueVnd)} vsLabel={prevMonth} fmt={fmtInt} />
        <StatTile icon={GraduationCap} color="s1" label={t("Học viên đang học")} value={fmtInt(learners)} />
        <StatTile icon={Award} color="s5" label={t("Hoàn thành khóa ({n} tháng)", { n: range })} value={fmtInt(sum(pick(m.completions)))} />
      </div>

      {/* Main card: the one big chart, metric chosen by tab, summary panel beside it */}
      <section className={`${styles.card} ${styles.mainCard}`} aria-labelledby="main-chart-title">
        <div className={styles.mainChart}>
          <h3 id="main-chart-title" className={styles.srOnly}>
            {t("Biểu đồ theo tháng")}
          </h3>
          <Tabs
            ariaLabel={t("Chọn số liệu")}
            value={tab}
            onValueChange={setTab}
            className={styles.tabs}
            items={tabs.map((x) => ({ value: x.value, label: x.label, content: x.chart }))}
          />
        </div>
        <aside className={styles.sidePanel} aria-label={t("Tóm tắt {metric}", { metric: current.label })}>
          <p className={styles.sideTitle}>{current.label}</p>
          <p className={`${studioStyles.muted} ${styles.cardSub}`}>{t("{n} tháng gần nhất", { n: range })}</p>
          <ul className={styles.sumList}>
            <SummaryRow icon={Sigma} label={t("Tổng cộng")} value={current.fmt(summary.total)} />
            <SummaryRow icon={CalendarRange} label={t("Trung bình mỗi tháng")} value={current.fmt(Math.round(summary.avg))} />
            <SummaryRow
              icon={Trophy}
              label={t("Tháng cao nhất · {month}", { month: labels[summary.best] })}
              value={current.fmt(current.primary[summary.best])}
            />
          </ul>
        </aside>
      </section>

      <div className={styles.trio}>
        {/* Sneat "Conversion rate": one headline %, then the steps that make it */}
        <ChartCard title={t("Chuyển đổi tuyển sinh")} subtitle={t("Cộng dồn {n} tháng", { n: range })}>
          <p className={styles.bigLine}>
            <strong className={styles.bigValue}>{nf.format(pct1(enrolled, forms))}%</strong>
            <span className={studioStyles.muted}>{t("phiếu đăng ký thành nhập học")}</span>
          </p>
          <BarList rows={funnel} fmt={fmtInt} />
        </ChartCard>

        {/* Sneat "Order statistics": total in the donut, parts as labelled rows */}
        <ChartCard title={t("Học viên theo chương trình")} subtitle={t("Lớp đang học, hiện tại")}>
          <div className={styles.donutWrap}>
            <Donut rows={programs} total={fmtInt(learners)} totalLabel={t("học viên")} />
            <ul className={styles.partList}>
              {programs.map((p) => (
                <li key={p.label} data-color={p.color}>
                  <i className={styles.partKey} aria-hidden="true" />
                  <span className={styles.partLabel}>{p.label}</span>
                  <strong className={styles.partValue}>{fmtInt(p.value)}</strong>
                  <span className={styles.partPct}>{nf.format(pct1(p.value, learners))}%</span>
                </li>
              ))}
            </ul>
          </div>
        </ChartCard>

        {/* Sneat "Sales stats" gauge, for one teaching-quality rate */}
        <ChartCard title={t("Tỷ lệ chuyên cần")} subtitle={t("Có mặt hoặc đi muộn, tháng {month}", { month: monthLabel(MONTHS[last]) })}>
          <div className={styles.gaugeWrap} data-color="s3">
            <Gauge pct={m.attendancePct[last]} label={t("chuyên cần")} />
          </div>
          <p className={`${styles.delta} ${styles.center}`} data-dir={m.attendancePct[last] >= m.attendancePct[last - 1] ? "up" : "down"}>
            {m.attendancePct[last] >= m.attendancePct[last - 1] ? (
              <ArrowUpRight size={14} aria-hidden="true" />
            ) : (
              <ArrowDownRight size={14} aria-hidden="true" />
            )}
            {t("{sign}{n} điểm % so với {month}", {
              sign: m.attendancePct[last] >= m.attendancePct[last - 1] ? "+" : "",
              n: m.attendancePct[last] - m.attendancePct[last - 1],
              month: prevMonth,
            })}
          </p>
        </ChartCard>
      </div>
    </section>
  );
}
