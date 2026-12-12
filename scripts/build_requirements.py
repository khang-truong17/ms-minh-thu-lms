"""Extract the 223 original requirements from the V2.1 blueprint and build the
requirements register + traceability matrix.

Usage: python -I scripts/build_requirements.py
Reads:  MS_MINH_THU_LMS_Project_Blueprint_V2.1.docx
Writes: governance/requirements.json, governance/REQUIREMENTS_REGISTER.md,
        governance/REQUIREMENTS_TRACEABILITY.md
"""
import json
import re
import sys
import zipfile
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCX = ROOT / "MS_MINH_THU_LMS_Project_Blueprint_V2.1.docx"
OUT = ROOT / "governance"

# Counts per group stated in blueprint section 02 (sum = 223).
EXPECTED = {"S01": 15, "S02": 5, "S03": 20, "S04": 21, "S05": 13, "S06": 16,
            "E01": 13, "E02": 16, "E03": 20, "E04": 14, "E05": 19, "E06": 15,
            "E07": 14, "E08": 0, "E09": 11, "E10": 11}

GROUP = {  # group -> (V4.1 site, module); see docs/05-architecture/INFORMATION_ARCHITECTURE.md §2.2
    "S01": ("S02 Homepage", "CORE-17 CMS / CORE-13 Admission"),
    "S02": ("S03 Account Center", "CORE-01 Identity & Access"),
    "S03": ("S04-A Student Mode", "multiple"),
    "S04": ("S05 Teacher Studio", "multiple"),
    "S05": ("S04-B Parent Mode", "multiple"),
    "S06": ("S05 Teacher Studio", "multiple"),
    "E01": ("S04-A/S05", "CORE-15 Gamification / CORE-02 Course"),
    "E02": ("S04-A/S05", "CORE-05/06 Exercise & Exam"),
    "E03": ("S04-A/S05", "CORE-06 Exam / IELTS"),
    "E04": ("S04-A/S05", "Four-skill tools"),
    "E05": ("S04-A/S05", "CORE-05/06/07"),
    "E06": ("S05 Teacher Studio", "CORE-08/09/10"),
    "E07": ("S04-B/S05/S02", "CORE-12 Tuition"),
    "E09": ("all", "CORE-14 Communication"),
    "E10": ("all", "Design system / i18n"),
}
SITE_OVERRIDE = {  # requirement -> V4.1 site, where it differs from its group
    "S01-01": "S01 Landing + S02 Homepage",
    "S02-03": "S05 Teacher Studio",
    "S02-05": "S05 Teacher Studio",
    "S06-12": "S05 Teacher Studio (Landing CMS + Homepage CMS)",
}

MVP, LATER, COVERED, SUPERSEDED, PENDING, OUT_OF_SCOPE = (
    "Approved for MVP", "Approved for a later release", "Covered by a shared module",
    "Superseded by a newer requirement", "Pending clarification", "Explicitly out of scope")

# Proposed disposition. Default per group, then per-item overrides.
# All dispositions are PROPOSED until the client approves (see DECISION_LOG).
DEFAULT = {"S01": MVP, "S02": MVP, "S03": MVP, "S04": MVP, "S05": COVERED, "S06": COVERED,
           "E01": MVP, "E02": COVERED, "E03": MVP, "E04": MVP, "E05": MVP, "E06": MVP,
           "E07": MVP, "E09": MVP, "E10": MVP}

