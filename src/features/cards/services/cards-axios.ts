import { axiosInstance } from "@/src/lib/axios";
import type { ICard, ICreateCard, IUpdateCard } from "../schemas/cards-schema";
import type { ApiResponse } from "@/src/types/response.types";

const CARDS_ENDPOINT = "/card";

export const getCardsBySpace = async (
  spaceId: string,
): Promise<ApiResponse<ICard[]>> => {
  const response = await axiosInstance.get(CARDS_ENDPOINT, {
    params: { spaceId },
  });

  return response.data;
};

export const createCard = async (
  data: ICreateCard,
): Promise<ApiResponse<ICard>> => {
  const response = await axiosInstance.post(CARDS_ENDPOINT, data);
  return response.data;
};

export const updateCard = async (
  id: string,
  data: IUpdateCard,
): Promise<ApiResponse<ICard>> => {
  const response = await axiosInstance.put(`${CARDS_ENDPOINT}/${id}`, data);
  return response.data;
};

export const deleteCard = async (id: string): Promise<void> => {
  await axiosInstance.delete(`${CARDS_ENDPOINT}/${id}`);
};
