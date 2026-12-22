import { UuidSchema } from "@/src/schemas/uuid-schema";
import { z } from "zod";

export const CreateSpaceInvitationSchema = z
  .object({
    spaceId: UuidSchema,
    inviteeId: UuidSchema,
  })
  .strict();

export type ICreateSpaceInvitation = z.output<
  typeof CreateSpaceInvitationSchema
>;

export interface ISpaceInvitationUser {
  id: string;
  name: string;
  image: string | null;
}

export interface ISpaceInvitationSpace {
  id: string;
  name: string;
}

export interface ISpaceInvitation {
  id: string;
  spaceId: string;
  inviterId: string;
  inviteeId: string;
  createdAt: string;
  expiresAt: string;
}

export interface ISpaceInvitationReceived extends ISpaceInvitation {
  space: ISpaceInvitationSpace;
  inviter: ISpaceInvitationUser;
}

export interface ISpaceInvitationSent extends ISpaceInvitation {
  space: ISpaceInvitationSpace;
  invitee: ISpaceInvitationUser;
}

export interface ISpaceInvitationAcceptedSpace {
  id: string;
  name: string;
  isPersonal: boolean;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}
