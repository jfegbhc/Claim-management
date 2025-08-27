import { addHours } from "date-fns";

export const events = [
  {
    title: "evento 1",
    description: "Hay que comprar el pastel",
    startDate: new Date("2025-02-17T03:24:00"),
    endDate: addHours(new Date("2025-02-17T03:24:00"), 2),
    recipients: [
      { name: "pedro", email: "pedro@example.com" },
      { name: "juan", email: "juan@example.com" },
    ],
    urgency: "Baja",
  },
  {
    title: "evento 2",
    description: "Hay que comprar el pastel 2",
    startDate: new Date("2025-01-17T03:24:00"),
    endDate: addHours(new Date("2025-01-17T03:24:00"), 2),
    recipients: [{ name: "pedro", email: "pedro@example.com" }],
    urgency: "Alta",
  },
  {
    title: "evento 3",
    description: "Hay que comprar el pastel 2",
    startDate: new Date("2025-08-27T03:24:00"),
    endDate: addHours(new Date("2025-08-27T03:24:00"), 2),
    recipients: [{ name: "pedro", email: "pedro@example.com" }],
    urgency: "Media",
  },
];
