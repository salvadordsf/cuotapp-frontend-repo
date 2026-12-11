import { useQuery } from "@tanstack/react-query";
import type { IGetSpacesQuery } from "../schemas/spaces-schema";
import { getSpaceById, getSpaces } from "./spaces-axios";

export const spaceQueryKeys = {
  all: ["spaces"] as const,
  lists: () => [...spaceQueryKeys.all, "list"] as const,
  list: (query: IGetSpacesQuery) => [...spaceQueryKeys.lists(), query] as const,
  details: () => [...spaceQueryKeys.all, "detail"] as const,
  detail: (id: string) => [...spaceQueryKeys.details(), id] as const,
};

export const useSpaces = (query: IGetSpacesQuery = {}) =>
  useQuery({
    queryKey: spaceQueryKeys.list(query),
    queryFn: () => getSpaces(query),
  });

export const useSpaceById = (id: string, enabled = true) =>
  useQuery({
    queryKey: spaceQueryKeys.detail(id),
    queryFn: () => getSpaceById(id),
    enabled: Boolean(id) && enabled,
  });
