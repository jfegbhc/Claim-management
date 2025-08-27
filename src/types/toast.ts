import type { toast } from "sonner";

type ToastType = typeof toast;

export type ToastFunctionKeys = {
  [K in keyof ToastType]: ToastType[K] extends (...args: any[]) => any ? K : never;
}[keyof ToastType];
