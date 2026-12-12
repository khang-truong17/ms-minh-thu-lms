"""Check PERMISSION_MATRIX §3.9 against INFORMATION_ARCHITECTURE §4 (T-008).

Same route IDs (no duplicates), same guard per route, and the action cell is a
comma-separated list of codes that are all defined in §3.
Run: python -I scripts/check_permission_routes.py              (exit 1 on mismatch)
     python -I scripts/check_permission_routes.py --self-test  (checks the checker)
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARCH = ROOT / "docs" / "05-architecture"
ROUTE = re.compile(r"^\| (R-S[0-9A-Z-]+) \|")
CODE = re.compile(r"[A-Z]-\d{2}[a-z]?")
# S04-A/S04-B/S05 tables in IA have no guard column; the guard comes from the section heading.
SECTION_GUARD = {"R-S04A": "S", "R-S04B": "PM", "R-S05": "TA"}


def rows(text):
    for line in text.splitlines():
        if ROUTE.match(line):
            yield [c.strip() for c in line.strip().strip("|").split("|")]


def check(ia, pm):
    errors = []
    ia_guard = {}
    for c in rows(ia[ia.index("## 4."):ia.index("## 5.")]):
        prefix = next((p for p in SECTION_GUARD if c[0].startswith(p + "-")), None)
        ia_guard[c[0]] = SECTION_GUARD[prefix] if prefix else c[4]

    pm_list = list(rows(pm[pm.index("### 3.9"):pm.index("## 4.")]))
    seen = set()
    for c in pm_list:
        if c[0] in seen:
            errors.append(f"{c[0]}: duplicate row")
        seen.add(c[0])
    pm_rows = {c[0]: c for c in pm_list}
    defined = set(re.findall(r"^\| ([A-Z]-\d{2}[a-z]?) \|", pm[:pm.index("### 3.9")], re.M))

    if len(ia_guard) != 80:
        errors.append(f"IA has {len(ia_guard)} routes, expected 80")
    if set(ia_guard) - set(pm_rows):
        errors.append(f"missing in matrix: {sorted(set(ia_guard) - set(pm_rows))}")
    if set(pm_rows) - set(ia_guard):
        errors.append(f"not in IA: {sorted(set(pm_rows) - set(ia_guard))}")
    for rid, c in pm_rows.items():
        if rid in ia_guard and c[1] != ia_guard[rid]:
            errors.append(f"{rid}: guard {c[1]!r} != IA {ia_guard[rid]!r}")
        tokens = [t.strip() for t in c[2].split(",")]
        if not tokens or tokens == [""]:
            errors.append(f"{rid}: no action")
        for t in tokens:
            if not CODE.fullmatch(t):
                errors.append(f"{rid}: invalid action token {t!r}")
            elif t not in defined:
                errors.append(f"{rid}: action {t} not defined in §3")
    return errors, len(ia_guard), len(pm_list), len(defined)


def self_test(ia, pm):
    def broken(old, new, count=1):
        assert pm.count(old) >= 1, old
        return pm.replace(old, new, count)

    first = next(l for l in pm.splitlines() if l.startswith("| R-S01-01 |"))
    cases = {
        "duplicate": broken(first, first + "\n" + first),
        "garbage action": broken(first, first.replace("P-01, P-02", "garbage")),
        "unknown code": broken(first, first.replace("P-01, P-02", "Z-99")),
        "empty action": broken(first, first.replace("P-01, P-02", "")),
        "missing route": broken(first + "\n", ""),
        "wrong guard": broken(first, first.replace("| pub |", "| S |")),
    }
    for name, text in cases.items():
        assert check(ia, text)[0], f"self-test: {name} not detected"
    assert not check(ia, pm)[0], "self-test: real files should pass"
    print(f"self-test OK ({len(cases)} broken variants detected)")


if __name__ == "__main__":
    ia = (ARCH / "INFORMATION_ARCHITECTURE.md").read_text(encoding="utf-8")
    pm = (ARCH / "PERMISSION_MATRIX.md").read_text(encoding="utf-8")
    if "--self-test" in sys.argv:
        self_test(ia, pm)
        sys.exit(0)
    errors, n_ia, n_pm, n_def = check(ia, pm)
    print(f"IA routes {n_ia}, matrix rows {n_pm}, actions defined {n_def}")
    if errors:
        print("\n".join(errors))
        sys.exit(1)
    print("OK")
