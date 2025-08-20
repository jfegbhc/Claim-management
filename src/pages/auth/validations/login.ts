import z from "zod";

export const loginInputValidationSchema = z.object({
  user: z.string({error:"El usuario es requerido"}),
  password: z.string({error:"La contraseña es requerida"})  
})