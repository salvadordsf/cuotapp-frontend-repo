
"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Loader2,
  Trash2,
  Users,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import type { ISpace } from "../../schemas/spaces-schema";

import { useRemoveSpaceMember } from "../../services/spaces-mutations";
import { getApiErrorMessage } from "../../utils/space-utils";

interface SpaceMembersProps {
  space: ISpace;
}

export function SpaceMembers({ space }: SpaceMembersProps) {
  const [memberToRemove, setMemberToRemove] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const removeMemberMutation = useRemoveSpaceMember(space.id);

  const handleRemoveMember = async () => {
    if (!memberToRemove) return;

    try {
      await removeMemberMutation.mutateAsync({
        userId: memberToRemove.id,
      });

      toast.success("Miembro eliminado del espacio.");
      setMemberToRemove(null);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return (
    <>
      <Card className="overflow-hidden rounded-2xl border-slate-200 bg-white shadow-sm">
        <CardHeader className="border-b border-slate-100">
          <CardTitle className="flex items-center gap-2 text-base text-slate-900">
            <Users className="size-4 text-blue-600" />
            Miembros actuales
          </CardTitle>

          <CardDescription className="text-slate-500">
            {space.members.length === 0
              ? "Todavía no hay miembros en este espacio."
              : "Podés quitar integrantes cuando lo necesites."}
          </CardDescription>
        </CardHeader>

        {space.members.length > 0 ? (
          <CardContent className="divide-y divide-slate-100 p-0">
            {space.members.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-slate-50/70 sm:px-6"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
                    {member.name.trim().charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {member.name}
                    </p>

                    {member.email && (
                      <p className="truncate text-xs text-slate-500">
                        {member.email}
                      </p>
                    )}
                  </div>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="shrink-0 text-red-600 hover:bg-red-50 hover:text-red-700"
                  disabled={removeMemberMutation.isPending}
                  onClick={() =>
                    setMemberToRemove({
                      id: member.id,
                      name: member.name,
                    })
                  }
                >
                  <Trash2 className="mr-2 size-4" />
                  Quitar
                </Button>
              </div>
            ))}
          </CardContent>
        ) : (
          <CardContent className="flex flex-col items-center px-5 py-9 text-center">
            <div className="mb-3 flex size-11 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
              <Users className="size-5" />
            </div>

            <p className="text-sm font-medium text-slate-700">
              Este espacio todavía no tiene integrantes
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Cuando agregues miembros, van a aparecer en esta sección.
            </p>
          </CardContent>
        )}
      </Card>

      <AlertDialog
        open={Boolean(memberToRemove)}
        onOpenChange={(open) => {
          if (!removeMemberMutation.isPending && !open) {
            setMemberToRemove(null);
          }
        }}
      >
        <AlertDialogContent className="rounded-2xl border-slate-200">
          <AlertDialogHeader>
            <div className="mb-1 flex size-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <AlertTriangle className="size-5" />
            </div>

            <AlertDialogTitle className="pt-2 text-slate-900">
              ¿Quitar a este miembro?
            </AlertDialogTitle>

            <AlertDialogDescription className="text-sm leading-6 text-slate-500">
              Estás por quitar a{" "}
              <strong className="font-semibold text-slate-900">
                {memberToRemove?.name}
              </strong>{" "}
              del espacio{" "}
              <strong className="text-slate-900">{space.name}</strong>. Esta
              persona dejará de tener acceso a sus tarjetas y compras
              compartidas.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel
              disabled={removeMemberMutation.isPending}
              className="border-slate-200"
            >
              Cancelar
            </AlertDialogCancel>

            <Button
              variant="destructive"
              disabled={removeMemberMutation.isPending}
              onClick={handleRemoveMember}
            >
              {removeMemberMutation.isPending ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
              ) : (
                <Trash2 className="mr-2 size-4" />
              )}
              {removeMemberMutation.isPending
                ? "Quitando..."
                : "Sí, quitar miembro"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
