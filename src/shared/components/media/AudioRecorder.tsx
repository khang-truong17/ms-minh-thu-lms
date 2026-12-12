"use client";

import { Mic, RotateCcw, Square, Upload } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ChangeEvent } from "react";
import { Button } from "@/shared/components/ui/Button";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import {
  formatRecordingDuration,
  isAudioFileCandidate,
  supportsLiveRecording,
  type RecorderState,
} from "./audioRecorderLogic";
import styles from "./AudioRecorder.module.css";

export interface AudioRecorderProps {
  title?: string;
  maxDurationSeconds?: number;
  onAudioReady?: (audio: Blob | File) => void;
  className?: string;
}

/**
 * CMP-16: AudioRecorder.
 * Live microphone recording with audio file upload fallback; respects prefers-reduced-motion.
 */
export function AudioRecorder({
  title = "Ghi âm câu trả lời",
  maxDurationSeconds = 180,
  onAudioReady,
  className = "",
}: AudioRecorderProps) {
  const fileInputId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const canRecord = useSyncExternalStore(
    () => () => {},
    supportsLiveRecording,
    () => true,
  );
  const [state, setState] = useState<RecorderState>("idle");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const effectiveState: RecorderState = !canRecord && state === "idle" ? "unsupported" : state;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startRecording = async () => {
    if (!canRecord) {
      setState("unsupported");
      return;
    }
    setErrorMessage(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        stopTimer();
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        const url = URL.createObjectURL(blob);
        setPreviewUrl(url);
        setState("recorded");
        onAudioReady?.(blob);
      };

      recorder.start();
      setElapsedSeconds(0);
      setState("recording");
      timerRef.current = setInterval(() => {
        setElapsedSeconds((prev) => {
          const next = prev + 1;
          if (next >= maxDurationSeconds && recorder.state === "recording") {
            recorder.stop();
          }
          return next;
        });
      }, 1000);
    } catch {
      setState("error");
      setErrorMessage("Không thể truy cập micro. Bạn có thể tải tệp âm thanh lên thay thế.");
    }
  };

  const stopRecording = () => {
    if (recorderRef.current && recorderRef.current.state === "recording") {
      recorderRef.current.stop();
    }
  };

  const resetRecording = () => {
    stopTimer();
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    setElapsedSeconds(0);
    setErrorMessage(null);
    setState(canRecord ? "idle" : "unsupported");
  };

  const handleFallbackFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!isAudioFileCandidate(file)) {
      setErrorMessage("Vui lòng chọn tệp âm thanh hợp lệ (.mp3, .wav, .m4a, .ogg, .webm).");
      return;
    }
    setErrorMessage(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
    setState("recorded");
    onAudioReady?.(file);
  };

  return (
    <section className={`${styles.recorder} ${className}`} aria-label={title}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.timer} aria-live="polite">
          {effectiveState === "recording" ? <span className={styles.recDot} aria-hidden /> : null}
          <span>
            {formatRecordingDuration(elapsedSeconds)} / {formatRecordingDuration(maxDurationSeconds)}
          </span>
        </span>
      </div>

      {effectiveState === "unsupported" ? (
        <StatusBanner kind="info">
          Trình duyệt chưa hỗ trợ ghi âm trực tiếp. Vui lòng tải lên tệp âm thanh bên dưới.
        </StatusBanner>
      ) : null}

      {errorMessage ? <StatusBanner kind="error">{errorMessage}</StatusBanner> : null}

      <div className={styles.controls}>
        {canRecord && effectiveState !== "recording" ? (
          <Button variant="primary" onClick={() => void startRecording()}>
            <Mic size={18} aria-hidden />
            <span>{effectiveState === "recorded" ? "Ghi âm lại" : "Bắt đầu ghi âm"}</span>
          </Button>
        ) : null}

        {effectiveState === "recording" ? (
          <Button variant="outline" onClick={stopRecording}>
            <Square size={18} aria-hidden />
            <span>Dừng ghi âm</span>
          </Button>
        ) : null}

        {effectiveState === "recorded" ? (
          <Button variant="ghost" onClick={resetRecording}>
            <RotateCcw size={16} aria-hidden />
            <span>Xóa bản ghi</span>
          </Button>
        ) : null}
      </div>

      {previewUrl ? (
        <audio controls src={previewUrl} className={styles.previewAudio} aria-label="Nghe lại bản ghi" />
      ) : null}

      <div className={styles.fallbackBox}>
        <span>Hoặc tải lên tệp âm thanh có sẵn:</span>
        <input
          ref={fileInputRef}
          id={fileInputId}
          type="file"
          aria-label="Tải lên tệp âm thanh"
          tabIndex={-1}
          accept="audio/*,.mp3,.wav,.m4a,.ogg,.webm"
          className={styles.hiddenInput}
          onChange={handleFallbackFile}
        />
        <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
          <Upload size={16} aria-hidden />
          <span>Tải tệp âm thanh</span>
        </Button>
      </div>
    </section>
  );
}
