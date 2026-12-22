import { axiosInstance } from "@/src/lib/axios";
import type {
  ICreateSpace,
  IGetSpacesQuery,
  ISpace,
  ISpaceMemberInput,
  IUpdateSpace,
} from "../schemas/spaces-schema";
import { ApiResponse } from "@/src/types/response.types";

const SPACES_ENDPOINT = "/space";

export const getSpaces = async (
  query: IGetSpacesQuery = {},
): Promise<ApiResponse<ISpace[]>> => {
  const params: IGetSpacesQuery = {
    ...(query.name?.trim() ? { name: query.name.trim() } : {}),
  };
  const response = await axiosInstance.get(SPACES_ENDPOINT, { params });
  return response.data;
};

export const getSpaceById = async (
  id: string,
): Promise<ApiResponse<ISpace>> => {
  const response = await axiosInstance.get(`${SPACES_ENDPOINT}/${id}`);
  return response.data;
};

export const createSpace = async (
  data: ICreateSpace,
): Promise<ApiResponse<ISpace>> => {
  const response = await axiosInstance.post(SPACES_ENDPOINT, data);
  return response.data;
};

export const updateSpace = async (
  id: string,
  data: IUpdateSpace,
): Promise<ApiResponse<ISpace>> => {
  const response = await axiosInstance.put(`${SPACES_ENDPOINT}/${id}`, data);
  return response.data;
};

// export const addSpaceMember = async (
//   id: string,
//   data: ISpaceMemberInput,
// ): Promise<ApiResponse<ISpace>> => {
//   const response = await axiosInstance.post(
//     `${SPACES_ENDPOINT}/${id}/members`,
//     data,
//   );
//   return response.data;
// };

export const removeSpaceMember = async (
  id: string,
  data: ISpaceMemberInput,
): Promise<ApiResponse<ISpace>> => {
  const response = await axiosInstance.delete(
    `${SPACES_ENDPOINT}/${id}/members`,
    {
      data,
    },
  );
  return response.data;
};

export const deleteSpace = async (id: string): Promise<ApiResponse<ISpace>> => {
  const response = await axiosInstance.delete(`${SPACES_ENDPOINT}/${id}`);
  return response.data;
};

export const leaveSpace = async (id: string): Promise<void> => {
  await axiosInstance.delete(`${SPACES_ENDPOINT}/${id}/leave`);
};
