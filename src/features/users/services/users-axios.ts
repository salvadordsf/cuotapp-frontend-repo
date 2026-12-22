import { axiosInstance } from "@/src/lib/axios";
import type { ApiResponse } from "@/src/types/response.types";
import type {
  IBlockedUser,
  IUserBlock,
  IUserSearchResult,
} from "../types/user.types";

const USERS_ENDPOINT = "/user";

export const searchUsers = async (
  search: string,
): Promise<ApiResponse<IUserSearchResult[]>> => {
  const response = await axiosInstance.get(USERS_ENDPOINT, {
    params: { search },
  });

  return response.data;
};

export const getBlockedUsers = async (): Promise<
  ApiResponse<IBlockedUser[]>
> => {
  const response = await axiosInstance.get(`${USERS_ENDPOINT}/blocked`);

  return response.data;
};

export const blockUser = async (
  userId: string,
): Promise<ApiResponse<IUserBlock>> => {
  const response = await axiosInstance.post(
    `${USERS_ENDPOINT}/${userId}/block`,
  );

  return response.data;
};

export const unblockUser = async (userId: string): Promise<void> => {
  await axiosInstance.delete(`${USERS_ENDPOINT}/${userId}/block`);
};
