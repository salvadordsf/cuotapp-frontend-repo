"use client";

import { AlertCircle, Clock3, Loader2, Mail, RefreshCw, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useSentSpaceInvitations } from "../services/space-invitation-queries";
import { useCancelSpaceInvitation } from "../services/space-invitation-mutations";

import type { ISpaceInvitationSent } from "../schemas/space-invitation-schemas";

interface SentInvitationsSectionProps {
  spaceId: string;
}

function formatExpirationDate(date: string) {
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function SentInvitationCard({
  invitation,
  onCancel,
  isCancelling,
}: {
  invitation: ISpaceInvitationSent;
  onCancel: (id: string) => void;
  isCancelling: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Mail className="size-5" />
        </div>

        <div className="min-w-0 space-y-1">
          <h3 className="truncate text-sm font-semibold text-slate-900">
            {invitation.invitee.name}
          </h3>

          <p className="truncate text-sm text-slate-500">
            {invitation.invitee.image
              ? "Usuario invitado"
              : "Invitación enviada"}
          </p>

          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Clock3 className="size-3.5" />
            Vence el {formatExpirationDate(invitation.expiresAt)}
          </div>
        </div>
      </div>

      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={isCancelling}
        onClick={() => onCancel(invitation.id)}
        className="rounded-lg border-slate-200 text-slate-600 hover:bg-red-50 hover:text-red-600"
      >
        {isCancelling ? (
          <Loader2 className="mr-1.5 size-4 animate-spin" />
        ) : (
          <X className="mr-1.5 size-4" />
        )}
        Cancelar invitación
      </Button>
    </div>
  );
}

export function SentInvitationsSection({
  spaceId,
}: SentInvitationsSectionProps) {
  const invitationsQuery = useSentSpaceInvitations();
  const cancelMutation = useCancelSpaceInvitation();

  const invitations =
    invitationsQuery.data?.success === true
      ? invitationsQuery.data.data.filter(
          (invitation) => invitation.spaceId === spaceId,
        )
      : [];

  const handleCancel = async (id: string) => {
    try {
      await cancelMutation.mutateAsync(id);
      toast.success("Invitación cancelada correctamente.");
    } catch {
      toast.error("No pudimos cancelar la invitación.");
    }
  };

  if (invitationsQuery.isPending) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-6 text-sm text-slate-500">
        <Loader2 className="size-4 animate-spin" />
        Cargando invitaciones enviadas...
      </div>
    );
  }

  if (invitationsQuery.isError) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
        <AlertCircle className="mx-auto mb-3 size-6 text-red-500" />

        <p className="text-sm font-semibold text-slate-900">
          No pudimos cargar las invitaciones enviadas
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
              Invitaciones enviadas
            </CardTitle>

            <CardDescription className="text-slate-500">
              Usuarios que todavía no aceptaron tu invitación.
            </CardDescription>
          </div>

          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
            {invitations.length}
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {invitations.map((invitation) => (
          <SentInvitationCard
            key={invitation.id}
            invitation={invitation}
            onCancel={handleCancel}
            isCancelling={
              cancelMutation.isPending &&
              cancelMutation.variables === invitation.id
            }
          />
        ))}
      </CardContent>
    </Card>
  );
}
