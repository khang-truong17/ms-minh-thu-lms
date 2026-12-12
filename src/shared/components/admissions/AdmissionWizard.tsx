"use client";

import { AlertCircle, Check, ChevronLeft, ChevronRight, ClipboardCheck, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  CONTACT_CHANNELS,
  CONTACT_TIMES,
  FORMATS,
  GOALS,
  GRADES,
  HEARD_FROM,
  LEVELS,
  MESSAGE_MAX,
  PROGRAMS,
  RELATIONSHIPS,
  REQUEST_TYPES,
  SLOTS,
  STEP_FIELDS,
  emptyAdmission,
  saveDemoAdmission,
  toRecord,
  validateAdmission,
  type AdmissionErrors,
  type AdmissionField,
  type AdmissionInput,
  type AdmissionRecord,
  type Option,
  type RequestType,
} from "@/shared/admissions/admissionSchema";
import { Button } from "@/shared/components/ui/Button";
import { Input, Select, Textarea } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";
import styles from "./AdmissionWizard.module.css";

const STEPS = ["Người liên hệ", "Học viên & nhu cầu", "Lịch học & xác nhận"];

const NEXT_STEP: Record<RequestType, string> = {
  CONSULTATION: "Cô Minh Thư gọi hoặc nhắn Zalo trong 1–2 ngày làm việc để trao đổi lộ trình.",
  TRIAL: "Cô Minh Thư nhắn xác nhận buổi học thử theo khung giờ bạn chọn.",
  PLACEMENT: "Cô Minh Thư hẹn lịch kiểm tra đầu vào và gửi kết quả xếp lớp sau buổi kiểm tra.",
  ENROLLMENT: "Hồ sơ chờ cô Minh Thư duyệt; tài khoản học viên chỉ được cấp sau khi duyệt.",
};

export interface AdmissionWizardProps {
  /** set by the page (e.g. /admissions/trial); hides the request-type picker */
  fixedType?: RequestType;
  defaultType?: RequestType;
  sourceSite: AdmissionRecord["sourceSite"];
  sourceSection: string;
  /** classes a parent can enrol in; shown only for ENROLLMENT */
  classes?: Option<string>[];
  defaultClassId?: string;
  /** heading level of the form title, so it fits the page outline */
  titleAs?: "h2" | "h3";
  title?: string;
  /** optional next-steps block shown on the done confirmation screen */
  nextSteps?: ReactNode;
}

/** Pills for one-of (radio) or many-of (checkbox) choices, with a real fieldset + legend. */
function Choice<V extends string>({
  name,
  legend,
  options,
  value,
  onChange,
  multiple = false,
  required = false,
  error,
  id,
}: {
  name: string;
  legend: ReactNode;
  options: Option<V>[];
  value: V | "" | V[];
  onChange: (v: V | V[]) => void;
  multiple?: boolean;
  required?: boolean;
  error?: string;
  id: string;
}) {
  const t = useT();
  const picked = (v: V) => (Array.isArray(value) ? value.includes(v) : value === v);
  return (
    <fieldset className={styles.choice} aria-describedby={error ? `${id}-error` : undefined}>
      <legend className={styles.legend}>
        {legend}
        {required ? <span className={styles.req} aria-hidden="true">*</span> : null}
      </legend>
      <div className={styles.pills}>
        {options.map((o, i) => (
          <label key={o.value} className={styles.pill}>
            <input
              id={i === 0 ? id : undefined}
              type={multiple ? "checkbox" : "radio"}
              name={name}
              value={o.value}
              checked={picked(o.value)}
              aria-invalid={error ? true : undefined}
              onChange={(e) => {
                if (!multiple) return onChange(o.value);
                const cur = Array.isArray(value) ? value : [];
                onChange(e.target.checked ? [...cur, o.value] : cur.filter((x) => x !== o.value));
              }}
            />
            <span>
              {multiple ? <Check size={14} aria-hidden="true" className={styles.tick} /> : null}
              {t(o.label)}
            </span>
          </label>
        ))}
      </div>
      {error ? (
        <p id={`${id}-error`} className={styles.error} role="alert">
          <AlertCircle size={16} aria-hidden="true" /> {t(error)}
        </p>
      ) : null}
    </fieldset>
  );
}

/**
 * Shared admission form ("phiếu đăng ký"): 3 short steps, each checked before moving on.
 * Same fields everywhere (admissionSchema.ts), so every request lands in one table and one Excel export.
 */
