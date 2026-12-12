"use client";

import {
  Bell,
  ClipboardCheck,
  KeyRound,
  LogOut,
  MessageSquare,
  Send,
  Settings,
  UserPlus,
  UserRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/shared/i18n/I18nProvider";
import { nowVN } from "@/shared/time/sampleClock";
import { buildFeed, minutesAgo, relativeTime, type FeedItem, type FeedKind } from "./notificationFeed";
import styles from "./TopbarMenus.module.css";

const KIND_ICON: Record<FeedKind, LucideIcon> = {
  ADMISSION: UserPlus,
  GRADING: ClipboardCheck,
  TUITION: Wallet,
  MESSAGE: MessageSquare,
  SENT: Send,
};

/**
 * Disclosure popover (button + panel): Escape or a click outside closes it and returns focus
 * to the button. Panels hold plain links, so this is not an ARIA menu.
 */
function Popover({
  open,
  onOpenChange,
  trigger,
  triggerLabel,
  badge,
  className,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger: ReactNode;
  triggerLabel: string;
  badge?: number;
  className: string;
  children: ReactNode;
}) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  // Latest callback without re-running the effect (which would steal focus on every re-render).
  const onOpenChangeRef = useRef(onOpenChange);
  useEffect(() => {
    onOpenChangeRef.current = onOpenChange;
  });

  useEffect(() => {
    if (!open) return;
    const close = () => onOpenChangeRef.current(false);
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        btnRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    rootRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={styles.anchor}>
      <button
        ref={btnRef}
        type="button"
        className={styles.trigger}
        aria-label={triggerLabel}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => onOpenChange(!open)}
      >
        {trigger}
        {badge ? (
          <span className={styles.badge} aria-hidden="true">
            {badge > 9 ? "9+" : badge}
          </span>
        ) : null}
      </button>
      <div id={id} className={`${styles.panel} ${className}`} hidden={!open}>
        {children}
      </div>
    </div>
  );
}

function FeedRow({ item, unread, now, onOpen }: { item: FeedItem; unread: boolean; now: string | null; onOpen: () => void }) {
  const { t } = useI18n();
  const Icon = KIND_ICON[item.kind];
  const rel = now ? relativeTime(minutesAgo(item.at, now)) : null;
  return (
    <li>
      <Link href={item.href} className={styles.row} data-unread={unread || undefined} onClick={onOpen}>
        <span className={styles.unreadDot} aria-hidden="true" />
        <span className={styles.kindIcon} data-kind={item.kind} aria-hidden="true">
          <Icon size={18} />
        </span>
        <span className={styles.rowText}>
          <span className={styles.rowTitle}>{t(item.text, item.vars)}</span>
          <span className={styles.rowTime}>
            {unread ? <span className={styles.srOnly}>{t("Chưa đọc")} · </span> : null}
            {rel ? t(rel.text, rel.vars) : null}
          </span>
        </span>
      </Link>
    </li>
  );
}

export function NotificationBell({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { t } = useI18n();
  const feed = useMemo(() => buildFeed(), []);
  // shortcut: read state lives in memory only, resets on reload; persist per user once the inbox API exists.
  const [readIds, setReadIds] = useState<ReadonlySet<string>>(() => new Set(feed.filter((f) => !f.important).map((f) => f.id)));
  const unreadCount = feed.filter((f) => !readIds.has(f.id)).length;
  // Read the clock when the panel opens, not during render, so server and client HTML match.
  const [now, setNow] = useState<string | null>(null);
  const markRead = (id: string) => setReadIds((prev) => new Set(prev).add(id));
  const groups = [
    { title: t("Quan trọng"), items: feed.filter((f) => f.important) },
    { title: t("Các thông báo khác"), items: feed.filter((f) => !f.important) },
  ].filter((g) => g.items.length > 0);

  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        if (o) setNow(nowVN());
        onOpenChange(o);
      }}
      className={styles.notiPanel}
      triggerLabel={unreadCount ? t("Thông báo, {n} chưa đọc", { n: unreadCount }) : t("Thông báo")}
      badge={unreadCount}
      trigger={<Bell size={20} aria-hidden="true" />}
    >
      <div className={styles.panelHead}>
        <h2 className={styles.panelTitle} tabIndex={-1} data-autofocus>
          {t("Thông báo")}
        </h2>
        <div className={styles.panelHeadActions}>
          {unreadCount ? (
            <button type="button" className={styles.textBtn} onClick={() => setReadIds(new Set(feed.map((f) => f.id)))}>
              {t("Đánh dấu đã đọc")}
            </button>
          ) : null}
          <Link
            href="/studio/settings"
            className={styles.iconLink}
            aria-label={t("Cài đặt thông báo")}
            onClick={() => onOpenChange(false)}
          >
            <Settings size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className={styles.scroll}>
        {groups.map((g) => (
          <section key={g.title} className={styles.group} aria-label={g.title}>
            <h3 className={styles.groupTitle}>{g.title}</h3>
            <ul className={styles.list}>
              {g.items.map((item) => (
                <FeedRow
                  key={item.id}
                  item={item}
                  unread={!readIds.has(item.id)}
                  now={now}
                  onOpen={() => {
                    markRead(item.id);
                    onOpenChange(false);
                  }}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Link href="/studio/notifications" className={styles.panelFoot} onClick={() => onOpenChange(false)}>
        {t("Hộp thư & Gửi tin")}
      </Link>
    </Popover>
  );
}

export function AccountMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { t } = useI18n();
  const links: { href: string; label: string; icon: LucideIcon }[] = [
    { href: "/auth/profile", label: "Hồ sơ tài khoản", icon: UserRound },
    { href: "/auth/sessions", label: "Phiên đăng nhập & bảo mật", icon: KeyRound },
    { href: "/studio/settings", label: "Cài đặt & Audit", icon: Settings },
  ];
  return (
    <Popover
      open={open}
      onOpenChange={onOpenChange}
      className={styles.accountPanel}
      triggerLabel={t("Tài khoản của Cô Minh Thư")}
      trigger={
        <Image src="/images/teacher/ms-minh-thu-avatar.webp" alt="" width={36} height={36} className={styles.avatar} />
      }
    >
      <div className={styles.accountHead}>
        <Image src="/images/teacher/ms-minh-thu-avatar.webp" alt="" width={48} height={48} className={styles.avatarLg} />
        <span>
          <strong className={styles.accountName} tabIndex={-1} data-autofocus>
            {t("Cô Minh Thư")}
          </strong>
          <span className={styles.accountRole}>Teacher Admin</span>
        </span>
      </div>
      <ul className={styles.accountLinks}>
        {links.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link href={href} className={styles.accountLink} onClick={() => onOpenChange(false)}>
              <Icon size={18} aria-hidden="true" />
              {t(label)}
            </Link>
          </li>
        ))}
        <li className={styles.sep}>
          <Link href="/auth/login" className={styles.accountLink} onClick={() => onOpenChange(false)}>
            <LogOut size={18} aria-hidden="true" />
            {t("Đăng xuất")}
          </Link>
        </li>
      </ul>
    </Popover>
  );
}

/** Bell + account avatar, one open at a time. */
export function TopbarMenus() {
  const [open, setOpen] = useState<"noti" | "account" | null>(null);
  return (
    <div className={styles.group2}>
      <NotificationBell open={open === "noti"} onOpenChange={(o) => setOpen(o ? "noti" : null)} />
      <AccountMenu open={open === "account"} onOpenChange={(o) => setOpen(o ? "account" : null)} />
    </div>
  );
}
