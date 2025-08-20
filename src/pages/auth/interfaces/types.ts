import z from 'zod';
import type { registerFormValidationScheme } from '../validations/register';
import type { loginInputValidationSchema } from '@/pages/auth/validations/login';

export type TFormData = z.infer<typeof registerFormValidationScheme>;
export type TLoginFormData = z.infer<typeof loginInputValidationSchema>;