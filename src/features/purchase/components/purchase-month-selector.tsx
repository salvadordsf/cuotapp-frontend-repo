"use client";

import { CalendarDays } from "lucide-react";

import { usePurchaseFilterStore } from "@/src/features/purchase/store/purchase-filter-store";

export const PurchaseMonthSelector = () => {
  const referenceMonth = usePurchaseFilterStore(
    (state) => state.referenceMonth,
  );

  const setReferenceMonth = usePurchaseFilterStore(
    (state) => state.setReferenceMonth,
  );

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <label
        htmlFor="purchase-reference-month"
        className="flex items-center gap-2 text-sm font-medium text-slate-600"
      >
        <CalendarDays className="size-4 text-blue-600" />
        Mes de referencia
      </label>

      <input
        id="purchase-reference-month"
        type="month"
        value={referenceMonth}
        onChange={(event) => setReferenceMonth(event.target.value)}
        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition-colors hover:border-slate-300 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/20 sm:w-auto"
      />
    </div>
  );
};
