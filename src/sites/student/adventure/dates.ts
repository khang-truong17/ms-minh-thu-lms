/** Whole days from `today` to `target` (both yyyy-mm-dd, calendar dates, no time zone drift). */
export function daysUntil(today: string, target: string): number {
  const toUtc = (d: string) => {
    const [y, m, day] = d.split("-").map(Number);
    return Date.UTC(y, m - 1, day);
  };
  return Math.round((toUtc(target) - toUtc(today)) / 86_400_000);
}

const WEEKDAYS = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

/** "Thứ Sáu, 18/12/2026" */
export function formatViDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const weekday = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${weekday}, ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
}

/** "18/12" for compact map labels */
export function formatShortDate(iso: string): string {
  const [, m, d] = iso.split("-");
  return `${d}/${m}`;
}

export function countdownLabel(days: number): string {
  if (days > 1) return `Còn ${days} ngày`;
  if (days === 1) return "Ngày mai";
  if (days === 0) return "Hôm nay";
  return "Đã diễn ra";
}
