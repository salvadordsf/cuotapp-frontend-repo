"use client";

import { useState } from "react";
import { Check, Copy, Info } from "lucide-react";
import { toast } from "sonner";

interface ProfileShareIdProps {
  userId: string;
}

export function ProfileShareId({ userId }: ProfileShareIdProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(userId);
      setCopied(true);
      toast.success("ID copiado al portapapeles");

      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("No se pudo copiar el ID");
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/20 sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Info className="size-5" aria-hidden="true" />
        </div>

        <div>
          <h3 className="text-sm font-bold text-slate-950">Tu identificador</h3>
          <p className="text-xs text-slate-500">
            Identificador único de tu cuenta
          </p>
        </div>
      </div>

      <p className="mb-5 text-sm leading-6 text-slate-500">
        Compartí este ID con alguien para que pueda encontrarte y agregarte a
        uno de sus espacios.
      </p>

      <div className="flex min-w-0 flex-col gap-3 sm:flex-row">
        <code className="flex min-h-11 min-w-0 flex-1 items-center break-all rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-600 sm:text-sm">
          {userId}
        </code>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
            copied
              ? "border border-blue-200 bg-blue-50 text-blue-700"
              : "bg-blue-600 text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700"
          }`}
        >
          {copied ? (
            <>
              <Check className="size-4" aria-hidden="true" />
              Copiado
            </>
          ) : (
            <>
              <Copy className="size-4" aria-hidden="true" />
              Copiar ID
            </>
          )}
        </button>
      </div>
    </div>
  );
}
