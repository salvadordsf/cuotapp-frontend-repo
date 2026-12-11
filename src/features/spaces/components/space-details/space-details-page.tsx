"use client";

import { AlertCircle, Loader2, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSpaceById } from "../../services/spaces-queries";
import { SpaceDetailsContent } from "./space-details-content";
import { authClient } from "@/src/lib/auth-client";

interface SpaceDetailsPageProps {
  spaceId: string;
}

export function SpaceDetailsPage({ spaceId }: SpaceDetailsPageProps) {
  const { data: session } = authClient.useSession();
  const currentUserId = session?.user.id;

  const spaceQuery = useSpaceById(spaceId);
  const space = spaceQuery.data?.success ? spaceQuery.data.data : undefined;

  if (spaceQuery.isPending) {
    return (
      <main className="mx-auto flex min-h-[60vh] w-full max-w-6xl items-center justify-center px-4">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <Loader2 className="size-5 animate-spin text-blue-600" />
          <p className="text-sm font-medium text-slate-600">
            Cargando espacio...
          </p>
        </div>
      </main>
    );
  }

  if (spaceQuery.isError || !space) {
    return (
      <main className="mx-auto flex min-h-[60vh] w-full max-w-6xl items-center justify-center px-4 py-10">
        <div className="flex w-full max-w-md flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center shadow-sm">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <AlertCircle className="size-7" />
          </div>

          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            No encontramos este espacio
          </h1>

          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            Puede que no exista o que ya no tengas acceso. Podés intentar
            cargarlo nuevamente.
          </p>

          <Button
            className="mt-6 bg-blue-600 text-white hover:bg-blue-700"
            onClick={() => spaceQuery.refetch()}
          >
            <RefreshCw className="mr-2 size-4" />
            Reintentar
          </Button>
        </div>
      </main>
    );
  }

  return <SpaceDetailsContent space={space} currentUserId={currentUserId} />;
}
