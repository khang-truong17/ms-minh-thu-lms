"use client";

import { HomepageStateGate } from "./HomepageStateGate";
import { CLASSES, type ProgramItem } from "./mock";
import { ProgramBottomSections } from "./programs/ProgramBottomSections";
import { ProgramDetailsBody } from "./programs/ProgramDetailsBody";
import { ProgramGlance } from "./programs/ProgramGlance";
import { ProgramHero } from "./programs/ProgramHero";
import { ProgramStandards } from "./programs/ProgramStandards";
import { programFacts } from "./programs/programModel";
import styles from "./programs/Programs.module.css";

export function ProgramDetailView({ program }: { program: ProgramItem }) {
  const facts = programFacts(program.slug, CLASSES);

  return (
    <HomepageStateGate>
      <div className={styles.pageWrap}>
        <ProgramHero program={program} />
        <ProgramGlance program={program} facts={facts} />
        <ProgramDetailsBody program={program} />
        <ProgramStandards slug={program.slug} />
        <ProgramBottomSections program={program} />
      </div>
    </HomepageStateGate>
  );
}
