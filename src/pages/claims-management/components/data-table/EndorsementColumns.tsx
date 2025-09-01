"use client";

import { type ColumnDef } from "@tanstack/react-table";
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import type { IEndorsement } from "@/pages/claims-management/interfaces/claim";

export const endorsementColumns: ColumnDef<IEndorsement>[] = [
  {
    accessorKey: "demandId",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Id Demanda" />,
  },
  {
    accessorKey: "codClient",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Código de cliente" />,
  },
  {
    accessorKey: "identityNumber",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Número de identidad" />,
  },
  {
    accessorKey: "endorsementName",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Nombre" />,
  },
];
