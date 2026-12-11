import Link from "next/link";
import { ArrowLeft, BriefcaseBusiness, UserRound, Layers3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { ISpace } from "../../schemas/spaces-schema";

interface SpaceHeaderProps {
  space: ISpace;
  isOwner: boolean;
}

export function SpaceHeader({ space, isOwner }: SpaceHeaderProps) {
  return (
    <header className="space-y-6">
      <Link
        href="/space"
        className="inline-flex h-9 items-center rounded-lg px-2 text-sm font-medium text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-700"
      >
        <ArrowLeft className="mr-2 size-4" />
        Volver a espacios
      </Link>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <div className="hidden size-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 sm:flex">
            {space.isPersonal ? (
              <UserRound className="size-7" />
            ) : (
              <Layers3 className="size-7" />
            )}
          </div>

          <div className="min-w-0">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
              Cuotapp / Espacios
            </p>

            <h1 className="wrap-break-word text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {space.name}
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Administrá las tarjetas y los gastos de este espacio.
            </p>
          </div>
        </div>

        <div className="flex w-fit items-center">
          {space.isPersonal ? (
            <Badge
              variant="secondary"
              className="gap-1.5 border border-slate-200 bg-slate-100 px-3 py-1.5 text-slate-700"
            >
              <UserRound className="size-3.5" />
              Personal
            </Badge>
          ) : (
            <Badge
              variant="secondary"
              className={
                isOwner
                  ? "gap-1.5 border border-blue-100 bg-blue-50 px-3 py-1.5 text-blue-700"
                  : "gap-1.5 border border-slate-200 bg-slate-100 px-3 py-1.5 text-slate-600"
              }
            >
              {isOwner ? (
                <BriefcaseBusiness className="size-3.5" />
              ) : (
                <UserRound className="size-3.5" />
              )}
              {isOwner ? "Sos el dueño" : "Sos miembro"}
            </Badge>
          )}
        </div>
      </div>
    </header>
  );
}