export function AdmissionWizard({
  fixedType,
  defaultType = "CONSULTATION",
  sourceSite,
  sourceSection,
  classes = [],
  defaultClassId = "",
  titleAs: H = "h2",
  title = "Phiếu đăng ký",
  nextSteps,
}: AdmissionWizardProps) {
  const t = useT();
  const uid = useId();
  const fid = (f: AdmissionField) => `${uid}-${f}`;
  const start = () => ({ ...emptyAdmission(fixedType ?? defaultType), classId: defaultClassId });
  const [v, setV] = useState<AdmissionInput>(start);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<AdmissionErrors>({});
  const [done, setDone] = useState<AdmissionRecord | null>(null);
  const headRef = useRef<HTMLParagraphElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const set = <K extends AdmissionField>(k: K, val: AdmissionInput[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };
  const err = (k: AdmissionField) => (errors[k] ? t(errors[k]!) : undefined);

  /** Checks the fields of steps 0..upTo; jumps to the first step with an error and focuses its field. */
  function check(upTo: number) {
    const all = validateAdmission(v, { needsClass: classes.length > 0 });
    for (let s = 0; s <= upTo; s++) {
      const bad = STEP_FIELDS[s].filter((f) => all[f]);
      if (bad.length) {
        setErrors(Object.fromEntries(bad.map((f) => [f, all[f]])));
        setStep(s);
        requestAnimationFrame(() => document.getElementById(fid(bad[0]))?.focus());
        return false;
      }
    }
    setErrors({});
    return true;
  }

  function go(to: number) {
    if (to > step && !check(step)) return;
    setErrors({});
    setStep(to);
    requestAnimationFrame(() => headRef.current?.focus());
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (step < STEPS.length - 1) return go(step + 1);
    if (!check(STEPS.length - 1)) return;
    const record = toRecord(v, { site: sourceSite, section: sourceSection });
    saveDemoAdmission(record);
    setDone(record);
    requestAnimationFrame(() => doneRef.current?.focus());
  }

  function again() {
    setV(start());
    setStep(0);
    setDone(null);
    setErrors({});
  }

  if (done) {
    return (
      <div className={styles.card} ref={doneRef} tabIndex={-1} aria-labelledby={`${uid}-done`}>
        <div className={styles.doneHead}>
          <span className={styles.doneIcon} aria-hidden="true">
            <ClipboardCheck size={24} />
          </span>
          <H id={`${uid}-done`} className={styles.title}>
            <T>Đã nhận phiếu đăng ký</T>
          </H>
        </div>
        <p className={styles.code}>
          <T>Mã phiếu</T> <strong>{done.referenceCode}</strong>
        </p>
        <dl className={styles.summary}>
          <div><dt><T>Yêu cầu</T></dt><dd>{t(REQUEST_TYPES.find((o) => o.value === done.requestType)!.label)}</dd></div>
          <div><dt><T>Người liên hệ</T></dt><dd>{done.contactName} · {done.phone}</dd></div>
          <div><dt><T>Học viên</T></dt><dd>{done.studentName} · {done.birthYear}</dd></div>
        </dl>
        <p className={styles.next}>{t(NEXT_STEP[done.requestType])}</p>
        <StatusBanner kind="info">
          <T>Bản nháp: phiếu chỉ lưu trong tab trình duyệt này để xem thử, chưa gửi tới cô Minh Thư.</T>
        </StatusBanner>
        {nextSteps ? (
          <section aria-label={t("Tiếp theo")} style={{ display: "grid", gap: "var(--space-2)" }}>
            <h3 style={{ margin: 0, fontSize: "var(--text-base-size)", fontWeight: 700 }}>
              <T>Tiếp theo</T>
            </h3>
            {nextSteps}
          </section>
        ) : null}
        <div>
          <Button variant="outline" onClick={again}>
            <RotateCcw size={16} aria-hidden="true" /> <T>Gửi phiếu khác</T>
          </Button>
        </div>
      </div>
    );
  }

  const type = v.requestType;
  const needSlots = type === "TRIAL" || type === "PLACEMENT";

  return (
    <form className={styles.card} onSubmit={submit} noValidate aria-labelledby={`${uid}-title`}>
      <input type="hidden" name="source_site" value={sourceSite} />
      <input type="hidden" name="source_section" value={sourceSection} />

      <div className={styles.head}>
        <H id={`${uid}-title`} className={styles.title}>
          <T>{title}</T>
        </H>
        <ol className={styles.steps}>
          {STEPS.map((s, i) => (
            <li key={s} className={styles.step} data-state={i < step ? "done" : i === step ? "current" : "todo"} aria-current={i === step ? "step" : undefined}>
              <span className={styles.stepDot} aria-hidden="true">{i < step ? <Check size={14} /> : i + 1}</span>
              <span className={styles.stepLabel}>{t(s)}</span>
            </li>
          ))}
        </ol>
        <p ref={headRef} tabIndex={-1} className={styles.stepNow}>
          {t("Bước {n}/{total}: {name}", { n: step + 1, total: STEPS.length, name: t(STEPS[step]) })}
        </p>
      </div>

      {step === 0 ? (
        <div className={styles.body}>
          {fixedType ? null : (
            <Choice
              id={`${uid}-requestType`}
              name={`${uid}-requestType`}
              legend={<T>Bạn muốn đăng ký</T>}
              options={REQUEST_TYPES.filter((o) => o.value !== "ENROLLMENT" || classes.length > 0)}
              value={type}
              onChange={(x) => set("requestType", x as RequestType)}
              required
            />
          )}
          <div className={styles.row2}>
            <Input id={fid("contactName")} label={t("Họ tên người liên hệ")} autoComplete="name" value={v.contactName} onChange={(e) => set("contactName", e.target.value)} error={err("contactName")} required />
            <Select id={fid("relationship")} label={t("Quan hệ với học viên")} value={v.relationship} onChange={(e) => set("relationship", e.target.value as AdmissionInput["relationship"])} error={err("relationship")} required>
              <option value="">{t("Chọn")}</option>
              {RELATIONSHIPS.map((o) => <option key={o.value} value={o.value}>{t(o.label)}</option>)}
            </Select>
          </div>
          <div className={styles.row2}>
            <Input id={fid("phone")} label={t("Số di động")} type="tel" inputMode="tel" autoComplete="tel" placeholder="0903 112 456" value={v.phone} onChange={(e) => set("phone", e.target.value)} error={err("phone")} required />
            <Input id={fid("email")} label={t("Email (không bắt buộc)")} type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} error={err("email")} />
          </div>
          <label className={styles.check}>
            <input type="checkbox" checked={v.zaloSamePhone} onChange={(e) => set("zaloSamePhone", e.target.checked)} />
            <span><T>Số này có dùng Zalo</T></span>
          </label>
          <div className={styles.row2}>
            <Choice id={fid("preferredContact")} name={`${uid}-contact`} legend={<T>Cô liên hệ qua</T>} options={CONTACT_CHANNELS} value={v.preferredContact} onChange={(x) => set("preferredContact", x as AdmissionInput["preferredContact"])} />
            <Select id={fid("contactTime")} label={t("Giờ tiện nghe máy")} value={v.contactTime} onChange={(e) => set("contactTime", e.target.value as AdmissionInput["contactTime"])}>
              {CONTACT_TIMES.map((o) => <option key={o.value} value={o.value}>{t(o.label)}</option>)}
            </Select>
          </div>
        </div>
      ) : null}

      {step === 1 ? (
        <div className={styles.body}>
          <div className={styles.row2}>
            <Input
              id={fid("studentName")}
              label={t("Họ tên học viên")}
              value={v.studentName}
              onChange={(e) => set("studentName", e.target.value)}
              error={err("studentName")}
              required={v.relationship !== "SELF"}
              hint={v.relationship === "SELF" ? t("Để trống nếu là chính bạn") : undefined}
            />
            <Input id={fid("birthYear")} label={t("Năm sinh")} inputMode="numeric" maxLength={4} placeholder="2017" value={v.birthYear} onChange={(e) => set("birthYear", e.target.value.replace(/\D/g, ""))} error={err("birthYear")} required hint={t("Chỉ cần năm, không cần ngày sinh")} />
          </div>
          <div className={styles.row2}>
            <Select id={fid("grade")} label={t("Lớp đang học")} value={v.grade} onChange={(e) => set("grade", e.target.value)} error={err("grade")} required>
              <option value="">{t("Chọn")}</option>
              {GRADES.map((o) => <option key={o.value} value={o.value}>{t(o.label)}</option>)}
            </Select>
            <Select id={fid("program")} label={t("Chương trình quan tâm")} value={v.program} onChange={(e) => set("program", e.target.value as AdmissionInput["program"])} error={err("program")} required>
              <option value="">{t("Chọn")}</option>
              {PROGRAMS.map((o) => <option key={o.value} value={o.value}>{t(o.label)}</option>)}
            </Select>
          </div>
          {v.program === "IELTS" ? (
            <Input id={fid("targetBand")} label={t("Band IELTS mục tiêu (không bắt buộc)")} inputMode="decimal" placeholder="6.5" value={v.targetBand} onChange={(e) => set("targetBand", e.target.value)} error={err("targetBand")} />
          ) : null}
          <Choice id={fid("level")} name={`${uid}-level`} legend={<T>Trình độ tiếng Anh hiện tại</T>} options={LEVELS} value={v.level} onChange={(x) => set("level", x as AdmissionInput["level"])} error={errors.level} required />
          <Choice id={fid("goals")} name={`${uid}-goals`} legend={<T>Mục tiêu học (chọn nhiều)</T>} options={GOALS} value={v.goals} onChange={(x) => set("goals", x as AdmissionInput["goals"])} multiple />
        </div>
      ) : null}

      {step === 2 ? (
        <div className={styles.body}>
          <Choice id={fid("format")} name={`${uid}-format`} legend={<T>Hình thức học</T>} options={FORMATS} value={v.format} onChange={(x) => set("format", x as AdmissionInput["format"])} error={errors.format} required />
          <Choice
            id={fid("slots")}
            name={`${uid}-slots`}
            legend={needSlots ? <T>Khung giờ có thể đến (chọn nhiều)</T> : <T>Khung giờ có thể học (không bắt buộc)</T>}
            options={SLOTS}
            value={v.slots}
            onChange={(x) => set("slots", x as AdmissionInput["slots"])}
            multiple
            required={needSlots}
            error={errors.slots}
          />
          {type === "ENROLLMENT" && classes.length > 0 ? (
            <Select id={fid("classId")} label={t("Lớp muốn ghi danh")} value={v.classId} onChange={(e) => set("classId", e.target.value)} error={err("classId")} required>
              <option value="">{t("Chọn")}</option>
              {classes.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </Select>
          ) : null}
          <Select id={fid("heardFrom")} label={t("Bạn biết lớp cô Thư qua")} value={v.heardFrom} onChange={(e) => set("heardFrom", e.target.value as AdmissionInput["heardFrom"])}>
            <option value="">{t("Không muốn trả lời")}</option>
            {HEARD_FROM.map((o) => <option key={o.value} value={o.value}>{t(o.label)}</option>)}
          </Select>
          <Textarea
            id={fid("message")}
            label={t("Lời nhắn cho cô (không bắt buộc)")}
            maxLength={MESSAGE_MAX}
            value={v.message}
            onChange={(e) => set("message", e.target.value)}
            error={err("message")}
            hint={t("{n}/{max} ký tự. Không cần ghi địa chỉ hay thông tin sức khỏe.", { n: v.message.length, max: MESSAGE_MAX })}
          />

          <div className={styles.consents}>
            <label className={styles.check}>
              <input
                id={fid("consentAdmission")}
                type="checkbox"
                checked={v.consentAdmission}
                onChange={(e) => set("consentAdmission", e.target.checked)}
                aria-invalid={errors.consentAdmission ? true : undefined}
                aria-describedby={errors.consentAdmission ? `${fid("consentAdmission")}-error` : undefined}
              />
              <span>
                <T>Tôi đồng ý để lớp cô Minh Thư dùng thông tin này để liên hệ và xếp lớp, theo</T>{" "}
                <Link href="/legal/privacy" className={styles.link}><T>Chính sách bảo vệ dữ liệu</T></Link>
                <span className={styles.req} aria-hidden="true">*</span>
              </span>
            </label>
            {errors.consentAdmission ? (
              <p id={`${fid("consentAdmission")}-error`} className={styles.error} role="alert">
                <AlertCircle size={16} aria-hidden="true" /> {t(errors.consentAdmission)}
              </p>
            ) : null}
            <label className={styles.check}>
              <input type="checkbox" checked={v.consentMarketing} onChange={(e) => set("consentMarketing", e.target.checked)} />
              <span><T>Nhận tin lớp mới và sự kiện qua Zalo/email (có thể hủy bất cứ lúc nào)</T></span>
            </label>
            <p className={styles.fine}>
              <T>Phiếu chưa thành học viên sẽ được xóa sau 90 ngày.</T>
            </p>
          </div>
        </div>
      ) : null}

      <div className={styles.actions}>
        {step > 0 ? (
          <Button variant="ghost" onClick={() => go(step - 1)}>
            <ChevronLeft size={18} aria-hidden="true" /> <T>Quay lại</T>
          </Button>
        ) : <span />}
        <Button type="submit" variant="primary">
          {step < STEPS.length - 1 ? (
            <>
              <T>Bước tiếp theo</T> <ChevronRight size={18} aria-hidden="true" />
            </>
          ) : (
            <T>Gửi phiếu đăng ký</T>
          )}
        </Button>
      </div>
    </form>
  );
}
