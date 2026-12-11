"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import type { ISpace } from "../../schemas/spaces-schema";
import { useLeaveSpace } from "../../services/spaces-mutations";
import { getApiErrorMessage } from "../../utils/space-utils";
import { DeleteConfirmDialog } from "@/src/components/dialogs/delete-confirm-dialog";

interface LeaveSpaceButtonProps {
  space: ISpace;
}

export function LeaveSpaceButton({ space }: LeaveSpaceButtonProps) {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);

  const leaveMutation = useLeaveSpace(space.id);

  const handleLeave = async () => {
    try {
      await leaveMutation.mutateAsync();

      toast.success("Abandonaste el espacio correctamente.");
      setDialogOpen(false);
      router.replace("/space");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="border-red-200 bg-white text-red-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
        onClick={() => setDialogOpen(true)}
      >
        <LogOut className="mr-2 size-4" />
        Abandonar espacio
      </Button>

      <DeleteConfirmDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onConfirm={handleLeave}
        title="¿Abandonar este espacio?"
        description={
          <>
            Estás por abandonar el espacio{" "}
            <strong className="font-semibold text-slate-900">
              {space.name}
            </strong>
            . Dejarás de tener acceso a sus tarjetas y compras compartidas. Tu
            cuenta y tus datos personales no serán eliminados.
          </>
        }
        warningTitle="Tené en cuenta"
        warningIcon={<LogOut className="size-4" />}
        warningContent={
          <p>Perderás el acceso a las tarjetas y compras de este espacio.</p>
        }
        confirmLabel="Sí, abandonar espacio"
        loadingLabel="Abandonando..."
        isLoading={leaveMutation.isPending}
      />
    </>
  );
}
