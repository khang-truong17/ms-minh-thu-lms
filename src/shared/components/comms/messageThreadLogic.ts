export type SenderMode = "student" | "parent" | "teacher";

export interface ThreadMessage {
  id: string;
  senderName: string;
  sender_mode: SenderMode;
  body: string;
  createdAt: string;
}

const SENDER_MODE_LABELS: Record<SenderMode, string> = {
  student: "Học viên",
  parent: "Phụ huynh",
  teacher: "Giáo viên",
};

export function getSenderModeLabel(mode: SenderMode): string {
  return SENDER_MODE_LABELS[mode];
}

/** Sorts messages chronologically by createdAt (oldest first) without mutating input. */
export function sortMessagesChronologically(messages: readonly ThreadMessage[]): ThreadMessage[] {
  return [...messages].sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
}

export function normalizeDraftMessage(text: string): string {
  return text.trim();
}

export function canSendMessage(text: string, isSending: boolean): boolean {
  return !isSending && normalizeDraftMessage(text).length > 0;
}
