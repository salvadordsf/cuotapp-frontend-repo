"use client";

import { Receipt } from "lucide-react";

import { DeleteConfirmDialog } from "@/src/components/dialogs/delete-confirm-dialog";

import { useDeletePurchase } from "@/src/features/purchase/services/purchase-mutations";
import type { IPurchase } from "@/src/features/purchase/types/purchase.types";

interface PurchaseDeleteDialogProps {
  purchase: IPurchase;
  spaceId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const PurchaseDeleteDialog = ({
  purchase,
  spaceId,
  open,
  onOpenChange,
}: PurchaseDeleteDialogProps) => {
  const deleteMutation = useDeletePurchase();

  const handleDelete = () => {
    deleteMutation.mutate(
      {
        id: purchase.id,
        spaceId,
      },
      {
        onSuccess: () => onOpenChange(false),
      },
    );
  };

  return (
    <DeleteConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      onConfirm={handleDelete}
      isLoading={deleteMutation.isPending}
      title="¿Eliminar esta compra?"
      description={
        <>
          Estás por eliminar permanentemente la compra{" "}
          <strong className="font-semibold text-slate-900">
            {purchase.name}
          </strong>
          .
        </>
      }
      warningTitle="Información de la compra"
      warningIcon={<Receipt className="size-4" />}
      warningContent={
        <p>Se perderá toda la información asociada a este movimiento.</p>
      }
      confirmLabel="Eliminar compra"
    />
  );
};
