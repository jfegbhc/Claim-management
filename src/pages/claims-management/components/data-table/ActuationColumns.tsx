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
import type { IAction } from "@/pages/claims-management/interfaces/action";
import { useUiStore } from "@/store/auth/ui.store";
// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

export const actionsColumns: ColumnDef<IAction>[] = [
  {
    id: "actions",
    cell: ({ row }) => {
      const action = row.original;
      const { setSelectedItem } = useUiStore();
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(String(action.demandActionId))}>
              Copiar id
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => setSelectedItem(action)}>Editar</DropdownMenuItem>
            <DropdownMenuItem>Eliminar</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
  {
    accessorKey: "demandActionId",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Id acción" />,
  },
  {
    accessorKey: "idMigrationDemandActions",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Id migración de acción" />,
  },
  {
    accessorKey: "demandActionDescription",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Descripción" />,
  },
  {
    accessorKey: "demandActionDate",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Fecha" />,
    cell: ({ row }) => {
      return new Date(row.original.demandActionDate).toLocaleDateString();
    },
  },
  {
    accessorKey: "isActive",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Activo" />,
    cell: ({ row }) => <Checkbox checked={row.original.isActive} />,
  },
  {
    accessorKey: "subTotalGastos",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Subtotal gastos" />,
    cell: ({ row }) => <div className="text-right">{row.getValue("subTotalGastos")}</div>,
    footer: ({ table }) => {
      const total = table.getRowModel().rows.reduce((sum, row) => sum + (row.getValue("subTotalGastos") as number), 0);

      return <div className="text-right font-bold">HNL {total.toFixed(2)}</div>;
    },
  },
  {
    accessorKey: "subTotalPagos",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Subtotal pagos" />,
    cell: ({ row }) => <div className="text-right">{row.getValue("subTotalPagos")}</div>,
    footer: ({ table }) => {
      const total = table.getRowModel().rows.reduce((sum, row) => sum + (row.getValue("subTotalPagos") as number), 0);

      return <div className="text-right font-bold">HNL {total.toFixed(2)}</div>;
    },
  },
];
