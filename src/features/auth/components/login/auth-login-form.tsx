"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  KeyRound,
  Loader2,
  Mail,
} from "lucide-react";
import { toast } from "sonner";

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

import { LoginSchema } from "../../schemas/auth-schemas";
import { authClient } from "@/src/lib/auth-client";

type LoginValues = z.infer<typeof LoginSchema>;

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirectParam = searchParams.get("redirect");

  const redirect =
    redirectParam?.startsWith("/") && !redirectParam.startsWith("//")
      ? redirectParam
      : "/space";

  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginValues) => {
    setServerError(null);

    try {
      await authClient.signIn.email(
        {
          email: data.email,
          password: data.password,
        },
        {
          onSuccess: () => {
            reset({
              email: "",
              password: "",
            });

            router.replace(redirect);
            router.refresh();
          },
          onError: (ctx) => {
            if (ctx.error.code === "INVALID_EMAIL_OR_PASSWORD") {
              setServerError("El correo o la contraseña no son válidos.");
            } else {
              console.error("Error en el inicio de sesión:", ctx.error);
              setServerError(
                "Ocurrió un error inesperado. Volvé a intentarlo.",
              );
            }
          },
        },
      );
    } catch {
      setServerError("No pudimos iniciar sesión. Intentá nuevamente.");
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
              <KeyRound className="size-5" />
            </div>

            <CardTitle className="text-2xl font-bold tracking-tight text-slate-950">
              Qué bueno verte de nuevo
            </CardTitle>

            <CardDescription className="text-sm leading-6 text-slate-500">
              Iniciá sesión para continuar organizando tus finanzas.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-8 pt-5 sm:px-8">
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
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
                <div className="flex items-center justify-between gap-2">
                  <Label
                    htmlFor="password"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Contraseña
                  </Label>

                  <button
                    type="button"
                    onClick={() =>
                      toast.info(
                        "La recuperación de contraseña estará disponible próximamente.",
                      )
                    }
                    className="text-xs font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>

                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    autoComplete="current-password"
                    aria-invalid={!!errors.password}
                    {...register("password")}
                    className="h-11 rounded-xl border-slate-200 pl-10 text-sm shadow-none placeholder:text-slate-400 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                  />
                </div>

                <p className="min-h-4 text-xs text-destructive">
                  {errors.password?.message}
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
                className="h-12 w-full rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Iniciando sesión...
                  </>
                ) : (
                  <>
                    Iniciar sesión
                    <ArrowRight className="ml-2 size-4" />
                  </>
                )}
              </Button>

              <p className="pt-2 text-center text-sm text-slate-500">
                ¿Todavía no tenés cuenta?{" "}
                <Link
                  href="/auth/register"
                  className="font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
                >
                  Crear una cuenta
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
