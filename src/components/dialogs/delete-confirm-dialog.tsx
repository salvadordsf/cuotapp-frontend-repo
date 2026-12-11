"use client";

import type { ReactNode } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface DeleteConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;

  title: string;
  description: ReactNode;

  warningTitle: string;
  warningContent: ReactNode;
  warningIcon?: ReactNode;

  confirmLabel: string;
  loadingLabel?: string;
  isLoading: boolean;
  confirmDisabled?: boolean;
}

export function DeleteConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  title,
  description,
  warningTitle,
  warningContent,
  warningIcon,
  confirmLabel,
  loadingLabel = "Eliminando...",
  isLoading,
  confirmDisabled = false,
}: DeleteConfirmDialogProps) {
  return (
    <AlertDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isLoading) {
          onOpenChange(nextOpen);
        }
      }}
    >
      <AlertDialogContent className="gap-6 rounded-2xl border-slate-200 p-6 sm:max-w-md">
        <AlertDialogHeader className="space-y-3 text-left">
          <div className="flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <AlertTriangle className="size-6" />
          </div>

          <AlertDialogTitle className="text-lg font-semibold tracking-tight text-slate-950">
            {title}
          </AlertDialogTitle>

          <AlertDialogDescription className="text-sm leading-relaxed text-slate-500">
            {description}
          </AlertDialogDescription>

          <div className="rounded-xl border border-red-100 bg-red-50/60 p-3 text-sm text-slate-600">
            <div className="mb-2 flex items-center gap-2 font-medium text-red-700">
              {warningIcon}
              {warningTitle}
            </div>

            <div className="space-y-1">{warningContent}</div>
          </div>

          <p className="text-sm font-medium text-slate-700">
            Esta acción no se puede deshacer.
          </p>
        </AlertDialogHeader>

        <AlertDialogFooter className="-mx-6 -mb-6 mt-0 flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:flex-row sm:justify-end">
          <AlertDialogCancel
            disabled={isLoading}
            className="mt-0 border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            Cancelar
          </AlertDialogCancel>

          <Button
            type="button"
            variant="destructive"
            disabled={isLoading || confirmDisabled}
            onClick={onConfirm}
          >
            {isLoading && <Loader2 className="mr-2 size-4 animate-spin" />}

            {isLoading ? loadingLabel : confirmLabel}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
