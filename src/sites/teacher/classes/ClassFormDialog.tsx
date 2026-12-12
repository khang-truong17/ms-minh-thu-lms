"use client";

import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Dialog } from "@/shared/components/ui/Dialog";
import { Input } from "@/shared/components/ui/Input";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import type { StudioClass } from "../mock";
import styles from "../studio.module.css";

export function ClassFormDialog({
  open,
  initial,
  onClose,
  onSave,
}: {
  open: boolean;
  initial?: StudioClass | null;
  onClose: () => void;
  onSave: (cls: StudioClass) => void;
}) {
  const t = useT();
  const [code, setCode] = useState(initial?.code ?? "");
  const [name, setName] = useState(initial?.name ?? "");
  const [program, setProgram] = useState<StudioClass["program"]>(initial?.program ?? "KIDS");
  const [classType, setClassType] = useState<StudioClass["type"]>(initial?.type ?? "GROUP");
  const [format, setFormat] = useState<StudioClass["format"]>(initial?.format ?? "OFFLINE");
  const [capacity, setCapacity] = useState(String(initial?.capacity ?? 8));
  const [roomOrUrl, setRoomOrUrl] = useState(initial?.roomOrUrl ?? t("Phòng 101"));
  const [listedPublicly, setListedPublicly] = useState(initial?.listedPublicly ?? true);

  function handleSave() {
    if (!code.trim() || !name.trim()) return;
    const effectiveCapacity = classType === "ONE_ON_ONE" ? 1 : Math.max(2, Number(capacity) || 8);
    onSave({
      ...(initial ?? {
        id: `cls-${Date.now()}`,
        courseVersion: "v1",
        status: "OPEN",
        enrolled: 0,
      }),
      code: code.trim().toUpperCase(),
      name: name.trim(),
      program,
      type: classType,
      format,
      capacity: effectiveCapacity,
      roomOrUrl: roomOrUrl.trim() || t("Chưa gán phòng"),
      listedPublicly,
    });
    if (!initial) {
      setCode("");
      setName("");
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={initial ? t("Sửa thông tin lớp học") : t("Tạo lớp học mới")}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            <T>Hủy</T>
          </Button>
          <Button variant="primary" onClick={handleSave}>
            <T>Lưu lớp học</T>
          </Button>
        </>
      }
    >
      <div className={styles.formGrid}>
        <Input
          label={t("Mã lớp")}
          placeholder={t("VD: KIDS-03")}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        <Input
          label={t("Tên lớp")}
          placeholder={t("Kids Movers Tối 2-4")}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <div>
          <label className={styles.muted} htmlFor="cls-prog">
            <T>Chương trình</T>
          </label>
          <select
            id="cls-prog"
            className={styles.filterSelect}
            style={{ width: "100%" }}
            value={program}
            onChange={(e) => setProgram(e.target.value as StudioClass["program"])}
          >
            <option value="KIDS">{t("Thiếu nhi")}</option>
            <option value="SECONDARY">{t("THCS")}</option>
            <option value="IELTS">IELTS</option>
          </select>
        </div>

        <div>
          <label className={styles.muted} htmlFor="cls-type">
            <T>Loại lớp</T>
          </label>
          <select
            id="cls-type"
            className={styles.filterSelect}
            style={{ width: "100%" }}
            value={classType}
            onChange={(e) => {
              const next = e.target.value as StudioClass["type"];
              setClassType(next);
              if (next === "ONE_ON_ONE") setCapacity("1");
            }}
          >
            <option value="GROUP">{t("Nhóm")}</option>
            <option value="ONE_ON_ONE">1-1</option>
          </select>
        </div>

        <Input
          label={t("Sĩ số tối đa")}
          type="number"
          value={classType === "ONE_ON_ONE" ? "1" : capacity}
          disabled={classType === "ONE_ON_ONE"}
          hint={classType === "ONE_ON_ONE" ? t("Lớp 1-1 luôn có 1 học viên") : undefined}
          onChange={(e) => setCapacity(e.target.value)}
        />

        <div>
          <label className={styles.muted} htmlFor="cls-fmt">
            <T>Hình thức</T>
          </label>
          <select
            id="cls-fmt"
            className={styles.filterSelect}
            style={{ width: "100%" }}
            value={format}
            onChange={(e) => setFormat(e.target.value as StudioClass["format"])}
          >
            <option value="OFFLINE">{t("Trực tiếp")}</option>
            <option value="ONLINE">{t("Trực tuyến")}</option>
            <option value="HYBRID">{t("Kết hợp")}</option>
          </select>
        </div>

        <div className={styles.fullSpan}>
          <Input
            label={t("Phòng học hoặc đường dẫn lớp")}
            value={roomOrUrl}
            onChange={(e) => setRoomOrUrl(e.target.value)}
          />
        </div>

        <label className={`${styles.checkboxRow} ${styles.fullSpan}`}>
          <input
            type="checkbox"
            checked={listedPublicly}
            onChange={(e) => setListedPublicly(e.target.checked)}
          />
          <span>
            <T>Hiện lớp này trên trang Lịch khai giảng</T>
          </span>
        </label>
      </div>
    </Dialog>
  );
}
