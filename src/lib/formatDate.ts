export const formatDate = (date: Date) =>
  date.toLocaleString("sr-Latn-RS", { dateStyle: "medium", timeStyle: "short" });
