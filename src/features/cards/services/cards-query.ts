import { useQuery } from "@tanstack/react-query";
import { getCardsBySpace } from "./cards-axios";

export const cardQueryKeys = {
  all: ["cards"] as const,
  lists: () => [...cardQueryKeys.all, "list"] as const,
  listBySpace: (spaceId: string) =>
    [...cardQueryKeys.lists(), spaceId] as const,
};

export const useCardsBySpace = (spaceId: string, enabled = true) =>
  useQuery({
    queryKey: cardQueryKeys.listBySpace(spaceId),
    queryFn: () => getCardsBySpace(spaceId),
    enabled: Boolean(spaceId) && enabled,
  });
