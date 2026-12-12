"use client";

import { HomepageStateGate } from "./HomepageStateGate";
import { ContactHub } from "./contact/ContactHub";

/** /contact mirrors landing LS-13: the shared admission form plus direct contact channels. */
export function ContactView() {
  return (
    <HomepageStateGate>
      <ContactHub />
    </HomepageStateGate>
  );
}
