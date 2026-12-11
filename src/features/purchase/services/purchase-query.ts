import { useQuery } from "@tanstack/react-query";
import { getPurchasesByCard } from "./purchase-axios";

export const purchaseQueryKeys = {
  all: ["purchases"] as const,
  lists: () => [...purchaseQueryKeys.all, "list"] as const,
  listByCard: (cardId: string) =>
    [...purchaseQueryKeys.lists(), cardId] as const,
};

export const usePurchasesByCard = (cardId: string) => {
  return useQuery({
    queryKey: purchaseQueryKeys.listByCard(cardId),
    queryFn: () => getPurchasesByCard(cardId),
    enabled: Boolean(cardId),
  });
};
