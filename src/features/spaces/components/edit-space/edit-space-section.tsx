"use client";

import type { ISpace } from "../../schemas/spaces-schema";

import { EditSpaceNameForm } from "./edit-space-name-form";
import { AddSpaceMemberForm } from "./add-space-member-form";
import { SpaceMembers } from "./space-members";

import { SentInvitationsSection } from "@/src/features/space-invitation/components/sent-invitations-section";

interface EditSpaceSectionProps {
  space: ISpace;
}

export function EditSpaceSection({ space }: EditSpaceSectionProps) {
  return (
    <section className="space-y-5">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight text-slate-900">
          Editar espacio
        </h2>

        <p className="text-sm text-slate-500">
          Modificá los datos y administrá quiénes pueden acceder.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <EditSpaceNameForm space={space} />
        <AddSpaceMemberForm spaceId={space.id} />
      </div>

      <SentInvitationsSection spaceId={space.id} />

      <SpaceMembers space={space} />
    </section>
  );
}
