import type { Metadata } from "next";
import { Card } from "@/shared/components/ui/Card";
import { T } from "@/shared/i18n/T";
import { AdmissionFormPage } from "@/sites/homepage/admissions/AdmissionFormPage";
import { HomepageStateGate } from "@/sites/homepage/HomepageStateGate";
import styles from "@/sites/homepage/Homepage.module.css";

export const metadata: Metadata = {
  title: "Kiểm tra đầu vào",
  description: "Đặt lịch kiểm tra đầu vào để xếp đúng lớp theo trình độ.",
};

export default function PlacementTestPage() {
  return (
    <HomepageStateGate>
      <AdmissionFormPage
        mode="placement"
        extraAboveForm={
          <Card tone="mint">
            <h2 className={styles.sectionTitle} style={{ marginBottom: "var(--space-2)" }}>
              <T>Quy trình kiểm tra đầu vào (25–30 phút)</T>
            </h2>
            <ol className={styles.listClean}>
              <li><T>Đánh giá nhanh từ vựng, ngữ pháp cơ bản và đọc hiểu ngắn.</T></li>
              <li><T>Trao đổi trực tiếp 5–10 phút để kiểm tra phản xạ nghe nói.</T></li>
              <li><T>Cô Minh Thư tư vấn lớp học phù hợp ngay sau buổi kiểm tra.</T></li>
            </ol>
          </Card>
        }
      />
    </HomepageStateGate>
  );
}
