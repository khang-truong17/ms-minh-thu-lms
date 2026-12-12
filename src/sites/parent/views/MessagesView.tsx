"use client";

import { ExternalLink, Phone } from "lucide-react";
import { useState } from "react";
import { MessageThread } from "@/shared/components/comms/MessageThread";
import type { ThreadMessage } from "@/shared/components/comms/messageThreadLogic";
import { Card } from "@/shared/components/ui/Card";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { ParentPageFrame, ParentStateGate } from "../components/ParentStateGate";
import { mockInitialMessages, mockNotifications, mockZaloContact } from "../mock";
import styles from "../parent.module.css";

/** R-S04B-09 · Tin nhắn & Thông báo (/learn/parent/messages). Write-enabled MVP action for PM. */
export function MessagesView() {
  const t = useT();
  const [messages, setMessages] = useState<ThreadMessage[]>(mockInitialMessages);

  function handleSendMessage(body: string) {
    const newMsg: ThreadMessage = {
      id: `msg-${Date.now()}`,
      senderName: "Phụ huynh Minh An",
      sender_mode: "parent",
      body,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, newMsg]);
  }

  const tabItems: TabItem[] = [
    {
      value: "thread",
      label: t("Trao đổi với cô Thư"),
      content: (
        <div className={styles.twoCol}>
          <MessageThread
            title={t("Trao đổi 1–1 với cô Minh Thư")}
            currentSenderMode="parent"
            messages={messages}
            onSendMessage={handleSendMessage}
          />

          <div className={styles.stack}>
            <Card tone="sky">
              <h2 className={styles.sectionTitle}>{t(mockZaloContact.label)}</h2>
              <div className={styles.stack}>
                <p className={styles.cardBody}>
                  <Phone size={16} aria-hidden="true" style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
                  {t(mockZaloContact.phone)}
                </p>
                <p className={styles.metaText}>{t(mockZaloContact.note)}</p>
                <div className={styles.actionsRow}>
                  <a
                    href={mockZaloContact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.statusPill} ${styles.statusInfo}`}
                  >
                    <span><T>Mở Zalo liên hệ nhanh</T></span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>
      ),
    },
    {
      value: "notifications",
      label: t("Thông báo"),
      content: (
        <div className={styles.stack}>
          {mockNotifications.map((noti) => (
            <StatusBanner key={noti.id} kind={noti.kind}>
              <div className={styles.stack}>
                <strong>{noti.title}</strong>
                <span>{noti.body}</span>
                <span className={styles.metaText}>{noti.createdAt}</span>
              </div>
            </StatusBanner>
          ))}
        </div>
      ),
    },
  ];

  return (
    <ParentPageFrame
      title="Tin nhắn & Thông báo"
      subtitle="Trao đổi trực tiếp 1–1 với cô Thư và xem thông báo lớp học."
      readOnlyLabel="Cho phép gửi tin nhắn"
    >
      <ParentStateGate
        emptyTitle="Chưa có tin nhắn"
        emptyMessage="Chưa có tin nhắn nào với cô Thư."
      >
        <Card tone="sky">
          <Tabs items={tabItems} defaultValue="thread" ariaLabel={t("Kênh tin nhắn và thông báo")} />
        </Card>
      </ParentStateGate>
    </ParentPageFrame>
  );
}