OVERRIDE = {
    "S01-09": (LATER, "Blueprint §23: gallery is Should/Could"),
    "S01-10": (LATER, "Needs parent+child consent to publish (Law 91/2025 Art. 24); blueprint §23"),
    "S01-11": (LATER, "Blueprint §23: blog is Should/Could"),
    "S01-14": (MVP, "Registration form is MVP; online test without account is D-07"),
    "S02-05": (COVERED, "Independent parent account superseded (see S06-04); student–guardian link + verification remains via ParentAccessRelationship, BR-ACC-007, AC-12; multi-child D-09"),
    "S03-16": (PENDING, "Recording depends on teaching format + storage (D-06, D-16)"),
    "S03-17": (MVP, "Asynchronous messages in MVP; realtime later (blueprint §09)"),
    "S03-18": (LATER, "Blueprint §09: advanced vocabulary notebook can extend"),
    "S03-19": (LATER, "Blueprint §09: goals can extend"),
    "S03-20": (LATER, "Blueprint §09: certificates can extend"),
    "S04-21": (LATER, "Blueprint §23 puts Excel/PDF export in Should/Could; agent suggests pulling Excel into MVP (prompt §32 E2E step 15) — needs D-20"),
    "S05-02": (PENDING, "Multiple-child access needs approved verification policy (D-09)"),
    "S05-10": (MVP, "Teacher-triggered weekly/monthly report; automatic later"),
    "S06-03": (PENDING, "Only one teacher confirmed; ask about future assistants (D-23)"),
    "S06-04": (SUPERSEDED, "V2.1: no independent parent accounts"),
    "S06-13": (COVERED, "CORE-01; single operator, logical separation teacher/student/parent"),
    "S06-14": (MVP, "Reduces data-entry risk R6"),
    "S06-15": (LATER, "Blueprint §23 puts Excel/PDF export in Should/Could; Excel-in-MVP is an agent proposal — needs D-20"),
    "S06-16": (MVP, "AC-18 requires verified backup/restore"),
    "E01-05": (COVERED, "Lesson Builder audio/video blocks"),
    "E01-09": (COVERED, "Audio recording submission"),
    "E01-10": (LATER, "Matching covered by Picture Match; colouring later"),
    "E02-02": (PENDING, "Textbook series not confirmed (D-03); no copyrighted content"),
    "E02-12": (MVP, "Exam engine; content supplied by teacher"),
    "E02-13": (MVP, "Exam engine; content supplied by teacher"),
    "E02-14": (MVP, "Exam engine; content supplied by teacher"),
    "E02-16": (MVP, "Incorrect-answer review list"),
    "E03-03": (MVP, "Basic plan = IELTS course path + target band via Course Engine; personalised adjustment later is an agent proposal — needs D-20"),
    "E03-11": (COVERED, "Vocabulary sets"),
    "E03-12": (COVERED, "Question bank; volume pending (D-15)"),
    "E04-05": (COVERED, "Recording + model audio block"),
    "E04-08": (PENDING, "Needs licensed dictionary data (D-24)"),
    "E04-12": (LATER, "Blueprint §23: revision history Should"),
    "E04-13": (PENDING, "Needs licensed dictionary data (D-24)"),
    "E04-14": (LATER, "Blueprint §23: spaced repetition Should"),
    "E05-05": (LATER, "Blueprint §23: matching Should (kids Picture Match is MVP)"),
    "E05-07": (LATER, "Blueprint §23: drag-drop Should; needs accessible alternative"),
    "E06-04": (PENDING, "Teaching formats not selected in supplementary survey (D-06)"),
    "E06-12": (MVP, "Configurable meeting link only; no API integration (D-06)"),
    "E06-13": (MVP, "Configurable meeting link only; no API integration (D-06)"),
    "E06-14": (PENDING, "Recording storage cost + consent (D-06, D-16)"),
    "E06-15": (MVP, "In-app + email; Zalo pending D-21"),
    "E07-04": (PENDING, "Conflicts with supplementary 08 'per-class fee' not selected (D-25)"),
    "E07-08": (MVP, "VietQR display; automatic confirmation depends on D-13"),
    "E07-13": (LATER, "Blueprint §23: discounts Should"),
    "E09-03": (PENDING, "Zalo OA verification + ZNS cost (D-21)"),
    "E09-11": (LATER, "Group discussion beyond MVP"),
    "E10-04": (SUPERSEDED, "V2.0: new pastel pink identity; poster colours not selected"),
    "E10-08": (OUT_OF_SCOPE, "Supplementary 12: Android/iOS apps not selected; V2.1 won't have"),
}
SUPERSEDED_SITE = {"S05": "V2.1: moved into Parent Mode (V4.1 S04-B)", "S06": "V2.0: merged into Teacher Studio (V4.1 S05)"}

