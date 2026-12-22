import { useQuery } from "@tanstack/react-query";
import {
  getReceivedSpaceInvitations,
  getSentSpaceInvitations,
} from "./space-invitation-axios";

export const spaceInvitationQueryKeys = {
  all: ["space-invitations"] as const,
  received: () => [...spaceInvitationQueryKeys.all, "received"] as const,
  sent: () => [...spaceInvitationQueryKeys.all, "sent"] as const,
};

export const useReceivedSpaceInvitations = () =>
  useQuery({
    queryKey: spaceInvitationQueryKeys.received(),
    queryFn: getReceivedSpaceInvitations,
  });

export const useSentSpaceInvitations = () =>
  useQuery({
    queryKey: spaceInvitationQueryKeys.sent(),
    queryFn: getSentSpaceInvitations,
  });
