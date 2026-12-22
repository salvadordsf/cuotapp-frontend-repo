import { axiosInstance } from "@/src/lib/axios";
import type { ApiResponse } from "@/src/types/response.types";
import type {
  ICreateSpaceInvitation,
  ISpaceInvitation,
  ISpaceInvitationAcceptedSpace,
  ISpaceInvitationReceived,
  ISpaceInvitationSent,
} from "../schemas/space-invitation-schemas";

const SPACE_INVITATION_ENDPOINT = "/space-invitation";

export const sendSpaceInvitation = async (
  data: ICreateSpaceInvitation,
): Promise<ApiResponse<ISpaceInvitation>> => {
  const response = await axiosInstance.post(SPACE_INVITATION_ENDPOINT, data);

  return response.data;
};

export const getReceivedSpaceInvitations = async (): Promise<
  ApiResponse<ISpaceInvitationReceived[]>
> => {
  const response = await axiosInstance.get(
    `${SPACE_INVITATION_ENDPOINT}/received`,
  );

  return response.data;
};

export const getSentSpaceInvitations = async (): Promise<
  ApiResponse<ISpaceInvitationSent[]>
> => {
  const response = await axiosInstance.get(`${SPACE_INVITATION_ENDPOINT}/sent`);

  return response.data;
};

export const acceptSpaceInvitation = async (
  id: string,
): Promise<ApiResponse<ISpaceInvitationAcceptedSpace>> => {
  const response = await axiosInstance.patch(
    `${SPACE_INVITATION_ENDPOINT}/${id}/accept`,
  );

  return response.data;
};

export const rejectSpaceInvitation = async (id: string): Promise<void> => {
  await axiosInstance.delete(`${SPACE_INVITATION_ENDPOINT}/${id}/reject`);
};

export const cancelSpaceInvitation = async (id: string): Promise<void> => {
  await axiosInstance.delete(`${SPACE_INVITATION_ENDPOINT}/${id}/cancel`);
};
