/**
 * One quarter of an office interiors company's enquiries: 180, by website (78), email (54) and WhatsApp (48).
 * Five stages: Enquiry, Meeting, Site visit, Quotation, Won. Between each pair of stages some enquiries leave.
 *
 * Today:          180 → 168 → 116 → 82 → 24 won. Leave: 104 lost with a reason, 52 go quiet (12, 18, 10, 12).
 * One pipeline:   180 → 180 → 130 → 98 → 31 won. Leave: 120 lost with a reason, 29 stay open with a date (0, 5, 6, 18).
 * The 52 that went quiet: 7 more won, 16 more lost, 29 open. Every project is valued at ₹16 lakh on average:
 * 24 won ₹3.84 crore, 31 won ₹4.96 crore, 18 open quotations ₹2.88 crore (crmAtWork.forecast).
 */
export const TOTAL = 180;
export const CHANNELS = [78, 54, 48];

/** per gap between stages (Enquiry→Meeting … Quotation→Won) */
export const today = { lost: [0, 34, 24, 46], quiet: [12, 18, 10, 12] };
export const piped = { lost: [0, 45, 26, 49], open: [0, 5, 6, 18] };

/** How many enquiries reach each stage, and leave each gap, at a mix `p[g]` (0 today, 1 one pipeline) per gap */
export function flow(p: readonly number[]) {
  const reach = [TOTAL];
  const gaps = p.map((t, g) => {
    const lost = today.lost[g] + (piped.lost[g] - today.lost[g]) * t;
    const quiet = today.quiet[g] * (1 - t);
    const open = piped.open[g] * t;
    reach.push(reach[g] - lost - quiet - open);
    return { lost, quiet, open };
  });
  return { reach, gaps };
}
