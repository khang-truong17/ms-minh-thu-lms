import type { Metadata } from "next";
import { AdmissionFormPage } from "@/sites/homepage/admissions/AdmissionFormPage";
import { HomepageStateGate } from "@/sites/homepage/HomepageStateGate";

export const metadata: Metadata = {
  title: "Đăng ký tư vấn",
  description: "Gửi yêu cầu tư vấn lộ trình học tiếng Anh cùng cô Minh Thư.",
};

export default function ConsultationPage() {
  return (
    <HomepageStateGate>
      <AdmissionFormPage mode="consultation" />
    </HomepageStateGate>
  );
}
