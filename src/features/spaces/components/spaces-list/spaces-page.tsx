"use client";

import { Layers3 } from "lucide-react";

import { SpacesGrid } from "./spaces-grid";
import { ReceivedInvitationsSection } from "@/src/features/space-invitation/components/received-invitations-section";

export function SpacesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="mb-8 space-y-3 sm:mb-10">
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
          <Layers3 className="size-4" />
          Cuotapp
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Mis espacios
          </h1>

          <p className="max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Organizá tus tarjetas y compartí la administración de gastos con
            otras personas.
          </p>
        </div>
      </header>

      <div className="space-y-6">
        <ReceivedInvitationsSection />
        <SpacesGrid />
      </div>
    </main>
  );
}
