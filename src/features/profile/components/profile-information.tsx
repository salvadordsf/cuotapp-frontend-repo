import { Mail, UserRound } from "lucide-react";

interface ProfileInformationProps {
  name: string;
  email: string;
}

export function ProfileInformation({ name, email }: ProfileInformationProps) {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <div className="flex min-w-0 items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20 transition-colors hover:border-blue-200">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <UserRound className="size-5" aria-hidden="true" />
        </div>

        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Nombre
          </p>
          <p className="truncate text-sm font-semibold text-slate-900">
            {name || "Sin nombre"}
          </p>
        </div>
      </div>

      <div className="flex min-w-0 items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20 transition-colors hover:border-blue-200">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Mail className="size-5" aria-hidden="true" />
        </div>

        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Correo electrónico
          </p>
          <p className="truncate text-sm font-semibold text-slate-900">
            {email || "Sin correo electrónico"}
          </p>
        </div>
      </div>
    </div>
  );
}
