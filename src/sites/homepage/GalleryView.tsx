"use client";

import { ClassGallery } from "@/shared/components/marketing/ClassGallery";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { T } from "@/shared/i18n/T";
import { HomepageStateGate } from "./HomepageStateGate";
import styles from "./Homepage.module.css";

export function GalleryView() {
  return (
    <HomepageStateGate>
      <div className={styles.pageStack}>
        <div className={styles.pageHeader}>
          <div>
            <p className={styles.eyebrow}>
              <T>Khoảnh khắc lớp học</T>
            </p>
            <h1 id="gallery-page-title" className={styles.pageTitle}>
              <T>Hình ảnh lớp học</T>
            </h1>
            <p className={styles.pageLead}>
              <T>
                Khoảnh khắc trong giờ học của cô Thư và các bạn. Ảnh chỉ được đăng khi phụ huynh đã đồng ý.
              </T>
            </p>
          </div>
        </div>

        <ClassGallery variant="page" labelledBy="gallery-page-title" />

        <Card tone="sky">
          <div className={styles.pageHeader}>
            <div>
              <h2 className={styles.sectionTitle}>
                <T>Muốn xem lớp học thật?</T>
              </h2>
            </div>
            <ButtonLink href="/admissions/trial" variant="primary">
              <T>Đăng ký học thử</T>
            </ButtonLink>
          </div>
        </Card>
      </div>
    </HomepageStateGate>
  );
}
