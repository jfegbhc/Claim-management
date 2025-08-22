import { create } from "zustand";

interface IState {
  claimId: number | null
}

type IAction = {
  setClaim: (claimId: IState['claimId']) => void
  cleanClaim: ()=>void
}

export const useUiStore = create<IState & IAction>((set) => ({
  claimId: null,
  setClaim: (claimId) => set(()=>({claimId:claimId})),
  cleanClaim:()=>set(()=>({claimId:null}))
}))