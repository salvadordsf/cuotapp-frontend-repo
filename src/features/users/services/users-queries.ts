import { useQuery } from "@tanstack/react-query";
import { getBlockedUsers, searchUsers } from "./users-axios";

export const userQueryKeys = {
  all: ["users"] as const,
  searches: () => [...userQueryKeys.all, "search"] as const,
  search: (search: string) => [...userQueryKeys.searches(), search] as const,
  blocked: () => [...userQueryKeys.all, "blocked"] as const,
};

export const useSearchUsers = (search: string, enabled = true) =>
  useQuery({
    queryKey: userQueryKeys.search(search),
    queryFn: () => searchUsers(search),
    enabled: search.trim().length >= 2 && enabled,
  });

export const useBlockedUsers = (enabled = true) =>
  useQuery({
    queryKey: userQueryKeys.blocked(),
    queryFn: getBlockedUsers,
    enabled,
  });
