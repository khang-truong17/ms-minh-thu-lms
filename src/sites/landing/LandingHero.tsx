"use client";

import {
  ArrowDown,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Menu,
  Pause,
  Play,
  Shapes,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useReducedMotion } from "@/shared/motion";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { HERO_SLIDES, heroPhotoSrc, pickHeroSlides, stepIndex, type HeroCta, type HeroSlide } from "./heroSlides";
import { HeroSceneBackground } from "./HeroSceneBackground";
import styles from "./Landing.module.css";
import { T } from "@/shared/i18n/T";
import { DisplayControls } from "@/shared/i18n/DisplayControls";
import { useT } from "@/shared/i18n/I18nProvider";

const PROGRAMS = [
  { href: "/programs/kids", label: "Thiếu nhi", Icon: Shapes, tone: styles.toneMint },
  { href: "/programs/secondary", label: "THCS · Lớp 6–9", Icon: BookOpen, tone: styles.toneSky },
  { href: "/programs/ielts", label: "IELTS", Icon: GraduationCap, tone: styles.tonePink },
];

const AUTOPLAY_MS = 7000;

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
}

function Cta({ cta, variant, main }: { cta: HeroCta; variant: "primary" | "secondary"; main?: boolean }) {
  if ("href" in cta) {
    return (
      <ButtonLink href={cta.href} variant={variant} className={main ? styles.heroCtaMain : ""}>
        <T>{cta.label}</T>
      </ButtonLink>
    );
  }
  return (
    <Button variant={variant} onClick={() => scrollToSection(cta.scrollTo)} className={main ? styles.heroCtaMain : ""}>
      <T>{cta.label}</T>
      <ArrowDown size={18} aria-hidden="true" />
    </Button>
  );
}

function SlideTitle({ slide }: { slide: HeroSlide }) {
  const t = useT();
  // the underlined word is marked *like this* inside each translation, so it always matches the language shown
  const [before, highlight, after] = t(slide.title).split("*");
  if (highlight === undefined) return <h2 className={styles.heroTitle}>{before}</h2>;
  return (
    <h2 className={styles.heroTitle}>
      {before}
      <span className={styles.titleUnderline}>
        {highlight}
        <svg aria-hidden="true" viewBox="0 0 200 16" preserveAspectRatio="none">
          <path d="M3 11 C 50 3, 120 3, 197 9" />
        </svg>
      </span>
      {after}
    </h2>
  );
}

/** In-slide photo frame. Phones get the centred 4:3 reframe; ≥1024px (frame visually hidden, keeps the alt) reuses the background photo URL so nothing extra downloads. */
function StagePhoto({ slide, alt, preload }: { slide: HeroSlide; alt: string; preload: boolean }) {
  const common = { alt, fill: true, sizes: "(max-width: 1023px) 100vw, 52vw", unoptimized: true, preload } as const;
  if (!slide.photo.mobileSrc) return <Image {...common} alt={alt} src={heroPhotoSrc(slide)} className={styles.stageImg} />;
  const { props: { srcSet: desktop } } = getImageProps({ ...common, src: heroPhotoSrc(slide) });
  const { props: mobile } = getImageProps({ ...common, src: heroPhotoSrc(slide, slide.photo.mobileSrc) });
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={desktop ?? heroPhotoSrc(slide)} />
      <img {...mobile} alt={alt} className={styles.stageImg} />
    </picture>
  );
}

