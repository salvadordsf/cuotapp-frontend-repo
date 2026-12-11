"use client";

import { CreditCard, Pencil, Receipt, Trash2 } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import type { ICard } from "../../schemas/cards-schema";

import { PurchaseList } from "@/src/features/purchase/components/purchase-list/purchase-list";
import { usePurchaseFilterStore } from "@/src/features/purchase/store/purchase-filter-store";
import { calculateCardDebt } from "@/src/features/purchase/utils/purchase-debt";
import { formatCurrency } from "@/src/util/format-currency";

interface SpaceCardItemProps {
  card: ICard;
  spaceId: string;
  isOwner: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

function formatLimit(limit: ICard["limit"]) {
  if (limit === null || limit === undefined) {
    return "Sin límite definido";
  }

  return formatCurrency(limit as number);
}

function CardDetail({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 space-y-1.5">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="truncate text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}

export function SpaceCardItem({
  card,
  spaceId,
  isOwner,
  onEdit,
  onDelete,
}: SpaceCardItemProps) {
  const referenceMonth = usePurchaseFilterStore(
    (state) => state.referenceMonth,
  );

  const debt = calculateCardDebt(
    {
      purchases: card.purchases ?? [],
      closingDay: card.closingDay,
    },
    referenceMonth,
  );

  const availableLimit =
    card.limit !== null && card.limit !== undefined
      ? Number(card.limit) - debt.total
      : null;

  return (
    <Card className="overflow-hidden rounded-2xl border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 p-5 sm:p-6">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <CreditCard className="size-5" />
          </span>

          <div className="min-w-0 space-y-1">
            <CardTitle className="truncate text-base font-semibold text-slate-950 sm:text-lg">
              {card.name}
            </CardTitle>

            {card.description ? (
              <CardDescription className="line-clamp-2 text-sm text-slate-500">
                {card.description}
              </CardDescription>
            ) : (
              <CardDescription className="text-sm text-slate-500">
                Tarjeta de crédito
              </CardDescription>
            )}
          </div>
        </div>

        {isOwner ? (
          <div className="flex shrink-0 items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-9 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
              aria-label="Editar tarjeta"
              onClick={onEdit}
            >
              <Pencil className="size-4" />
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-9 text-slate-500 hover:bg-red-50 hover:text-red-600"
              aria-label="Eliminar tarjeta"
              onClick={onDelete}
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ) : null}
      </CardHeader>

      <CardContent className="space-y-5 px-5 pb-5 sm:px-6 sm:pb-6">
        <div className="grid grid-cols-2 gap-x-4 gap-y-5 rounded-xl border border-slate-100 bg-slate-50/80 p-4 sm:grid-cols-3 lg:grid-cols-5">
          <CardDetail
            label="Número de tarjeta"
            value={
              card.lastFourDigits
                ? `•••• ${card.lastFourDigits}`
                : "No especificado"
            }
          />

          <CardDetail label="Límite" value={formatLimit(card.limit)} />

          <CardDetail
            label="Cierre"
            value={
              card.closingDay ? `Día ${card.closingDay}` : "No especificado"
            }
          />

          <CardDetail
            label="Vencimiento"
            value={card.dueDay ? `Día ${card.dueDay}` : "No especificado"}
          />

          <CardDetail
            label="Referencia"
            value={card.id.slice(0, 8).toUpperCase()}
          />
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Deuda del mes seleccionado
              </p>

              <p className="mt-1.5 text-2xl font-bold tracking-tight text-slate-950 tabular-nums">
                {formatCurrency(debt.total)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5 sm:min-w-56">
              <div>
                <p className="text-xs font-medium text-slate-500">Cuotas</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                  {formatCurrency(debt.installments)}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500">Mensuales</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                  {formatCurrency(debt.monthly)}
                </p>
              </div>
            </div>
          </div>

          {availableLimit !== null && (
            <div className="mt-4 border-t border-blue-100 pt-3">
              <div className="flex flex-wrap justify-between gap-2 text-xs">
                <span className="text-slate-500">
                  Límite restante después de esta deuda
                </span>

                <span className="font-semibold text-slate-900 tabular-nums">
                  {formatCurrency(availableLimit)}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4 border-t border-slate-100 pt-5">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <Receipt className="size-4" />
            </span>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Compras y gastos
              </h3>
              <p className="text-xs text-slate-500">
                Movimientos asociados a esta tarjeta.
              </p>
            </div>
          </div>

          <PurchaseList card={card} spaceId={spaceId} />
        </div>
      </CardContent>
    </Card>
  );
}
