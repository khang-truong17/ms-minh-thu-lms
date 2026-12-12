export type MediaKind = "audio" | "video";

export type MediaPlaybackStatus = "idle" | "loading" | "ready" | "error" | "expired" | "refreshing";

export interface MediaSourceInfo {
  url: string;
  expiresAt?: string;
}

/** Formats seconds into mm:ss (or hh:mm:ss when >= 1 hour). */
export function formatMediaTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  const hrs = Math.floor(whole / 3600);
  const mins = Math.floor((whole % 3600) / 60);
  const secs = whole % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  if (hrs > 0) return `${hrs}:${pad(mins)}:${pad(secs)}`;
  return `${mins}:${pad(secs)}`;
}

/** Clamps a target playback time within [0, duration]. */
export function clampSeekTime(targetSeconds: number, durationSeconds: number): number {
  if (!Number.isFinite(targetSeconds)) return 0;
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return Math.max(0, targetSeconds);
  }
  return Math.min(Math.max(0, targetSeconds), durationSeconds);
}

/** Clamps volume within [0, 1] rounded to 2 decimal places. */
export function clampVolume(volume: number): number {
  if (!Number.isFinite(volume)) return 1;
  return Math.round(Math.min(1, Math.max(0, volume)) * 100) / 100;
}

/** Returns true if a signed URL's expiresAt timestamp is in the past (with optional skew). */
export function isSignedUrlExpired(expiresAt?: string, nowMs: number = Date.now(), skewMs: number = 5000): boolean {
  if (!expiresAt) return false;
  const parsed = Date.parse(expiresAt);
  if (Number.isNaN(parsed)) return false;
  return parsed - skewMs <= nowMs;
}

export type MediaKeyAction =
  | { type: "toggle_play" }
  | { type: "seek_delta"; deltaSeconds: number }
  | { type: "volume_delta"; delta: number }
  | { type: "toggle_mute" }
  | { type: "seek_start" }
  | { type: "seek_end" };

/** Maps keyboard shortcuts on the player container to playback actions. */
export function resolveMediaKeyAction(key: string): MediaKeyAction | null {
  switch (key) {
    case " ":
    case "Enter":
    case "k":
    case "K":
      return { type: "toggle_play" };
    case "ArrowLeft":
    case "j":
    case "J":
      return { type: "seek_delta", deltaSeconds: -5 };
    case "ArrowRight":
    case "l":
    case "L":
      return { type: "seek_delta", deltaSeconds: 5 };
    case "ArrowUp":
      return { type: "volume_delta", delta: 0.1 };
    case "ArrowDown":
      return { type: "volume_delta", delta: -0.1 };
    case "m":
    case "M":
      return { type: "toggle_mute" };
    case "Home":
      return { type: "seek_start" };
    case "End":
      return { type: "seek_end" };
    default:
      return null;
  }
}
