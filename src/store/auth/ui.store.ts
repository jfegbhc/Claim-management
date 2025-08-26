import type { FieldErrors } from "react-hook-form";
import { toast } from "sonner";
import { create } from "zustand";

interface IState {
  selectedItem: Record<string, any> | null;
}

type IAction = {
  setSelectedItem: (item: IState["selectedItem"]) => void;
  cleanSelectedItem: () => void;
  addNotification: (title: string, description: string) => void;
  addErrorsNotification: (errors: FieldErrors) => void;
};

const renderErrors = (errors: FieldErrors) => {
  const keysOfErrors = Object.keys(errors);
  keysOfErrors.forEach((key) =>
    toast("Error", { description: String(errors[key]?.message), action: { label: "ok", onClick: () => {} } })
  );
};

export const useUiStore = create<IState & IAction>((set) => ({
  selectedItem: null,
  setSelectedItem: (selectedItem) => set(() => ({ selectedItem: selectedItem })),
  cleanSelectedItem: () => set(() => ({ selectedItem: null })),
  addNotification: (title, description) => toast(title, { description, action: { label: "ok", onClick: () => {} } }),
  addErrorsNotification: (errors) => renderErrors(errors),
}));
