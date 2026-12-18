// app/data/prices.ts
// Package prices in AED, keyed by number of sessions.
// Single place to change prices for the classes page and the sessions page.
// NOTE: the two lists currently differ for 16 sessions (2580 vs 2280); these are
// the values each page already showed. Waiting on the client to confirm.

/** Classes page (/service/classes/[id]) package prices */
export const CLASS_PACKAGE_PRICES_AED: Record<"1" | "8" | "12" | "16", number> = {
  "1": 250,
  "8": 1520,
  "12": 2210,
  "16": 2580,
};

/** Sessions page (/service/sessions) package prices */
export const SESSION_PACKAGE_PRICES_AED: Record<"1" | "8" | "12" | "16", number> = {
  "1": 250,
  "8": 1520,
  "12": 2210,
  "16": 2280,
};
