"use client";

import { Check, Copy, Expand, ExternalLink, ImageIcon, MessageCircleHeart, Pause, Play, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useState, type PointerEvent, type ReactNode } from "react";
import { Dialog } from "@/shared/components/ui/Dialog";
import { Tabs } from "@/shared/components/ui/Tabs";
import {
  DRAFT_SHOW_EMPTY_FRAMES,
  getPublishableFeedback,
  getVerifiedCredentials,
  safeVerifyUrl,
  type Credential,
  type FeedbackItem,
  type MediaImage,
} from "./trustData";
import landing from "./Landing.module.css";
import styles from "./Trust.module.css";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

type Zoom = { image: MediaImage; caption: string } | null;

function ZoomDialog({ zoom, onClose }: { zoom: Zoom; onClose: () => void }) {
  const t = useT();
  return (
    <Dialog open={zoom !== null} onClose={onClose} title={zoom?.caption ?? ""} closeLabel={t("Đóng ảnh")} className={styles.zoom}>
      {zoom && (
        <Image
          src={zoom.image.src}
          alt={zoom.image.alt}
          width={zoom.image.width}
          height={zoom.image.height}
          className={styles.zoomImg}
          sizes="(max-width: 900px) 92vw, 860px"
        />
      )}
    </Dialog>
  );
}

function ZoomButton({ image, caption, onZoom, className }: { image: MediaImage; caption: string; onZoom: (z: Zoom) => void; className: string }) {
  const t = useT();
  return (
    <button type="button" className={className} onClick={() => onZoom({ image, caption })} aria-label={t("Xem ảnh lớn: {caption}", { caption })}>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 640px) 92vw, 380px" />
      <span aria-hidden="true" className={styles.zoomHint}>
        <Expand size={16} />
      </span>
    </button>
  );
}

/** Certificate matte: double rule + corner ornaments (after the MOS certificate frame), tilt + glare on mouse only. */
function CertFrame({ children, empty = false }: { children: ReactNode; empty?: boolean }) {
  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const st = e.currentTarget.style;
    st.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    st.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    st.setProperty("--gx", `${x * 100}%`);
    st.setProperty("--gy", `${y * 100}%`);
  }
  function reset(e: PointerEvent<HTMLDivElement>) {
    const st = e.currentTarget.style;
    ["--rx", "--ry", "--gx", "--gy"].forEach((k) => st.removeProperty(k));
  }
  return (
    <div className={`${styles.certFrame} ${empty ? "" : styles.certFrameLive}`} onPointerMove={empty ? undefined : tilt} onPointerLeave={empty ? undefined : reset}>
      <span aria-hidden="true" className={styles.corners}>
        <span />
        <span />
        <span />
        <span />
      </span>
      {children}
      {!empty && <span aria-hidden="true" className={styles.glare} />}
    </div>
  );
}

function VerifyStrip({ credential }: { credential: Credential }) {
  const t = useT();
  const url = safeVerifyUrl(credential.verify?.url);
  const code = credential.verify?.code;
  const [copied, setCopied] = useState(false);
  if (!url && !code) return null;
  return (
    <div className={styles.verifyStrip}>
      {code && (
        <button
          type="button"
          className={styles.codeChip}
          onClick={() => navigator.clipboard?.writeText(code).then(() => setCopied(true), () => undefined)}
          aria-label={t("Sao chép mã xác minh {code}", { code })}
        >
          <span className={styles.code}>{code}</span>
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        </button>
      )}
      {url && (
        <a className={styles.verifyLink} href={url} target="_blank" rel="noopener noreferrer">
          <T>Tra cứu tại đơn vị cấp</T>
          <ExternalLink size={14} aria-hidden="true" />
          <span className="visually-hidden"> (mở tab mới)</span>
        </a>
      )}
      <span role="status" className="visually-hidden">
        {copied ? t("Đã sao chép mã") : ""}
      </span>
    </div>
  );
}

