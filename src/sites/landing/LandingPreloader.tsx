"use client";

import { useEffect, useState } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { Button } from "@/shared/components/ui/Button";
import styles from "./Landing.module.css";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

const SESSION_KEY = "s01_preloader_seen";

/**
 * LS-01 Preloader (MOT-01, INT-01).
 * Max 1.5s, skippable via button or Escape, skipped immediately if cached or reduced-motion.
 */
export function LandingPreloader({ visible = true }: { visible?: boolean }) {
  const t = useT();
  const [phase, setPhase] = useState<"hidden" | "shown" | "exiting">("hidden");

  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      // Ignore storage access errors in restricted browsers.
    }

    const showTimer = window.setTimeout(() => setPhase("shown"), 0);
    const autoClose = window.setTimeout(() => {
      setPhase("exiting");
    }, 1200);
    const hardStop = window.setTimeout(() => {
      setPhase("hidden");
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors.
      }
    }, 1450);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(autoClose);
      window.clearTimeout(hardStop);
    };
  }, [visible]);

  useEffect(() => {
    if (phase === "hidden") return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        dismiss();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase]);

  function dismiss() {
    setPhase("exiting");
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors.
    }
    window.setTimeout(() => {
      setPhase("hidden");
      const heading = document.getElementById("landing-hero-title");
      heading?.focus();
    }, 250);
  }

  if (phase === "hidden") {
    return null;
  }

  return (
    <div
      className={`${styles.preloader} ${phase === "exiting" ? styles.preloaderExiting : ""}`}
      role="status"
      aria-live="polite"
      aria-label={t("Đang mở Thế giới Tiếng Anh của cô Minh Thư")}
    >
      <MascotFigure name="mimi" size={88} label={t("Mimi đang chào đón")} />
      <p className={styles.preloaderText}><T>Đang mở Thế giới Tiếng Anh của cô Minh Thư…</T></p>
      <Button variant="secondary" onClick={dismiss}>
        <T>Bỏ qua</T>
      </Button>
    </div>
  );
}
