import type { eventInputValidationScheme } from "@/pages/agenda/validations/event";
import z from "zod";

export type TFormEvent = z.infer<typeof eventInputValidationScheme>;