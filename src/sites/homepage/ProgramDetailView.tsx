"use client";

import { HomepageStateGate } from "./HomepageStateGate";
import { CLASSES, type ProgramItem } from "./mock";
import { ProgramBottomSections } from "./programs/ProgramBottomSections";
import { ProgramDetailsBody } from "./programs/ProgramDetailsBody";
import { ProgramHero } from "./programs/ProgramHero";
import { ProgramSectionNav } from "./programs/ProgramSectionNav";
import { programFacts, programTone } from "./programs/programModel";
import styles from "./programs/Programs.module.css";

export function ProgramDetailView({ program }: { program: ProgramItem }) {
  const facts = programFacts(program.slug, CLASSES);
  const tone = programTone(program.slug);

  return (
    <HomepageStateGate>
      <div className={styles.detailPageWrap} data-tone={tone}>
        <ProgramHero program={program} facts={facts} />
        <ProgramSectionNav tone={tone} />
        <ProgramDetailsBody program={program} facts={facts} />
        <ProgramBottomSections program={program} />
      </div>
    </HomepageStateGate>
  );
}
