"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { MessageThread } from "@/shared/components/comms/MessageThread";
import type { ThreadMessage } from "@/shared/components/comms/messageThreadLogic";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { sampleNotifications, sampleProfile, sampleThreadMessages } from "../mock";
import styles from "./core.module.css";

export function MessagesView() {
  const t = useT();
  const [tab, setTab] = useState<"notifications" | "chat">("notifications");
  const [messages, setMessages] = useState<ThreadMessage[]>(sampleThreadMessages);

  async function handleSendMessage(body: string) {
    const next: ThreadMessage = {
      id: `msg-${Date.now()}`,
      senderName: sampleProfile.fullName,
      sender_mode: "student",
      body,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, next]);
  }

  const notificationsContent = (
    <div className={styles.stack}>
      {sampleNotifications.map((noti) => (
        <Card key={noti.id} tone="sky">
          <div className={styles.metaRow}>
            <span className={`${styles.badge} ${noti.unread ? styles.badgeSky : styles.badgeMint}`}>
              <Bell size={13} aria-hidden /> {noti.unread ? <T>Mới</T> : <T>Đã xem</T>}
            </span>
            <span className={styles.muted}>{t(noti.createdAtLabel)}</span>
          </div>
          <h2 className={styles.cardTitle}>{t(noti.title)}</h2>
          <p className={styles.muted}>{t(noti.body)}</p>
          <div className={styles.actionsRow}>
            <Link href={noti.href} className={styles.accentSkyText}>
              <T>Mở chi tiết</T>
            </Link>
          </div>
        </Card>
      ))}
    </div>
  );

  const chatContent = (
    <div className={styles.stack}>
      <MessageThread
        title={t("Trao đổi 1–1 với cô Minh Thư")}
        currentSenderMode="student"
        messages={messages}
        onSendMessage={handleSendMessage}
      />
      <p className={styles.muted}>
        <T>Lưu ý: Hệ thống chỉ hỗ trợ trao đổi 1–1 giữa học viên và cô Minh Thư (không có chat giữa học sinh với nhau).</T>
      </p>
    </div>
  );

  const tabItems: TabItem[] = [
    { value: "notifications", label: t("Thông báo hệ thống"), content: notificationsContent },
    { value: "chat", label: t("Trao đổi với cô Thư"), content: chatContent },
  ];

  return (
    <>
      <StudentPageHeader
        eyebrow={t("Tin nhắn & Thông báo · R-S04A-16")}
        title={t("Tin nhắn & Thông báo")}
        subtitle={t("Cập nhật nhắc hạn bài tập, kết quả chấm bài và nhắn tin trực tiếp 1–1 với cô Minh Thư.")}
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa có thông báo hoặc tin nhắn")}
            message={t("Chưa có thông báo hoặc tin nhắn nào.")}
            actionLabel={t("Nhắn cô Thư")}
            onAction={() => setTab("chat")}
          />
        }
      >
        <Tabs
          ariaLabel={t("Hộp thư học viên")}
          value={tab}
          onValueChange={(next) => setTab(next as "notifications" | "chat")}
          items={tabItems}
        />
      </StudentStateGate>
    </>
  );
}
