import type { Metadata } from "next";
import { io } from "next/cache";
import { Suspense } from "react";
import { LandingView } from "@/sites/landing/LandingView";
import { parseLandingState } from "@/sites/landing/landingData";
import { parsePreviewDate, vietnamToday } from "@/sites/landing/heroSlides";

export const metadata: Metadata = {
  title: "Chào mừng — Thế giới Tiếng Anh",
  description:
    "Khám phá không gian học Tiếng Anh của cô Minh Thư: Thiếu nhi, THCS (Lớp 6–9) và IELTS.",
};

async function LandingContent({
  searchParams,
}: {
  searchParams: Promise<{ state?: string | string[]; today?: string | string[] }>;
}) {
  const params = await searchParams;
  const state = parseLandingState(params.state);
  // ?today=YYYY-MM-DD previews holiday slides; otherwise the real date in Vietnam
  let today = parsePreviewDate(params.today);
  if (!today) {
    await io(); // reading the clock is dynamic: render at request time (Cache Components)
    today = vietnamToday();
  }
  return <LandingView state={state} today={today} />;
}

export default function WelcomePage({
  searchParams,
}: {
  searchParams: Promise<{ state?: string | string[]; today?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<LandingView state="loading" />}>
      <LandingContent searchParams={searchParams} />
    </Suspense>
  );
}
