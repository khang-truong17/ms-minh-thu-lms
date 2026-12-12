import Image from "next/image";
import { EFFECT_ASSETS, type EffectAssetName } from "./assetCatalog";

/**
 * Decorative overlay from Codex's T-023 effect kit (`public/illustrations/draft/effects/`).
 * Always rendered with `alt=""` and `aria-hidden="true"`.
 */
export function EffectAsset({
  name,
  size = 120,
  className,
}: {
  name: EffectAssetName;
  size?: number;
  className?: string;
}) {
  const asset = EFFECT_ASSETS[name];
  const height = Math.round((size * asset.height) / asset.width);

  return (
    <Image
      src={asset.src}
      width={size}
      height={height}
      alt=""
      aria-hidden="true"
      data-fx-piece="overlay"
      className={className}
    />
  );
}
