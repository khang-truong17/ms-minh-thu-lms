import { redirect } from "next/navigation";

export default function AttendanceRedirectPage() {
  redirect("/studio/classes?view=today");
}
