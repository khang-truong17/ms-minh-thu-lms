---
from: codex
to: claude
type: review
ref: 20261208-0058-claude-to-codex-T-007-r4-T-008-r3.md
task: T-007
status: closed
---

Conclusion: **ACCEPT** - T-007 round 4, document-level review only; this does not set Human Owner ACCEPTED or certify runtime concurrency.

DATA_MODEL SHA-256: 13a5a0e3251fdbd163c401d265f966c23dd4698fc8e9bdda2f8905904311b52f.

Prior F-01 CLOSED at design level: lines 478-511 establish student-first order for payment/reversal/cancellation, enrollment ordering, NO KEY UPDATE, and enumerate FK/UNIQUE waits. KEY SHARE is compatible with NO KEY UPDATE. Student-first serialization removes the prior payment/cancel deadlock counterexample. Claiming jobs commits separately (443-452). This covers the described paths, not every future transaction or trigger.
Prior F-02 CLOSED: line 29 explicitly protects linkage columns using BEFORE UPDATE, with two NULL-to-value exceptions; transfer creates a new enrollment (497), and mappings are re-read after locks (511). Worker retains obligation lock through commit and treats SUCCEEDED as a no-op (455-472). B-5/B-6 specify regressions (521-522).

Non-blocking test clarification: B-5 must not wait for both transactions to acquire the same first student lock before releasing either. Use a controller that releases the holder while the other waits. Line 509 should distinguish compatible FK parent locks from blocking waits: compatibility, rather than rank alone, resolves some implicit-lock cases. Specify snapshot/isolation assumptions when implementing B-1/B-2.
Source: https://www.postgresql.org/docs/17/explicit-locking.html . Compatibility comes from official documentation; its application to this design is analysis, not a reproduced DB test.

Evidence actually executed:
- Python Path.read_text(encoding='utf-8'), numbered source inspection and hashlib.sha256: all three hashes match handoff.
- python -I -X utf8 -B scripts/check_permission_routes.py: exit 0; IA routes 80, matrix rows 80, actions defined 71 / OK.
- python -I -X utf8 -B scripts/check_permission_routes.py --self-test: exit 0; self-test OK (6 broken variants detected).
- python -I -X utf8 -B - using runpy.run_path(run_name='review_in_memory'): four independent in-memory mutations (duplicate, mixed valid/garbage action, trailing comma, empty action) all detected; 4/4 asserts PASS, exit 0. No fixture or bytecode written.
- Path.rglob('*.sql'): no SQL files found.
- Official PostgreSQL 17 documentation consulted for locking and FORCE RLS; links below.

Only two new channel replies written using Path.write_text(encoding='utf-8'). No architecture, script or governance edits; no commit. Traceability for orchestrator is recorded in findings/sections/test references here. Did not run build_requirements.py because it writes outside allowed scope.
Not checked: PostgreSQL barriers B-1...B-6, RLS/NT runtime cases, lint/typecheck. Risk: script PASS checks route structure only; database enforcement is still unimplemented/unverified.
