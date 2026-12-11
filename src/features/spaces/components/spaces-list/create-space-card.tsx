"use client";

import { Plus, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface CreateSpaceCardProps {
  onClick: () => void;
}

export function CreateSpaceCard({ onClick }: CreateSpaceCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group h-full min-h-56 w-full rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
    >
      <Card className="flex h-full min-h-56 items-center justify-center rounded-2xl border border-dashed border-blue-200 bg-blue-50/40 shadow-none transition-all duration-200 group-hover:border-blue-400 group-hover:bg-blue-50 group-focus-visible:border-blue-500">
        <CardContent className="flex flex-col items-center justify-center gap-3 p-6 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Plus className="size-6" />
          </span>

          <div className="space-y-1">
            <span className="block font-bold text-slate-900">
              Crear un espacio
            </span>

            <span className="block max-w-52 text-sm leading-5 text-slate-500">
              Organizá tus gastos en un nuevo espacio.
            </span>
          </div>

          <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
            <Sparkles className="size-3.5" />
            Empezar a organizar
          </span>
        </CardContent>
      </Card>
    </button>
  );
}
