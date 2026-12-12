"use client";

import Image from "next/image";
import { LayoutGrid, Lock } from "lucide-react";
import { useRef, useState } from "react";
import { BADGE_TIER_ASSETS, type BadgeAssetName, type BadgeTier } from "@/shared/components/brand/assetCatalog";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { Button } from "@/shared/components/ui/Button";
import { Dialog } from "@/shared/components/ui/Dialog";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";
import { badgeCollection, BADGE_RULES, SAMPLE_STATS, type CollectionEntry, type CollectionStatus } from "./motivation";
import styles from "./BadgeCollection.module.css";

type Filter = "all" | CollectionStatus;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "earned", label: "Đã nhận" },
  { id: "progress", label: "Đang cố gắng" },
  { id: "pending", label: "Chờ mở" },
];

const TIERS: { id: BadgeTier; label: string }[] = [
  { id: "bronze", label: "Đồng" },
  { id: "silver", label: "Bạc" },
  { id: "gold", label: "Vàng" },
];

function art(id: string, tier: BadgeTier) {
  return BADGE_TIER_ASSETS[id as BadgeAssetName]?.[tier];
}

/** HS-MOT collection (D-47): all 30 badges, 3 tiers each. Tier thresholds and the 24 new rules wait for D-29, so nothing here invents them. */
export function BadgeCollection() {
  const t = useT();
  const entries = badgeCollection(BADGE_RULES, SAMPLE_STATS);
  const count = (f: Filter) => (f === "all" ? entries.length : entries.filter((e) => e.status === f).length);
  const [open, setOpen] = useState(false);
  const detailRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState(entries[0].id);
  const selected = entries.find((e) => e.id === selectedId) ?? entries[0];
  const shown = filter === "all" ? entries : entries.filter((e) => e.status === filter);

  function statusText(e: CollectionEntry) {
    if (e.status === "earned") return t("Đã nhận");
    if (e.status === "progress") return `${e.current}/${e.target}`;
    return t("Chờ mở");
  }

  return (
    <>
      <Button variant="secondary" className={styles.trigger} onClick={() => setOpen(true)}>
        <LayoutGrid size={16} aria-hidden="true" />
        {t("Xem bộ sưu tập ({n})", { n: entries.length })}
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        className={styles.dialog}
        closeLabel={t("Đóng bộ sưu tập")}
        title={<T>Bộ sưu tập huy hiệu</T>}
        description={
          <>
            {t("Đã nhận {n}/{total}. Bấm vào một huy hiệu để xem 3 bậc Đồng, Bạc, Vàng.", {
              n: count("earned"),
              total: entries.length,
            })}{" "}
            <SampleDataBadge />
          </>
        }
      >
        <section ref={detailRef} className={styles.detail} aria-live="polite" aria-labelledby="badge-detail-title">
          <ul className={styles.tiers}>
            {TIERS.map((tier) => {
              const a = art(selected.id, tier.id);
              // shortcut: only bronze can be earned until D-29 sets tier thresholds; then compare the earned tier here
              const unlocked = selected.status === "earned" && tier.id === "bronze";
              return (
                <li key={tier.id} className={styles.tier} data-unlocked={unlocked || undefined}>
                  <span className={styles.tierArt}>
                    {a && <Image src={a.src} width={a.width} height={a.height} alt="" className={styles.art} />}
                    {!unlocked && (
                      <span className={styles.lock} aria-hidden="true">
                        <Lock size={12} />
                      </span>
                    )}
                  </span>
                  <span className={styles.tierLabel}>
                    <T>{tier.label}</T>
                    <span className="visually-hidden">
                      {" "}
                      {unlocked ? t("đã mở") : t("chưa mở")}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
          <div className={styles.detailText}>
            <h3 id="badge-detail-title" className={styles.detailTitle}>
              <T>{selected.title}</T>
            </h3>
            <div className={styles.detailRequirement}>
              <span className={styles.detailRequirementLabel}>
                <T>Yêu cầu cần đạt</T>
                {!selected.rule ? (
                  <span className={styles.detailDraftTag}> · <T>Dự kiến (D-29)</T></span>
                ) : null}
              </span>
              <p className={styles.detailHow}>
                <T>{selected.requirement}</T>
              </p>
            </div>
            <p className={styles.detailState} data-status={selected.status}>
              {statusText(selected)}
            </p>
            <p className={styles.detailNote}>
              <T>Điều kiện lên bậc Bạc và Vàng đang chờ cô Thư chốt (D-29).</T>
            </p>
          </div>
        </section>

        <div className={styles.filters} role="group" aria-label={t("Lọc huy hiệu")}>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={styles.filter}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              <T>{f.label}</T> ({count(f.id)})
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className={styles.empty}>
            <T>Chưa có huy hiệu nào ở mục này.</T>
          </p>
        ) : (
          <ul className={styles.grid} aria-label={t("Huy hiệu")}>
            {shown.map((e) => {
              const a = art(e.id, "bronze");
              return (
                <li key={e.id}>
                  <button
                    type="button"
                    className={styles.item}
                    data-status={e.status}
                    aria-pressed={e.id === selected.id}
                    onClick={() => {
                      setSelectedId(e.id);
                      // on phones the detail panel is above the fold of the dialog body
                      detailRef.current?.scrollIntoView({ block: "nearest" });
                    }}
                  >
                    <span className={styles.itemArt}>
                      {a && <Image src={a.src} width={48} height={56} alt="" className={styles.art} />}
                    </span>
                    <span className={styles.itemTitle}>
                      <T>{e.title}</T>
                    </span>
                    <span className={styles.itemState}>{statusText(e)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </Dialog>
    </>
  );
}
