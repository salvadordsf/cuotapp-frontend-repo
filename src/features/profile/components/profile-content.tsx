"use client";

import { UserRound, ShieldCheck } from "lucide-react";

import { authClient } from "@/src/lib/auth-client";
import { ProfileAvatar } from "./profile-avatar";
import { ProfileInformation } from "./profile-information";
import { ProfileShareId } from "./profile-share-id";
import { ReceivedInvitationsSection } from "../../space-invitation/components/received-invitations-section";
import { BlockedUsersSection } from "../../users/components/blocked-users-section";

export function ProfileContent() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="animate-pulse space-y-8">
          <div className="space-y-2">
            <div className="h-7 w-40 rounded-lg bg-slate-200" />
            <div className="h-4 w-64 rounded bg-slate-100" />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-5">
              <div className="size-20 rounded-full bg-slate-100" />
              <div className="flex-1 space-y-3">
                <div className="h-5 w-40 rounded bg-slate-200" />
                <div className="h-4 w-52 rounded bg-slate-100" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="h-5 w-48 rounded bg-slate-200" />
            <div className="h-36 rounded-2xl border border-slate-200 bg-white" />
          </div>

          <div className="h-32 rounded-2xl border border-slate-200 bg-white" />
        </div>
      </main>
    );
  }

  const user = session?.user;

  if (!user) {
    return (
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            Mi perfil
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            No se pudieron cargar los datos del usuario. Iniciá sesión
            nuevamente e intentá otra vez.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-8 sm:px-6 lg:gap-10 lg:py-10">
      {/* Encabezado */}
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-blue-600">
          <UserRound className="size-4" />
          Cuenta
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Mi perfil
        </h1>

        <p className="max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
          Administrá tu información personal y los datos de tu cuenta de
          Cuotapp.
        </p>
      </header>

      {/* Identidad del usuario */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/30">
        <div className="h-1 bg-blue-600" />

        <div className="flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:p-8 sm:text-left">
          <ProfileAvatar name={user.name ?? ""} />

          <div className="min-w-0 flex-1">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Cuenta personal
            </p>

            <h2 className="truncate text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
              {user.name || "Usuario"}
            </h2>

            <p className="mt-1 break-all text-sm text-slate-500">
              {user.email}
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
            <ShieldCheck className="size-4" />
            Cuenta activa
          </div>
        </div>
      </section>

      {/* Información personal */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold tracking-tight text-slate-950">
            Información de la cuenta
          </h2>

          <p className="text-sm text-slate-500">
            Tus datos personales asociados a Cuotapp.
          </p>
        </div>

        <ProfileInformation name={user.name ?? ""} email={user.email ?? ""} />
      </section>

      {/* Invitaciones recibidas */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold tracking-tight text-slate-950">
            Invitaciones
          </h2>

          <p className="text-sm text-slate-500">
            Administrá las invitaciones que recibiste de otros usuarios.
          </p>
        </div>

        <ReceivedInvitationsSection />
      </section>

      {/* Usuarios bloqueados */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold tracking-tight text-slate-950">
            Privacidad
          </h2>

          <p className="text-sm text-slate-500">
            Consultá y administrá los usuarios que bloqueaste.
          </p>
        </div>

        <BlockedUsersSection />
      </section>
    </main>
  );
}
