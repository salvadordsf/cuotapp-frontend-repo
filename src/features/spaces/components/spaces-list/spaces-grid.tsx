"use client";

import { useState } from "react";
import { AlertCircle, Loader2, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SpaceCard } from "./space-card";
import { CreateSpaceCard } from "./create-space-card";
import { CreateSpaceDialog } from "../create-space/create-space-dialog";
import { useSpaces } from "../../services/spaces-queries";
import { sortSpaces } from "../../utils/space-utils";
import { authClient } from "@/src/lib/auth-client";

export function SpacesGrid() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const { data: session } = authClient.useSession();
  const currentUserId = session?.user.id;

  const spacesQuery = useSpaces();
  const spaces = sortSpaces(
    spacesQuery.data?.success ? spacesQuery.data.data : [],
  );

  if (spacesQuery.isPending) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/20">
        <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Loader2 className="size-5 animate-spin" />
        </div>

        <div className="text-center">
          <p className="text-sm font-semibold text-slate-800">
            Cargando tus espacios
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Estamos preparando tu información.
          </p>
        </div>
      </div>
    );
  }

  if (spacesQuery.isError) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-sm shadow-slate-200/20">
        <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <AlertCircle className="size-6" />
        </div>

        <h2 className="font-semibold text-slate-950">
          No pudimos cargar tus espacios
        </h2>

        <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
          Ocurrió un problema al obtener la información. Podés intentar
          nuevamente.
        </p>

        <Button
          variant="outline"
          onClick={() => spacesQuery.refetch()}
          className="mt-5 h-10 rounded-xl border-slate-200 text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className="mr-2 size-4" />
          Reintentar
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {spaces.map((space) => (
          <SpaceCard
            key={space.id}
            space={space}
            currentUserId={currentUserId}
          />
        ))}

        <CreateSpaceCard onClick={() => setCreateDialogOpen(true)} />
      </div>

      <CreateSpaceDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
      />
    </>
  );
}
