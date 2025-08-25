export interface SVG {
  size?: number | undefined;
  color?: string;
  className?: string;
}

//Fetch
export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
export type HttpParams = Record<string, string | number | boolean>;
export type ApiResponse<T> = {
  validationErrors: Record<string, string[]>;
  errors: string[];
  data: T;
  message: string | string[];
  metadata: MetadataType;
};

export type MetadataType = {
  currentPage: number;
  size: number;
  lastPage: number;
  totalRows: number;
  page?: number;
  totalCount?: number;
  rowId?: number;
};
