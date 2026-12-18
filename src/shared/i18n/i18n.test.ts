import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { EN } from "./en/index.ts";
import { parseLocale, translate } from "./locale.ts";

test("parseLocale only accepts en, everything else is Vietnamese", () => {
  assert.equal(parseLocale("en"), "en");
  assert.equal(parseLocale("vi"), "vi");
  assert.equal(parseLocale("fr"), "vi");
  assert.equal(parseLocale(undefined), "vi");
});

test("translate looks up English, falls back to the source, and fills vars", () => {
  const dict = { "Xin chào {name}": "Hello {name}" };
  assert.equal(translate("vi", "Xin chào {name}", { name: "An" }, dict), "Xin chào An");
  assert.equal(translate("en", "Xin chào {name}", { name: "An" }, dict), "Hello An");
  assert.equal(translate("en", "Chưa dịch", undefined, dict), "Chưa dịch");
  assert.equal(translate("en", "{missing} giữ nguyên", {}, dict), "{missing} giữ nguyên");
});

test("English dictionary placeholders match their Vietnamese keys", () => {
  const vars = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
  for (const [vi, en] of Object.entries(EN)) assert.equal(vars(en), vars(vi), `placeholder mismatch: ${vi}`);
});

/** D-46 scope: /welcome and / (header, footer, home sections). Every Vietnamese literal there needs an English entry. */
const SCOPE = [
  "src/shared/admissions/admissionSchema.ts",
  "src/shared/components/admissions/AdmissionWizard.tsx",
  "src/sites/landing/LandingStory.tsx",
  "src/shared/components/marketing/ClassGallery.tsx",
  "src/shared/components/marketing/galleryData.ts",
  "src/shared/components/brand/BadgeCelebration.tsx",
  "src/sites/landing/LandingCheerCorner.tsx",
  "src/sites/landing/LandingClassroom.tsx",
  "src/sites/landing/LandingHero.tsx",
  "src/sites/landing/LandingInteractiveSections.tsx",
  "src/sites/landing/LandingPreloader.tsx",
  "src/sites/landing/LandingStats.tsx",
  "src/sites/landing/LandingTrust.tsx",
  "src/sites/landing/LandingUnitPath.tsx",
  "src/sites/landing/LandingView.tsx",
  "src/sites/landing/heroSlides.ts",
  "src/sites/landing/landingData.ts",
  "src/sites/landing/leaderboardData.ts",
  "src/sites/landing/statsData.ts",
  "src/sites/homepage/HomeView.tsx",
  "src/sites/homepage/HomeSections.tsx",
  "src/sites/homepage/HonorBoard.tsx",
  "src/sites/homepage/honorBoard.ts",
  "src/sites/homepage/HomeMotivation.tsx",
  "src/sites/homepage/BadgeCollection.tsx",
  "src/sites/homepage/HomepageHeader.tsx",
  "src/sites/homepage/HomepageFooter.tsx",
  "src/sites/homepage/HomepageStateGate.tsx",
  "src/sites/homepage/motivation.ts",
  "src/sites/homepage/AboutView.tsx",
  "src/sites/homepage/aboutData.ts",
  "src/sites/homepage/about/ClassDaySteps.tsx",
  "src/sites/homepage/AchievementsView.tsx",
  "src/sites/homepage/proof/AchievementsHub.tsx",
  "src/sites/homepage/AdmissionForm.tsx",
  "src/sites/homepage/AdmissionsHubView.tsx",
  "src/sites/homepage/admissions/admissionJourney.ts",
  "src/sites/homepage/admissions/AdmissionFormPage.tsx",
  "src/sites/homepage/admissions/AdmissionJourney.tsx",
  "src/sites/homepage/admissions/JourneyOverview.tsx",
  "src/sites/homepage/BlogListView.tsx",
  "src/sites/homepage/blog/ArticleBody.tsx",
  "src/sites/homepage/blog/ArticleShare.tsx",
  "src/sites/homepage/blog/ArticleToc.tsx",
  "src/sites/homepage/blog/ArticleView.tsx",
  "src/sites/homepage/ClassesView.tsx",
  "src/sites/homepage/classDetail/ClassDetailView.tsx",
  "src/sites/homepage/classFormats.ts",
  "src/sites/homepage/formats/FormatKit.tsx",
  "src/sites/homepage/formats/WeekBoard.tsx",
  "src/sites/homepage/ContactView.tsx",
  "src/sites/homepage/contact/ContactHub.tsx",
  "src/sites/homepage/EnrollView.tsx",
  "src/sites/homepage/FaqView.tsx",
  "src/sites/homepage/faq/FaqHelpCenter.tsx",
  "src/sites/homepage/GalleryView.tsx",
  "src/sites/homepage/legal/LegalPage.tsx",
  "src/app/(homepage)/legal/privacy/page.tsx",
  "src/app/(homepage)/legal/terms/page.tsx",
  "src/sites/homepage/PaymentPreviewView.tsx",
  "src/sites/homepage/PreviewView.tsx",
  "src/sites/homepage/ProgramDetailView.tsx",
  "src/sites/homepage/ProgramsView.tsx",
  "src/sites/homepage/programs/ProgramBottomSections.tsx",
  "src/sites/homepage/programs/ProgramDetailsBody.tsx",
  "src/sites/homepage/programs/ProgramHero.tsx",
  "src/sites/homepage/programs/ProgramRoadmapView.tsx",
  "src/sites/homepage/programs/ProgramStandards.tsx",
  "src/sites/homepage/programs/ProgramSectionNav.tsx",
  "src/sites/homepage/programs/programArt.tsx",
  "src/sites/homepage/programs/programModel.ts",
  "src/sites/homepage/programs/programRoadmap.ts",
  "src/sites/homepage/ScheduleView.tsx",
  "src/sites/homepage/calendar/AddToCalendar.tsx",
  "src/sites/homepage/calendar/AgendaList.tsx",
  "src/sites/homepage/calendar/ClassCalendar.tsx",
  "src/sites/homepage/calendar/EventDialog.tsx",
  "src/sites/homepage/calendar/MiniMonth.tsx",
  "src/sites/homepage/calendar/MonthGrid.tsx",
  "src/sites/homepage/calendar/TimeGrid.tsx",
  "src/sites/homepage/calendar/UpcomingOpenings.tsx",
  "src/sites/homepage/TuitionView.tsx",
  "src/sites/homepage/tuition/tuitionModel.ts",
  "src/sites/homepage/tuition/TuitionPlans.tsx",
  "src/sites/homepage/tuition/PaymentSteps.tsx",
  "src/sites/account/AccountProfileView.tsx",
  "src/sites/account/AccountViewShell.tsx",
  "src/sites/account/ActivateAccountForm.tsx",
  "src/sites/account/ForgotPasswordForm.tsx",
  "src/sites/account/LoginForm.tsx",
  "src/sites/account/ModeSelector.tsx",
  "src/sites/account/ParentVerifyForm.tsx",
  "src/sites/account/PasswordField.tsx",
  "src/sites/account/ResetPasswordForm.tsx",
  "src/sites/account/SessionList.tsx",
  "src/sites/parent/Shell.tsx",
  "src/sites/parent/components/ParentStateGate.tsx",
  "src/sites/parent/views/AttendanceView.tsx",
  "src/sites/parent/views/DashboardView.tsx",
  "src/sites/parent/views/HomeworkView.tsx",
  "src/sites/parent/views/MessagesView.tsx",
  "src/sites/parent/views/ProgressView.tsx",
  "src/sites/parent/views/ReportsView.tsx",
  "src/sites/parent/views/ResultsView.tsx",
  "src/sites/parent/views/ScheduleRequestsView.tsx",
  "src/sites/parent/views/ScheduleView.tsx",
  "src/sites/parent/views/TuitionView.tsx",
  "src/sites/student/Shell.tsx",
  "src/sites/student/adventure/AdventureView.tsx",
  "src/sites/student/components/StudentStateGate.tsx",
  "src/sites/student/core/ClassesView.tsx",
  "src/sites/student/core/LessonDetailView.tsx",
  "src/sites/student/core/LessonsView.tsx",
  "src/sites/student/core/MessagesView.tsx",
  "src/sites/student/core/MyWorldView.tsx",
  "src/sites/student/core/ProfileView.tsx",
  "src/sites/student/core/ScheduleView.tsx",
  "src/sites/student/exams/ExamRoomView.tsx",
  "src/sites/student/exams/ExamsListView.tsx",
  "src/sites/student/exams/ProgressView.tsx",
  "src/sites/student/exams/RewardsView.tsx",
  "src/sites/student/practice/GamesView.tsx",
  "src/sites/student/practice/HomeworkDetailView.tsx",
  "src/sites/student/practice/HomeworkListView.tsx",
  "src/sites/student/practice/PracticeView.tsx",
  "src/sites/student/practice/VocabularyView.tsx",
  "src/sites/teacher/Shell.tsx",
  "src/sites/teacher/components/StudentPreviewDialog.tsx",
  "src/sites/teacher/components/StudioStateGate.tsx",
  "src/sites/teacher/views/AdmissionsView.tsx",
  "src/sites/teacher/classes/AttendanceBoard.tsx",
  "src/sites/teacher/classes/ClassAvatar.tsx",
  "src/sites/teacher/classes/ClassFormDialog.tsx",
  "src/sites/teacher/classes/ClassListTab.tsx",
  "src/sites/teacher/classes/ClassManagementView.tsx",
  "src/sites/teacher/classes/ClassRail.tsx",
  "src/sites/teacher/classes/ClassRailItem.tsx",
  "src/sites/teacher/classes/ClassStageCard.tsx",
  "src/sites/teacher/classes/ClassTile.tsx",
  "src/sites/teacher/dashboard/DashboardCharts.tsx",
  "src/sites/teacher/dashboard/TodaySchedule.tsx",
  "src/sites/teacher/components/TopbarMenus.tsx",
  "src/sites/teacher/components/notificationFeed.ts",
  "src/sites/teacher/dashboard/DashboardHero.tsx",
  "src/sites/teacher/dashboard/weather.ts",
  "src/sites/teacher/components/QuickSearch.tsx",
  "src/sites/teacher/dashboard/OpsCards.tsx",
  "src/sites/teacher/classes/ClassTilesView.tsx",
  "src/sites/teacher/classes/LifecycleBoard.tsx",
  "src/sites/teacher/classes/StageTag.tsx",
  "src/sites/teacher/classes/TodayTab.tsx",
  "src/sites/teacher/classes/classModel.ts",
  "src/sites/teacher/classes/profile/ClassAttendanceSection.tsx",
  "src/sites/teacher/classes/profile/ClassCurriculumSection.tsx",
  "src/sites/teacher/classes/profile/ClassLifecycle.tsx",
  "src/sites/teacher/classes/profile/ClassParentsSection.tsx",
  "src/sites/teacher/classes/profile/ClassProfileHeader.tsx",
  "src/sites/teacher/classes/profile/ClassProfileView.tsx",
  "src/sites/teacher/classes/profile/ClassRosterSection.tsx",
  "src/sites/teacher/classes/profile/ClassScheduleSection.tsx",
  "src/sites/teacher/classes/profile/ClassTuitionSection.tsx",
  "src/sites/teacher/classes/profile/ClassWorkSection.tsx",
  "src/sites/teacher/views/DashboardView.tsx",
  "src/sites/teacher/views/ExamsView.tsx",
  "src/sites/teacher/views/ExercisesView.tsx",
  "src/sites/teacher/views/GamesView.tsx",
  "src/sites/teacher/views/GradingView.tsx",
  "src/sites/teacher/views/LessonsView.tsx",
  "src/sites/teacher/views/NotificationsView.tsx",
  "src/sites/teacher/views/ParentsView.tsx",
  "src/sites/teacher/views/ProgramsView.tsx",
  "src/sites/teacher/views/ReportsView.tsx",
  "src/sites/teacher/views/ScheduleView.tsx",
  "src/sites/teacher/views/SettingsView.tsx",
  "src/sites/teacher/views/StudentsView.tsx",
  "src/sites/teacher/views/TuitionView.tsx",
  "src/shared/components/marketing/HighlightsShowcase.tsx",
  "src/shared/components/media/MediaPlayer.tsx",
  "src/shared/components/comms/MessageThread.tsx",
  "src/shared/i18n/DisplayControls.tsx",
];
const VI = /[àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]/i;
// The brand name stays Vietnamese. shortcut: words without diacritics ("Sau", "Nghe") slip past VI, so a visual EN pass still matters.
const IGNORE = new Set(["MS. MINH THƯ"]);

test("every Vietnamese string in the D-46 scope has an English translation", () => {
  const missing: string[] = [];
  for (const file of SCOPE) {
    const src = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\/|(^|[^:])\/\/.*$/gm, "$1");
    const found = new Set<string>();
    for (const m of src.matchAll(/<T>([^<{}]+)<\/T>/g)) found.add(m[1].replace(/\s+/g, " ").trim());
    for (const m of src.matchAll(/"((?:[^"\\\n]|\\.)*)"/g)) found.add(JSON.parse(`"${m[1]}"`));
    for (const s of found) if (s && VI.test(s) && !IGNORE.has(s) && !(s in EN)) missing.push(`${file}: ${s}`);
  }
  assert.deepEqual(missing, []);
});
