import z from 'zod';
import type { registerFormValidationScheme } from '../validations/register';

export type TFormData = z.infer<typeof registerFormValidationScheme>;