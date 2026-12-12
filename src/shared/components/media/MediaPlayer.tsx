"use client";

import { Pause, Play, RefreshCw, Volume2, VolumeX } from "lucide-react";
import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/shared/components/ui/Button";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import {
  clampSeekTime,
  clampVolume,
  formatMediaTime,
  isSignedUrlExpired,
  resolveMediaKeyAction,
  type MediaKind,
  type MediaPlaybackStatus,
} from "./mediaPlayerLogic";
import styles from "./MediaPlayer.module.css";

export interface MediaPlayerProps {
  /** Signed media URL (e.g. app.media_url). */
  src: string;
  kind: MediaKind;
  title?: string;
  /** Optional ISO timestamp when the signed URL expires. */
  expiresAt?: string;
  /** Called when the signed URL expires or playback fails so caller can return a fresh URL. */
  onRefreshUrl?: () => Promise<string>;
  poster?: string;
  className?: string;
}

/**
 * CMP-14: MediaPlayer.
 * Plays audio/video via short-lived signed URLs with keyboard controls and expired-URL retry.
 */
export function MediaPlayer({
  src,
  kind,
  title,
  expiresAt,
  onRefreshUrl,
  poster,
  className = "",
}: MediaPlayerProps) {
  const t = useT();
  const mediaRef = useRef<HTMLAudioElement | HTMLVideoElement | null>(null);
  const [refreshed, setRefreshed] = useState<{ forSrc: string; url: string } | null>(null);
  const [status, setStatus] = useState<MediaPlaybackStatus>("idle");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isUsingRefreshed = refreshed?.forSrc === src;
  const activeSrc = isUsingRefreshed ? refreshed.url : src;
  const activeExpiresAt = isUsingRefreshed ? undefined : expiresAt;
  const effectiveStatus: MediaPlaybackStatus =
    status === "idle" && isSignedUrlExpired(activeExpiresAt) ? "expired" : status;

  const handleRefresh = useCallback(async () => {
    if (!onRefreshUrl) {
      setStatus("expired");
      setErrorMessage(t("Liên kết media đã hết hạn. Vui lòng tải lại trang."));
      return;
    }
    setStatus("refreshing");
    setErrorMessage(null);
    try {
      const nextUrl = await onRefreshUrl();
      setRefreshed({ forSrc: src, url: nextUrl });
      setStatus("ready");
      const el = mediaRef.current;
      if (el) {
        el.load();
      }
    } catch {
      setStatus("error");
      setErrorMessage(t("Không thể làm mới liên kết media. Vui lòng thử lại."));
    }
  }, [onRefreshUrl, src, t]);

  const togglePlay = useCallback(async () => {
    if (isSignedUrlExpired(activeExpiresAt)) {
      setStatus("expired");
      setIsPlaying(false);
      return;
    }
    const el = mediaRef.current;
    if (!el) return;
    if (el.paused) {
      try {
        await el.play();
        setIsPlaying(true);
        setStatus("ready");
      } catch {
        setIsPlaying(false);
        setStatus("error");
        setErrorMessage(t("Không thể phát media. Liên kết có thể đã hết hạn."));
      }
    } else {
      el.pause();
      setIsPlaying(false);
    }
  }, [activeExpiresAt, t]);

  const seekTo = useCallback(
    (nextTime: number) => {
      const el = mediaRef.current;
      const clamped = clampSeekTime(nextTime, duration);
      setCurrentTime(clamped);
      if (el) {
        el.currentTime = clamped;
      }
    },
    [duration],
  );

  const changeVolume = useCallback((nextVolume: number) => {
    const clamped = clampVolume(nextVolume);
    setVolume(clamped);
    setIsMuted(clamped === 0);
    if (mediaRef.current) {
      mediaRef.current.volume = clamped;
      mediaRef.current.muted = clamped === 0;
    }
  }, []);

  const toggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (mediaRef.current) {
      mediaRef.current.muted = nextMuted;
    }
  }, [isMuted]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target && (target.tagName === "INPUT" || target.tagName === "BUTTON")) {
      return;
    }
    const action = resolveMediaKeyAction(event.key);
    if (!action) return;
    event.preventDefault();
    switch (action.type) {
      case "toggle_play":
        void togglePlay();
        break;
      case "seek_delta":
        seekTo(currentTime + action.deltaSeconds);
        break;
      case "volume_delta":
        changeVolume(volume + action.delta);
        break;
      case "toggle_mute":
        toggleMute();
        break;
      case "seek_start":
        seekTo(0);
        break;
      case "seek_end":
        seekTo(duration);
        break;
    }
  };

  const handleMediaError = () => {
    setIsPlaying(false);
    setStatus("expired");
    setErrorMessage(t("Liên kết media đã hết hạn hoặc không khả dụng."));
  };

  const showRetryBanner =
    effectiveStatus === "expired" || effectiveStatus === "error" || effectiveStatus === "refreshing";

  return (
    <section
      className={`${styles.player} ${className}`}
      aria-label={title ?? t(kind === "video" ? "Trình phát video" : "Trình phát âm thanh")}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.header}>
        {title ? <h3 className={styles.title}>{title}</h3> : <span />}
        <span className={styles.kindBadge}>{kind === "video" ? "Video" : "Audio"}</span>
      </div>

      {kind === "video" ? (
        <video
          ref={mediaRef as React.RefObject<HTMLVideoElement>}
          src={activeSrc}
          poster={poster}
          className={styles.mediaElement}
          preload="metadata"
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration || 0);
            if (!isSignedUrlExpired(activeExpiresAt)) setStatus("ready");
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => setIsPlaying(false)}
          onError={handleMediaError}
        />
      ) : (
        <audio
          ref={mediaRef as React.RefObject<HTMLAudioElement>}
          src={activeSrc}
          className={styles.audioHidden}
          preload="metadata"
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration || 0);
            if (!isSignedUrlExpired(activeExpiresAt)) setStatus("ready");
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => setIsPlaying(false)}
          onError={handleMediaError}
        />
      )}

      {showRetryBanner ? (
        <StatusBanner kind="warning">
          <div className={styles.retryRow}>
            <span>{errorMessage ?? t("Liên kết media đã hết hạn.")}</span>
            <Button
              variant="outline"
              onClick={() => void handleRefresh()}
              disabled={status === "refreshing"}
            >
              <RefreshCw size={16} aria-hidden />
              {status === "refreshing" ? t("Đang làm mới...") : t("Làm mới liên kết")}
            </Button>
          </div>
        </StatusBanner>
      ) : null}

      <div className={styles.controls}>
        <Button
          variant="primary"
          onClick={() => void togglePlay()}
          aria-label={isPlaying ? t("Tạm dừng") : t("Phát")}
          disabled={status === "refreshing"}
        >
          {isPlaying ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
          <span>{isPlaying ? t("Tạm dừng") : t("Phát")}</span>
        </Button>

        <div className={styles.seekGroup}>
          <input
            type="range"
            className={styles.range}
            aria-label={t("Tiến độ phát")}
            min={0}
            max={duration > 0 ? duration : 100}
            step={0.5}
            value={Math.min(currentTime, duration > 0 ? duration : 100)}
            onChange={(e) => seekTo(Number(e.target.value))}
          />
          <span className={styles.time}>
            {formatMediaTime(currentTime)} / {formatMediaTime(duration)}
          </span>
        </div>

        <div className={styles.volumeGroup}>
          <Button
            variant="ghost"
            onClick={toggleMute}
            aria-label={isMuted ? t("Bật tiếng") : t("Tắt tiếng")}
          >
            {isMuted ? <VolumeX size={18} aria-hidden /> : <Volume2 size={18} aria-hidden />}
          </Button>
          <input
            type="range"
            className={styles.volumeRange}
            aria-label={t("Âm lượng")}
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            onChange={(e) => changeVolume(Number(e.target.value))}
          />
        </div>
      </div>

      <p className={styles.hint}>
        <T>Phím tắt: Space/Enter phát hoặc tạm dừng, mũi tên trái/phải tua 5 giây, M tắt tiếng.</T>
      </p>
    </section>
  );
}
