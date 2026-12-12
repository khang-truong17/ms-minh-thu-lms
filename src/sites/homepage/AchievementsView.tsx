"use client";

import { HomepageStateGate } from "./HomepageStateGate";
import { AchievementsHub } from "./proof/AchievementsHub";

export function AchievementsView() {
  return (
    <HomepageStateGate>
      <AchievementsHub />
    </HomepageStateGate>
  );
}
