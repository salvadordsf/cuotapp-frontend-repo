import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CreditCard,
  LayoutDashboard,
  ShieldCheck,
  UsersRound,
  Wallet,
} from "lucide-react";
import { GuestGuard } from "../components/auth/guest-guard";
import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";

const features = [
  {
    icon: CreditCard,
    title: "Tus tarjetas, organizadas",
    description:
      "Registrá tus tarjetas, límites, fechas de cierre y vencimientos en un solo lugar.",
  },
  {
    icon: CalendarDays,
    title: "Controlá tus cuotas",
    description:
      "Visualizá tus compras, cuotas pendientes y gastos mensuales según cada período.",
  },
  {
    icon: UsersRound,
    title: "Compartí tus espacios",
    description:
      "Organizá las finanzas junto a otras personas y compartí tarjetas y compras.",
  },
  {
    icon: LayoutDashboard,
    title: "Entendé tus gastos",
    description:
      "Consultá cuánto tenés que pagar cada mes y mantené tus compromisos bajo control.",
  },
];

const benefits = [
  "Organizá todas tus tarjetas",
  "Seguí tus compras y cuotas",
  "Controlá gastos recurrentes",
  "Compartí espacios con otras personas",
];

export default function Page() {
  return (
    <Suspense fallback={<Spinner />}>
      <GuestGuard>
        <main className="min-h-screen overflow-hidden bg-[#fafbfc] text-slate-900">
          {/* Header */}
          <header className="relative z-10 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="flex size-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
                  <Wallet className="size-5" />
                </div>
                <span className="text-xl font-bold tracking-tight">
                  cuotapp<span className="text-blue-600">.</span>
                </span>
              </Link>

              <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
                <a
                  href="#funcionalidades"
                  className="transition hover:text-slate-950"
                >
                  Funcionalidades
                </a>
                <a
                  href="#como-funciona"
                  className="transition hover:text-slate-950"
                >
                  Cómo funciona
                </a>
              </nav>

              <div className="flex items-center gap-3">
                <Link
                  href="/auth/login"
                  className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/auth/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700"
                >
                  Comenzar
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </header>

          {/* Hero */}
          <section className="relative px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28">
            <div className="pointer-events-none absolute -right-40 -top-32 size-[550px] rounded-full bg-blue-200/30 blur-[110px]" />
            <div className="pointer-events-none absolute -left-40 top-64 size-[400px] rounded-full bg-indigo-200/20 blur-[100px]" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="max-w-2xl">
                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700">
                  <span className="size-2 rounded-full bg-blue-500" />
                  Tus finanzas, más organizadas
                </div>

                <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl lg:text-[4.5rem]">
                  Entendé tus gastos.
                  <span className="mt-2 block text-blue-600">
                    Organizá tus cuotas.
                  </span>
                </h1>

                <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                  Cuotapp te ayuda a organizar tus tarjetas, compras y gastos
                  mensuales. Llevá el control de lo que debés pagar y compartí
                  tus finanzas con quienes quieras.
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/auth/register"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
                  >
                    Crear mi cuenta
                    <ArrowRight className="size-4" />
                  </Link>

                  <Link
                    href="/auth/login"
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    Ya tengo una cuenta
                  </Link>
                </div>

                <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
                  <span className="flex items-center gap-2">
                    <Check className="size-4 text-blue-600" />
                    Organización simple
                  </span>
                  <span className="flex items-center gap-2">
                    <Check className="size-4 text-blue-600" />
                    Espacios compartidos
                  </span>
                </div>
              </div>

              {/* Visual ilustrativo del producto */}
              <div className="relative mx-auto w-full max-w-lg">
                <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-blue-100/80 via-indigo-50 to-slate-100 blur-2xl" />

                <div className="relative rounded-[2rem] border border-slate-200/80 bg-white p-5 shadow-2xl shadow-slate-300/40 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Resumen mensual
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Tu organización financiera
                      </p>
                    </div>
                    <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <LayoutDashboard className="size-5" />
                    </div>
                  </div>

                  <div className="mt-7 rounded-2xl bg-slate-950 p-6 text-white">
                    <p className="text-sm text-slate-400">Total del período</p>
                    <p className="mt-2 text-3xl font-bold tracking-tight">
                      $ 284.500
                    </p>
                    <div className="mt-5 flex items-center gap-2 text-xs text-slate-300">
                      <CalendarDays className="size-4" />
                      Diciembre 2026
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <CreditCard className="size-4" />
                        Cuotas
                      </div>
                      <p className="mt-3 text-xl font-bold text-slate-900">
                        $ 214.500
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Este período
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Wallet className="size-4" />
                        Mensuales
                      </div>
                      <p className="mt-3 text-xl font-bold text-slate-900">
                        $ 70.000
                      </p>
                      <p className="mt-1 text-xs text-slate-400">Recurrentes</p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl border border-slate-100 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-800">
                        Tus espacios
                      </p>
                      <span className="text-xs text-blue-600">Ver todos</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                          <UsersRound className="size-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            Finanzas compartidas
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            2 miembros · 3 tarjetas
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="size-4 text-slate-400" />
                    </div>
                  </div>

                  <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <ShieldCheck className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        Todo organizado
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        Tus gastos en un solo lugar
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Features */}
          <section
            id="funcionalidades"
            className="border-y border-slate-200/70 bg-white px-5 py-24 sm:px-8"
          >
            <div className="mx-auto max-w-7xl">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                  Todo en un solo lugar
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Más claridad sobre tu dinero.
                </h2>
                <p className="mt-5 leading-7 text-slate-500">
                  Dejá de depender de notas, planillas y cuentas separadas.
                  Organizá tus compromisos financieros desde un mismo lugar.
                </p>
              </div>

              <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <article
                      key={feature.title}
                      className="rounded-2xl border border-slate-200/80 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/50"
                    >
                      <div className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Icon className="size-6" />
                      </div>
                      <h3 className="mt-6 text-lg font-bold text-slate-900">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-slate-500">
                        {feature.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* How it works */}
          <section id="como-funciona" className="px-5 py-24 sm:px-8">
            <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                  Empezá en minutos
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Tu organización financiera, sin complicaciones.
                </h2>
                <p className="mt-5 max-w-xl leading-7 text-slate-500">
                  Creá tu espacio, agregá tus tarjetas y empezá a registrar tus
                  compras. Cuotapp organiza la información para que puedas
                  entender qué tenés que pagar en cada período.
                </p>
                <Link
                  href="/auth/register"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition hover:gap-3"
                >
                  Empezar ahora
                  <ArrowRight className="size-4" />
                </Link>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/40 sm:p-9">
                <div className="space-y-7">
                  {[
                    {
                      number: "01",
                      title: "Creá tu espacio",
                      description:
                        "Organizá tus finanzas personales o compartidas.",
                    },
                    {
                      number: "02",
                      title: "Agregá tus tarjetas",
                      description: "Configurá límites, cierres y vencimientos.",
                    },
                    {
                      number: "03",
                      title: "Registrá tus compras",
                      description:
                        "Cargá cuotas y gastos mensuales para llevar el control.",
                    },
                  ].map((step, index) => (
                    <div key={step.number} className="flex gap-5">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                        {step.number}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-900">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          {step.description}
                        </p>
                      </div>
                      {index !== 2 && (
                        <div className="hidden self-center text-slate-300 sm:block">
                          <ArrowDownIcon />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="bg-slate-950 px-5 py-20 text-white sm:px-8">
            <div className="mx-auto flex max-w-7xl flex-col justify-between gap-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
                  Menos desorden, más control
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  Tomá mejores decisiones con tus finanzas organizadas.
                </h2>
                <p className="mt-5 leading-7 text-slate-400">
                  Tené una visión más clara de tus compromisos y organizá tus
                  gastos a tu manera.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-blue-400">
                      <Check className="size-4" />
                    </div>
                    <span className="text-sm font-medium text-slate-200">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="px-5 py-24 sm:px-8">
            <div className="mx-auto max-w-4xl rounded-[2rem] bg-blue-600 px-7 py-14 text-center text-white shadow-xl shadow-blue-600/20 sm:px-14 sm:py-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Empezá a organizar tus cuotas hoy.
              </h2>
              <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">
                Creá tu cuenta y empezá a tener una visión más clara de tus
                tarjetas, compras y gastos.
              </p>
              <Link
                href="/auth/register"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-700 transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Crear mi cuenta
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-slate-200 bg-white px-5 py-8 sm:px-8">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <Wallet className="size-4" />
                </div>
                <span className="font-bold tracking-tight text-slate-900">
                  cuotapp<span className="text-blue-600">.</span>
                </span>
              </Link>
              <p className="text-center text-xs text-slate-400">
                Organizá tus tarjetas, cuotas y gastos en un solo lugar.
              </p>
              <Link
                href="/auth/login"
                className="text-sm font-semibold text-slate-600 transition hover:text-blue-600"
              >
                Iniciar sesión
              </Link>
            </div>
          </footer>
        </main>
      </GuestGuard>
    </Suspense>
  );
}

function ArrowDownIcon() {
  return <ArrowRight className="size-4 rotate-90" />;
}
