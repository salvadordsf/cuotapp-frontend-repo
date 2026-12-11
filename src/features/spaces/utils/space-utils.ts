import type { ISpace } from "../schemas/spaces-schema";

export const getSpaceCardsCount = (space: ISpace): number =>
  Array.isArray(space.cards) ? space.cards.length : 0;

export const sortSpaces = (spaces: ISpace[]): ISpace[] =>
  [...spaces].sort((a, b) => {
    if (a.isPersonal !== b.isPersonal) return a.isPersonal ? -1 : 1;
    return a.name.localeCompare(b.name, "es", { sensitivity: "base" });
  });

export const getSpaceRole = (
  space: ISpace,
  currentUserId: string | undefined,
): "owner" | "member" | "personal" => {
  if (space.isPersonal) return "personal";
  return space.ownerId === currentUserId ? "owner" : "member";
};

export const getApiErrorMessage = (error: unknown): string => {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error
  ) {
    const response = (error as { response?: { data?: { message?: string } } }).response;
    if (response?.data?.message) return response.data.message;
  }
  return "Ocurrió un error. Intentá nuevamente.";
};