function VerifiedCredentialCard({
  c,
  onZoom,
  clone = false,
}: {
  c: Credential;
  onZoom: (z: Zoom) => void;
  clone?: boolean;
}) {
  return (
    <li className={styles.certCard} aria-hidden={clone || undefined}>
      <CertFrame empty={clone}>
        {clone ? (
          <div className={styles.certImage}>
            <Image src={c.image.src} alt="" width={c.image.width} height={c.image.height} sizes="(max-width: 640px) 92vw, 320px" />
          </div>
        ) : (
          <ZoomButton image={c.image} caption={c.title} onZoom={onZoom} className={styles.certImage} />
        )}
      </CertFrame>
      <div className={styles.certBody}>
        <h3 className={styles.certTitle}><T>{c.title}</T></h3>
        <p className={styles.certMeta}>
          {c.issuer}
          {c.issued ? ` · ${c.issued}` : ""}
        </p>
        <p className={styles.verified}>
          <ShieldCheck size={16} aria-hidden="true" />
          <T>Đã đối chiếu bản gốc</T>
        </p>
        {!clone && <VerifyStrip credential={c} />}
      </div>
    </li>
  );
}

function EmptyCredentialCard({ n, clone = false }: { n: number; clone?: boolean }) {
  const t = useT();
  return (
    <li className={`${styles.certCard} ${styles.frame}`} aria-hidden={clone || undefined}>
      <CertFrame empty>
        <div className={`${styles.certImage} ${styles.frameImage}`}>
          <ImageIcon size={28} aria-hidden="true" />
          <span>{t("Ảnh chứng chỉ {n}", { n })}</span>
        </div>
      </CertFrame>
      <div className={styles.certBody}>
        <p className={styles.frameLine} />
        <p className={`${styles.frameLine} ${styles.frameShort}`} />
      </div>
    </li>
  );
}

/** LS-16: teacher certificates and degrees. Shows only items verified against the original (D-31). */
export function CredentialsSection({ items }: { items: readonly Credential[] }) {
  const t = useT();
  const verified = getVerifiedCredentials(items);
  const [zoom, setZoom] = useState<Zoom>(null);
  const [paused, setPaused] = useState(false);
  if (verified.length === 0 && !DRAFT_SHOW_EMPTY_FRAMES) return null;

  const renderGroup = (clone: boolean) => (
    <ul
      className={styles.certMarqueeGroup}
      data-marquee-clone={clone ? "true" : undefined}
      aria-hidden={clone || undefined}
      aria-label={clone ? undefined : t(verified.length > 0 ? "Danh sách chứng chỉ" : "Khung chờ chứng chỉ")}
    >
      {verified.length > 0
        ? verified.map((c) => (
            <VerifiedCredentialCard key={`${clone ? "c-" : ""}${c.id}`} c={c} onZoom={setZoom} clone={clone} />
          ))
        : [1, 2, 3].map((n) => <EmptyCredentialCard key={`${clone ? "c-" : ""}${n}`} n={n} clone={clone} />)}
    </ul>
  );

  return (
    <section id="ls-16" className={landing.sectionSky} aria-labelledby="ls-16-title">
      <div className={landing.inner}>
        <div className={styles.head}>
          <div>
            <h2 id="ls-16-title" className={landing.sectionTitle}>
              <T>Chứng chỉ & bằng cấp của cô Minh Thư</T>
            </h2>
            <p className={landing.sectionSubtitle}>
              <T>Mỗi chứng chỉ được đối chiếu với bản gốc trước khi đăng. Bấm vào ảnh để xem rõ.</T>
            </p>
          </div>
          <button
            type="button"
            className={styles.marqueeToggle}
            aria-pressed={paused}
            aria-label={t(paused ? "Tiếp tục chạy chứng chỉ" : "Tạm dừng chạy chứng chỉ")}
            title={t(paused ? "Tiếp tục" : "Tạm dừng")}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        </div>

        <div className={`${styles.certMarqueeViewport} ${paused ? styles.certMarqueePaused : ""}`}>
          <div className={styles.certMarqueeTrack}>
            {renderGroup(false)}
            {renderGroup(true)}
          </div>
        </div>

        {verified.length === 0 && (
          <p className={styles.frameNote}>
            <T>Khung chờ: chứng chỉ thật hiện ở đây sau khi cô Thư gửi bản chụp và đội dự án đối chiếu bản gốc (D-31). Chưa đăng bất kỳ thông tin bằng cấp nào.</T>
          </p>
        )}
      </div>
      <ZoomDialog zoom={zoom} onClose={() => setZoom(null)} />
    </section>
  );
}

