"use client";

import { BookOpen, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/shared/components/ui/Button";
import styles from "./Homepage.module.css";
import { T } from "@/shared/i18n/T";
import { DisplayControls } from "@/shared/i18n/DisplayControls";
import { useT } from "@/shared/i18n/I18nProvider";

interface NavItem {
  href: string;
  label: string;
  children?: readonly { href: string; label: string }[];
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: "/about", label: "Giới thiệu" },
  {
    href: "/programs",
    label: "Chương trình",
    children: [
      { href: "/programs", label: "Tổng quan 3 chương trình" },
      { href: "/programs/kids", label: "Tiếng Anh Thiếu nhi" },
      { href: "/programs/secondary", label: "Tiếng Anh THCS (6–9)" },
      { href: "/programs/ielts", label: "Luyện thi IELTS" },
    ],
  },
  {
    href: "/classes",
    label: "Lớp & Lịch học",
    children: [
      { href: "/classes", label: "Các hình thức lớp học" },
      { href: "/classes/schedule", label: "Lịch khai giảng" },
    ],
  },
  { href: "/tuition", label: "Học phí" },
  { href: "/admissions", label: "Tuyển sinh" },
  { href: "/contact", label: "Liên hệ" },
];

export function HomepageHeader() {
  const t = useT();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  const isPaymentRoute = pathname.startsWith("/admissions/payment/");

  useEffect(() => {
    if (!drawerOpen) return;
    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        menuBtnRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [drawerOpen]);

  if (isPaymentRoute) {
    return (
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandBadge} aria-hidden="true">
              <BookOpen size={20} />
            </span>
            <span>MS. MINH THƯ</span>
          </Link>
          <span className={styles.pill}><T>Cổng thông tin khoản phí (Mẫu)</T></span>
          <Link href="/" className={styles.strongLink}>
            <T>Quay lại Trang chủ</T>
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandBadge} aria-hidden="true">
            <BookOpen size={20} />
          </span>
          <span>MS. MINH THƯ</span>
        </Link>

        <nav className={styles.desktopNav} aria-label={t("Điều hướng chính")}>
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <li key={item.href} className={styles.navItem}>
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    <span><T>{item.label}</T></span>
                    {item.children ? <ChevronDown size={14} aria-hidden="true" /> : null}
                  </Link>
                  {item.children ? (
                    <div className={styles.dropdownMenu}>
                      {item.children.map((sub) => (
                        <Link key={sub.href} href={sub.href} className={styles.dropdownLink}>
                          <T>{sub.label}</T>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.headerActions}>
          {/* Links, then login, then the switches: same order and spot as /welcome */}
          <div className={styles.headerEnd}>
            <Link href="/welcome" prefetch={false} className={styles.landingLink}>
              <T>Khám phá Landing</T>
            </Link>
            <ButtonLink href="/auth/login" variant="primary">
              <T>Đăng nhập</T>
            </ButtonLink>
            <DisplayControls />
          </div>
        </div>

        <button
          ref={menuBtnRef}
          type="button"
          className={styles.mobileMenuBtn}
          aria-label={t("Mở menu điều hướng")}
          aria-expanded={drawerOpen}
          aria-controls="homepage-mobile-drawer"
          onClick={() => setDrawerOpen(true)}
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>

      {drawerOpen ? (
        <>
          <div
            className={styles.drawerBackdrop}
            aria-hidden="true"
            onClick={() => {
              setDrawerOpen(false);
              menuBtnRef.current?.focus();
            }}
          />
          <div
            id="homepage-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t("Menu điều hướng")}
            className={styles.drawerPanel}
          >
            <div className={styles.drawerHeader}>
              <span className={styles.brand}>MS. MINH THƯ</span>
              <button
                ref={closeBtnRef}
                type="button"
                className={styles.mobileMenuBtn}
                aria-label={t("Đóng menu")}
                onClick={() => {
                  setDrawerOpen(false);
                  menuBtnRef.current?.focus();
                }}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav className={styles.drawerNav} aria-label={t("Điều hướng di động")}>
              {NAV_ITEMS.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.drawerLink}
                    onClick={() => setDrawerOpen(false)}
                  >
                    <T>{item.label}</T>
                  </Link>
                  {item.children
                    ? item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={styles.drawerSubLink}
                          onClick={() => setDrawerOpen(false)}
                        >
                          <T>{sub.label}</T>
                        </Link>
                      ))
                    : null}
                </div>
              ))}
            </nav>

            <div className={styles.drawerActions}>
              <DisplayControls />
              <Link
                href="/welcome"
                prefetch={false}
                className={styles.landingLink}
                style={{ textAlign: "center" }}
                onClick={() => setDrawerOpen(false)}
              >
                <T>Khám phá Landing</T>
              </Link>
              <ButtonLink href="/auth/login" variant="primary">
                <T>Đăng nhập</T>
              </ButtonLink>
            </div>
          </div>
        </>
      ) : null}
    </header>
  );
}
