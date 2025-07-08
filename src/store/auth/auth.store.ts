import { create } from "zustand";

type Authentication = "not-authenticated" | "checking" | "authenticated";

type State = {
  authentication: Authentication;
  uid: number | null;
  email: string | null;
  displayName: string | null;
  errorMessage: string | null;
};

const initialState: State = {
  authentication: "not-authenticated",
  uid: null,
  email: null,
  displayName: null,
  errorMessage: null,
}

type Action = {
  authenticate: (credentials: object) => void;
  deauthenticate: () => void;
};


export const useAuthStore = create< State & Action >((set) => ({
  ...initialState,

  authenticate: (credentials) => set(() =>({...credentials,authentication:'authenticated'})),
  deauthenticate: () => set(initialState),
  
}));
