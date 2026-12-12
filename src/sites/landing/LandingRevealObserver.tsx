"use client";

import { useEffect, type ReactNode } from "react";
import { prefersReducedMotion } from "@/shared/motion";

/**
 * GSAP + ScrollTrigger controller for S01 Landing (MOT-03..MOT-12).
 * - Never loads GSAP when prefers-reduced-motion: reduce is active.
 * - Uses once: true + fastScrollEnd: true on reveals (MOT-05/MOT-10 <= 5s, never re-runs).
 * - Content stays visible in SSR HTML without JS.
 */
export function LandingRevealObserver({ children }: { children: ReactNode }) {
  useEffect(() => {
    const root = document.getElementById("landing-root");
    if (!root) return;
    if (prefersReducedMotion()) {
      return;
    }

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    async function initGsap() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !root) return;

      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });

      const ctx = gsap.context(() => {
        // Section headings sharpen from a blur while rising (Edefy reference); once per heading.
        root.querySelectorAll('section[id^="ls-"] h2').forEach((heading) => {
          gsap.from(heading, {
            y: 32,
            opacity: 0,
            filter: "blur(10px)",
            duration: 0.8,
            ease: "expo.out",
            clearProps: "transform,opacity,filter",
            scrollTrigger: { trigger: heading, start: "top 88%", once: true, fastScrollEnd: true },
          });
        });

        // Photo cards and the closing CTA rise into place.
        root.querySelectorAll("#ls-06 article, #ls-14 [data-cta]").forEach((block) => {
          gsap.from(block, {
            y: 80,
            opacity: 0,
            duration: 0.9,
            ease: "expo.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: block, start: "top 90%", once: true, fastScrollEnd: true },
          });
        });

        // MOT-03: LS-03 World Entrance Banner (once)
        const ls03 = root.querySelector("#ls-03 [data-reveal]");
        if (ls03) {
          gsap.from(ls03, {
            y: 24,
            opacity: 0,
            duration: 0.4,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#ls-03",
              start: "top 85%",
              once: true,
              fastScrollEnd: true,
            },
          });
        }

        // MOT-04: LS-04 Teacher Spotlight (once, stagger 80ms)
        const ls04Items = root.querySelectorAll("#ls-04 [data-reveal]");
        if (ls04Items.length > 0) {
          gsap.from(ls04Items, {
            y: 18,
            opacity: 0,
            duration: 0.3,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#ls-04",
              start: "top 85%",
              once: true,
              fastScrollEnd: true,
            },
          });
        }

        // MOT-05: LS-05 6 Mascots (once: true, duration 0.4s, stagger 0.1s -> total 0.9s <= 5s)
        const mascotCards = root.querySelectorAll("#ls-05 [data-mascot-card]");
        if (mascotCards.length > 0) {
          gsap.from(mascotCards, {
            y: 16,
            opacity: 0,
            duration: 0.4,
            stagger: 0.1,
            delay: 0,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#ls-05",
              start: "top 85%",
              once: true,
              fastScrollEnd: true,
            },
          });
        }

        // MOT-09: LS-09 Learning Adventure Map SVG path draw + stage stagger (once)
        const mapPath = root.querySelector<SVGPathElement>("#ls-09 [data-map-path]");
        if (mapPath) {
          const length = typeof mapPath.getTotalLength === "function" ? mapPath.getTotalLength() : 900;
          gsap.set(mapPath, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(mapPath, {
            strokeDashoffset: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "#ls-09",
              start: "top 82%",
              once: true,
              fastScrollEnd: true,
            },
          });
        }

        const stageCards = root.querySelectorAll("#ls-09 [data-stage-card]");
        if (stageCards.length > 0) {
          gsap.from(stageCards, {
            y: 14,
            opacity: 0,
            duration: 0.3,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#ls-09",
              start: "top 82%",
              once: true,
              fastScrollEnd: true,
            },
          });
        }

        // MOT-10: LS-10 Teaching Formats (once: true, duration 0.3s, stagger 0.1s -> total 0.5s <= 5s)
        const formatCards = root.querySelectorAll("#ls-10 [data-format-card]");
        if (formatCards.length > 0) {
          gsap.from(formatCards, {
            y: 18,
            opacity: 0,
            duration: 0.3,
            stagger: 0.1,
            delay: 0,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#ls-10",
              start: "top 85%",
              once: true,
              fastScrollEnd: true,
            },
          });
        }

        // MOT-11: LS-11 Achievements (once, if rendered)
        const achievementCards = root.querySelectorAll("#ls-11 [data-achievement-card]");
        if (achievementCards.length > 0) {
          gsap.from(achievementCards, {
            opacity: 0,
            y: 12,
            duration: 0.25,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#ls-11",
              start: "top 85%",
              once: true,
              fastScrollEnd: true,
            },
          });
        }

        // MOT-12: LS-12 subtle parallax (<= +/-12px, no scroll hijacking)
        const parallaxFrame = root.querySelector("#ls-12 [data-parallax-frame]");
        if (parallaxFrame) {
          gsap.fromTo(
            parallaxFrame,
            { y: -12 },
            {
              y: 12,
              ease: "none",
              scrollTrigger: {
                trigger: "#ls-12",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }, root);

      revertCtx = () => ctx.revert();
    }

    void initGsap();

    return () => {
      cancelled = true;
      revertCtx?.();
    };
  }, []);

  return <div id="landing-root">{children}</div>;
}
