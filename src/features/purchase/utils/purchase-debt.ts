import type { IPurchase } from "@/src/features/purchase/types/purchase.types";

import { getPurchaseInstallmentInfo } from "./purchase-installments";

export interface IPurchaseDebtSummary {
  total: number;
  installments: number;
  monthly: number;
  purchaseCount: number;
  monthlyCount: number;
  installmentCount: number;
}

interface ICardDebtInput {
  purchases: IPurchase[];
  closingDay: number | null;
}

export const calculateCardDebt = (
  { purchases, closingDay }: ICardDebtInput,
  referenceMonth: string,
): IPurchaseDebtSummary => {
  const summary: IPurchaseDebtSummary = {
    total: 0,
    installments: 0,
    monthly: 0,
    purchaseCount: 0,
    monthlyCount: 0,
    installmentCount: 0,
  };

  for (const purchase of purchases) {
    const info = getPurchaseInstallmentInfo(
      purchase,
      referenceMonth,
      closingDay,
    );

    if (!info.isIncluded) continue;

    const amount = Number(purchase.installmentAmount ?? 0);

    summary.total += amount;
    summary.purchaseCount++;

    if (purchase.isMonthly) {
      summary.monthly += amount;
      summary.monthlyCount++;
    } else {
      summary.installments += amount;
      summary.installmentCount++;
    }
  }

  summary.total = Number(summary.total.toFixed(2));
  summary.installments = Number(summary.installments.toFixed(2));
  summary.monthly = Number(summary.monthly.toFixed(2));

  return summary;
};

export const calculateSpaceDebt = (
  cards: ICardDebtInput[],
  referenceMonth: string,
): IPurchaseDebtSummary => {
  return cards.reduce<IPurchaseDebtSummary>(
    (total, card) => {
      const cardDebt = calculateCardDebt(card, referenceMonth);

      total.total += cardDebt.total;
      total.installments += cardDebt.installments;
      total.monthly += cardDebt.monthly;
      total.purchaseCount += cardDebt.purchaseCount;
      total.monthlyCount += cardDebt.monthlyCount;
      total.installmentCount += cardDebt.installmentCount;

      return total;
    },
    {
      total: 0,
      installments: 0,
      monthly: 0,
      purchaseCount: 0,
      monthlyCount: 0,
      installmentCount: 0,
    },
  );
};
