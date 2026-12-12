export type RecorderState = "idle" | "recording" | "recorded" | "unsupported" | "error";

export function formatRecordingDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function isAudioFileCandidate(file: { name: string; type: string }): boolean {
  const mime = file.type.toLowerCase();
  if (mime.startsWith("audio/")) return true;
  const lower = file.name.toLowerCase();
  return [".mp3", ".wav", ".m4a", ".ogg", ".webm", ".aac"].some((ext) => lower.endsWith(ext));
}

/** Checks if browser media recording APIs are available in the current environment. */
export function supportsLiveRecording(): boolean {
  return (
    typeof navigator !== "undefined" &&
    typeof navigator.mediaDevices?.getUserMedia === "function" &&
    typeof MediaRecorder !== "undefined"
  );
}
