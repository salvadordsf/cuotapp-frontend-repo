import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

interface FormDialogFooterProps {
  cancelLabel?: string;
  submitLabel?: string;
  loadingLabel?: string;
  isLoading?: boolean;
  submitDisabled?: boolean;
  cancelDisabled?: boolean;
  showCancel?: boolean;
  onCancel?: () => void;
  className?: string;
}

export function FormDialogFooter({
  cancelLabel = "Cancelar",
  submitLabel = "Guardar",
  loadingLabel = "Guardando...",
  isLoading = false,
  submitDisabled = false,
  cancelDisabled = false,
  showCancel = true,
  onCancel,
  className = "",
}: FormDialogFooterProps) {
  return (
    <DialogFooter
      className={`-mx-6 -mb-6 mt-0 flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:flex-row sm:justify-end ${className}`}
    >
      {showCancel && (
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading || cancelDisabled}
          className="rounded-xl border-slate-200"
        >
          {cancelLabel}
        </Button>
      )}

      <Button
        type="submit"
        disabled={isLoading || submitDisabled}
        className="rounded-xl bg-blue-600 text-white hover:bg-blue-700"
      >
        {isLoading && <Loader2 className="mr-2 size-4 animate-spin" />}
        {isLoading ? loadingLabel : submitLabel}
      </Button>
    </DialogFooter>
  );
}
