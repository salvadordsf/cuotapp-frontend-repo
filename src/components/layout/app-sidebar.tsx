"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CreditCard,
  LayoutDashboard,
  LogOut,
  UserRound,
  Wallet,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/src/lib/auth-client";
import { getInitials } from "@/src/util/get-initials";

interface AppSidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  {
    label: "Mis espacios",
    href: "/space",
    icon: LayoutDashboard,
  },
  {
    label: "Espacio personal",
    href: "/space/personal",
    icon: Wallet,
  },
  {
    label: "Mi perfil",
    href: "/profile",
    icon: UserRound,
  },
];

export function AppSidebar({ mobileOpen, onClose }: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const user = session?.user;
  const userName = user?.name || "Usuario";
  const userEmail = user?.email || "";

  const initials = getInitials(userName);

  const isActive = (href: string) => {
    if (href === "/space") {
      return (
        pathname === "/space" ||
        (pathname.startsWith("/space/") && pathname !== "/space/personal")
      );
    }

    if (href === "/space/personal") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleSignOut = async () => {
    if (isSigningOut) return;

    setIsSigningOut(true);

    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            onClose();
            router.replace("/");
            router.refresh();
          },
          onError: () => {
            toast.error("No se pudo cerrar la sesión.");
          },
        },
      });
    } catch {
      toast.error("Ocurrió un error al cerrar la sesión.");
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Cerrar menú"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <Link
            href="/space"
            onClick={onClose}
            className="flex items-center gap-2.5"
          >
            <div className="flex size-10 items-center justify-center rounded-xl bg-slate-900 text-white">
              <CreditCard className="size-5" />
            </div>

            <span className="text-xl font-bold tracking-tight text-slate-950">
              cuotapp<span className="text-blue-600">.</span>
            </span>
          </Link>

          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900 md:hidden"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-7">
          <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">
            Workspace
          </p>

          <nav className="space-y-1.5">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                  }`}
                >
                  <Icon
                    className={`size-[18px] ${
                      active ? "text-blue-600" : "text-slate-400"
                    }`}
                  />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User account */}
        <div className="border-t border-slate-100 p-4">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                {isPending ? "..." : initials}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {isPending ? "Cargando..." : userName}
                </p>

                <p className="truncate text-xs text-slate-500">{userEmail}</p>
              </div>
            </div>

            <div className="mt-3 border-t border-slate-200/70 pt-2">
              <Link
                href="/profile"
                onClick={onClose}
                className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-medium text-slate-600 transition hover:bg-white hover:text-blue-700"
              >
                <UserRound className="size-4" />
                Administrar perfil
              </Link>

              <button
                type="button"
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <LogOut className="size-4" />
                {isSigningOut ? "Cerrando sesión..." : "Cerrar sesión"}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
