"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, LogOut, Mail, RefreshCw } from "lucide-react";

import { authClient } from "@/src/lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function VerifyEmailForm() {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [isSending, setIsSending] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Redirect if no session or is already verified
  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.replace("/auth/login");
      return;
    }

    if (session.user.emailVerified) {
      router.replace("/space");
    }
  }, [isPending, session, router]);

  useEffect(() => {
    if (!session || session.user.emailVerified) return;

    const interval = window.setInterval(async () => {
      try {
        const { data } = await authClient.getSession();

        if (data?.user.emailVerified) {
          router.replace("/space");
        }
      } catch {}
    }, 5000);

    return () => window.clearInterval(interval);
  }, [session, router]);

  useEffect(() => {
    if (cooldown <= 0) return;

    const timeout = window.setTimeout(() => {
      setCooldown((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearTimeout(timeout);
  }, [cooldown]);

  const handleResendEmail = async () => {
    if (!session || isSending || cooldown > 0) return;

    setIsSending(true);
    setMessage("");
    setError("");

    try {
      const { error } = await authClient.sendVerificationEmail({
        email: session.user.email,
        callbackURL: `${window.location.origin}/`,
      });

      if (error) {
        setError("No pudimos enviar el correo. Intentá nuevamente.");
        return;
      }

      setMessage("¡Correo enviado! Revisá también tu carpeta de spam.");
      setCooldown(60);
    } catch {
      setError("Ocurrió un error al enviar el correo. Intentá nuevamente.");
    } finally {
      setIsSending(false);
    }
  };

  const handleSignOut = async () => {
    setIsSigningOut(true);

    try {
      await authClient.signOut();
      router.replace("/auth/login");
    } catch {
      setError("No pudimos cerrar tu sesión. Intentá nuevamente.");
      setIsSigningOut(false);
    }
  };

  if (isPending || !session || session.user.emailVerified) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fafbfc]">
        <Loader2 className="size-7 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fafbfc] px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-7 flex items-center justify-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
            <Mail className="size-5" />
          </div>

          <span className="text-2xl font-bold tracking-tight text-slate-950">
            cuotapp<span className="text-blue-600">.</span>
          </span>
        </div>

        <Card className="rounded-3xl border-slate-200/80 bg-white shadow-xl shadow-slate-200/40">
          <CardHeader className="items-center space-y-3 px-6 pb-2 pt-8 text-center sm:px-8">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Mail className="size-7" />
            </div>

            <CardTitle className="text-2xl font-bold tracking-tight text-slate-950">
              Verificá tu correo electrónico
            </CardTitle>

            <CardDescription className="text-sm leading-6 text-slate-500">
              Para comenzar a utilizar Cuotapp necesitamos confirmar que tenés
              acceso a tu dirección de correo electrónico.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-5 px-6 pb-8 pt-5 sm:px-8">
            <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-center">
              <p className="mb-1 text-xs font-medium text-blue-700">
                Enviamos el correo de verificación a
              </p>

              <p className="break-all text-sm font-semibold text-slate-900">
                {session.user.email}
              </p>
            </div>

            <p className="text-center text-sm leading-6 text-slate-500">
              Revisá tu bandeja de entrada y hacé clic en el enlace que te
              enviamos. Si no lo encontrás, comprobá también la carpeta de spam.
            </p>

            {message && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                {message}
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <Button
              type="button"
              onClick={handleResendEmail}
              disabled={isSending || cooldown > 0}
              className="h-12 w-full rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
            >
              {isSending ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Enviando correo...
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 size-4" />
                  {cooldown > 0
                    ? `Reenviar en ${cooldown}s`
                    : "Reenviar correo de verificación"}
                </>
              )}
            </Button>

            <div className="border-t border-slate-100 pt-4">
              <Button
                type="button"
                variant="ghost"
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="h-10 w-full rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              >
                {isSigningOut ? (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                ) : (
                  <LogOut className="mr-2 size-4" />
                )}
                Cerrar sesión
              </Button>
            </div>
          </CardContent>
        </Card>

        <p className="mt-7 text-center text-xs text-slate-400">
          Organizá tus finanzas con Cuotapp.
        </p>
      </div>
    </main>
  );
}
