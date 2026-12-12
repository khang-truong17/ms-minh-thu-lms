import Image from "next/image";
import {
  resolveMascotSrc,
  type MascotName,
  type MascotVariant,
  type MimiPose,
} from "./assetCatalog";

/**
 * CMP-11. Draft art until D-18. Pass `label` when the figure carries meaning;
 * omit it for decoration (rendered with empty alt).
 */
export function MascotFigure({
  name,
  variant = "draft",
  pose = "welcome",
  size = 64,
  label,
  className,
}: {
  name: MascotName;
  variant?: MascotVariant;
  pose?: MimiPose;
  size?: number;
  label?: string;
  className?: string;
}) {
  return (
    <Image
      src={resolveMascotSrc({ name, variant, pose })}
      width={size}
      height={size}
      alt={label ?? ""}
      className={className}
      style={{ borderRadius: "var(--radius-lg)" }}
    />
  );
}
