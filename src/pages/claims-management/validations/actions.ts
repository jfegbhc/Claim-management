import z from "zod";

export const actionInputValidationScheme = z.object({
  demandActionDate: z.date({ error: "La fecha es requerida" }),
  demandActionDescription: z
    .string({ error: "La descripción es requerida" })
    .min(1, { error: "La descripción es requerida" }),
  isActive: z.boolean(),
});
