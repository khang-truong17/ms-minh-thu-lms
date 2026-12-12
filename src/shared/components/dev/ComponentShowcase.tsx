"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { MessageThread } from "@/shared/components/comms/MessageThread";
import type { ThreadMessage } from "@/shared/components/comms/messageThreadLogic";
import { AudioRecorder } from "@/shared/components/media/AudioRecorder";
import { FileUploadBox } from "@/shared/components/media/FileUploadBox";
import { MediaPlayer } from "@/shared/components/media/MediaPlayer";
import { ChildSelector } from "@/shared/components/parent/ChildSelector";
import { ScheduleListView } from "@/shared/components/schedule/ScheduleListView";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { Dialog } from "@/shared/components/ui/Dialog";
import { EmptyState, Skeleton } from "@/shared/components/ui/Feedback";
import { Input, Select, Textarea } from "@/shared/components/ui/Input";
import { ReorderControls } from "@/shared/components/ui/ReorderControls";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs } from "@/shared/components/ui/Tabs";
import styles from "./ComponentShowcase.module.css";

interface DemoStudentRow {
  id: string;
  name: string;
  program: string;
  score: number;
  status: string;
}

const DEMO_ROWS: DemoStudentRow[] = [
  { id: "st-1", name: "Bé Minh An (Mẫu)", program: "Kids Starters", score: 92, status: "Hoàn thành" },
  { id: "st-2", name: "Gia Bảo (Mẫu)", program: "Teen Foundation", score: 85, status: "Đang học" },
  { id: "st-3", name: "Khánh Linh (Mẫu)", program: "IELTS 6.5+", score: 78, status: "Chờ chấm" },
];

const DEMO_COLUMNS: DataTableColumn<DemoStudentRow>[] = [
  { key: "name", header: "Học viên", cell: (r) => r.name, sortValue: (r) => r.name },
  { key: "program", header: "Lộ trình", cell: (r) => r.program, sortValue: (r) => r.program },
  { key: "score", header: "Điểm", cell: (r) => `${r.score}/100`, align: "right", sortValue: (r) => r.score },
  { key: "status", header: "Trạng thái", cell: (r) => r.status },
];

const INITIAL_LESSONS = [
  { id: "ls-1", title: "Bài 1: Warm-up Phonics (Mẫu)" },
  { id: "ls-2", title: "Bài 2: Listening Practice (Mẫu)" },
  { id: "ls-3", title: "Bài 3: Speaking Mini-Game (Mẫu)" },
];

const INITIAL_MESSAGES: ThreadMessage[] = [
  {
    id: "m-1",
    sender_mode: "teacher",
    senderName: "Cô Minh Thư (Mẫu)",
    body: "Con đã hoàn thành bài nghe rất tốt tuần này.",
    createdAt: "2026-12-08T08:30:00Z",
  },
  {
    id: "m-2",
    sender_mode: "parent",
    senderName: "Phụ huynh bé An (Mẫu)",
    body: "Cảm ơn cô, cuối tuần con sẽ ôn lại phần từ vựng.",
    createdAt: "2026-12-08T09:15:00Z",
  },
];

const DEMO_SCHEDULE = [
  {
    id: "sch-1",
    title: "Buổi 12 · Phonics & Storytelling (Mẫu)",
    type: "class" as const,
    dateLabel: "Thứ Năm, 10/12/2026",
    timeRange: "18:00 – 19:30",
    status: "upcoming" as const,
    roomLabel: "Phòng 201 · Cơ sở 1",
    teacherName: "Cô Minh Thư",
    meeting_url: "https://meet.example.com/demo-room",
  },
];

const DEMO_CHILDREN = [
  { id: "c-1", displayName: "Bé Minh An (Mẫu)", programLabel: "Kids Starters · Lớp K1" },
  { id: "c-2", displayName: "Gia Bảo (Mẫu)", programLabel: "Teen Foundation · Lớp T2" },
];

const STATES = [
  { key: "default", label: "Mặc định" },
  { key: "loading", label: "loading" },
  { key: "empty", label: "empty" },
  { key: "error", label: "error" },
  { key: "forbidden", label: "forbidden" },
] as const;

