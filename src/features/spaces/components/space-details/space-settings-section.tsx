"use client";

import { Settings2 } from "lucide-react";

import type { ISpace } from "../../schemas/spaces-schema";
import { EditSpaceSection } from "../edit-space/edit-space-section";
import { DeleteSpaceSection } from "./delete-space-section";

interface SpaceSettingsSectionProps {
  space: ISpace;
}

export function SpaceSettingsSection({ space }: SpaceSettingsSectionProps) {
  return (
    <section className="space-y-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Settings2 className="size-5" />
        </div>

        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            Configuración del espacio
          </h2>

          <p className="text-sm leading-6 text-slate-500">
            Administrá el nombre, los integrantes y las opciones de este
            espacio.
          </p>
        </div>
      </div>

      <EditSpaceSection key={space.id} space={space} />

      <DeleteSpaceSection space={space} />
    </section>
  );
}
