import styles from "./SkipLink.module.css";

/**
 * CMP-12. Every layout must render its main content inside <main id="main">.
 * It sits in the root layout, outside LocaleGate, so it picks its language from <html lang>,
 * which the pre-paint script sets from the `lang` cookie (D-46).
 */
export function SkipLink() {
  return (
    <a className={styles.skip} href="#main">
      <span lang="vi" className={styles.vi}>Bỏ qua, tới nội dung chính</span>
      <span lang="en" className={styles.en}>Skip to main content</span>
    </a>
  );
}
