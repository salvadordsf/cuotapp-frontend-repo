"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import type { ISpaceUser } from "../../schemas/spaces-schema";
import { getInitials } from "@/src/util/get-initials";

interface SpaceMembersProps {
  members: ISpaceUser[];
}

export function SpaceMembers({ members }: SpaceMembersProps) {
  const count = members.length;
  const label = `${count} ${count === 1 ? "miembro" : "miembros"}`;

  if (count === 0) {
    return <span className="text-slate-700">{label}</span>;
  }

  return (
    <TooltipProvider delay={150}>
      <Tooltip>
        <TooltipTrigger className="cursor-help border-b border-dashed border-blue-300 text-left text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700">
          {label}
        </TooltipTrigger>

        <TooltipContent
          side="bottom"
          align="start"
          className="max-w-64 rounded-xl border border-slate-200 bg-white p-3 text-slate-900 shadow-lg"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Integrantes
          </p>

          <ul className="space-y-2">
            {members.map((member) => (
              <li
                key={member.id}
                className="flex items-center gap-2 text-sm text-slate-700"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
                  {getInitials(member.name)}
                </span>

                <span className="truncate">{member.name}</span>
              </li>
            ))}
          </ul>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
