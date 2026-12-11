"use client";

import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

interface AppHeaderProps {
  onMenuClick: () => void;
}

const getPageTitle = (pathname: string) => {
  if (pathname === "/profile") return "Mi perfil";
  if (pathname === "/space/personal") return "Espacio personal";
  if (pathname === "/space") return "Mis espacios";

  if (pathname.startsWith("/space/")) {
    return "Detalle del espacio";
  }

  return "Cuotapp";
};

export function AppHeader({ onMenuClick }: AppHeaderProps) {
  const pathname = usePathname();
  const title = getPageTitle(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Abrir menú"
          onClick={onMenuClick}
          className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 md:hidden"
        >
          <Menu className="size-5" />
        </button>

        <div>
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          <p className="hidden text-xs text-slate-400 sm:block">
            Organizá tus finanzas
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 sm:block">
          Cuotapp
        </div>
      </div>
    </header>
  );
}
