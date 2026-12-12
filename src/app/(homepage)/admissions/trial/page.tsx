import type { Metadata } from "next";
import { AdmissionFormPage } from "@/sites/homepage/admissions/AdmissionFormPage";
import { HomepageStateGate } from "@/sites/homepage/HomepageStateGate";

export const metadata: Metadata = {
  title: "Đăng ký học thử",
  description: "Đăng ký buổi học thử và chọn khung giờ mong muốn.",
};

export default function TrialPage() {
  return (
    <HomepageStateGate>
      <AdmissionFormPage mode="trial" />
    </HomepageStateGate>
  );
}
