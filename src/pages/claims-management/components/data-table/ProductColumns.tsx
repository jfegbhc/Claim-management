"use client";

import { type ColumnDef } from "@tanstack/react-table";
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import type { IProductJson } from "@/pages/claims-management/interfaces/claim";

export const productColumns: ColumnDef<IProductJson>[] = [
  {
    accessorKey: "productNumber",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Número de producto" />,
  },
  {
    accessorKey: "currency",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Moneda" />,
  },
  {
    accessorKey: "balance",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Balance" />,
  },
  {
    accessorKey: "description",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Descripción" />,
  },
];
