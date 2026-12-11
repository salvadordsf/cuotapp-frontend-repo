import type {
  IPurchase,
  PurchaseStatus,
} from "@/src/features/purchase/types/purchase.types";

interface IInstallmentInfo {
  isIncluded: boolean;
  label: string;
  installmentNumber: number | null;
  paymentMonth: string | null;
  amount: number;
}

const getMonthIndex = (year: number, month: number) => {
  return year * 12 + month;
};

const formatMonth = (year: number, month: number) => {
  const normalizedYear = year + Math.floor(month / 12);
  const normalizedMonth = ((month % 12) + 12) % 12;

  return `${normalizedYear}-${String(normalizedMonth + 1).padStart(2, "0")}`;
};

const getFirstPaymentMonth = (
  purchaseDate: string,
  closingDay: number | null,
): string | null => {
  // Extraemos YYYY-MM-DD aunque la fecha venga en formato ISO completo.
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(purchaseDate);

  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  // Validamos que sea una fecha real.
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  const effectiveClosingDay = closingDay ?? 31;

  const closingMonth = day <= effectiveClosingDay ? month - 1 : month;

  return formatMonth(year, closingMonth + 1);
};

export const getPurchaseInstallmentInfo = (
  purchase: IPurchase,
  referenceMonth: string,
  closingDay: number | null,
): IInstallmentInfo => {
  const amount = Number(purchase.installmentAmount ?? 0);

  const firstPaymentMonth = getFirstPaymentMonth(purchase.date, closingDay);

  if (!firstPaymentMonth || !Number.isFinite(amount)) {
    return {
      isIncluded: false,
      label: "Fecha o importe inválido",
      installmentNumber: null,
      paymentMonth: null,
      amount: 0,
    };
  }

  const referenceMatch = /^(\d{4})-(\d{2})$/.exec(referenceMonth);

  if (!referenceMatch) {
    return {
      isIncluded: false,
      label: "Mes de referencia inválido",
      installmentNumber: null,
      paymentMonth: null,
      amount,
    };
  }

  const referenceYear = Number(referenceMatch[1]);
  const referenceMonthNumber = Number(referenceMatch[2]);

  if (referenceMonthNumber < 1 || referenceMonthNumber > 12) {
    return {
      isIncluded: false,
      label: "Mes de referencia inválido",
      installmentNumber: null,
      paymentMonth: null,
      amount,
    };
  }

  const [firstYear, firstMonth] = firstPaymentMonth.split("-").map(Number);

  const firstIndex = getMonthIndex(firstYear, firstMonth - 1);
  const referenceIndex = getMonthIndex(referenceYear, referenceMonthNumber - 1);

  const difference = referenceIndex - firstIndex;

  if (difference < 0) {
    return {
      isIncluded: false,
      label: "Aún no corresponde",
      installmentNumber: null,
      paymentMonth: firstPaymentMonth,
      amount,
    };
  }

  if (purchase.isMonthly) {
    return {
      isIncluded: true,
      label: "Mensual",
      installmentNumber: null,
      paymentMonth: referenceMonth,
      amount,
    };
  }

  const totalInstallments = purchase.installments ?? 0;

  if (difference >= totalInstallments || totalInstallments < 1) {
    return {
      isIncluded: false,
      label: "Finalizada",
      installmentNumber: null,
      paymentMonth: null,
      amount,
    };
  }

  const installmentNumber = difference + 1;

  return {
    isIncluded: true,
    label: `${installmentNumber}/${totalInstallments}`,
    installmentNumber,
    paymentMonth: referenceMonth,
    amount,
  };
};

export const getPurchaseStatus = (
  info: ReturnType<typeof getPurchaseInstallmentInfo>,
): PurchaseStatus => {
  if (info.isIncluded) return "ACTIVE";

  if (info.label === "Finalizada") return "FINISHED";

  return "UPCOMING";
};
