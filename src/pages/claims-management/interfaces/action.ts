export interface IAction {
  demandActionId: number;
  idMigrationDemandActions: string;
  demandActionDescription: string;
  demandActionDate: string;
  demandId: number;
  isActive: boolean;
  subTotalGastos: number;
  subTotalPagos: number;
  totalGastos: number;
  movementsDetails?: movement[];
}

interface movement {
  movementDetailId: number;
  movementDetailDescription: string;
  movementDetailAmount: number;
  currency: string;
  movementDate: string;
  isActive: boolean;
  movementType: string;
  demandActionId: number;
}
