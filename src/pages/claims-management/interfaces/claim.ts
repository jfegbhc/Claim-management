import type { IAction } from "@/pages/claims-management/interfaces/action";

export interface IClaim {
  demandId: number;
  demandTypeId: number;
  demandTypeDescription: string;
  demandFile: string;
  demandAmount: number;
  currency: string;
  codeCore: number;
  clientName: string;
  lawyerId: number;
  lawyerFullName: string;
  demandStatusId: number;
  demandStatusDescription: string;
  courtId: number;
  courtName: string;
  demandPresentationDate: string;
  demandRecoveredValue: number;
  isActive: boolean;
  dateCreated: string;
  dateUpdated: string;
  warrantyId: string;
  warrantyDescription: string;
  branchId: number;
  branchName: string;
  demandActions?: IAction[];
  productJson?: IProductJson[];
  endorsements?: IEndorsement[];
}

export interface IProductJson {
  productNumber: string;
  currency: string;
  balance: number;
  description: string;
  statusId: number;
  productTypeId: number;
}

export interface IEndorsement {
  demandId: number;
  codClient?: number;
  endorsementName?: string;
  identityNumber?: string;
}
