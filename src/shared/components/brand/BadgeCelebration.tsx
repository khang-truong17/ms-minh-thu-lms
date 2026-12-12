"use client";

import Image from "next/image";
import { Button } from "@/shared/components/ui/Button";
import { Dialog } from "@/shared/components/ui/Dialog";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";
import { EffectAsset } from "./EffectAsset";
import { MascotFigure } from "./MascotFigure";
import styles from "./BadgeCelebration.module.css";

/**
 * "You earned a badge" moment (D-48). One burst on open (≈1.2 s): rays turn, the badge pops, confetti falls once.
 * The words carry the meaning; reduced motion shows the final frame. Dialog gives focus trap, Esc and focus return.
 */
export function BadgeCelebration({
  open,
  onClose,
  title,
  howTo,
  tierLabel,
  art,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  howTo?: string;
  tierLabel: string;
  art?: { src: string; width: number; height: number };
}) {
  const t = useT();
  return (
    <Dialog
      open={open}
      onClose={onClose}
      className={styles.dialog}
      closeLabel={t("Đóng")}
      title={<T>Chúc mừng bé!</T>}
      footer={
        <Button variant="primary" onClick={onClose}>
          <T>Tuyệt quá!</T>
        </Button>
      }
    >
      <div className={styles.stage}>
        <span className={styles.rays}>
          <EffectAsset name="reward-burst" size={240} />
        </span>
        <span className={styles.badge}>
          {art && <Image src={art.src} width={art.width} height={art.height} alt="" className={styles.badgeArt} />}
        </span>
        <span className={styles.confetti}>
          <EffectAsset name="confetti" size={260} />
        </span>
        <span className={styles.mascot}>
          <MascotFigure name="mimi" pose="celebration" size={72} />
        </span>
      </div>
      <p className={styles.message}>
        {t("Bé đã nhận huy hiệu “{badge}”", { badge: t(title) })}
        <span className={styles.tier}>{t("Bậc {tier}", { tier: t(tierLabel) })}</span>
      </p>
      {howTo ? (
        <p className={styles.reason}>{t("Vì bé đã: {how}", { how: t(howTo).toLocaleLowerCase() })}</p>
      ) : null}
    </Dialog>
  );
}
