import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  createPurchase,
  updatePurchase,
  deletePurchase,
} from "./purchase-axios";

import type {
  ICreatePurchase,
  IUpdatePurchase,
} from "@/src/features/purchase/schemas/purchase-schema";

import { purchaseQueryKeys } from "./purchase-query";
import { cardQueryKeys } from "../../cards/services/cards-query";
import { spaceQueryKeys } from "../../spaces/services/spaces-queries";


interface ICreatePurchaseVariables {
  data: ICreatePurchase;
  spaceId: string;
}

interface IUpdatePurchaseVariables {
  id: string;
  data: IUpdatePurchase;
  spaceId: string;
}

interface IDeletePurchaseVariables {
  id: string;
  spaceId: string;
}

const invalidatePurchaseQueries = async (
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
    queryClient.invalidateQueries({
      queryKey: purchaseQueryKeys.all,
    }),
  ]);
};

export const useCreatePurchase = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ data }: ICreatePurchaseVariables) => createPurchase(data),

    onSuccess: async (_, variables) => {
      await invalidatePurchaseQueries(queryClient, variables.spaceId);
    },
  });
};

export const useUpdatePurchase = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: IUpdatePurchaseVariables) =>
      updatePurchase(id, data),

    onSuccess: async (_, variables) => {
      await invalidatePurchaseQueries(queryClient, variables.spaceId);
    },
  });
};

export const useDeletePurchase = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: IDeletePurchaseVariables) => deletePurchase(id),

    onSuccess: async (_, variables) => {
      await invalidatePurchaseQueries(queryClient, variables.spaceId);
    },
  });
};
