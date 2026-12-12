"use client";

import { HomepageStateGate } from "./HomepageStateGate";
import { FaqHelpCenter } from "./faq/FaqHelpCenter";

export function FaqView() {
  return (
    <HomepageStateGate>
      <FaqHelpCenter />
    </HomepageStateGate>
  );
}
