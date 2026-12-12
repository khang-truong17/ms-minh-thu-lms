import { TESTIMONIALS } from "../homepage/testimonials.ts";
/**
 * LS-16 credentials and LS-17 student/parent feedback.
 * Nothing here may be invented: both lists start EMPTY and are filled only with real material
 * (D-31: teacher certificates checked against the original; ADR-005 / BR-PRO-005: publishing consent).
 */

export type MediaImage = { src: string; width: number; height: number; alt: string };

export type Credential = {
  id: string;
  /** e.g. the certificate name exactly as printed */
  title: string;
  issuer: string;
  /** YYYY or YYYY-MM as printed */
  issued?: string;
  image: MediaImage;
  /** set only after the project team compared the scan with the original (D-31) */
  verifiedOn?: string;
  /** issuer's public verification page + code printed on the certificate (e.g. Cambridge/British Council/ETS lookup) */
  verify?: { url: string; code?: string };
};

export type FeedbackItem = {
  id: string;
  role: "student" | "parent";
  /** never a full name: e.g. "Phụ huynh học sinh lớp 4", "Học sinh IELTS" */
  authorLabel: string;
  program?: "kids" | "secondary" | "ielts";
  /** photo/screenshot of the real feedback; names, avatars and phone numbers must be covered */
  image?: MediaImage;
  /** optional short typed excerpt of the same feedback, word for word */
  quote?: string;
  /** personal data on the image has been covered (names, faces, avatars, phone numbers) */
  redacted: boolean;
  consent: {
    /** P-PUBLIC consent of the parent/guardian */
    guardian: boolean;
    /** consent of the child when the student is 7 or older (ADR-005) */
    child: boolean | "not-required";
    recordedOn?: string;
  };
};

// Empty until real, verified material arrives. Do not add sample entries here.
export const CREDENTIALS: readonly Credential[] = [];
// LS-17: full chat screenshots sent by the owner (2026-12-10), owner asked for the whole conversation (2026-12-10).
// Covered: chat-title and reply-quote names, avatars, the child's nickname, a sticker made from a real face photo;
// cut off: notification banners (names, links), input bar, keyboard. Owner confirmed consent to publish
// with names hidden. alt = the verbatim text (shared with the homepage HS-06 quotes) so screen readers get the message.
const FB_CONSENT = { guardian: true, child: true, recordedOn: "2026-12-10" } as const;
const verbatim = (id: string) => TESTIMONIALS.find((t) => t.id === id)?.quote ?? "";
const chat = (text: string) => (text ? `Ảnh chụp đoạn tin nhắn gửi cô Thư, tên và ảnh đại diện đã được che. Lời nhắn: ${text}` : "");
export const FEEDBACK: readonly FeedbackItem[] = [
  { id: "fb-2-nam", role: "student", authorLabel: "Học sinh học cùng cô 2 năm", redacted: true, consent: FB_CONSENT,
    image: { src: "/feedback/hoc-vien-2-nam-chat.webp", width: 1054, height: 1670, alt: chat(verbatim("fb-2-nam")) } },
  { id: "fb-phu-huynh", role: "parent", authorLabel: "Phụ huynh học sinh", redacted: true, consent: FB_CONSENT,
    image: { src: "/feedback/phu-huynh-chat.webp", width: 1082, height: 1890, alt: chat(verbatim("fb-phu-huynh")) } },
  { id: "fb-nhieu-nam", role: "student", authorLabel: "Học sinh học cùng cô nhiều năm", redacted: true, consent: FB_CONSENT,
    image: { src: "/feedback/hoc-vien-nhieu-nam-chat.webp", width: 1056, height: 1670, alt: chat(verbatim("fb-nhieu-nam")) } },
  { id: "fb-ielts", role: "student", authorLabel: "Học viên lớp IELTS", program: "ielts", redacted: true, consent: FB_CONSENT,
    image: { src: "/feedback/hoc-vien-ielts-chat.webp", width: 945, height: 1070, alt: chat(verbatim("fb-ielts")) } },
  { id: "fb-genz", role: "student", authorLabel: "Học sinh", redacted: true, consent: FB_CONSENT,
    image: { src: "/feedback/hoc-vien-genz-chat.webp", width: 1056, height: 1840, alt: chat(verbatim("fb-genz")) } },
];

/** shortcut: draft site shows labelled empty frames so the layout can be reviewed; set false before launch (then empty sections are hidden, like LS-11). */
export const DRAFT_SHOW_EMPTY_FRAMES = true;

/** only https links to the issuer are rendered; anything else is dropped */
export function safeVerifyUrl(url: string | undefined): string | null {
  if (!url) return null;
  try {
    return new URL(url).protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

export function getVerifiedCredentials(items: readonly Credential[]): Credential[] {
  return items.filter((c) => Boolean(c.verifiedOn) && Boolean(c.image?.src));
}

/** ADR-005 / BR-PRO-005: guardian consent always; child consent unless not required; images must be redacted. */
export function isFeedbackPublishable(item: FeedbackItem): boolean {
  if (!item.consent.guardian) return false;
  if (item.role === "student" && item.consent.child !== true && item.consent.child !== "not-required") return false;
  if (item.image && !item.redacted) return false;
  return Boolean(item.image || item.quote);
}

export function getPublishableFeedback(items: readonly FeedbackItem[], role: "all" | FeedbackItem["role"] = "all"): FeedbackItem[] {
  return items.filter((f) => isFeedbackPublishable(f) && (role === "all" || f.role === role));
}
