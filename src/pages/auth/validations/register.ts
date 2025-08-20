import z, { email } from "zod";

export const registerFormValidationScheme = z.object({
  name: z.string({ error: "El nombre es requerido" }),
  email: z.email({ error: "El correo es requerido" }),
  phone: z.string({ error: "El teléfono es requerido" }),
  description: z.string({ error: "La descripción es requerida" }),
  office: z.string({ error: "El bufete representante es requerido" }),
});
