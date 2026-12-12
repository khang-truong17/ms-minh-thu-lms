export interface ChildProfile {
  id: string;
  displayName: string;
  programLabel: string;
}

export type ChildSelectorMode = "empty" | "single" | "multi";

export function resolveChildSelectorMode(children: readonly ChildProfile[]): ChildSelectorMode {
  if (children.length === 0) return "empty";
  if (children.length === 1) return "single";
  return "multi";
}

export function resolveSelectedChild(
  children: readonly ChildProfile[],
  selectedChildId?: string,
): ChildProfile | null {
  if (children.length === 0) return null;
  if (!selectedChildId) return children[0];
  return children.find((c) => c.id === selectedChildId) ?? children[0];
}
