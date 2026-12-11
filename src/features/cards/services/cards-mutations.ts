import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ICreateCard, IUpdateCard } from "../schemas/cards-schema";
import { createCard, deleteCard, updateCard } from "./cards-axios";
import { cardQueryKeys } from "./cards-query";
import { spaceQueryKeys } from "../../spaces/services/spaces-queries";

const invalidateCardQueries = async (
  queryClient: ReturnType<typeof useQueryClient>,
  spaceId: string,
) => {
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: cardQueryKeys.listBySpace(spaceId),
    }),
    queryClient.invalidateQueries({
      queryKey: spaceQueryKeys.detail(spaceId),
    }),
    queryClient.invalidateQueries({
      queryKey: spaceQueryKeys.all,
    }),
  ]);
};

export const useCreateCard = (spaceId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ICreateCard) => createCard(data),
    onSuccess: async () => {
      await invalidateCardQueries(queryClient, spaceId);
    },
  });
};

export const useUpdateCard = (spaceId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: IUpdateCard }) =>
      updateCard(id, data),
    onSuccess: async () => {
      await invalidateCardQueries(queryClient, spaceId);
    },
  });
};

export const useDeleteCard = (spaceId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteCard(id),
    onSuccess: async () => {
      await invalidateCardQueries(queryClient, spaceId);
    },
  });
};
