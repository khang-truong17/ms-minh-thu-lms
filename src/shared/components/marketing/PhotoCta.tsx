import Image from "next/image";
import type { ReactNode } from "react";
import { T } from "@/shared/i18n/T";
import styles from "./PhotoCta.module.css";

/**
 * Closing call-to-action over a full photo (Edefy layout). The subject sits on the right of the photo;
 * a page-colour veil on the left keeps dark text readable in light and dark themes. Photo is decorative.
 */
export function PhotoCta({ photo, children }: { photo: string; children: ReactNode }) {
  return (
    <div className={styles.box} data-cta="true">
      <Image src={photo} alt="" fill sizes="(max-width: 1023px) 100vw, 1200px" className={styles.photo} />
      <span aria-hidden="true" className={styles.label}><T>Ảnh minh họa</T></span>
      <div className={styles.copy}>{children}</div>
    </div>
  );
}
