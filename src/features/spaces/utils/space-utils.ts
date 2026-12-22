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

export const getInvitationErrorMessage = (error: unknown): string => {
  if (typeof error !== "object" || error === null || !("response" in error)) {
    return "No se pudo enviar la invitación. Intentá nuevamente.";
  }

  const response = (
    error as {
      response?: {
        data?: {
          error?: {
            code?: string;
          };
        };
      };
    }
  ).response;

  switch (response?.data?.error?.code) {
    case "CONFLICT":
      return "Ya existe una invitación pendiente para este usuario.";

    case "NOT_FOUND":
      return "No encontramos el usuario o espacio solicitado.";

    case "FORBIDDEN":
      return "No tenés permisos para invitar miembros a este espacio.";

    case "UNAUTHORIZED":
      return "Tu sesión expiró. Iniciá sesión nuevamente.";

    case "BAD_REQUEST":
    case "VALIDATION_ERROR":
      return "Los datos de la invitación no son válidos.";

    case "SERVER_ERROR":
      return "Ocurrió un problema en el servidor. Intentá nuevamente.";

    default:
      return "No se pudo enviar la invitación. Intentá nuevamente.";
  }
};