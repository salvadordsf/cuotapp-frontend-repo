"use client";

import { useState } from "react";
import {
  AlertCircle,
  Loader2,
  RefreshCw,
  ShieldBan,
  ShieldCheck,
  UserRound,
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

import { useBlockedUsers } from "../services/users-queries";
import { useUnblockUser } from "../services/users-mutations";

import type { IBlockedUser } from "../types/user.types";

function formatBlockedDate(date: string) {
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function BlockedUserCard({
  blockedUser,
  onUnblock,
  isUnblocking,
}: {
  blockedUser: IBlockedUser;
  onUnblock: (userId: string) => void;
  isUnblocking: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        {blockedUser.blocked.image ? (
          <img
            src={blockedUser.blocked.image}
            alt={blockedUser.blocked.name}
            className="size-10 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
            {blockedUser.blocked.name.trim().charAt(0).toUpperCase()}
          </div>
        )}

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">
            {blockedUser.blocked.name}
          </p>

          <p className="truncate text-xs text-slate-500">
            {blockedUser.blocked.email}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Bloqueado el {formatBlockedDate(blockedUser.createdAt)}
          </p>
        </div>
      </div>

      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={isUnblocking}
        onClick={() => onUnblock(blockedUser.blocked.id)}
        className="shrink-0 rounded-lg border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
      >
        {isUnblocking ? (
          <Loader2 className="mr-2 size-4 animate-spin" />
        ) : (
          <ShieldCheck className="mr-2 size-4" />
        )}
        Desbloquear
      </Button>
    </div>
  );
}

export function BlockedUsersSection() {
  const blockedUsersQuery = useBlockedUsers();
  const unblockMutation = useUnblockUser();

  const blockedUsers =
    blockedUsersQuery.data?.success === true ? blockedUsersQuery.data.data : [];

  const [unblockingUserId, setUnblockingUserId] = useState<string | null>(null);

  const handleUnblock = async (userId: string) => {
    setUnblockingUserId(userId);

    try {
      await unblockMutation.mutateAsync(userId);
      toast.success("Usuario desbloqueado correctamente.");
    } catch {
      toast.error("No pudimos desbloquear a este usuario.");
    } finally {
      setUnblockingUserId(null);
    }
  };

  if (blockedUsersQuery.isPending) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-8 text-sm text-slate-500">
        <Loader2 className="size-4 animate-spin" />
        Cargando usuarios bloqueados...
      </div>
    );
  }

  if (blockedUsersQuery.isError) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
        <AlertCircle className="mx-auto mb-3 size-6 text-red-500" />

        <p className="text-sm font-semibold text-slate-900">
          No pudimos cargar los usuarios bloqueados
        </p>

        <p className="mt-1 text-sm text-slate-500">
          Ocurrió un problema al obtener la información.
        </p>

        <Button
          variant="outline"
          size="sm"
          onClick={() => blockedUsersQuery.refetch()}
          className="mt-4 rounded-lg"
        >
          <RefreshCw className="mr-2 size-4" />
          Reintentar
        </Button>
      </div>
    );
  }

  return (
    <Card className="overflow-hidden rounded-2xl border-slate-200 bg-white shadow-sm shadow-slate-200/20">
      <CardHeader className="border-b border-slate-100">
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-base text-slate-900">
              <ShieldBan className="size-4 text-slate-500" />
              Usuarios bloqueados
            </CardTitle>

            <CardDescription className="text-slate-500">
              Administrá las personas que bloqueaste en Cuotapp.
            </CardDescription>
          </div>

          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700">
            {blockedUsers.length}
          </span>
        </div>
      </CardHeader>

      {blockedUsers.length > 0 ? (
        <CardContent className="divide-y divide-slate-100 p-0">
          {blockedUsers.map((blockedUser) => (
            <BlockedUserCard
              key={blockedUser.id}
              blockedUser={blockedUser}
              onUnblock={handleUnblock}
              isUnblocking={
                unblockMutation.isPending &&
                unblockingUserId === blockedUser.blocked.id
              }
            />
          ))}
        </CardContent>
      ) : (
        <CardContent className="flex flex-col items-center px-5 py-9 text-center">
          <div className="mb-3 flex size-11 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
            <UserRound className="size-5" />
          </div>

          <p className="text-sm font-medium text-slate-700">
            No tenés usuarios bloqueados
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Cuando bloquees a alguien, vas a poder administrarlo desde acá.
          </p>
        </CardContent>
      )}
    </Card>
  );
}
