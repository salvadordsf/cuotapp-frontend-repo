import { axiosInstance } from "@/src/lib/axios";
import type { IPurchase } from "@/src/features/purchase/types/purchase.types";
import type {
  ICreatePurchase,
  IUpdatePurchase,
} from "@/src/features/purchase/schemas/purchase-schema";
import { ApiResponse } from "@/src/types/response.types";

const PURCHASES_ENDPOINT = "/purchase";

export const getPurchasesByCard = async (
  cardId: string,
): Promise<ApiResponse<IPurchase[]>> => {
  const response = await axiosInstance.get<ApiResponse<IPurchase[]>>(
    PURCHASES_ENDPOINT,
    {
      params: { cardId },
    },
  );

  return response.data;
};

export const createPurchase = async (
  data: ICreatePurchase,
): Promise<ApiResponse<IPurchase>> => {
  const response = await axiosInstance.post<ApiResponse<IPurchase>>(
    PURCHASES_ENDPOINT,
    data,
  );

  return response.data;
};

export const updatePurchase = async (
  id: string,
  data: IUpdatePurchase,
): Promise<ApiResponse<IPurchase>> => {
  const response = await axiosInstance.put<ApiResponse<IPurchase>>(
    `${PURCHASES_ENDPOINT}/${id}`,
    data,
  );

  return response.data;
};

export const deletePurchase = async (
  id: string,
): Promise<ApiResponse<IPurchase>> => {
  const response = await axiosInstance.delete<ApiResponse<IPurchase>>(
    `${PURCHASES_ENDPOINT}/${id}`,
  );

  return response.data;
};
