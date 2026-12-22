import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  ICreateSpace,
  ISpaceMemberInput,
  IUpdateSpace,
} from "../schemas/spaces-schema";
import {
  createSpace,
  deleteSpace,
  leaveSpace,
  removeSpaceMember,
  updateSpace,
} from "./spaces-axios";
import { spaceQueryKeys } from "./spaces-queries";

export const useCreateSpace = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ICreateSpace) => createSpace(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: spaceQueryKeys.all });
    },
  });
};

export const useUpdateSpace = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IUpdateSpace) => updateSpace(id, data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: spaceQueryKeys.all });
      await queryClient.invalidateQueries({
        queryKey: spaceQueryKeys.detail(id),
      });
    },
  });
};

// export const useAddSpaceMember = (id: string) => {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: (data: ISpaceMemberInput) => addSpaceMember(id, data),
//     onSuccess: async () => {
//       await queryClient.invalidateQueries({ queryKey: spaceQueryKeys.all });
//       await queryClient.invalidateQueries({
//         queryKey: spaceQueryKeys.detail(id),
//       });
//     },
//   });
// };

export const useRemoveSpaceMember = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ISpaceMemberInput) => removeSpaceMember(id, data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: spaceQueryKeys.all });
      await queryClient.invalidateQueries({
        queryKey: spaceQueryKeys.detail(id),
      });
    },
  });
};

export const useDeleteSpace = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => deleteSpace(id),
    onSuccess: () => {
      queryClient.removeQueries({
        queryKey: spaceQueryKeys.detail(id),
        exact: true,
      });

      queryClient.invalidateQueries({
        queryKey: spaceQueryKeys.lists(),
        refetchType: "none",
      });
    },
  });
};

export const useLeaveSpace = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => leaveSpace(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: spaceQueryKeys.all });
      queryClient.removeQueries({
        queryKey: spaceQueryKeys.detail(id),
      });
    },
  });
};
