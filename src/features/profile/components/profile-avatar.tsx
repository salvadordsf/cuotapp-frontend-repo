import { getInitials } from "@/src/util/get-initials";
import { UserRound } from "lucide-react";

interface ProfileAvatarProps {
  name: string;
}

export function ProfileAvatar({ name }: ProfileAvatarProps) {
  const initials = getInitials(name);

  return (
    <div
      role="img"
      aria-label={`Avatar de ${name || "usuario"}`}
      className="flex size-20 shrink-0 items-center justify-center rounded-full border-4 border-white bg-blue-50 text-2xl font-bold tracking-tight text-blue-600 shadow-md shadow-blue-100 ring-1 ring-slate-200 sm:size-24 sm:text-3xl"
    >
      {initials || <UserRound className="size-9" aria-hidden="true" />}
    </div>
  );
}
