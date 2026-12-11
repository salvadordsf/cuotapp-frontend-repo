import { useState } from "react";
import { IPurchase, PurchaseStatus } from "../../types/purchase.types";
import { PurchaseListProps } from "./purchase-list";
import {
  getPurchaseInstallmentInfo,
  getPurchaseStatus,
} from "../../utils/purchase-installments";
import {
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Clock3,
  MoreHorizontal,
  Pencil,
  Trash2,
  UserRound,
} from "lucide-react";
import { getFormatDate } from "@/src/util/get-date-value";
import { formatCurrency } from "@/src/util/format-currency";
import { PurchaseFormDialog } from "../purchase-form-dialog";
import { PurchaseDeleteDialog } from "../purchase-delete-dialog";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface PurchaseRowProps {
  purchase: IPurchase;
  card: PurchaseListProps["card"];
  spaceId: string;
  referenceMonth: string;
}

export const PurchaseRow = ({
  purchase,
  card,
  spaceId,
  referenceMonth,
}: PurchaseRowProps) => {
  const [expanded, setExpanded] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const installmentInfo = getPurchaseInstallmentInfo(
    purchase,
    referenceMonth,
    card.closingDay,
  );

  const status = getPurchaseStatus(installmentInfo);

  const statusStyles: Record<PurchaseStatus, string> = {
    UPCOMING: "border-sky-200 bg-sky-50 text-sky-700",
    ACTIVE: "border-slate-200 bg-white text-slate-700",
    FINISHED: "border-slate-200 bg-slate-50 text-slate-400",
  };

  const statusLabels: Record<PurchaseStatus, string> = {
    UPCOMING: "Próxima",
    ACTIVE: "En pago",
    FINISHED: "Finalizada",
  };

  const installmentLabel = purchase.isMonthly
    ? "Mensual"
    : status === "FINISHED"
      ? `${purchase.installments}/${purchase.installments}`
      : installmentInfo.label;

  return (
    <>
      <div
        className={`overflow-hidden rounded-xl border transition-colors ${statusStyles[status]}`}
      >
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-3 sm:p-4 md:grid-cols-[minmax(0,2fr)_minmax(90px,1fr)_minmax(85px,0.8fr)_minmax(75px,0.7fr)_minmax(110px,1fr)_minmax(90px,1fr)_36px]">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setExpanded((previous) => !previous)}
              className="flex size-7 shrink-0 items-center justify-center rounded-lg text-current/60 transition-colors hover:bg-white/70 hover:text-current"
              aria-label={
                expanded ? "Ocultar descripción" : "Mostrar descripción"
              }
              aria-expanded={expanded}
            >
              {expanded ? (
                <ChevronDown className="size-4" />
              ) : (
                <ChevronRight className="size-4" />
              )}
            </button>

            <div className="min-w-0 space-y-1">
              <p className="truncate text-sm font-semibold text-slate-900">
                {purchase.name}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium">
                  {statusLabels[status]}
                </span>

                <span className="text-xs text-slate-500 md:hidden">
                  {installmentLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="hidden text-sm text-slate-500 md:block">
            {getFormatDate(purchase.date)}
          </div>

          <div className="hidden md:block">
            <span className="inline-flex rounded-full border border-slate-200 bg-white/80 px-2.5 py-1 text-xs font-medium text-slate-600">
              {purchase.isMonthly ? "Mensual" : "Cuotas"}
            </span>
          </div>

          <div className="hidden text-sm font-medium text-slate-700 md:block">
            {installmentLabel}
          </div>

          <div className="text-right text-sm font-semibold text-slate-900 tabular-nums md:text-left">
            {formatCurrency(installmentInfo.amount)}
          </div>

          <div className="hidden truncate text-sm text-slate-500 md:block">
            {purchase.owner.name}
          </div>

          <div className="flex justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8 text-slate-500 hover:bg-white/80 hover:text-slate-900"
                  aria-label="Opciones de compra"
                >
                  <MoreHorizontal className="size-4" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="rounded-xl">
                <DropdownMenuItem onClick={() => setEditOpen(true)}>
                  <Pencil className="mr-2 size-4" />
                  Editar
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => setDeleteOpen(true)}
                  className="text-red-600 focus:bg-red-50 focus:text-red-700"
                >
                  <Trash2 className="mr-2 size-4" />
                  Eliminar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="col-span-2 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-current/10 pt-2 text-xs text-slate-500 md:hidden">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-3.5" />
              {getFormatDate(purchase.date)}
            </span>

            <span className="flex items-center gap-1.5">
              <UserRound className="size-3.5" />
              {purchase.owner.name}
            </span>

            <span className="font-medium text-slate-600">
              {purchase.isMonthly ? "Gasto mensual" : "Compra en cuotas"}
            </span>
          </div>
        </div>

        {expanded && (
          <div className="border-t border-current/10 bg-white/60 px-4 py-3 sm:px-5">
            {purchase.description ? (
              <p className="text-sm leading-relaxed text-slate-600">
                {purchase.description}
              </p>
            ) : (
              <p className="text-sm italic text-slate-400">Sin descripción.</p>
            )}

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-3.5" />
                Fecha: {getFormatDate(purchase.date)}
              </span>

              <span className="flex items-center gap-1.5">
                <UserRound className="size-3.5" />
                Creador: {purchase.owner.name}
              </span>

              {!purchase.isMonthly && (
                <span className="flex items-center gap-1.5">
                  <Clock3 className="size-3.5" />
                  {status === "UPCOMING"
                    ? `Comienza en ${installmentInfo.paymentMonth}`
                    : status === "FINISHED"
                      ? "Todas las cuotas fueron abonadas"
                      : `Cuota ${installmentInfo.label}`}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <PurchaseFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        spaceId={spaceId}
        cardId={card.id}
        purchase={purchase}
      />

      <PurchaseDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        purchase={purchase}
        spaceId={spaceId}
      />
    </>
  );
};
