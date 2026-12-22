"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, KeyRound, Loader2 } from "lucide-react";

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

const ResetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "La contraseña debe tener al menos 8 caracteres."),
    confirmPassword: z.string().min(1, "Confirmá tu contraseña."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden.",
    path: ["confirmPassword"],
  });

type ResetPasswordValues = z.infer<typeof ResetPasswordSchema>;

export default function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const token = searchParams.get("token");
  const invalidToken = searchParams.get("error") === "INVALID_TOKEN";

  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: ResetPasswordValues) => {
    if (!token) return;

    setServerError(null);

    try {
      const { error } = await authClient.resetPassword({
        newPassword: data.password,
        token,
      });

      if (error) {
        console.error("Error al restablecer la contraseña:", error);
        setServerError("El enlace no es válido o expiró. Solicitá uno nuevo.");
        return;
      }

      router.replace("/auth/login?passwordReset=success");
    } catch (error) {
      console.error("Error al restablecer la contraseña:", error);
      setServerError("Ocurrió un error inesperado. Volvé a intentarlo.");
    }
  };

  const showInvalidToken = !token || invalidToken;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fafbfc] px-4 py-10">
      <div className="w-full max-w-md">
        <Link
          href="/auth/login"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
        >
          <ArrowLeft className="size-4" />
          Volver al inicio de sesión
        </Link>

        <div className="mb-7 flex items-center justify-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
            <KeyRound className="size-5" />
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
              Nueva contraseña
            </CardTitle>

            <CardDescription className="text-sm leading-6 text-slate-500">
              Elegí una contraseña nueva para volver a acceder a tu cuenta de
              Cuotapp.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-8 pt-5 sm:px-8">
            {showInvalidToken ? (
              <div className="grid gap-5">
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
                >
                  El enlace de recuperación no es válido o expiró. Solicitá uno
                  nuevo para continuar.
                </div>

                <Link
                  href="/auth/forgot-password"
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Solicitar otro enlace
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
                <div className="grid gap-2">
                  <Label
                    htmlFor="password"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Nueva contraseña
                  </Label>

                  <Input
                    id="password"
                    type="password"
                    placeholder="Mínimo 8 caracteres"
                    autoComplete="new-password"
                    aria-invalid={!!errors.password}
                    {...register("password")}
                    className="h-11 rounded-xl border-slate-200 text-sm shadow-none focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                  />

                  <p className="min-h-4 text-xs text-destructive">
                    {errors.password?.message}
                  </p>
                </div>

                <div className="grid gap-2">
                  <Label
                    htmlFor="confirmPassword"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Confirmar contraseña
                  </Label>

                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Repetí tu contraseña"
                    autoComplete="new-password"
                    aria-invalid={!!errors.confirmPassword}
                    {...register("confirmPassword")}
                    className="h-11 rounded-xl border-slate-200 text-sm shadow-none focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                  />

                  <p className="min-h-4 text-xs text-destructive">
                    {errors.confirmPassword?.message}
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
                      Guardando...
                    </>
                  ) : (
                    <>
                      Restablecer contraseña
                      <ArrowRight className="ml-2 size-4" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        <p className="mt-7 text-center text-xs text-slate-400">
          Organizá tus finanzas con Cuotapp.
        </p>
      </div>
    </main>
  );
}
