// Current weather for the dashboard scene. Provider: Open-Meteo (CC BY 4.0, attribution shown in the UI).
// Production licence and exact location are owner decisions (D-60, D-31).

/** Biên Hòa, Đồng Nai: the centre's province per site content; exact address pending D-31. */
export const WEATHER_PLACE = { label: "Đồng Nai", latitude: 10.9574, longitude: 106.8427 } as const;

export const WEATHER_URL =
  `https://api.open-meteo.com/v1/forecast?latitude=${WEATHER_PLACE.latitude}&longitude=${WEATHER_PLACE.longitude}` +
  "&current=temperature_2m,weather_code,is_day&timezone=Asia%2FHo_Chi_Minh";

export interface Weather {
  tempC: number;
  code: number;
  isDay: boolean;
}

export type WeatherIcon =
  | "sun" | "moon" | "cloud-sun" | "cloud-moon" | "cloud" | "fog" | "drizzle" | "rain" | "snow" | "storm";

/** WMO weather interpretation code → Vietnamese label (t() key) + icon name. */
export function describeWeather(code: number, isDay: boolean): { label: string; icon: WeatherIcon } {
  if (code === 0) return { label: "Trời quang", icon: isDay ? "sun" : "moon" };
  if (code <= 2) return { label: "Ít mây", icon: isDay ? "cloud-sun" : "cloud-moon" };
  if (code === 3) return { label: "Nhiều mây", icon: "cloud" };
  if (code === 45 || code === 48) return { label: "Sương mù", icon: "fog" };
  if (code >= 51 && code <= 57) return { label: "Mưa phùn", icon: "drizzle" };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { label: "Có mưa", icon: "rain" };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { label: "Có tuyết", icon: "snow" };
  if (code >= 95 && code <= 99) return { label: "Có dông", icon: "storm" };
  return { label: "Nhiều mây", icon: "cloud" };
}

/** Validates Open-Meteo's JSON (untrusted) into our shape; null when it is not what we expect. */
export function parseOpenMeteo(json: unknown): Weather | null {
  const cur = (json as { current?: Record<string, unknown> } | null)?.current;
  if (!cur) return null;
  const { temperature_2m: t, weather_code: c, is_day: d } = cur;
  if (typeof t !== "number" || typeof c !== "number" || !Number.isFinite(t)) return null;
  return { tempC: Math.round(t), code: c, isDay: d === 1 };
}
