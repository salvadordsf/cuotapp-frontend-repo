"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Layers3 } from "lucide-react";

import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";

import { FormField } from "@/src/components/forms/form-field";
import { FormDialogHeader } from "@/src/components/forms/form-dialog-header";
import { FormDialogFooter } from "@/src/components/forms/form-dialog-footer";

import {
  CreateSpaceSchema,
  type ICreateSpace,
} from "../../schemas/spaces-schema";
import { useCreateSpace } from "../../services/spaces-mutations";
import { getApiErrorMessage } from "../../utils/space-utils";

interface CreateSpaceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateSpaceDialog({
  open,
  onOpenChange,
}: CreateSpaceDialogProps) {
  const createSpaceMutation = useCreateSpace();

  const form = useForm<ICreateSpace>({
    resolver: zodResolver(CreateSpaceSchema),
    defaultValues: {
      name: "",
    },
  });

  useEffect(() => {
    if (!open) {
      form.reset({ name: "" });
    }
  }, [open, form]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && !createSpaceMutation.isPending) {
      form.reset({ name: "" });
    }

    onOpenChange(nextOpen);
  };

  const onSubmit = async (values: ICreateSpace) => {
    try {
      await createSpaceMutation.mutateAsync(values);

      toast.success("Espacio creado correctamente.");
      form.reset({ name: "" });
      onOpenChange(false);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  const nameError = form.formState.errors.name?.message;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="gap-6 rounded-2xl border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/10 sm:max-w-md sm:p-7">
        <DialogHeader className="text-left">
          <FormDialogHeader
            icon={<Layers3 className="size-5" />}
            title="Crear un espacio"
            description="Dale un nombre para empezar a organizar tus tarjetas y compartir gastos con otras personas."
            iconContainerClassName="size-11 rounded-xl bg-blue-50 text-blue-600"
            className="flex-col gap-3"
          />
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            label="Nombre del espacio"
            htmlFor="space-name"
            error={nameError}
            description={!nameError ? "Máximo 100 caracteres." : undefined}
            className="space-y-2"
          >
            <Input
              id="space-name"
              autoFocus
              autoComplete="off"
              maxLength={100}
              placeholder="Ej. Casa, Viaje a Brasil..."
              {...form.register("name")}
              aria-invalid={Boolean(nameError)}
              className="h-11 rounded-xl border-slate-200 bg-white text-sm shadow-none placeholder:text-slate-400 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
            />
          </FormField>

          <FormDialogFooter
            onCancel={() => handleOpenChange(false)}
            isLoading={createSpaceMutation.isPending}
            submitLabel="Crear espacio"
            loadingLabel="Creando..."
          />
        </form>
      </DialogContent>
    </Dialog>
  );
}
