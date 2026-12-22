"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

import { authClient } from "@/src/lib/auth-client";

interface GuestGuardProps {
  children: React.ReactNode;
}

export function GuestGuard({ children }: GuestGuardProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, isPending } = authClient.useSession();

  const redirectParam = searchParams.get("redirect");

  const redirect =
    redirectParam?.startsWith("/") && !redirectParam.startsWith("//")
      ? redirectParam
      : "/space";

  useEffect(() => {
    if (isPending || !session) return;

    if (!session.user.emailVerified) {
      router.replace("/auth/verify-email");
      return;
    }

    router.replace(redirect);
  }, [isPending, session, redirect, router]);

  if (isPending || session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fafbfc]">
        <Loader2 className="size-7 animate-spin text-blue-600" />
      </div>
    );
  }

  return <>{children}</>;
}
