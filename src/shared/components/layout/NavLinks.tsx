"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./AppShell.module.css";

export type NavItem = { href: string; label: string; exact?: boolean };

export function NavLinks({ label, items }: { label: string; items: NavItem[] }) {
  return <NavList label={label} items={items} path={usePathname()} />;
}

/** Pure render; also the Suspense fallback (no active item) while the pathname streams in. */
export function NavList({ label, items, path }: { label: string; items: NavItem[]; path: string | null }) {
  return (
    <nav aria-label={label} className={styles.nav}>
      {items.map((item) => {
        const active = path !== null && (item.exact ? path === item.href : path === item.href || path.startsWith(item.href + "/"));
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={active ? `${styles.link} ${styles.active}` : styles.link}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
