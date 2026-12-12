import { ACCOUNT } from "./account.ts";
import { COMMON } from "./common.ts";
import { HOMEPAGE } from "./homepage.ts";
import { HOMEPAGE_SUBPAGES } from "./homepageSubpages.ts";
import { LANDING } from "./landing.ts";
import { PARENT } from "./parent.ts";
import { STUDENT } from "./student.ts";
import { TEACHER } from "./teacher.ts";

/** Vietnamese source text -> English. Missing keys fall back to Vietnamese (checked by i18n.test.ts). */
export const EN: Record<string, string> = {
  ...COMMON,
  ...LANDING,
  ...HOMEPAGE,
  ...HOMEPAGE_SUBPAGES,
  ...ACCOUNT,
  ...PARENT,
  ...STUDENT,
  ...TEACHER,
};
