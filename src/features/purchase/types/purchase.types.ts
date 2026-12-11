export interface IPurchase {
  id: string;
  name: string;
  description: string | null;

  // Fecha de compra o fecha de alta del gasto mensual.
  date: string;

  // Nulos para gastos mensuales.
  installments: number | null;

  // Prisma Decimal puede serializarse como string en JSON.
  totalAmount: string | number | null;
  installmentAmount: string | number | null;

  isMonthly: boolean;

  ownerId: string;
  owner: {
    id: string;
    name: string;
  };

  cardId: string;

  createdAt: string;
  updatedAt: string;
}

export type PurchaseTypeFilter = "ALL" | "INSTALLMENTS" | "MONTHLY";

export type PurchaseSortField = "date" | "name" | "amount" | "createdAt";

export type PurchaseSortOrder = "asc" | "desc";

export type PurchaseStatus = "UPCOMING" | "ACTIVE" | "FINISHED";