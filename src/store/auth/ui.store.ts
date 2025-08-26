import { create } from "zustand";

interface IState {
  selectedItem: Record<string, any> | null;
}

type IAction = {
  setSelectedItem: (item: IState["selectedItem"]) => void;
  cleanSelectedItem: () => void;
};

export const useUiStore = create<IState & IAction>((set) => ({
  selectedItem: null,
  setSelectedItem: (selectedItem) => set(() => ({ selectedItem: selectedItem })),
  cleanSelectedItem: () => set(() => ({ selectedItem: null })),
}));
