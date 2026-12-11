import { z } from "zod";
import { ICard } from "../../cards/schemas/cards-schema";

export const GetSpacesQuerySchema = z
  .object({
    name: z.string().trim().optional(),
  })
  .strict();
export type IGetSpacesQuery = z.input<typeof GetSpacesQuerySchema>;

export const CreateSpaceSchema = z
  .object({
    name: z.string().trim().min(1, "El nombre es obligatorio.").max(100, "El nombre no puede superar los 100 caracteres."),
  })
  .strict();
export type ICreateSpace = z.output<typeof CreateSpaceSchema>;

export const UpdateSpaceSchema = CreateSpaceSchema;
export type IUpdateSpace = z.output<typeof UpdateSpaceSchema>;

export const SpaceMemberSchema = z
  .object({
    userId: z.string().uuid("Ingresá un UUID válido."),
  })
  .strict();
export type ISpaceMemberInput = z.output<typeof SpaceMemberSchema>;

export interface ISpaceUser {
  id: string;
  name: string;
  email?: string | null;
}

export interface ISpace {
  id: string;
  name: string;
  isPersonal: boolean;
  ownerId: string;
  owner: ISpaceUser;
  members: ISpaceUser[];
  cards: ICard[];
  createdAt?: string;
  updatedAt?: string;
}
