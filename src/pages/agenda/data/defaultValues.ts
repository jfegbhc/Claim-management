import { addHours } from "date-fns";

export const defaultValues = {
  title: "",
  description: "",
  recipients: [] as { name: string; email: string }[],
  urgency: "Baja" as "Baja" | "Media" | "Alta",
  start: new Date(),
  end: addHours(new Date(), 1),
};
