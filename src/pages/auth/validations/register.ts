import z, { email } from "zod";

export const registerFormValidationScheme = z.object({
  name: z.string(),
  email: z.email(),
  phone: z.string(),
  description: z.string(),
  office: z.string(),
})