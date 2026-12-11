"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock, CreditCard, Home, SearchX } from "lucide-react";

export default function NotFound() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(5);

  useEffect(() => {
    if (seconds === 0) {
      router.replace("/");
      return;
    }

    const timeout = window.setTimeout(() => {
      setSeconds((current) => current - 1);
    }, 1000);

    return () => window.clearTimeout(timeout);
  }, [seconds, router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fafbfc] px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <Link
          href="/"
          className="mb-10 flex items-center justify-center gap-2.5"
        >
          <div className="flex size-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
            <CreditCard className="size-5" />
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-950">
            cuotapp<span className="text-blue-600">.</span>
          </span>
        </Link>

        {/* Contenido */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/40">
          <div className="h-1 bg-blue-600" />

          <div className="px-6 py-10 text-center sm:px-10 sm:py-12">
            <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <SearchX className="size-8" />
            </div>

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Error 404
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Página no encontrada
            </h1>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-slate-500 sm:text-base">
              Parece que esta página no existe o que el enlace que intentaste
              abrir ya no está disponible.
            </p>

            {/* Contador */}
            <div className="mx-auto mt-8 flex max-w-xs items-center justify-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <Clock className="size-5" />
              </div>

              <div className="text-left">
                <p className="text-xs font-medium text-slate-500">
                  Redirigiendo al inicio en
                </p>

                <p className="text-sm font-bold text-slate-950">
                  {seconds} {seconds === 1 ? "segundo" : "segundos"}
                </p>
              </div>

              <div className="ml-auto flex size-10 items-center justify-center rounded-full border-2 border-blue-200 bg-white text-lg font-bold tabular-nums text-blue-600">
                {seconds}
              </div>
            </div>

            {/* Acción */}
            <Link
              href="/"
              className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              <Home className="size-4" />
              Volver al inicio
            </Link>

            <button
              type="button"
              onClick={() => router.back()}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
            >
              <ArrowLeft className="size-4" />
              Volver a la página anterior
            </button>
          </div>
        </div>

        <p className="mt-7 text-center text-xs text-slate-400">
          Organizá tus finanzas con Cuotapp.
        </p>
      </div>
    </main>
  );
}
