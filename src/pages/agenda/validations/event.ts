import z from "zod";

export const urgencyEnum = z.enum(["Alta", "Media", "Baja"]);

export const eventInputValidationScheme = z.object({
  title: z.string().min(1, { error: "El título es requerido" }),
  description: z.string().min(1, { error: "La descripción es requerida" }),
  recipients: z
    .array(
      z.object({
        name: z.string().min(1, { error: "El nombre es requerido" }),
        email: z.email({ error: "El correo es requerido" }),
      })
    )
    .min(1, { error: "Es necesario al menos un destinatario" }),
  urgency: urgencyEnum,
  startDate: z.date({ error: "La fecha de inicio es requerida" }),
  endDate: z.date({ error: "La fecha de finalización es requerida" }),
});
