const now = new Date();

export const defaultValues = {
  title: "",
  description: "",
  recipients: [] as { name: string; email: string }[],
  urgency: "Baja" as "Baja" | "Media" | "Alta",
  startDate: now,
  endDate: now,
};
