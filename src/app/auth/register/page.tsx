import { Suspense } from "react";
import type { Metadata } from "next";

import { Spinner } from "@/components/ui/spinner";
import RegisterForm from "@/src/features/auth/components/register/auth-register-form";
import { GuestGuard } from "@/src/components/auth/guest-guard";

export const metadata: Metadata = {
  title: "Registrarse",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <GuestGuard>
        <RegisterForm />
      </GuestGuard>
    </Suspense>
  );
}