export function LandingHero({ hasSession = false, today = null }: { hasSession?: boolean; today?: string | null }) {
  const t = useT();
  const slides = pickHeroSlides(HERO_SLIDES, today);
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [userPaused, setUserPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();
  const swipeX = useRef<number | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const loginHref = hasSession ? "/learn/student" : "/auth/login";
  const loginLabel = t(hasSession ? "Vào lớp học" : "Đăng nhập");
  const playing = count > 1 && !userPaused && !held && !reduced;
  const current = Math.min(index, count - 1);

  useEffect(() => {
    if (!menuOpen) return;
    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    menuBtnRef.current?.focus();
  }

  function go(delta: number) {
    setDir(delta < 0 ? -1 : 1);
    setIndex((i) => stepIndex(i, delta, count));
  }

  function goTo(i: number) {
    setDir(i < current ? -1 : 1);
    setIndex(i);
  }

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setDir(1);
      setIndex((i) => stepIndex(i, 1, count));
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [playing, current, count]);

  function onPointerDown(e: PointerEvent) {
    if (e.pointerType !== "mouse") swipeX.current = e.clientX;
  }

  function onPointerUp(e: PointerEvent) {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }

  return (
    <>
      {/* Fixed top bar lives outside the hero: the hero clips overflow and isolates stacking. */}
      <div className={styles.topBar}>
        <div className={styles.inner}>
          <nav className={styles.quickBar} aria-label={t("Điều hướng nhanh Landing")}>
            <Link href="/" className={styles.brandMark} aria-label={t("MS. MINH THƯ, về trang chính")}>
              <span aria-hidden="true" className={styles.brandDot}>
                <Sparkles size={16} />
              </span>
              <span aria-hidden="true" className={styles.brandText}>
                MS. MINH THƯ
              </span>
            </Link>
            {/* Same spot and style as the main site header: links, then login, then the switches */}
            <div className={styles.quickEnd}>
              <div className={styles.quickActions}>
                <ButtonLink href="/" variant="ghost" className={styles.quickBtn}>
                  <T>Vào trang chính</T>
                </ButtonLink>
              </div>
              <ButtonLink href={loginHref} variant="primary" className={styles.quickBtn}>
                {loginLabel}
              </ButtonLink>
              <DisplayControls className={styles.quickDisplay} />
              <button
                ref={menuBtnRef}
                type="button"
                className={styles.mobileMenuBtn}
                aria-label={t("Mở menu điều hướng")}
                aria-expanded={menuOpen}
                aria-controls="landing-mobile-drawer"
                onClick={() => setMenuOpen(true)}
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Sibling of .topBar so backdrop-filter does not trap position: fixed */}
      {menuOpen ? (
        <>
          <div
            className={styles.drawerBackdrop}
            aria-hidden="true"
            onClick={closeMenu}
          />
          <div
            id="landing-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t("Menu điều hướng")}
            className={styles.drawerPanel}
          >
            <div className={styles.drawerHeader}>
              <span className={styles.drawerBrand}>MS. MINH THƯ</span>
              <button
                ref={closeBtnRef}
                type="button"
                className={styles.mobileMenuBtn}
                aria-label={t("Đóng menu")}
                onClick={closeMenu}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <nav className={styles.drawerNav} aria-label={t("Điều hướng di động")}>
              <Link href="/" className={styles.drawerLink} onClick={() => setMenuOpen(false)}>
                <T>Vào trang chính</T>
              </Link>
            </nav>
            <div className={styles.drawerActions}>
              <DisplayControls />
            </div>
          </div>
        </>
      ) : null}

      <header className={styles.hero} aria-labelledby="landing-hero-title">
        {/* Per-slide illustrative photo as the hero background (D-64); below 1024px it moves into the slide */}
        <HeroSceneBackground slides={slides} currentIndex={current} />
        <span aria-hidden="true" className={styles.heroVeil} />
        <span aria-hidden="true" className={`${styles.photoLabel} ${styles.heroPhotoLabel}`}>
          <T>Ảnh minh họa</T>
        </span>

        <section
          className={styles.inner}
          aria-roledescription="carousel"
          aria-label={t("Tin nổi bật")}
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocusCapture={() => setHeld(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
          }}
        >
          <h1 id="landing-hero-title" tabIndex={-1} className={styles.brandLine}>
            <T>MS. MINH THƯ — English Learning World</T>
          </h1>

          <div
            className={styles.track}
            data-dir={dir}
            aria-live={playing ? "off" : "polite"}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeX.current = null)}
          >
            {slides.map((slide, i) => {
              const active = i === current;
              return (
                <div
                  key={slide.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} / ${count}: ${t(slide.eyebrow)}`}
                  inert={!active}
                  data-tone={slide.tone}
                  className={`${styles.slide} ${active ? styles.slideActive : ""} ${userPaused ? styles.motionPaused : ""}`}
                >
                  <div className={styles.heroGrid}>
                    <div className={styles.heroCopy}>
                      <span className={styles.eyebrow}>
                        <Star size={14} aria-hidden="true" />
                        <T>{slide.eyebrow}</T>
                      </span>
                      <SlideTitle slide={slide} />
                      <p className={styles.heroLead}><T>{slide.lead}</T></p>
                      <div className={styles.heroCtas}>
                        <Cta cta={slide.primary} variant="primary" main />
                        {slide.secondary && <Cta cta={slide.secondary} variant="secondary" />}
                      </div>
                      {slide.id === "brand" && (
                        <ul className={styles.programChips} aria-label={t("3 chương trình học")}>
                          {PROGRAMS.map(({ href, label, Icon, tone }) => (
                            <li key={href}>
                              <Link href={href} className={styles.programChip}>
                                <span aria-hidden="true" className={`${styles.programIcon} ${tone}`}>
                                  <Icon size={16} />
                                </span>
                                <T>{label}</T>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className={styles.stage} data-mobile-photo={slide.photo.mobileSrc ? "true" : undefined}>
                      <StagePhoto slide={slide} alt={t(slide.photo.alt)} preload={i === 0} />
                      <span className={styles.photoLabel}>
                        <T>Ảnh minh họa</T>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {count > 1 && (
            <div className={styles.carouselControls}>
              <button type="button" className={styles.navBtn} onClick={() => go(-1)} aria-label={t("Slide trước")}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <div className={styles.dots}>
                {slides.map((slide, i) => (
                  <button
                    key={slide.id}
                    type="button"
                    className={`${styles.dot} ${i === current ? styles.dotActive : ""}`}
                    aria-label={`Slide ${i + 1}: ${t(slide.eyebrow)}`}
                    aria-current={i === current ? "true" : undefined}
                    onClick={() => goTo(i)}
                  >
                    {/* progress fill restarts per slide while autoplay runs */}
                    <span
                      aria-hidden="true"
                      key={`${current}-${playing}`}
                      className={i === current && playing ? styles.dotFill : ""}
                      style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                    />
                  </button>
                ))}
              </div>
              <button type="button" className={styles.navBtn} onClick={() => go(1)} aria-label={t("Slide tiếp theo")}>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.motionToggle}
                aria-pressed={userPaused}
                aria-label={t(userPaused ? "Tiếp tục trình chiếu" : "Tạm dừng trình chiếu")}
                title={t(userPaused ? "Tiếp tục trình chiếu" : "Tạm dừng trình chiếu")}
                onClick={() => setUserPaused((p) => !p)}
              >
                {userPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              </button>
            </div>
          )}

          <p className={styles.heroNote}><T>Bản nháp chờ duyệt (D-34, D-18).</T></p>
        </section>

        <svg aria-hidden="true" className={styles.heroWave} viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0 40 C 240 80, 480 0, 720 30 S 1200 70, 1440 24 L 1440 80 L 0 80 Z" />
        </svg>
      </header>
    </>
  );
}
