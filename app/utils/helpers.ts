export const splitTitle = (title: string) => {
  const words = title.split(" ");
  return words.length === 2
    ? { main: words[0], sub: words[1] }
    : { main: title, sub: "" };
};

export const isOneSession = (sessions: string) =>
  sessions.startsWith("1 ");

export const getPriceFromLabel = (label: string) =>
  label.split("AED ")[1] || "0";
