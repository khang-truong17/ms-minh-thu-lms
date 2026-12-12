/**
 * Tuition page model (T-074). Pure functions over TUITION_PLANS; all fees are sample values until the owner sets real ones (D-54).
 * NN/g "show prices for common scenarios": we derive per-lesson cost and a few typical totals instead of a calculator.
 */
import type { ClassFormat, ProgramSlug, TuitionPlan } from "../mock.ts";

export const CYCLE_LABEL: Readonly<Record<TuitionPlan["cycle"], string>> = {
  month: "tháng",
  course: "khóa",
  package: "gói",
};

/** "1.600.000 đ" — vi-VN grouping, no decimals. Uses a narrow no-break space before đ so it never wraps alone. */
export function formatVnd(v: number): string {
  return `${new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(v)} đ`;
}

/** Cost of one lesson, rounded to the nearest 1.000 đ; null when the fee is quoted per family. */
export function perLesson(plan: Pick<TuitionPlan, "feeVnd" | "sessionsPerCycle">): number | null {
  if (plan.feeVnd == null || plan.sessionsPerCycle <= 0) return null;
  return Math.round(plan.feeVnd / plan.sessionsPerCycle / 1000) * 1000;
}

export interface Scenario {
  planId: string;
  /** "3 tháng", "1 khóa" */
  span: string;
  lessons: number;
  total: number;
}

/** Typical totals: 1 and 3 cycles for monthly plans, 1 cycle for course plans; none for quoted plans. */
export function scenarios(plan: TuitionPlan): Scenario[] {
  if (plan.feeVnd == null) return [];
  const counts = plan.cycle === "month" ? [1, 3] : [1];
  return counts.map((n) => ({
    planId: plan.id,
    span: `${n} ${CYCLE_LABEL[plan.cycle]}`,
    lessons: n * plan.sessionsPerCycle,
    total: n * plan.feeVnd!,
  }));
}

export interface ProgramGroup {
  program: ProgramSlug | "one-to-one";
  name: string;
  plans: TuitionPlan[];
}

const FORMAT_ORDER: Readonly<Record<ClassFormat, number>> = { Offline: 0, Online: 1, "1-1": 2 };

/** Tabs for the page: one per program, plus 1–1 on its own since it is priced per family. */
export function groupByProgram(plans: readonly TuitionPlan[]): ProgramGroup[] {
  const groups = new Map<string, ProgramGroup>();
  for (const p of plans) {
    const key = p.format === "1-1" ? "one-to-one" : p.programSlug;
    const name = p.format === "1-1" ? "Kèm 1–1" : p.programName;
    if (!groups.has(key)) groups.set(key, { program: key as ProgramGroup["program"], name, plans: [] });
    groups.get(key)!.plans.push(p);
  }
  for (const g of groups.values()) g.plans.sort((a, b) => FORMAT_ORDER[a.format] - FORMAT_ORDER[b.format]);
  return [...groups.values()];
}

/** Lowest per-lesson cost across plans, for a "từ … / buổi" summary line. */
export function fromPerLesson(plans: readonly TuitionPlan[]): number | null {
  const xs = plans.map(perLesson).filter((x): x is number => x != null);
  return xs.length ? Math.min(...xs) : null;
}

/** Benefits every plan shares (shown once) and those unique to each plan (shown on its card). */
export function splitIncludes(plans: readonly TuitionPlan[]): { shared: string[]; own: Map<string, string[]> } {
  const shared = plans.length ? plans[0].includes.filter((x) => plans.every((p) => p.includes.includes(x))) : [];
  const own = new Map(plans.map((p) => [p.id, p.includes.filter((x) => !shared.includes(x))]));
  return { shared, own };
}
