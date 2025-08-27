import type { ToastFunctionKeys } from "@/types/toast";
import type { FieldErrors } from "react-hook-form";
import { toast } from "sonner";
import { create } from "zustand";

interface IState {
  selectedItem: Record<string, any> | null;
}

type IAction = {
  setSelectedItem: (item: IState["selectedItem"]) => void;
  cleanSelectedItem: () => void;
  addNotification: (title: string, description: string, type?: ToastFunctionKeys) => void;
  addErrorsNotification: (errors: FieldErrors, title?: string) => void;
};

const renderErrors = (errors: FieldErrors, title: string = "Error") => {
  const keysOfErrors = Object.keys(errors);
  keysOfErrors.forEach((key) =>
    toast.error(title, { description: String(errors[key]?.message), action: { label: "ok", onClick: () => {} } })
  );
};

export const useUiStore = create<IState & IAction>((set) => ({
  selectedItem: null,
  setSelectedItem: (selectedItem) => set(() => ({ selectedItem: selectedItem })),
  cleanSelectedItem: () => set(() => ({ selectedItem: null })),
  addNotification: (title, description, type) => toast[type ?? "info"](title, { description }),
  addErrorsNotification: (title, errors) => renderErrors(title, errors),
}));
