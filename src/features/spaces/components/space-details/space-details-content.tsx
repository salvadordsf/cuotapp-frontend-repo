"use client";

import { useState } from "react";
import { Settings2, X } from "lucide-react";

import { Button } from "@/components/ui/button";

import { SpaceHeader } from "./space-header";
import { SpaceInformation } from "./space-information/space-information";
import { SpaceSettingsSection } from "./space-settings-section";
import { LeaveSpaceButton } from "./leave-space-button";

import type { ISpace } from "../../schemas/spaces-schema";

import { SpaceCardsPreview } from "@/src/features/cards/components/space-cards/space-cards-preview";

interface SpaceDetailsContentProps {
  space: ISpace;
  currentUserId?: string;
}

export function SpaceDetailsContent({
  space,
  currentUserId,
}: SpaceDetailsContentProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);

  const isOwner = !space.isPersonal && space.ownerId === currentUserId;
  const canManageCards = space.ownerId === currentUserId;

  const isMember = space.members.some((member) => member.id === currentUserId);

  const canLeaveSpace = !space.isPersonal && !isOwner && isMember;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <SpaceHeader space={space} isOwner={isOwner} />

      <SpaceInformation space={space} />

      {(isOwner || canLeaveSpace) && (
        <div className="flex flex-wrap items-center justify-end gap-3 border-b border-slate-200 pb-6">
          {isOwner && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className={
                settingsOpen
                  ? "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-800"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              }
              onClick={() => setSettingsOpen((previous) => !previous)}
            >
              {settingsOpen ? (
                <>
                  <X className="mr-2 size-4" />
                  Cerrar configuración
                </>
              ) : (
                <>
                  <Settings2 className="mr-2 size-4" />
                  Configuración del espacio
                </>
              )}
            </Button>
          )}

          {canLeaveSpace && <LeaveSpaceButton space={space} />}
        </div>
      )}

      {isOwner && settingsOpen && <SpaceSettingsSection space={space} />}

      <SpaceCardsPreview space={space} isOwner={canManageCards} />
    </main>
  );
}
