"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { prefersReducedMotion } from "@/shared/motion";
import styles from "./Programs.module.css";

const SECTIONS = [
  { id: "hoc-gi", label: "Học gì" },
  { id: "lop-hoc-phi", label: "Lớp & học phí" },
  { id: "o-lop", label: "Ở lớp" },
  { id: "hoi-dap", label: "Hỏi đáp" },
] as const;

export function ProgramSectionNav() {
  const t = useT();
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateStickyTop = () => {
      const header = document.querySelector("header");
      const nav = navRef.current;
      if (header && nav) {
        const h = Math.round(header.getBoundingClientRect().height);
        if (h > 0) (nav.parentElement ?? nav).style.setProperty("--site-header-h", `${h}px`);
      }
    };

    const computeActive = () => {
      rafId = 0;
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 24) {
        const lastId = SECTIONS[SECTIONS.length - 1].id;
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const header = document.querySelector("header");
      const headerH = header ? header.getBoundingClientRect().height : 72;
      const navH = navRef.current ? navRef.current.getBoundingClientRect().height : 54;
      const threshold = headerH + navH + 96;

      let current: string = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = s.id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(computeActive);
    };

    updateStickyTop();
    computeActive();

    window.addEventListener("scroll", schedule, { passive: true });

    // header height changes and late-mounted chapters (body grows) both re-measure; also covers window resize
    const ro = new ResizeObserver(() => {
      updateStickyTop();
      schedule();
    });
    const header = document.querySelector("header");
    if (header) ro.observe(header);
    ro.observe(document.body);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      ro.disconnect();
    };
  }, []);

  function onNavClick(e: MouseEvent<HTMLAnchorElement>, id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setActiveId(id);
    const reduced = prefersReducedMotion();
    el.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  }

  return (
    <nav ref={navRef} className={styles.detailNavWrap} aria-label={t("Mục lục trang")}>
      <ul className={styles.detailNavList}>
        {SECTIONS.map((s) => {
          const isCurrent = activeId === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={styles.detailNavLink}
                aria-current={isCurrent ? "true" : undefined}
                onClick={(e) => onNavClick(e, s.id)}
              >
                <T>{s.label}</T>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
