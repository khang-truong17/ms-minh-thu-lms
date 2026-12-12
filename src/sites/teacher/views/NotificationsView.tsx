"use client";

import { MessageCircle, MessagesSquare, PenLine, Send } from "lucide-react";
import { useState } from "react";
import { MessageThread } from "@/shared/components/comms/MessageThread";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Input, Textarea } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import {
  MOCK_CLASSES,
  MOCK_NOTIFICATIONS,
  MOCK_THREAD_MESSAGES,
  type StudioNotificationItem,
} from "../mock";
import { PageStats } from "../components/PageParts";
import styles from "../studio.module.css";

export function NotificationsView() {
  const t = useT();
  const [messages, setMessages] = useState(MOCK_THREAD_MESSAGES);
  const [notifications, setNotifications] = useState<StudioNotificationItem[]>(MOCK_NOTIFICATIONS);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [target, setTarget] = useState(() => t("Lớp {code}", { code: MOCK_CLASSES[0]?.code ?? "KIDS-02" }));
  const [channel, setChannel] = useState<StudioNotificationItem["channel"]>("WEB_EMAIL_ZALO");
  const [banner, setBanner] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  function handleSendThreadMessage(text: string) {
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        senderName: t("Cô Minh Thư"),
        sender_mode: "teacher" as const,
        body: text,
        createdAt: t("Vừa xong"),
      },
    ]);
  }

  function handleSendAnnouncement() {
    if (!title.trim() || !body.trim()) {
      // Keep draft intact on validation error
      setBanner({
        kind: "error",
        text: t("Vui lòng nhập đầy đủ tiêu đề và nội dung thông báo. Nội dung đang soạn vẫn được giữ nguyên."),
      });
      return;
    }
    const created: StudioNotificationItem = {
      id: `noti-${Date.now()}`,
      title: title.trim(),
      targetLabel: target,
      channel,
      sentAt: t("Vừa xong"),
      status: "SENT",
    };
    setNotifications((prev) => [created, ...prev]);
    setTitle("");
    setBody("");
    setBanner({
      kind: "success",
      text: t('Đã gửi thông báo "{title}" tới {target}.', {
        title: created.title,
        target: created.targetLabel,
      }),
    });
  }

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-15 · Thông báo & Hộp thư 1-1</T>
          </p>
          <h1 className={styles.title}>
            <T>Thông báo & Tin nhắn</T>
          </h1>
          <p className={styles.subtitle}>
            <T>Trao đổi 1-1 với phụ huynh/học viên (sender_mode = TEACHER) và gửi thông báo theo lớp.</T>
          </p>
        </div>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Đã gửi"), value: notifications.filter((n) => n.status === "SENT").length, icon: Send },
          { label: t("Bản nháp"), value: notifications.filter((n) => n.status === "DRAFT").length, icon: PenLine },
          { label: t("Gửi kèm Zalo"), value: notifications.filter((n) => n.channel === "WEB_EMAIL_ZALO").length, icon: MessageCircle },
          { label: t("Tin nhắn trong luồng"), value: messages.length, icon: MessagesSquare },
        ]}
      />

      {banner ? <StatusBanner kind={banner.kind}>{banner.text}</StatusBanner> : null}

      <Tabs
        ariaLabel={t("Khu vực thông báo và tin nhắn")}
        items={[
          {
            value: "inbox",
            label: t("Hộp thư trao đổi"),
            content: (
              <MessageThread
                title={t("Trao đổi với Chị Võ Thu Hà (PH em Nguyễn Bảo Ngọc)")}
                currentSenderMode="teacher"
                messages={messages}
                onSendMessage={handleSendThreadMessage}
              />
            ),
          },
          {
            value: "broadcast",
            label: t("Gửi thông báo mới"),
            content: (
              <div className={styles.grid2}>
                <Card>
                  <div className={styles.stack}>
                    <h2 className={styles.sectionTitle}>
                      <T>Soạn thông báo</T>
                    </h2>

                    <div>
                      <label className={styles.muted} htmlFor="noti-target">
                        <T>Đối tượng nhận (không gửi nhầm lớp)</T>
                      </label>
                      <select
                        id="noti-target"
                        className={styles.filterSelect}
                        style={{ width: "100%" }}
                        value={target}
                        onChange={(e) => setTarget(e.target.value)}
                      >
                        {MOCK_CLASSES.map((c) => (
                          <option key={c.id} value={t("Lớp {code}", { code: c.code })}>
                            {t("Lớp")} {c.code} · {c.name}
                          </option>
                        ))}
                        <option value={t("Tất cả phụ huynh đang hoạt động")}>
                          {t("Tất cả phụ huynh đang hoạt động")}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className={styles.muted} htmlFor="noti-channel">
                        <T>Kênh gửi (D-21)</T>
                      </label>
                      <select
                        id="noti-channel"
                        className={styles.filterSelect}
                        style={{ width: "100%" }}
                        value={channel}
                        onChange={(e) => setChannel(e.target.value as StudioNotificationItem["channel"])}
                      >
                        <option value="WEB_EMAIL">Web + Email</option>
                        <option value="WEB_EMAIL_ZALO">{t("Web + Email + Link Zalo thủ công")}</option>
                      </select>
                    </div>

                    <Input
                      label={t("Tiêu đề thông báo")}
                      placeholder={t("VD: Lịch ôn tập cuối tuần...")}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />

                    <Textarea
                      label={t("Nội dung thông báo")}
                      placeholder={t("Nhập lời nhắn gửi tới lớp hoặc phụ huynh...")}
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      required
                    />

                    <div className={styles.rowActions}>
                      <Button variant="primary" onClick={handleSendAnnouncement}>
                        <T>Gửi thông báo</T>
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card tone="sky">
                  <h2 className={`${styles.sectionTitle} ${styles.skySectionAccent}`}>
                    <T>Lịch sử thông báo đã gửi</T>
                  </h2>
                  <div className={styles.stack}>
                    {notifications.map((n) => (
                      <div key={n.id} className={styles.rowBetween}>
                        <div>
                          <strong>{n.title}</strong>
                          <p className={styles.muted}>
                            {n.targetLabel} · {n.sentAt}
                          </p>
                        </div>
                        <span className={`${styles.badge} ${styles.badgeSuccess}`}>
                          <T>Đã gửi</T>
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
