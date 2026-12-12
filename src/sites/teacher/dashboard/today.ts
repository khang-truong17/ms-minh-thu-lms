export type Phase = "DONE" | "LIVE" | "NEXT" | "LATER";

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/**
 * Phase of each of today's sessions at `now` (minutes since midnight): the one running is LIVE,
 * else the first one not started is NEXT. Only one session gets the attention cue.
 */
export function sessionPhases(sessions: readonly { startTime: string; endTime: string }[], now: number): Phase[] {
  const phases: Phase[] = sessions.map((s) =>
    now >= toMin(s.endTime) ? "DONE" : now >= toMin(s.startTime) ? "LIVE" : "LATER",
  );
  if (!phases.includes("LIVE")) {
    const next = phases.indexOf("LATER");
    if (next !== -1) phases[next] = "NEXT";
  }
  return phases;
}

/** Minutes from now until the session starts (>= 0). */
export const minutesUntil = (startTime: string, now: number) => Math.max(0, toMin(startTime) - now);
