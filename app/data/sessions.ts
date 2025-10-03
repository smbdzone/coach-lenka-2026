// data/sessions.ts
export interface Session {
  sessionNumber: number;
  sessionTitle: string;
  duration: string;
  location: string;
  price: string;
  description: string;
}

export const sessions: Session[] = [
  {
    sessionNumber: 1,
    sessionTitle: "Session",
    duration: "1 HOUR",
    location: "IN PERSON (DUBAI) / ONLINE",
    price: "AED 250",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
  },
  {
    sessionNumber: 8,
    sessionTitle: "Sessions",
    duration: "1 HOUR",
    location: "IN PERSON (DUBAI) / ONLINE",
    price: "AED 1,520",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
  },
  {
    sessionNumber: 12,
    sessionTitle: "Sessions",
    duration: "1 HOUR",
    location: "IN PERSON (DUBAI) / ONLINE",
    price: "AED 2,210",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
  },
  {
    sessionNumber: 16,
    sessionTitle: "Sessions",
    duration: "1 HOUR",
    location: "IN PERSON (DUBAI) / ONLINE",
    price: "AED 2,280",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
  },
];
