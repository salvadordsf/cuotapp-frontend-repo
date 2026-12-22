import ResetPasswordForm from "@/src/features/auth/forgot-password/reset-password-form";
import { Suspense } from "react";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fafbfc]" />}>
      <ResetPasswordForm />
    </Suspense>
  );
}