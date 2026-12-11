"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { DeleteConfirmDialog } from "@/src/components/dialogs/delete-confirm-dialog";

import type { ISpace } from "../../schemas/spaces-schema";
import { useDeleteSpace } from "../../services/spaces-mutations";

interface DeleteSpaceSectionProps {
  space: ISpace;
}

export function DeleteSpaceSection({ space }: DeleteSpaceSectionProps) {
  const router = useRouter();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const deleteMutation = useDeleteSpace(space.id);

  const handleDelete = () => {
    deleteMutation.mutate(undefined, {
      onSuccess: () => {
        setDeleteDialogOpen(false);
        router.replace("/space");
      },
    });
  };

  return (
    <>
      <Card className="gap-0 overflow-hidden rounded-2xl border-red-200 bg-white py-0 shadow-sm">
        <CardHeader className="border-b border-red-100 bg-red-50/60 p-5">
          <CardTitle className="flex items-center gap-2 text-base text-red-700">
            <AlertTriangle className="size-4" />
            Zona de peligro
          </CardTitle>

          <CardDescription className="text-red-700/70">
            Estas acciones son permanentes y pueden afectar a todos los
            integrantes del espacio.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-1">
            <p className="font-semibold text-slate-900">Eliminar espacio</p>

            <p className="text-sm leading-6 text-slate-500">
              Eliminar "{space.name}", todas sus tarjetas y compras asociadas.
              Sus miembros perderán el acceso, pero sus cuentas permanecerán
              intactas. Esta acción no se puede deshacer.
            </p>
          </div>

          <Button
            type="button"
            variant="destructive"
            className="shrink-0"
            onClick={() => setDeleteDialogOpen(true)}
          >
            <Trash2 className="mr-2 size-4" />
            Eliminar espacio
          </Button>
        </CardContent>
      </Card>

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleDelete}
        isLoading={deleteMutation.isPending}
        title="¿Eliminar este espacio?"
        description={
          <>
            Estás por eliminar el espacio{" "}
            <strong className="font-semibold text-slate-900">
              {space.name}
            </strong>
            .
          </>
        }
        warningTitle="Se eliminarán permanentemente"
        warningIcon={<Trash2 className="size-4" />}
        warningContent={
          <ul className="list-disc space-y-1 pl-5">
            <li>El espacio y todas sus tarjetas.</li>
            <li>Todas las compras asociadas a esas tarjetas.</li>
            <li>Las membresías de todos los integrantes.</li>
          </ul>
        }
        confirmLabel="Sí, eliminar espacio"
      />
    </>
  );
}
