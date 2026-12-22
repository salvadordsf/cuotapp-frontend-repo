"use client";

import { useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Loader2, Mail } from "lucide-react";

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

const ForgotPasswordSchema = z.object({
  email: z.string().trim().email("Ingresá un correo electrónico válido."),
});

type ForgotPasswordValues = z.infer<typeof ForgotPasswordSchema>;

export default function ForgotPasswordForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordValues) => {
    setServerError(null);

    try {
      const { error } = await authClient.requestPasswordReset({
        email: data.email,
        redirectTo: `${window.location.origin}/auth/reset-password`,
      });

      if (error) {
        console.error("Error al solicitar recuperación:", error);
        setServerError("No pudimos procesar la solicitud. Intentá nuevamente.");
        return;
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Error al solicitar recuperación:", error);
      setServerError("Ocurrió un error inesperado. Volvé a intentarlo.");
    }
  };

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
            <Mail className="size-5" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-950">
            cuotapp<span className="text-blue-600">.</span>
          </span>
        </div>

        <Card className="rounded-3xl border-slate-200/80 bg-white shadow-xl shadow-slate-200/40">
          <CardHeader className="space-y-2 px-6 pb-2 pt-8 sm:px-8">
            <div className="mb-2 inline-flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Mail className="size-5" />
            </div>

            <CardTitle className="text-2xl font-bold tracking-tight text-slate-950">
              Recuperar contraseña
            </CardTitle>

            <CardDescription className="text-sm leading-6 text-slate-500">
              Ingresá tu correo electrónico y te enviaremos un enlace para
              restablecer tu contraseña.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-8 pt-5 sm:px-8">
            {submitted ? (
              <div className="grid gap-5">
                <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-4 text-sm leading-6 text-blue-800">
                  Si existe una cuenta asociada a ese correo, recibirás un email
                  con las instrucciones para recuperar tu contraseña. Revisá
                  también la carpeta de spam.
                </div>

                <Link
                  href="/auth/login"
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Volver al inicio de sesión
                </Link>
              </div>
            ) : (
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
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar enlace de recuperación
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
