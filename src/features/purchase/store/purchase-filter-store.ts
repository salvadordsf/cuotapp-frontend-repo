import { create } from "zustand";

interface IPurchaseFilterStore {
  referenceMonth: string;
  setReferenceMonth: (month: string) => void;
}

const getCurrentMonth = () => {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");

  return `${year}-${month}`;
};

export const usePurchaseFilterStore = create<IPurchaseFilterStore>((set) => ({
  referenceMonth: getCurrentMonth(),

  setReferenceMonth: (referenceMonth) => set({ referenceMonth }),
}));