function FeedbackGrid({ items, onZoom }: { items: FeedbackItem[]; onZoom: (z: Zoom) => void }) {
  const t = useT();
  return (
    <ul className={styles.wall}>
      {items.map((f, i) => (
        <li key={f.id} className={`${styles.note} ${styles[`noteTone${i % 3}`]} ${i % 3 === 0 ? styles.tapeCorners : ""}`}>
          {/* one fastening per note, cycling: corner tapes → centre tape → push pin */}
          {i % 3 === 1 ? <span className={styles.tapeCenter} aria-hidden="true" /> : null}
          {i % 3 === 2 ? <span className={styles.pin} aria-hidden="true" /> : null}
          {f.image && <ZoomButton image={f.image} caption={t("Cảm nhận của {author}", { author: f.authorLabel })} onZoom={onZoom} className={styles.noteImage} />}
          {f.quote && <blockquote className={styles.quote}>“{f.quote}”</blockquote>}
          <p className={styles.author}>
            <MessageCircleHeart size={16} aria-hidden="true" />
            <T>{f.authorLabel}</T>
          </p>
        </li>
      ))}
    </ul>
  );
}

/** LS-17: photos of real feedback from students and parents. Only items with consent (ADR-005, BR-PRO-005). */
export function FeedbackSection({ items }: { items: readonly FeedbackItem[] }) {
  const t = useT();
  const all = getPublishableFeedback(items);
  const [zoom, setZoom] = useState<Zoom>(null);
  if (all.length === 0 && !DRAFT_SHOW_EMPTY_FRAMES) return null;

  const students = all.filter((f) => f.role === "student");
  const parents = all.filter((f) => f.role === "parent");

  return (
    <section id="ls-17" className={landing.sectionPink} aria-labelledby="ls-17-title">
      <div className={landing.inner}>
        <div className={styles.head}>
          <div>
            <h2 id="ls-17-title" className={landing.sectionTitle}>
              <T>Học sinh & phụ huynh nói gì</T>
            </h2>
            <p className={landing.sectionSubtitle}>
              <T>Ảnh chụp lời nhắn thật, đăng khi đã có đồng ý của phụ huynh và học sinh. Tên và ảnh đại diện được che.</T>
            </p>
          </div>
        </div>

        {all.length > 0 ? (
          <Tabs
            ariaLabel={t("Lọc cảm nhận")}
            className={styles.tabs}
            items={[
              { value: "all", label: t("Tất cả ({n})", { n: all.length }), content: <FeedbackGrid items={all} onZoom={setZoom} /> },
              { value: "parent", label: t("Phụ huynh ({n})", { n: parents.length }), content: <FeedbackGrid items={parents} onZoom={setZoom} />, disabled: parents.length === 0 },
              { value: "student", label: t("Học sinh ({n})", { n: students.length }), content: <FeedbackGrid items={students} onZoom={setZoom} />, disabled: students.length === 0 },
            ]}
          />
        ) : (
          <>
            <ul className={styles.wall} aria-label={t("Khung chờ ảnh cảm nhận")}>
              {[220, 300, 180, 260, 200, 280].map((h, i) => (
                <li key={i} className={`${styles.note} ${styles[`noteTone${i % 3}`]} ${styles.frame} ${styles.tapeCorners}`}>
                  <div className={`${styles.frameImage}`} style={{ height: h }}>
                    <ImageIcon size={28} aria-hidden="true" />
                    <span>{t(i % 2 === 0 ? "Ảnh lời nhắn phụ huynh" : "Ảnh lời nhắn học sinh")}</span>
                  </div>
                  <p className={`${styles.frameLine} ${styles.frameShort}`} />
                </li>
              ))}
            </ul>
            <p className={styles.frameNote}>
              <T>Khung chờ: ảnh cảm nhận thật hiện ở đây khi có bản ghi đồng ý công bố (ADR-005, BR-PRO-005) và ảnh đã che tên, số điện thoại, ảnh đại diện. Không dùng cảm nhận mẫu hay viết lại.</T>
            </p>
          </>
        )}
      </div>
      <ZoomDialog zoom={zoom} onClose={() => setZoom(null)} />
    </section>
  );
}
