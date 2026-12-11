"use client";

import { useState } from "react";
import {
  AlertCircle,
  CreditCard,
  Layers3,
  Loader2,
  Plus,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { useCardsBySpace } from "../../services/cards-query";
import { ICard } from "../../schemas/cards-schema";
import { ISpace } from "@/src/features/spaces/schemas/spaces-schema";

import { SpaceCardItem } from "./space-card-item";
import { SpaceCardDialog } from "./spcae-card-dialog";
import { SpaceCardDeleteDialog } from "./space-card-delete-dialog";

import { PurchaseMonthSelector } from "@/src/features/purchase/components/purchase-month-selector";
import { usePurchaseFilterStore } from "@/src/features/purchase/store/purchase-filter-store";
import { calculateSpaceDebt } from "@/src/features/purchase/utils/purchase-debt";
import { formatCurrency } from "@/src/util/format-currency";

interface SpaceCardsPreviewProps {
  space: ISpace;
  isOwner: boolean;
}

export function SpaceCardsPreview({ space, isOwner }: SpaceCardsPreviewProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState<ICard | null>(null);
  const [cardToDelete, setCardToDelete] = useState<ICard | null>(null);

  const referenceMonth = usePurchaseFilterStore(
    (state) => state.referenceMonth,
  );

  const cardsQuery = useCardsBySpace(space.id);
  const cards = cardsQuery.data?.success ? cardsQuery.data.data : [];

  const spaceDebt = calculateSpaceDebt(
    cards.map((card) => ({
      purchases: card.purchases ?? [],
      closingDay: card.closingDay,
    })),
    referenceMonth,
  );

  const handleCreate = () => {
    setSelectedCard(null);
    setDialogOpen(true);
  };

  const handleEdit = (card: ICard) => {
    setSelectedCard(card);
    setDialogOpen(true);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-blue-600">
            <CreditCard className="size-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Finanzas del espacio
            </span>
          </div>

          <h2 className="text-xl font-semibold tracking-tight text-slate-950">
            Tarjetas
          </h2>

          <p className="text-sm text-slate-500">
            Administrá las tarjetas y consultá sus compras y gastos.
          </p>
        </div>

        {isOwner && cards.length > 0 ? (
          <Button
            onClick={handleCreate}
            className="w-full bg-blue-600 shadow-sm shadow-blue-600/15 hover:bg-blue-700 sm:w-auto"
          >
            <Plus className="mr-2 size-4" />
            Agregar tarjeta
          </Button>
        ) : null}
      </div>

      {cardsQuery.isPending ? (
        <div className="flex min-h-52 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-sm text-slate-500 shadow-sm">
          <Loader2 className="size-6 animate-spin text-blue-600" />
          Cargando tarjetas...
        </div>
      ) : cardsQuery.isError ? (
        <div className="flex min-h-52 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <span className="flex size-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <AlertCircle className="size-5" />
          </span>

          <div className="space-y-1">
            <p className="font-semibold text-slate-900">
              No pudimos cargar las tarjetas.
            </p>
            <p className="text-sm text-slate-500">
              Ocurrió un problema al consultar la información.
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => cardsQuery.refetch()}
            className="border-slate-200"
          >
            Reintentar
          </Button>
        </div>
      ) : (
        <div className="space-y-5">
          {cards.length > 0 ? (
            <>
              <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Layers3 className="size-5" />
                  </span>

                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">
                      Período de consulta
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500">
                      El período seleccionado se aplica a todas las tarjetas.
                    </p>
                  </div>
                </div>

                <PurchaseMonthSelector />
              </div>

              <Card className="relative overflow-hidden rounded-2xl border-slate-800 bg-slate-950 text-white shadow-md">
                <CardContent className="grid gap-6 p-5 pt-6 sm:grid-cols-3 sm:p-6 sm:pt-7">
                  <div className="space-y-2 sm:col-span-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
                      <Wallet className="size-4 text-blue-400" />
                      Deuda total del espacio
                    </div>

                    <p className="text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                      {formatCurrency(spaceDebt.total)}
                    </p>
                  </div>

                  <div className="border-t border-slate-800 pt-4">
                    <p className="text-xs font-medium text-slate-400">
                      Compras en cuotas
                    </p>
                    <p className="mt-1.5 text-lg font-semibold text-white tabular-nums">
                      {formatCurrency(spaceDebt.installments)}
                    </p>
                  </div>

                  <div className="border-t border-slate-800 pt-4">
                    <p className="text-xs font-medium text-slate-400">
                      Gastos mensuales
                    </p>
                    <p className="mt-1.5 text-lg font-semibold text-white tabular-nums">
                      {formatCurrency(spaceDebt.monthly)}
                    </p>
                  </div>

                  <div className="border-t border-slate-800 pt-4">
                    <p className="text-xs font-medium text-slate-400">
                      Gastos incluidos
                    </p>
                    <p className="mt-1.5 text-lg font-semibold text-white tabular-nums">
                      {spaceDebt.purchaseCount}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-4">
                {cards.map((card) => (
                  <SpaceCardItem
                    key={card.id}
                    card={card}
                    spaceId={space.id}
                    isOwner={isOwner}
                    onEdit={() => handleEdit(card)}
                    onDelete={() => setCardToDelete(card)}
                  />
                ))}
              </div>
            </>
          ) : (
            <Card className="rounded-2xl border-dashed border-slate-300 bg-white shadow-sm">
              <CardContent className="flex min-h-64 flex-col items-center justify-center px-5 py-10 text-center">
                <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <CreditCard className="size-7" />
                </span>

                <p className="font-semibold text-slate-900">
                  Todavía no hay tarjetas
                </p>

                <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-500">
                  Agregá una tarjeta para empezar a organizar las compras y
                  controlar los gastos de este espacio.
                </p>

                {isOwner ? (
                  <Button
                    className="mt-5 bg-blue-600 shadow-sm shadow-blue-600/15 hover:bg-blue-700"
                    onClick={handleCreate}
                  >
                    <Plus className="mr-2 size-4" />
                    Agregar tarjeta
                  </Button>
                ) : null}
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <SpaceCardDialog
        key={selectedCard?.id ?? "new-card"}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        spaceId={space.id}
        card={selectedCard}
      />

      <SpaceCardDeleteDialog
        open={Boolean(cardToDelete)}
        onOpenChange={(open) => {
          if (!open) setCardToDelete(null);
        }}
        spaceId={space.id}
        card={cardToDelete}
      />
    </section>
  );
}
