import { Suspense } from "react";
import type { Metadata } from "next";

import { Spinner } from "@/components/ui/spinner";
import LoginForm from "@/src/features/auth/components/login/auth-login-form";
import { GuestGuard } from "@/src/components/auth/guest-guard";

export const metadata: Metadata = {
  title: "Iniciar sesión",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <GuestGuard>
        <Suspense fallback={<Spinner />}>
          <LoginForm />
        </Suspense>
      </GuestGuard>
    </Suspense>
  );
}
