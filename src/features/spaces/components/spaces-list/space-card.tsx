"use client";

import Link from "next/link";
import { ArrowUpRight, CreditCard, Users } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import type { ISpace } from "../../schemas/spaces-schema";
import { getSpaceCardsCount, getSpaceRole } from "../../utils/space-utils";

interface SpaceCardProps {
  space: ISpace;
  currentUserId?: string;
}

export function SpaceCard({ space, currentUserId }: SpaceCardProps) {
  const role = getSpaceRole(space, currentUserId);
  const isPersonal = role === "personal";
  const href = isPersonal ? "/space/personal" : `/space/${space.id}`;
  const cardsCount = getSpaceCardsCount(space);

  const roleLabel = isPersonal
    ? "Espacio personal"
    : role === "owner"
      ? "Administrador"
      : "Miembro";

  return (
    <Link
      href={href}
      className="group block h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
    >
      <Card className="relative h-full min-h-56 overflow-hidden rounded-2xl border-slate-200/80 bg-white shadow-sm shadow-slate-200/20 transition-all duration-200 group-hover:-translate-y-1 group-hover:border-blue-200 group-hover:shadow-lg group-hover:shadow-slate-200/40">
        <div className="absolute inset-x-0 top-0 h-1 bg-blue-600 opacity-0 transition-opacity group-hover:opacity-100" />

        <CardContent className="flex h-full flex-col p-5 sm:p-6">
          <div className="mb-5 flex items-start justify-between gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              {isPersonal ? (
                <CreditCard className="size-5" />
              ) : (
                <Users className="size-5" />
              )}
            </div>

            <ArrowUpRight className="size-5 shrink-0 text-slate-300 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600" />
          </div>

          <div className="mb-4 min-w-0">
            <h2 className="line-clamp-2 wrap-break-word text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
              {space.name}
            </h2>

            <p className="mt-1.5 text-sm leading-5 text-slate-500">
              {isPersonal
                ? "Tu espacio privado"
                : role === "owner"
                  ? "Administrás este espacio"
                  : "Te invitaron a este espacio"}
            </p>
          </div>

          <div className="mt-auto">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                isPersonal || role === "owner"
                  ? "bg-blue-50 text-blue-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {roleLabel}
            </span>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
              {!isPersonal && (
                <span className="inline-flex items-center gap-1.5">
                  <Users className="size-4 text-slate-400" />
                  {space.members.length}{" "}
                  {space.members.length === 1 ? "miembro" : "miembros"}
                </span>
              )}

              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="size-4 text-slate-400" />
                {cardsCount} {cardsCount === 1 ? "tarjeta" : "tarjetas"}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
