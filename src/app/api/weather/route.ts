import { cacheLife } from "next/cache";
import { connection } from "next/server";
import { WEATHER_URL, parseOpenMeteo, type Weather } from "@/sites/teacher/dashboard/weather";

// Fetched server-side and shared by every visitor: one upstream call per 30 minutes keeps us far under the free quota.
async function getWeather(): Promise<Weather> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 1800, expire: 7200 });
  const res = await fetch(WEATHER_URL, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
  const weather = parseOpenMeteo(await res.json());
  if (!weather) throw new Error("Open-Meteo: unexpected payload");
  return weather;
}

export async function GET() {
  await connection(); // request time, so a failed fetch during build is never baked in
  try {
    return Response.json(await getWeather());
  } catch {
    return Response.json({ error: "weather_unavailable" }, { status: 503 });
  }
}
