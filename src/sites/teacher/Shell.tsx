"use client";

import {
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  ClipboardCheck,
  FileText,
  Gamepad2,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Menu,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  UserCheck,
  Users,
  Wallet,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useMemo, useState, useSyncExternalStore, type ComponentType, type ReactNode } from "react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { DisplayControls } from "@/shared/i18n/DisplayControls";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { QuickSearch } from "./components/QuickSearch";
import { TopbarMenus } from "./components/TopbarMenus";
import { buildFeed, pendingByHref } from "./components/notificationFeed";
import styles from "./Shell.module.css";

interface StudioNavItem {
  href: string;
  label: string;
  exact?: boolean;
  icon: ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
}

const NAV_GROUPS: { title: string; items: StudioNavItem[] }[] = [
  {
    title: "Vận hành lớp",
    items: [
      { href: "/studio", label: "Tổng quan", exact: true, icon: LayoutDashboard },
      { href: "/studio/admissions", label: "Tuyển sinh", icon: UserCheck },
      { href: "/studio/students", label: "Học viên", icon: GraduationCap },
      { href: "/studio/classes", label: "Quản lý lớp học", icon: Users },
      { href: "/studio/schedule", label: "Lịch dạy", icon: Calendar },
      { href: "/studio/parents", label: "Phụ huynh", icon: Users },
      { href: "/studio/notifications", label: "Thông báo & Tin nhắn", icon: MessageSquare },
    ],
  },
  {
    title: "Soạn bài & Nội dung",
    items: [
      { href: "/studio/programs", label: "Chương trình & Unit", icon: Layers },
      { href: "/studio/lessons", label: "Lesson Builder", icon: BookOpen },
      { href: "/studio/exercises", label: "Bài tập & Câu hỏi", icon: FileText },
      { href: "/studio/exams", label: "Exam Builder", icon: Award },
      { href: "/studio/games", label: "Game & Flashcard", icon: Gamepad2 },
    ],
  },
  {
    title: "Chấm bài & Hệ thống",
    items: [
      { href: "/studio/grading", label: "Chấm điểm & Sổ điểm", icon: ClipboardCheck },
      { href: "/studio/tuition", label: "Học phí & REVIEW", icon: Wallet },
      { href: "/studio/reports", label: "Báo cáo & Excel/PDF", icon: BarChart3 },
      { href: "/studio/settings", label: "Cài đặt & Audit", icon: Settings },
    ],
  },
];

const NAV_PAGES = NAV_GROUPS.flatMap((g) => g.items);
const SIDEBAR_KEY = "studio-sidebar";
const SIDEBAR_EVENT = "studio-sidebar-change";

