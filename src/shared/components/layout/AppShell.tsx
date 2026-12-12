import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { DisplayControls } from "@/shared/i18n/DisplayControls";
import { NavLinks, NavList, type NavItem } from "./NavLinks";
import styles from "./AppShell.module.css";

/**
 * Shared frame for the signed-in sites (S04-A, S04-B, S05).
 * Each site passes its own nav, variant and user label; see src/sites/<site>/Shell.tsx.
 */
export function AppShell({
  variant,
  homeHref,
  navLabel,
  nav,
  user,
  children,
}: {
  variant: "kids" | "teen" | "ielts" | "studio" | "parent";
  homeHref: string;
  navLabel: string;
  nav: NavItem[];
  user: { name: string; initial: string; role: string };
  children: ReactNode;
}) {
  return (
    <div className={styles.shell} data-variant={variant}>
      <header className={styles.header}>
        <Link href={homeHref} className={styles.brand}>
          MS. MINH THƯ
        </Link>
        <Suspense fallback={<NavList label={navLabel} items={nav} path={null} />}>
          <NavLinks label={navLabel} items={nav} />
        </Suspense>
        <span className={styles.sampleWrap}>
          <SampleDataBadge />
        </span>
        <DisplayControls className={styles.displayControls} />
        <div className={styles.user}>
          <span aria-hidden className={styles.avatar}>
            {user.initial}
          </span>
          <span>
            <span className={styles.userName}>{user.name}</span>
            <span className={styles.userRole}>{user.role}</span>
          </span>
        </div>
      </header>
      <main id="main" className={styles.main}>
        {children}
      </main>
    </div>
  );
}