SUPPLEMENTARY = [
    ("SUP-01", "Thông tin", "MS. MINH THƯ; 1–1, 5–10 học sinh/lớp", "Tổng học viên: trống", PENDING, "D-01"),
    ("SUP-02", "Chương trình", "Thiếu nhi; lớp 6–9; IELTS; triển khai cùng lúc", "Bộ sách: trống", MVP, "D-03"),
    ("SUP-03", "Mục đích", "Tuyển sinh; hỗ trợ lớp; tự học; quản lý toàn bộ", "Bán khóa học online", MVP, ""),
    ("SUP-04", "Hình thức", "(không tích mục nào)", "Trực tiếp; Meet; Zoom; 1–1; video; kết hợp", PENDING, "D-06"),
    ("SUP-05", "Học liệu", "Giáo án; Word/PDF; PPT; video; audio; flashcard; câu hỏi; đề; đề IELTS", "Chưa có học liệu số", MVP, "D-15"),
    ("SUP-06", "Soạn bài", "Tự soạn trên web; tải tài liệu", "Mẫu dựng sẵn; số hóa ban đầu", MVP, ""),
    ("SUP-07", "Đăng ký", "Tư vấn; học thử; đầu vào; tự chọn lớp; cô Thư xếp lớp; cô Thư tạo TK", "", MVP, "D-07"),
    ("SUP-08", "Học phí", "Tháng; khóa; buổi; tiền mặt; CK; QR; tự động xác nhận", "Mỗi lớp mức riêng", MVP, "D-13, D-25"),
    ("SUP-09", "Phụ huynh", "Điểm/bài; điểm danh; học phí; báo cáo tuần/tháng; web; Zalo", "Tài khoản riêng", MVP, "D-08"),
    ("SUP-10", "IELTS", "Academic; GT; Foundation; từng kỹ năng; thi thử 4 kỹ năng; cô chấm S/W", "Band: trống", MVP, "D-05"),
    ("SUP-11", "Giao diện", "Nhận diện mới; chung + riêng Kids/THCS/IELTS; Việt; Anh; song ngữ", "Màu poster", MVP, "D-17"),
    ("SUP-12", "Thiết bị", "Web máy tính; điện thoại; tablet", "Android; iPhone", MVP, ""),
    ("SUP-13", "Cần ngay", "11 nhóm (website..báo cáo)", "", MVP, "D-20"),
    ("SUP-14", "Ngân sách", "Chưa xác định, cần tư vấn", "Các mức ngân sách", PENDING, "D-20"),
    ("SUP-15", "Thời gian", "(không tích mục nào)", "Các mốc thời gian", PENDING, "D-22"),
    ("SUP-16", "Hỗ trợ", "Hướng dẫn; nhập học liệu ban đầu; bảo trì; hỗ trợ KT; phát triển thêm", "", MVP, "D-26"),
    ("SUP-17", "Bổ sung", "4 web tham khảo; hồng pastel; hoạt hình; cô Thư kiêm quản trị", "", MVP, ""),
]


def extract_lines(docx: Path) -> list[str]:
    xml = zipfile.ZipFile(docx).read("word/document.xml").decode("utf-8")
    xml = re.sub(r"</w:p>", "\n", xml)
    text = re.sub(r"<[^>]+>", "", xml)
    text = text.replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">")
    return [ln.strip() for ln in text.splitlines()]


def extract_requirements(lines: list[str]) -> list[dict]:
    reqs, seen = [], set()
    for i, ln in enumerate(lines[:-1]):
        m = re.fullmatch(r"([SE]\d{2})-(\d{2})", ln)
        if m and ln not in seen:
            seen.add(ln)
            reqs.append({"id": ln, "group": m.group(1), "original": lines[i + 1]})
    return reqs


