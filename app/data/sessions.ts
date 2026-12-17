// data/sessions.ts
import { SESSION_PACKAGE_PRICES_AED } from "./prices";

export interface Session {
  sessionNumber: number;
  sessionTitle: string;
  duration: string;
  location: string;
  price: string;
  description: string;
}

// e.g. 1520 -> "AED 1,520" (same format the page used before)
const aed = (amount: number) => `AED ${amount.toLocaleString("en-US")}`;

export const sessions: Session[] = [
  {
    sessionNumber: 1,
    sessionTitle: "Session",
    duration: "1 HOUR",
    location: "IN PERSON (DUBAI) / ONLINE",
    price: aed(SESSION_PACKAGE_PRICES_AED["1"]),
    description:
      "A single one-hour session, a simple way to try personal training with Coach Lenka.",
  },
  {
    sessionNumber: 8,
    sessionTitle: "Sessions",
    duration: "1 HOUR",
    location: "IN PERSON (DUBAI) / ONLINE",
    price: aed(SESSION_PACKAGE_PRICES_AED["8"]),
    description:
      "Eight one-hour sessions to build a routine and get your training on track.",
  },
  {
    sessionNumber: 12,
    sessionTitle: "Sessions",
    duration: "1 HOUR",
    location: "IN PERSON (DUBAI) / ONLINE",
    price: aed(SESSION_PACKAGE_PRICES_AED["12"]),
    description:
      "Twelve one-hour sessions with a structured plan built around your goals.",
  },
  {
    sessionNumber: 16,
    sessionTitle: "Sessions",
    duration: "1 HOUR",
    location: "IN PERSON (DUBAI) / ONLINE",
    price: aed(SESSION_PACKAGE_PRICES_AED["16"]),
    description:
      "Sixteen one-hour sessions for a longer programme with regular progress check-ins.",
  },
];
