// Curated aggregate values only. Never add source records, customer/company
// names, identifiers, raw comments, dashboard URLs or access credentials here.
export const affinaCaseContext = {
  retail: {
    source: "Affina retail segmentation",
    asOf: "27 Jul 2026",
    medianBuyerAge: 32,
    insuredUnder18Percent: 48.6,
  },
  experience: {
    source: "Affina CS customer experience dashboard",
    period: "Oct 2024–27 Nov 2026",
    responses: 11897,
    mean: 4.13,
    dissatisfiedPercent: 9.6,
    // The CS team collected this feedback. The original questionnaire,
    // sampling method and collection workflow have not been verified.
    // These app-wide observations are not redesign outcome measurements.
    collection: "Customer feedback collected by the CS team",
  },
} as const;
