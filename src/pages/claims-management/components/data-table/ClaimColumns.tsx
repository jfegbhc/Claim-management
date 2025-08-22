"use client";

import { type ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header";
import { Checkbox } from "@/components/ui/checkbox";
import { useUiStore } from "@/store/auth/ui.store";
import type { IClaim } from "@/pages/claims-management/interfaces/claim";
// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

export const columns: ColumnDef<IClaim>[] = [
  
  {
    id: "actions",
    cell: ({ row }) => {
      const claim = row.original;
      const setClaim = useUiStore((state) => state.setClaim);

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(String(claim.demandId))}>
              Copiar id
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Detalle</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setClaim(claim.demandId)}>Ver acciones</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
  {
    accessorKey: "demandId",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Id Demanda" />,
  },
  {
    accessorKey: "demandTypeId",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Id tipo de demanda" />,
  },
  {
    accessorKey: "demandTypeDescription",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Tipo de demanda" />,
  },
  {
    accessorKey: "demandFile",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Documento de demanda" />,
  },
  {
    accessorKey: "demandAmount",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Monto" />,
  },
  {
    accessorKey: "currency",
    header: ({ column }) => <DataTableColumnHeader column={column} title="moneda" />,
  },
  {
    accessorKey: "codeCore",
    header: ({ column }) => <DataTableColumnHeader column={column} title="código core" />,
  },
  {
    accessorKey: "clientName",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Nombre del cliente" />,
  },
  {
    accessorKey: "lawyerId",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Id abogado" />,
  },
  {
    accessorKey: "lawyerFullName",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Abogado" />,
  },
  {
    accessorKey: "demandStatusId",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Id estado de la demanda" />,
  },
  {
    accessorKey: "demandStatusDescription",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
  },
  {
    accessorKey: "courtId",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Id tribunal" />,
  },
  {
    accessorKey: "courtName",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Tribunal" />,
  },
  {
    accessorKey: "demandPresentationDate",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Fecha de presentación" />,
  },
  {
    accessorKey: "demandRecoveredValue",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Recuperado" />,
  },
  {
    accessorKey: "isActive",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Activo" />,
    cell: ({ row }) => <Checkbox checked={row.original.isActive} />,
  },
  {
    accessorKey: "dateCreated",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Fecha de creación" />,
  },
  {
    accessorKey: "dateUpdated",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Fecha de actualización" />,
  },
  {
    accessorKey: "warrantyId",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Id garantía" />,
  },
  {
    accessorKey: "warrantyDescription",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Garantía" />,
  },
  {
    accessorKey: "branchId",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Id sucursal" />,
  },
  {
    accessorKey: "branchName",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Sucursal" />,
  },
];