export function ComponentShowcase() {
  const searchParams = useSearchParams();
  const stateParam = searchParams.get("state") ?? "default";

  const [inputVal, setInputVal] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmLog, setConfirmLog] = useState<string | null>(null);
  const [lessons, setLessons] = useState(INITIAL_LESSONS);
  const [messages, setMessages] = useState<ThreadMessage[]>(INITIAL_MESSAGES);
  const [selectedChildId, setSelectedChildId] = useState("c-1");

  return (
    <main id="main" className={styles.page}>
      <header className={styles.header}>
        <div>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>Kho Component Dùng Chung (CMP-01 → CMP-20)</h1>
            <SampleDataBadge />
          </div>
          <p className={styles.subtitle}>
            Màn hình kiểm thử nội bộ cho T-033 · Hỗ trợ <code>?state=loading|empty|error|forbidden</code>
          </p>
        </div>

        <nav className={styles.stateBar} aria-label="Chuyển trạng thái hiển thị">
          {STATES.map((s) => {
            const active = stateParam === s.key || (s.key === "default" && !STATES.some((x) => x.key === stateParam));
            return (
              <Link
                key={s.key}
                href={s.key === "default" ? "/dev/components" : `/dev/components?state=${s.key}`}
                className={`${styles.stateLink} ${active ? styles.stateLinkActive : ""}`}
              >
                {s.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {stateParam === "loading" ? (
        <section className={styles.stack} aria-label="Đang tải dữ liệu mẫu">
          <Skeleton height={36} width="45%" radius="md" label="Đang tải tiêu đề" />
          <div className={styles.grid}>
            <Skeleton height={160} radius="xl" />
            <Skeleton height={160} radius="xl" />
            <Skeleton height={160} radius="xl" />
          </div>
        </section>
      ) : stateParam === "empty" ? (
        <EmptyState
          mascot="mimi"
          title="Chưa có dữ liệu hiển thị"
          message="Mimi đang chờ dữ liệu mẫu đầu tiên được nạp vào danh sách."
          actionLabel="Quay lại trạng thái mặc định"
          actionHref="/dev/components"
        />
      ) : stateParam === "error" ? (
        <Card>
          <div className={styles.stack}>
            <StatusBanner kind="error">
              Không thể tải dữ liệu mẫu (mô phỏng lỗi <code>?state=error</code>). Vui lòng thử lại.
            </StatusBanner>
            <div className={styles.row}>
              <ButtonLink href="/dev/components" variant="primary">
                Thử lại
              </ButtonLink>
            </div>
          </div>
        </Card>
      ) : stateParam === "forbidden" ? (
        <Card>
          <div className={styles.stack}>
            <StatusBanner kind="warning">
              Bạn không có quyền truy cập khu vực này (mô phỏng <code>?state=forbidden</code>).
            </StatusBanner>
            <div className={styles.row}>
              <ButtonLink href="/dev/components" variant="outline">
                Về trạng thái mặc định
              </ButtonLink>
            </div>
          </div>
        </Card>
      ) : (
        <>
          <div className={styles.grid}>
            <Card>
              <h2 className={styles.sectionTitle}>CMP-01 & CMP-02 · Button & Card</h2>
              <div className={styles.stack}>
                <div className={styles.row}>
                  <Button variant="primary">Chính (Primary)</Button>
                  <Button variant="secondary">Phụ (Secondary)</Button>
                  <Button variant="outline">Viền (Outline)</Button>
                  <Button variant="ghost">Ghost</Button>
                </div>
                <div className={styles.row}>
                  <Card tone="pink">Pastel Pink</Card>
                  <Card tone="lavender">Lavender</Card>
                  <Card tone="mint">Mint</Card>
                  <Card tone="peach">Peach</Card>
                  <Card tone="sky">Sky</Card>
                </div>
              </div>
            </Card>

            <Card>
              <h2 className={styles.sectionTitle}>CMP-03 · Input / FormField</h2>
              <div className={styles.stack}>
                <Input
                  label="Họ và tên học viên"
                  placeholder="Ví dụ: Nguyễn Minh An"
                  hint="Dùng dữ liệu giả định để kiểm thử."
                  required
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                />
                <Input
                  label="Email phụ huynh (trạng thái lỗi)"
                  defaultValue="khong-hop-le"
                  error="Vui lòng nhập đúng định dạng email."
                />
                <Select label="Chương trình quan tâm" defaultValue="kids">
                  <option value="kids">Kids Starters (6–10 tuổi)</option>
                  <option value="teen">Teen Foundation (11–14 tuổi)</option>
                  <option value="ielts">IELTS Intensive</option>
                </Select>
                <Textarea label="Ghi chú thêm" placeholder="Mục tiêu học tập..." />
              </div>
            </Card>
          </div>

          <Card>
            <h2 className={styles.sectionTitle}>CMP-04 · Tabs (ARIA APG)</h2>
            <Tabs
              ariaLabel="Danh mục giới thiệu"
              items={[
                {
                  value: "overview",
                  label: "Tổng quan",
                  content: <p className={styles.muted}>Dùng phím mũi tên trái/phải, Home hoặc End để chuyển tab.</p>,
                },
                {
                  value: "disabled",
                  label: "Tạm khóa",
                  disabled: true,
                  content: <p className={styles.muted}>Tab bị khóa sẽ được bỏ qua khi điều hướng bàn phím.</p>,
                },
                {
                  value: "details",
                  label: "Chi tiết",
                  content: <p className={styles.muted}>Nội dung tab chi tiết với focus ring đạt chuẩn.</p>,
                },
              ]}
            />
          </Card>

          <div className={styles.grid}>
            <Card>
              <h2 className={styles.sectionTitle}>CMP-05 & CMP-13 · Dialog & ConfirmDialog</h2>
              <div className={styles.stack}>
                <div className={styles.row}>
                  <Button variant="secondary" onClick={() => setDialogOpen(true)}>
                    Mở Dialog (CMP-05)
                  </Button>
                  <Button variant="outline" onClick={() => setConfirmOpen(true)}>
                    Mở ConfirmDialog (CMP-13)
                  </Button>
                </div>
                {confirmLog ? <StatusBanner kind="success">{confirmLog}</StatusBanner> : null}
              </div>

              <Dialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                title="Hộp thoại mẫu (CMP-05)"
                description="Focus được giữ bên trong hộp thoại; nhấn Escape để đóng và trả focus."
                footer={
                  <Button variant="primary" onClick={() => setDialogOpen(false)}>
                    Đã hiểu
                  </Button>
                }
              >
                <p className={styles.muted}>
                  Đây là nội dung kiểm thử focus trap và khôi phục focus về nút mở ban đầu.
                </p>
              </Dialog>

              <ConfirmDialog
                open={confirmOpen}
                onClose={() => setConfirmOpen(false)}
                onConfirm={() => {
                  setConfirmLog("Đã xác nhận thao tác nhạy cảm (mô phỏng).");
                  setConfirmOpen(false);
                }}
                title="Xác nhận nộp bài?"
                description="Sau khi nộp bài, học viên không thể chỉnh sửa lại đáp án."
                confirmLabel="Nộp bài ngay"
                tone="danger"
              />
            </Card>

            <Card>
              <h2 className={styles.sectionTitle}>CMP-06 · StatusBanner</h2>
              <div className={styles.stack}>
                <StatusBanner kind="success">Lưu bài tập thành công.</StatusBanner>
                <StatusBanner kind="info">Buổi học bắt đầu sau 15 phút.</StatusBanner>
                <StatusBanner kind="warning">Đây là dữ liệu mẫu phục vụ kiểm thử.</StatusBanner>
                <StatusBanner kind="error">Không thể kết nối máy chủ, vui lòng thử lại.</StatusBanner>
              </div>
            </Card>
          </div>

          <Card>
            <h2 className={styles.sectionTitle}>CMP-07 · DataTable (Card fallback ≤ 640px)</h2>
            <DataTable
              caption="Danh sách học viên mẫu"
              columns={DEMO_COLUMNS}
              rows={DEMO_ROWS}
              getRowKey={(r) => r.id}
            />
          </Card>

          <div className={styles.grid}>
            <Card>
              <h2 className={styles.sectionTitle}>CMP-08 · EmptyState & Skeleton</h2>
              <div className={styles.stack}>
                <EmptyState
                  mascot="coco"
                  title="Chưa có bài tập mới"
                  message="Coco báo hôm nay con đã hoàn thành hết nhiệm vụ."
                  actionLabel="Xem lại bài cũ"
                  onAction={() => {}}
                />
                <Skeleton height={24} width="65%" radius="pill" label="Đang tải dòng chữ" />
              </div>
            </Card>

            <Card>
              <h2 className={styles.sectionTitle}>CMP-20 · ReorderControls (WCAG 2.5.7)</h2>
              <ReorderControls
                items={lessons}
                getItemKey={(item) => item.id}
                getItemLabel={(item) => item.title}
                renderItem={(item) => <span>{item.title}</span>}
                onReorder={setLessons}
              />
            </Card>
          </div>

          <div className={styles.grid}>
            <Card>
              <h2 className={styles.sectionTitle}>CMP-11 & CMP-12 · MascotFigure & SkipLink</h2>
              <div className={styles.mascotRow}>
                {(["mimi", "bobo", "pipi", "lulu", "fifi", "coco"] as const).map((name) => (
                  <div key={name} className={styles.mascotItem}>
                    <MascotFigure name={name} size={56} label={`Mascot ${name}`} />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
              <p className={styles.muted}>
                CMP-12 SkipLink được gắn ở đầu DOM trong <code>RootLayout</code>, trỏ tới <code>#main</code>.
              </p>
            </Card>

            <Card>
              <h2 className={styles.sectionTitle}>CMP-09 & CMP-10 · Domain Shared (Chờ task tiếp theo)</h2>
              <p className={styles.muted}>
                <code>AdmissionForm</code> (CMP-09) và <code>ProgramCard</code> (CMP-10) thuộc cụm Admissions/Catalog và
                sẽ được bổ sung trong các task tiếp theo.
              </p>
            </Card>
          </div>

          <div className={styles.grid}>
            <Card>
              <h2 className={styles.sectionTitle}>CMP-14 · MediaPlayer</h2>
              <MediaPlayer
                kind="audio"
                title="Bài nghe mẫu Unit 1"
                src="/audio/sample-unavailable.mp3"
                onRefreshUrl={async () => "/audio/sample-unavailable.mp3"}
              />
            </Card>

            <Card>
              <h2 className={styles.sectionTitle}>CMP-15 · FileUploadBox</h2>
              <FileUploadBox label="Tải ảnh bài làm hoặc tệp Excel" />
            </Card>
          </div>

          <div className={styles.grid}>
            <Card>
              <h2 className={styles.sectionTitle}>CMP-16 · AudioRecorder</h2>
              <AudioRecorder title="Ghi âm phát âm mẫu" />
            </Card>

            <Card>
              <h2 className={styles.sectionTitle}>CMP-17 · MessageThread</h2>
              <MessageThread
                currentSenderMode="teacher"
                messages={messages}
                onSendMessage={(body) => {
                  setMessages((prev) => [
                    ...prev,
                    {
                      id: `m-${prev.length + 1}`,
                      sender_mode: "teacher",
                      senderName: "Cô Minh Thư (Mẫu)",
                      body,
                      createdAt: new Date().toISOString(),
                    },
                  ]);
                }}
              />
            </Card>
          </div>

          <div className={styles.grid}>
            <Card>
              <h2 className={styles.sectionTitle}>CMP-18 · ScheduleListView (parentReadOnly)</h2>
              <ScheduleListView items={DEMO_SCHEDULE} parentReadOnly />
            </Card>

            <Card>
              <h2 className={styles.sectionTitle}>CMP-19 · ChildSelector</h2>
              <ChildSelector
                childrenList={DEMO_CHILDREN}
                selectedChildId={selectedChildId}
                onSelectChild={setSelectedChildId}
                readOnly={false}
              />
            </Card>
          </div>
        </>
      )}
    </main>
  );
}
