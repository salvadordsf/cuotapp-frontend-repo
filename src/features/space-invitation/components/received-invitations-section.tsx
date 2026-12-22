"use client";

import {
  AlertCircle,
  Check,
  Clock3,
  Inbox,
  Loader2,
  RefreshCw,
  ShieldBan,
  X,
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

import { useReceivedSpaceInvitations } from "../services/space-invitation-queries";
import {
  useAcceptSpaceInvitation,
  useRejectSpaceInvitation,
} from "../services/space-invitation-mutations";

import { useBlockUser } from "@/src/features/users/services/users-mutations";

import type { ISpaceInvitationReceived } from "../schemas/space-invitation-schemas";

function formatExpirationDate(date: string) {
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function ReceivedInvitationCard({
  invitation,
  onAccept,
  onReject,
  onBlock,
  isAccepting,
  isRejecting,
  isBlocking,
}: {
  invitation: ISpaceInvitationReceived;
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
  onBlock: (id: string) => void;
  isAccepting: boolean;
  isRejecting: boolean;
  isBlocking: boolean;
}) {
  const isProcessing = isAccepting || isRejecting || isBlocking;

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Inbox className="size-5" />
        </div>

        <div className="min-w-0 space-y-1">
          <h3 className="truncate text-sm font-semibold text-slate-900">
            {invitation.space.name}
          </h3>

          <p className="text-sm text-slate-500">
            Invitación de{" "}
            <span className="font-medium text-slate-700">
              {invitation.inviter.name}
            </span>
          </p>

          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Clock3 className="size-3.5" />
            Vence el {formatExpirationDate(invitation.expiresAt)}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 sm:justify-end">
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={isProcessing}
          onClick={() => onBlock(invitation.id)}
          className="rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600"
        >
          {isBlocking ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <ShieldBan className="mr-1.5 size-4" />
          )}
          Bloquear
        </Button>

        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isProcessing}
          onClick={() => onReject(invitation.id)}
          className="rounded-lg border-slate-200 text-slate-600 hover:bg-slate-50"
        >
          {isRejecting ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <X className="mr-1.5 size-4" />
          )}
          Rechazar
        </Button>

        <Button
          type="button"
          size="sm"
          disabled={isProcessing}
          onClick={() => onAccept(invitation.id)}
          className="rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          {isAccepting ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Check className="mr-1.5 size-4" />
          )}
          Aceptar
        </Button>
      </div>
    </div>
  );
}

export function ReceivedInvitationsSection() {
  const invitationsQuery = useReceivedSpaceInvitations();

  const acceptMutation = useAcceptSpaceInvitation();
  const rejectMutation = useRejectSpaceInvitation();
  const blockMutation = useBlockUser();

  const invitations =
    invitationsQuery.data?.success === true ? invitationsQuery.data.data : [];

  const handleAccept = async (id: string) => {
    try {
      await acceptMutation.mutateAsync(id);
      toast.success("Te uniste al espacio correctamente.");
    } catch {
      toast.error(
        "No pudimos aceptar la invitación. Puede que haya expirado o ya no esté disponible.",
      );
    }
  };

  const handleReject = async (id: string) => {
    try {
      await rejectMutation.mutateAsync(id);
      toast.success("Invitación rechazada.");
    } catch {
      toast.error("No pudimos rechazar la invitación.");
    }
  };

  const handleBlock = async (invitationId: string) => {
    const invitation = invitations.find((item) => item.id === invitationId);

    if (!invitation) return;

    try {
      await blockMutation.mutateAsync(invitation.inviterId);
    } catch {
      toast.error("No pudimos bloquear a este usuario.");
      return;
    }

    try {
      await rejectMutation.mutateAsync(invitationId);
      toast.success("Usuario bloqueado e invitación eliminada.");
    } catch {
      toast.warning(
        "Usuario bloqueado, pero no pudimos eliminar la invitación pendiente.",
      );
    }
  };

  if (invitationsQuery.isPending) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-8 text-sm text-slate-500">
        <Loader2 className="size-4 animate-spin" />
        Cargando invitaciones...
      </div>
    );
  }

  if (invitationsQuery.isError) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
        <AlertCircle className="mx-auto mb-3 size-6 text-red-500" />

        <p className="text-sm font-semibold text-slate-900">
          No pudimos cargar tus invitaciones
        </p>

        <Button
          variant="outline"
          size="sm"
          onClick={() => invitationsQuery.refetch()}
          className="mt-4 rounded-lg"
        >
          <RefreshCw className="mr-2 size-4" />
          Reintentar
        </Button>
      </div>
    );
  }

  if (invitations.length === 0) return null;

  return (
    <Card className="rounded-2xl border-slate-200 bg-white shadow-sm shadow-slate-200/20">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-1">
            <CardTitle className="text-base text-slate-900">
              Invitaciones pendientes
            </CardTitle>

            <CardDescription className="text-slate-500">
              Te invitaron a formar parte de estos espacios.
            </CardDescription>
          </div>

          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
            {invitations.length}
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {invitations.map((invitation) => (
          <ReceivedInvitationCard
            key={invitation.id}
            invitation={invitation}
            onAccept={handleAccept}
            onReject={handleReject}
            onBlock={handleBlock}
            isAccepting={
              acceptMutation.isPending &&
              acceptMutation.variables === invitation.id
            }
            isRejecting={
              rejectMutation.isPending &&
              rejectMutation.variables === invitation.id
            }
            isBlocking={
              blockMutation.isPending &&
              blockMutation.variables === invitation.inviterId
            }
          />
        ))}
      </CardContent>
    </Card>
  );
}
