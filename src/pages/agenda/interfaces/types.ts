import type { eventInputValidationScheme, urgencyEnum } from "@/pages/agenda/validations/event";
import z from "zod";

export type TFormEvent = z.infer<typeof eventInputValidationScheme>;
export type TUrgency = z.infer<typeof urgencyEnum>;
