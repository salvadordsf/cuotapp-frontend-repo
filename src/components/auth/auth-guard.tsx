"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

import { authClient } from "@/src/lib/auth-client";

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { data: session, isPending } = authClient.useSession();

  const currentUrl = searchParams.toString()
    ? `${pathname}?${searchParams.toString()}`
    : pathname;

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      const redirect = encodeURIComponent(currentUrl);
      router.replace(`/auth/login?redirect=${redirect}`);
      return;
    }

    if (!session.user.emailVerified) {
      router.replace("/auth/verify-email");
    }
  }, [isPending, session, currentUrl, router]);

  if (isPending || !session || !session.user.emailVerified) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fafbfc]">
        <Loader2 className="size-7 animate-spin text-blue-600" />
      </div>
    );
  }

  return <>{children}</>;
}
