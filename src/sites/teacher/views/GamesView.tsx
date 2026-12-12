"use client";

import { BadgeCheck, Copy, Eye, Gamepad2, Layers, Save, StickyNote } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Input } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { PageStats } from "../components/PageParts";
import { StudentPreviewDialog } from "../components/StudentPreviewDialog";
import {
  MOCK_FLASHCARD_SETS,
  MOCK_GAMES,
  type FlashcardSet,
  type GameInstance,
} from "../mock";
import styles from "../studio.module.css";

const GAME_TEMPLATES: { value: GameInstance["template"]; label: string }[] = [
  { value: "FLASHCARD", label: "Flashcard (Lật thẻ từ vựng)" },
  { value: "PICTURE_MATCH", label: "Picture Match (Ghép hình & từ)" },
  { value: "QUICK_QUIZ", label: "Quick Quiz (Trắc nghiệm nhanh)" },
  { value: "SENTENCE_BUILDER", label: "Sentence Builder (Sắp xếp câu)" },
];

export function GamesView() {
  const t = useT();
  const [flashcards, setFlashcards] = useState<FlashcardSet[]>(MOCK_FLASHCARD_SETS);
  const [games, setGames] = useState<GameInstance[]>(MOCK_GAMES);
  const [selectedSetId, setSelectedSetId] = useState(MOCK_FLASHCARD_SETS[0]?.id ?? "");
  const [selectedGameId, setSelectedGameId] = useState(MOCK_GAMES[0]?.id ?? "");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);

  const selectedSet = flashcards.find((f) => f.id === selectedSetId) ?? flashcards[0];
  const selectedGame = games.find((g) => g.id === selectedGameId) ?? games[0];

  function handleSaveDraft() {
    setBanner(t("Đã lưu nháp bộ Flashcard / Trò chơi."));
  }

  function handleCopy() {
    if (selectedSet) {
      const copy: FlashcardSet = {
        ...selectedSet,
        id: `fc-${Date.now()}`,
        title: `${selectedSet.title} ${t("(Bản sao)")}`,
        status: "DRAFT",
      };
      setFlashcards((prev) => [copy, ...prev]);
      setSelectedSetId(copy.id);
      setBanner(t('Đã sao chép bộ thẻ "{title}".', { title: selectedSet.title }));
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-10 · Game Builder & Flashcard Builder</T>
          </p>
          <h1 className={styles.title}>
            <T>Bộ thẻ từ vựng & Mini Game (D-29)</T>
          </h1>
          <p className={styles.subtitle}>
            <T>
              Hỗ trợ 4 mẫu game MVP (Flashcard, Picture Match, Quick Quiz, Sentence Builder), lưu nháp, xem trước và sao chép.
            </T>
          </p>
        </div>
        <div className={styles.headerActions}>
          <Button variant="outline" onClick={handleCopy}>
            <Copy size={16} aria-hidden /> <T>Sao chép</T>
          </Button>
          <Button variant="secondary" onClick={() => setPreviewOpen(true)}>
            <Eye size={16} aria-hidden /> <T>Xem trước như học sinh</T>
          </Button>
          <Button variant="primary" onClick={handleSaveDraft}>
            <Save size={16} aria-hidden /> <T>Lưu nháp</T>
          </Button>
        </div>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Trò chơi"), value: games.length, icon: Gamepad2 },
          { label: t("Bộ flashcard"), value: flashcards.length, icon: Layers },
          { label: t("Thẻ từ vựng"), value: flashcards.reduce((n, f) => n + f.items.length, 0), icon: StickyNote },
          { label: t("Đã xuất bản"), value: games.filter((g) => g.status === "PUBLISHED").length + flashcards.filter((f) => f.status === "PUBLISHED").length, icon: BadgeCheck },
        ]}
      />

      {banner ? <StatusBanner kind="success">{banner}</StatusBanner> : null}

      <Tabs
        ariaLabel={t("Trình tạo Flashcard và Game")}
        items={[
          {
            value: "flashcards",
            label: "Flashcard Builder",
            content: (
              <div className={styles.grid2}>
                <Card>
                  <h2 className={styles.sectionTitle}>
                    <T>Bộ thẻ từ vựng</T>
                  </h2>
                  <div className={styles.stack}>
                    {flashcards.map((fc) => (
                      <button
                        key={fc.id}
                        type="button"
                        className={`${styles.listItemBtn} ${
                          fc.id === selectedSet?.id ? styles.listItemBtnActive : ""
                        }`}
                        onClick={() => setSelectedSetId(fc.id)}
                      >
                        <div>
                          <strong>{fc.title}</strong>
                          <div className={styles.muted}>
                            {fc.unitTitle} · <T vars={{ count: fc.items.length }}>{"{count} thẻ"}</T>
                          </div>
                        </div>
                        <span className={`${styles.badge} ${styles.badgeInfo}`}>{fc.status}</span>
                      </button>
                    ))}
                  </div>
                </Card>

                <Card>
                  {selectedSet ? (
                    <div className={styles.stack}>
                      <h2 className={styles.sectionTitle}>
                        <T vars={{ title: selectedSet.title }}>{"Chi tiết thẻ từ ({title})"}</T>
                      </h2>
                      {selectedSet.items.map((item) => (
                        <Card key={item.id} tone="pink">
                          <strong>{item.term}</strong> — {item.meaningVi}
                          <p className={styles.muted}>{item.example}</p>
                        </Card>
                      ))}
                    </div>
                  ) : null}
                </Card>
              </div>
            ),
          },
          {
            value: "games",
            label: t("Game Builder (4 mẫu MVP)"),
            content: (
              <div className={styles.grid2}>
                <Card>
                  <h2 className={styles.sectionTitle}>
                    <T>Danh sách Mini Game</T>
                  </h2>
                  <div className={styles.stack}>
                    {games.map((gm) => (
                      <button
                        key={gm.id}
                        type="button"
                        className={`${styles.listItemBtn} ${
                          gm.id === selectedGame?.id ? styles.listItemBtnActive : ""
                        }`}
                        onClick={() => setSelectedGameId(gm.id)}
                      >
                        <div>
                          <strong>{gm.title}</strong>
                          <div className={styles.muted}>
                            {gm.template} · {gm.lessonTitle}
                          </div>
                        </div>
                        <span className={`${styles.badge} ${styles.badgeInfo}`}>{gm.status}</span>
                      </button>
                    ))}
                  </div>
                </Card>

                <Card>
                  {selectedGame ? (
                    <div className={styles.stack}>
                      <h2 className={styles.sectionTitle}>
                        <T>Cấu hình Mini Game</T>
                      </h2>
                      <Input
                        label={t("Tên trò chơi")}
                        value={selectedGame.title}
                        onChange={(e) =>
                          setGames((prev) =>
                            prev.map((g) =>
                              g.id === selectedGame.id ? { ...g, title: e.target.value } : g,
                            ),
                          )
                        }
                      />
                      <div>
                        <label className={styles.muted} htmlFor="game-tpl">
                          <T>Mẫu trò chơi (D-29)</T>
                        </label>
                        <select
                          id="game-tpl"
                          className={styles.filterSelect}
                          style={{ width: "100%" }}
                          value={selectedGame.template}
                          onChange={(e) =>
                            setGames((prev) =>
                              prev.map((g) =>
                                g.id === selectedGame.id
                                  ? { ...g, template: e.target.value as GameInstance["template"] }
                                  : g,
                              ),
                            )
                          }
                        >
                          {GAME_TEMPLATES.map((tpl) => (
                            <option key={tpl.value} value={tpl.value}>
                              {t(tpl.label)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ) : null}
                </Card>
              </div>
            ),
          },
        ]}
      />

      <StudentPreviewDialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={selectedSet?.title ?? selectedGame?.title ?? ""}
        subtitle={t("Chạy thử FlashcardDeck / MiniGameRunner bằng dữ liệu nháp")}
      >
        <Card tone="sky">
          <p>
            <strong>
              <T>Thẻ mẫu:</T>
            </strong>{" "}
            {selectedSet?.items[0]?.term} → {selectedSet?.items[0]?.meaningVi}
          </p>
          <p className={styles.muted}>
            <T>Ví dụ:</T> {selectedSet?.items[0]?.example}
          </p>
        </Card>
      </StudentPreviewDialog>
    </div>
  );
}