function subscribeSidebar(onChange: () => void) {
  window.addEventListener(SIDEBAR_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(SIDEBAR_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function StudioNavList({ onNavigate, collapsed = false }: { onNavigate?: () => void; collapsed?: boolean }) {
  const path = usePathname();
  const t = useT();
  // Same source as the bell, so the sidebar and the bell never disagree.
  const pending = useMemo(() => pendingByHref(buildFeed()), []);
  return (
    <nav aria-label={t("Điều hướng Teacher Studio")}>
      {NAV_GROUPS.map((group) => (
        <div key={group.title} className={styles.navGroup}>
          <p className={styles.navGroupTitle}>
            <T>{group.title}</T>
          </p>
          {group.items.map((item) => {
            const Icon = item.icon;
            const active =
              path !== null &&
              (item.exact ? path === item.href : path === item.href || path.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                title={collapsed ? t(item.label) : undefined}
                className={active ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink}
              >
                <span className={styles.navIcon} aria-hidden="true">
                  <Icon size={17} />
                </span>
                <span className={styles.navLabel}>
                  <T>{item.label}</T>
                </span>
                {pending[item.href] ? (
                  <span className={styles.navCount}>
                    {pending[item.href]}
                    <span className="visually-hidden"> {t("việc chờ")}</span>
                  </span>
                ) : null}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

/**
 * CMP-S05-01 StudioShell: 272px desktop sidebar + mobile drawer for all 17 Studio routes.
 */
export function StudioShell({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  // Server renders expanded; the client snapshot reads the saved choice.
  const collapsed = useSyncExternalStore(
    subscribeSidebar,
    () => localStorage.getItem(SIDEBAR_KEY) === "collapsed",
    () => false,
  );
  const t = useT();

  function toggleSidebar() {
    localStorage.setItem(SIDEBAR_KEY, collapsed ? "expanded" : "collapsed");
    window.dispatchEvent(new Event(SIDEBAR_EVENT));
  }

  useEffect(() => {
    if (!drawerOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setDrawerOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <div className={styles.shell} data-variant="studio" data-sidebar={collapsed ? "collapsed" : "expanded"}>
      <aside id="studio-sidebar" className={styles.sidebar} aria-label={t("Thanh bên Teacher Studio")}>
        <div className={styles.brandRow}>
          <Link href="/studio" className={styles.brand}>
            MS. MINH THƯ
          </Link>
          <button
            type="button"
            className={styles.collapseBtn}
            aria-controls="studio-sidebar"
            aria-expanded={!collapsed}
            aria-label={collapsed ? t("Mở rộng thanh bên") : t("Thu gọn thanh bên")}
            title={collapsed ? t("Mở rộng thanh bên") : t("Thu gọn thanh bên")}
            onClick={toggleSidebar}
          >
            {collapsed ? <PanelLeftOpen size={18} aria-hidden /> : <PanelLeftClose size={18} aria-hidden />}
          </button>
        </div>
        <div className={styles.sampleRow}>
          <SampleDataBadge />
        </div>

        <Suspense fallback={null}>
          <StudioNavList collapsed={collapsed} />
        </Suspense>

        <div className={styles.sidebarFooter}>
          <div className={styles.user}>
            <span className={styles.avatar}>
              <Image
                src="/images/teacher/ms-minh-thu-avatar.webp"
                alt=""
                width={36}
                height={36}
                className={styles.avatarImg}
              />
            </span>
            <span>
              <span className={styles.userName}>
                <T>Cô Minh Thư</T>
              </span>
              <span className={styles.userRole}>Teacher Admin</span>
            </span>
          </div>
        </div>
      </aside>

      <div className={styles.contentCol}>
        <header className={styles.desktopTopbar}>
          <QuickSearch pages={NAV_PAGES} />
          <DisplayControls />
          <TopbarMenus />
        </header>
        <header className={styles.mobileHeader}>
          <button
            type="button"
            className={styles.menuBtn}
            aria-label={t("Mở menu Teacher Studio")}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={20} aria-hidden />
          </button>
          <div className={styles.mobileBrand}>
            <Link href="/studio" className={styles.brand}>
              MS. MINH THƯ
            </Link>
            <SampleDataBadge />
          </div>
          <QuickSearch pages={NAV_PAGES} compact />
          <TopbarMenus />
        </header>

        <main id="main" className={styles.main}>
          {children}
        </main>
      </div>

      {drawerOpen ? (
        <div
          className={styles.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={t("Menu điều hướng Teacher Studio")}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className={styles.drawerPanel}>
            <div className={styles.drawerCloseRow}>
              <Link href="/studio" className={styles.brand} onClick={() => setDrawerOpen(false)}>
                MS. MINH THƯ
              </Link>
              <button
                type="button"
                className={styles.menuBtn}
                aria-label={t("Đóng menu")}
                onClick={() => setDrawerOpen(false)}
              >
                <X size={20} aria-hidden />
              </button>
            </div>
            <Suspense fallback={null}>
              <StudioNavList onNavigate={() => setDrawerOpen(false)} />
            </Suspense>
            <div className={styles.drawerControls}>
              <DisplayControls />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
