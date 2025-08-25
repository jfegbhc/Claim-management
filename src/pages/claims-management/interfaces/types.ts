import type { actionInputValidationScheme } from "@/pages/claims-management/validations/actions";
import z from "zod";

export type TActionFormData = z.infer<typeof actionInputValidationScheme> 