import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ICreateSpaceInvitation } from "../schemas/space-invitation-schemas";
import {
  acceptSpaceInvitation,
  cancelSpaceInvitation,
  rejectSpaceInvitation,
  sendSpaceInvitation,
} from "./space-invitation-axios";
import { spaceInvitationQueryKeys } from "./space-invitation-queries";
import { spaceQueryKeys } from "../../spaces/services/spaces-queries";

export const useSendSpaceInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ICreateSpaceInvitation) => sendSpaceInvitation(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: spaceInvitationQueryKeys.sent(),
      });
    },
  });
};

export const useAcceptSpaceInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => acceptSpaceInvitation(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: spaceInvitationQueryKeys.received(),
        }),
        queryClient.invalidateQueries({
          queryKey: spaceQueryKeys.all,
        }),
      ]);
    },
  });
};

export const useRejectSpaceInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => rejectSpaceInvitation(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: spaceInvitationQueryKeys.received(),
      });
    },
  });
};

export const useCancelSpaceInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => cancelSpaceInvitation(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: spaceInvitationQueryKeys.sent(),
      });
    },
  });
};
