"use client";

import { CreditCard } from "lucide-react";
import { toast } from "sonner";

import { DeleteConfirmDialog } from "@/src/components/dialogs/delete-confirm-dialog";

import type { ICard } from "../../schemas/cards-schema";
import { useDeleteCard } from "../../services/cards-mutations";
import { getApiErrorMessage } from "@/src/features/spaces/utils/space-utils";

interface SpaceCardDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  spaceId: string;
  card: ICard | null;
}

export function SpaceCardDeleteDialog({
  open,
  onOpenChange,
  spaceId,
  card,
}: SpaceCardDeleteDialogProps) {
  const deleteMutation = useDeleteCard(spaceId);

  const handleDelete = async () => {
    if (!card) return;

    try {
      await deleteMutation.mutateAsync(card.id);
      toast.success("Tarjeta eliminada correctamente.");
      onOpenChange(false);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return (
    <DeleteConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      onConfirm={handleDelete}
      isLoading={deleteMutation.isPending}
      confirmDisabled={!card}
      title="¿Eliminar esta tarjeta?"
      description={
        <>
          Estás por eliminar la tarjeta{" "}
          <strong className="font-semibold text-slate-900">{card?.name}</strong>
          .
        </>
      }
      warningTitle="Datos asociados"
      warningIcon={<CreditCard className="size-4" />}
      warningContent={
        <ul className="list-disc space-y-1 pl-5">
          <li>La tarjeta.</li>
          <li>Todas las compras y cuotas asociadas a ella.</li>
        </ul>
      }
      confirmLabel="Sí, eliminar tarjeta"
    />
  );
}