def main() -> int:
    if not DOCX.exists():
        print(f"MISSING SOURCE: {DOCX}", file=sys.stderr)
        return 1
    reqs = extract_requirements(extract_lines(DOCX))
    counts = Counter(r["group"] for r in reqs)
    for g, n in EXPECTED.items():
        assert counts.get(g, 0) == n, f"{g}: expected {n}, got {counts.get(g, 0)}"
    assert len(reqs) == 223, len(reqs)
    assert set(OVERRIDE) <= {r["id"] for r in reqs}, set(OVERRIDE) - {r["id"] for r in reqs}
    assert set(SITE_OVERRIDE) <= {r["id"] for r in reqs}, set(SITE_OVERRIDE) - {r["id"] for r in reqs}

    for r in reqs:
        disp, note = OVERRIDE.get(r["id"], (DEFAULT[r["group"]], ""))
        if r["group"] in SUPERSEDED_SITE:
            note = (SUPERSEDED_SITE[r["group"]] + ("; " + note if note else "")).strip()
        site, module = GROUP[r["group"]]
        site = SITE_OVERRIDE.get(r["id"], site)
        r.update({
            "source": "Blueprint V2.1 Appendix A (F00 original survey)",
            "interpretation": note or "As written",
            "confirmation": "Selected by client (priority not set in F00)",
            "priority": {MVP: "Must", LATER: "Should/Could", COVERED: "Must (via module)"}.get(disp, "TBD"),
            "disposition": disp, "disposition_status": "PROPOSED",
            "target_release": {MVP: "V1.0", LATER: "V1.5+", COVERED: "V1.0"}.get(disp, "—"),
            "site": site, "module": module,
            "implementation_status": "NOT_STARTED", "files": [], "tests": [], "evidence": [],
            "approval": "Awaiting client",
        })
    sup = [dict(zip(["id", "section", "selected", "not_selected", "disposition", "decisions"], s))
           for s in SUPPLEMENTARY]
    assert len(sup) == 17

    OUT.mkdir(exist_ok=True)
    (OUT / "requirements.json").write_text(
        json.dumps({"original": reqs, "supplementary": sup}, ensure_ascii=False, indent=1), encoding="utf-8")

    dist = Counter(r["disposition"] for r in reqs)
    head = ["# REQUIREMENTS REGISTER", "",
            "Sinh tự động bởi `scripts/build_requirements.py` từ file blueprint. Không sửa tay; sửa script rồi chạy lại.",
            "Mọi disposition đều là **ĐỀ XUẤT**, chờ khách hàng duyệt.", "",
            "## Tổng hợp", "", "| Disposition | Số lượng |", "|---|---|"]
    head += [f"| {k} | {v} |" for k, v in sorted(dist.items(), key=lambda x: -x[1])]
    head += [f"| **Tổng** | **{len(reqs)}** |", "", "## 223 yêu cầu gốc", "",
             "| ID | Yêu cầu gốc | Disposition (đề xuất) | Ghi chú / cách hiểu hiện tại |", "|---|---|---|---|"]
    head += [f"| {r['id']} | {r['original']} | {r['disposition']} | {r['interpretation']} |" for r in reqs]
    head += ["", "E08 Trợ giảng AI: 0 mục được chọn, ngoài phạm vi.", "",
             "## 17 mục phiếu bổ sung (ánh xạ riêng)", "",
             "| ID | Mục | Đã chọn | Không chọn / trống | Disposition | Quyết định liên quan |", "|---|---|---|---|---|---|"]
    head += [f"| {s['id']} | {s['section']} | {s['selected']} | {s['not_selected']} | {s['disposition']} | {s['decisions']} |" for s in sup]
    (OUT / "REQUIREMENTS_REGISTER.md").write_text("\n".join(head) + "\n", encoding="utf-8")

    cols = ["Requirement ID", "Source", "Original description", "Current interpretation", "Confirmation status",
            "Priority", "Target release", "Site", "Module", "Dependencies", "Implementation status",
            "Related files", "Test IDs", "Evidence", "Approval status"]
    tr = ["# REQUIREMENTS TRACEABILITY", "",
          "Sinh tự động bởi `scripts/build_requirements.py`. Cột trạng thái triển khai, file, test và bằng chứng sẽ được cập nhật khi có task.", "",
          "## Coverage (số thực từ register)", "",
          f"- Tổng yêu cầu nguồn: {len(reqs)} gốc + {len(sup)} mục bổ sung",
          f"- Đề xuất MVP: {dist[MVP]} · Module dùng chung: {dist[COVERED]} · Bản sau: {dist[LATER]}",
          f"- Bị thay thế: {dist[SUPERSEDED]} · Chờ làm rõ: {dist[PENDING]} · Ngoài phạm vi: {dist[OUT_OF_SCOPE]}",
          "- Đã triển khai: 0 · Đã xác minh: 0 · Thiếu test: 223 (chưa có code)", "",
          "| " + " | ".join(cols) + " |", "|" + "---|" * len(cols)]
    for r in reqs:
        dep = ", ".join(re.findall(r"D-\d{2}", r["interpretation"])) or "—"
        tr.append("| " + " | ".join([r["id"], "F00", r["original"], r["interpretation"], r["confirmation"],
                                      r["priority"], r["target_release"], r["site"], r["module"], dep,
                                      r["implementation_status"], "—", "—", "—", r["approval"]]) + " |")
    (OUT / "REQUIREMENTS_TRACEABILITY.md").write_text("\n".join(tr) + "\n", encoding="utf-8")
    print(f"OK {len(reqs)} requirements, {len(sup)} supplementary; " + ", ".join(f"{k}: {v}" for k, v in dist.items()))
    return 0


if __name__ == "__main__":
    sys.exit(main())
