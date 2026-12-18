"use client";

import { usePathname } from "next/navigation";
import { PhotoCta } from "@/shared/components/marketing/PhotoCta";
import { ButtonLink } from "@/shared/components/ui/Button";
import { T } from "@/shared/i18n/T";
import styles from "./closingCta.module.css";

// Pages that already end on their own call to action, or are the action itself.
const SKIP = ["/", "/programs", "/admissions", "/contact", "/preview"];

/** Closing band above the footer on every public page: CTA over a full photo (Edefy layout, docs/03-brand/edefy-reference.md). */
export function ClosingCta() {
  const path = usePathname() ?? "/";
  if (SKIP.some((p) => (p === "/" || p === "/programs" ? path === p : path === p || path.startsWith(`${p}/`)))) return null;
  return (
    <section className={`container ${styles.wrap}`} aria-labelledby="closing-cta-title">
      <PhotoCta photo="/illustrations/photo/hero/consult.webp">
        <h2 id="closing-cta-title" className={styles.title}>
          <T>Ba mẹ đã sẵn sàng bắt đầu lộ trình phù hợp?</T>
        </h2>
        <p className={styles.text}>
          <T>Đặt lịch tư vấn, đăng ký học thử hoặc kiểm tra đầu vào cùng cô Minh Thư.</T>
        </p>
        <div className={styles.actions}>
          <ButtonLink href="/admissions/consultation" variant="primary">
            <T>Đặt lịch tư vấn</T>
          </ButtonLink>
          <ButtonLink href="/admissions/trial" variant="accent">
            <T>Đăng ký học thử</T>
          </ButtonLink>
        </div>
      </PhotoCta>
    </section>
  );
}
