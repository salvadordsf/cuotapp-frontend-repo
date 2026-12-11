"use client";

import { AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSpaces } from "../../services/spaces-queries";
import { SpaceDetailsContent } from "./space-details-content";
import { ISpace } from "../../schemas/spaces-schema";

export function PersonalSpacePage() {
  const spacesQuery = useSpaces();
  const spaces = spacesQuery.data?.success ? spacesQuery.data?.data : []
  const personalSpace = spaces.find((space: ISpace) => space.isPersonal);

  if (spacesQuery.isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-muted-foreground">
        <Loader2 className="mr-2 size-5 animate-spin" />Cargando espacio personal...
      </div>
    );
  }

  if (spacesQuery.isError || !personalSpace) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
        <AlertCircle className="mb-3 size-8 text-muted-foreground" />
        <h1 className="text-xl font-semibold">No encontramos tu espacio personal</h1>
        <p className="mt-2 text-sm text-muted-foreground">Actualizá la página o volvé a intentarlo.</p>
        <Button className="mt-5" variant="outline" onClick={() => spacesQuery.refetch()}>Reintentar</Button>
      </main>
    );
  }

  return <SpaceDetailsContent space={personalSpace} currentUserId={personalSpace.ownerId} />;
}
