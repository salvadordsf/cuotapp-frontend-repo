"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Loader2,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { authClient } from "@/src/lib/auth-client";
import { RegisterSchema } from "../../schemas/auth-schemas";

type RegisterValues = z.infer<typeof RegisterSchema>;

export default function RegisterForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<React.ReactNode>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirm: "",
    },
  });

  const onSubmit = async (data: RegisterValues) => {
    setServerError(null);

    try {
      await authClient.signUp.email(
        {
          name: data.name,
          email: data.email,
          password: data.password,
          callbackURL: `${window.location.origin}/`,
        },
        {
          onSuccess: () => {
            router.replace("/auth/verify-email");
            router.refresh();
          },
          onError: (ctx) => {
            if (ctx.error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
              setServerError(
                <>
                  Este correo ya está registrado.{" "}
                  <Link
                    href="/auth/login"
                    className="font-semibold text-blue-700 underline underline-offset-4"
                  >
                    Iniciá sesión
                  </Link>
                </>,
              );
            } else {
              setServerError(
                "Ocurrió un error inesperado. Volvé a intentarlo.",
              );
            }
          },
        },
      );
    } catch {
      setServerError("No pudimos completar el registro. Intentá nuevamente.");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fafbfc] px-4 py-10">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
        >
          <ArrowLeft className="size-4" />
          Volver al inicio
        </Link>

        <div className="mb-7 flex items-center justify-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
            <CreditCard className="size-5" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-950">
            cuotapp<span className="text-blue-600">.</span>
          </span>
        </div>

        <Card className="rounded-3xl border-slate-200/80 bg-white shadow-xl shadow-slate-200/40">
          <CardHeader className="space-y-2 px-6 pb-2 pt-8 sm:px-8">
            <div className="mb-2 inline-flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <UserRound className="size-5" />
            </div>

            <CardTitle className="text-2xl font-bold tracking-tight text-slate-950">
              Creá tu cuenta
            </CardTitle>

            <CardDescription className="text-sm leading-6 text-slate-500">
              Empezá a organizar tus tarjetas, compras y gastos en un solo
              lugar.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-8 pt-5 sm:px-8">
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
              <div className="grid gap-2">
                <Label
                  htmlFor="name"
                  className="text-sm font-semibold text-slate-700"
                >
                  Nombre
                </Label>
                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Juan Pérez"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    {...register("name")}
                    className="h-11 rounded-xl border-slate-200 pl-10 text-sm shadow-none placeholder:text-slate-400 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                  />
                </div>
                <p className="min-h-4 text-xs text-destructive">
                  {errors.name?.message}
                </p>
              </div>

              <div className="grid gap-2">
                <Label
                  htmlFor="email"
                  className="text-sm font-semibold text-slate-700"
                >
                  Correo electrónico
                </Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@correo.com"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    {...register("email")}
                    className="h-11 rounded-xl border-slate-200 pl-10 text-sm shadow-none placeholder:text-slate-400 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                  />
                </div>
                <p className="min-h-4 text-xs text-destructive">
                  {errors.email?.message}
                </p>
              </div>

              <div className="grid gap-2">
                <Label
                  htmlFor="password"
                  className="text-sm font-semibold text-slate-700"
                >
                  Contraseña
                </Label>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    aria-invalid={!!errors.password}
                    {...register("password")}
                    className="h-11 rounded-xl border-slate-200 pl-10 text-sm shadow-none placeholder:text-slate-400 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                  />
                </div>
                <p className="min-h-4 text-xs text-destructive">
                  {errors.password?.message}
                </p>
              </div>

              <div className="grid gap-2">
                <Label
                  htmlFor="confirm"
                  className="text-sm font-semibold text-slate-700"
                >
                  Confirmar contraseña
                </Label>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    id="confirm"
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    aria-invalid={!!errors.confirm}
                    {...register("confirm")}
                    className="h-11 rounded-xl border-slate-200 pl-10 text-sm shadow-none placeholder:text-slate-400 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                  />
                </div>
                <p className="min-h-4 text-xs text-destructive">
                  {errors.confirm?.message}
                </p>
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-medium text-red-700"
                >
                  {serverError}
                </div>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 h-12 w-full rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Creando cuenta...
                  </>
                ) : (
                  <>
                    Crear mi cuenta
                    <ArrowRight className="ml-2 size-4" />
                  </>
                )}
              </Button>

              <p className="pt-2 text-center text-sm text-slate-500">
                ¿Ya tenés cuenta?{" "}
                <Link
                  href="/auth/login"
                  className="font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
                >
                  Iniciá sesión
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>

        <p className="mt-7 text-center text-xs text-slate-400">
          Organizá tus finanzas con Cuotapp.
        </p>
      </div>
    </main>
  );
}
