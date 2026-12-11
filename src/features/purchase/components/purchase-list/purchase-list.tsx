"use client";

import { useState } from "react";

import { Plus, Receipt } from "lucide-react";

import type { IPurchase } from "@/src/features/purchase/types/purchase.types";

import { usePurchaseFilterStore } from "@/src/features/purchase/store/purchase-filter-store";
import { getPurchaseInstallmentInfo } from "@/src/features/purchase/utils/purchase-installments";

import { PurchaseFormDialog } from "../purchase-form-dialog";
import type { ICard } from "../../../cards/schemas/cards-schema";
import { PurchaseRow } from "./purchase-row";

export interface PurchaseListProps {
  card: Pick<ICard, "id" | "closingDay" | "purchases">;
  spaceId: string;
}

export const PurchaseList = ({ card, spaceId }: PurchaseListProps) => {
  const referenceMonth = usePurchaseFilterStore(
    (state) => state.referenceMonth,
  );

  const [createOpen, setCreateOpen] = useState(false);

  const visiblePurchases = (card.purchases ?? [])
    .map((purchase: IPurchase) => ({
      purchase,
      info: getPurchaseInstallmentInfo(
        purchase,
        referenceMonth,
        card.closingDay,
      ),
    }))
    .sort(
      (
        a: {
          purchase: IPurchase;
        },
        b: {
          purchase: IPurchase;
        },
      ) => {
        return (
          new Date(b.purchase.date).getTime() -
          new Date(a.purchase.date).getTime()
        );
      },
    );

  return (
    <section className="space-y-4">
      {visiblePurchases.length > 0 ? (
        <>
          <div className="hidden grid-cols-[minmax(0,2fr)_minmax(90px,1fr)_minmax(85px,0.8fr)_minmax(75px,0.7fr)_minmax(110px,1fr)_minmax(90px,1fr)_36px] gap-3 px-4 text-xs font-semibold uppercase tracking-wide text-slate-400 md:grid">
            <span>Compra</span>
            <span>Fecha</span>
            <span>Tipo</span>
            <span>Cuotas</span>
            <span>Importe</span>
            <span>Creador</span>
            <span />
          </div>

          <div className="space-y-2">
            {visiblePurchases.map(({ purchase }: { purchase: IPurchase }) => (
              <PurchaseRow
                key={purchase.id}
                purchase={purchase}
                card={card}
                spaceId={spaceId}
                referenceMonth={referenceMonth}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center">
          <span className="mb-3 flex size-10 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm">
            <Receipt className="size-5" />
          </span>

          <p className="text-sm font-medium text-slate-700">
            Todavía no hay compras ni gastos
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Los movimientos de esta tarjeta aparecerán acá.
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-x-4 gap-y-2 px-1 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-sky-300" />
          Próxima
        </span>

        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm border border-slate-300 bg-white" />
          En pago
        </span>

        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-slate-300" />
          Finalizada
        </span>
      </div>

      <button
        type="button"
        onClick={() => setCreateOpen(true)}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-blue-200 bg-blue-50/40 px-3 py-3 text-sm font-medium text-blue-700 transition-colors hover:border-blue-400 hover:bg-blue-50"
      >
        <Plus className="size-4" />
        Agregar compra o gasto
      </button>

      <PurchaseFormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        spaceId={spaceId}
        cardId={card.id}
      />
    </section>
  );
};
