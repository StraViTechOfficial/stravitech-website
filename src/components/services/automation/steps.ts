/**
 * One month of a commercial insurance broker's policies: 640 issued or renewed.
 * By hand, each takes five steps: typed in from the insurer's PDF, sent to the client, a renewal reminder set, filed, the commission entered.
 * Connected, the last four run on their own. Read with AI, the first waits only for a click; 23 are held for a person.
 */
export const POLICIES = 640;
export const STEPS = 5;
export const HELD = 23;
export const byHand = POLICIES * STEPS;
/** steps that run on their own once the tools are connected */
export const automatic = POLICIES * (STEPS - 1);
export const confirmed = POLICIES - HELD;
