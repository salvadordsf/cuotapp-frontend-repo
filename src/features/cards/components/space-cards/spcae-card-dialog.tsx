"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreditCard } from "lucide-react";
import { toast } from "sonner";

import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";

import { FormField } from "@/src/components/forms/form-field";
import { FormDialogHeader } from "@/src/components/forms/form-dialog-header";
import { FormDialogFooter } from "@/src/components/forms/form-dialog-footer";

import {
  CreateCardFormSchema,
  ICard,
  ICreateCardFormValues,
  CreateCardSchema,
  UpdateCardSchema,
} from "../../schemas/cards-schema";
import { useCreateCard, useUpdateCard } from "../../services/cards-mutations";
import { getApiErrorMessage } from "@/src/features/spaces/utils/space-utils";

interface SpaceCardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  spaceId: string;
  card: ICard | null;
}

const getDefaultValues = (card: ICard | null): ICreateCardFormValues => ({
  name: card?.name ?? "",
  description: card?.description ?? "",
  lastFourDigits: card?.lastFourDigits ?? "",
  limit:
    card?.limit !== null && card?.limit !== undefined ? String(card.limit) : "",
  closingDay:
    card?.closingDay !== null && card?.closingDay !== undefined
      ? String(card.closingDay)
      : "",
  dueDay:
    card?.dueDay !== null && card?.dueDay !== undefined
      ? String(card.dueDay)
      : "",
});

export function SpaceCardDialog({
  open,
  onOpenChange,
  spaceId,
  card,
}: SpaceCardDialogProps) {
  const createMutation = useCreateCard(spaceId);
  const updateMutation = useUpdateCard(spaceId);

  const isEditing = Boolean(card);
  const isPending = createMutation.isPending || updateMutation.isPending;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm<
    ICreateCardFormValues,
    unknown,
    z.output<typeof CreateCardFormSchema>
  >({
    resolver: zodResolver(CreateCardFormSchema),
    defaultValues: getDefaultValues(card),
  });

  useEffect(() => {
    if (!open) return;

    reset(getDefaultValues(card));
    clearErrors();
  }, [open, card, reset, clearErrors]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return;

    if (!nextOpen) {
      clearErrors();
    }

    onOpenChange(nextOpen);
  };

  const onSubmit = async (data: z.output<typeof CreateCardFormSchema>) => {
    try {
      if (isEditing && card) {
        const payload = UpdateCardSchema.parse(data);

        await updateMutation.mutateAsync({
          id: card.id,
          data: payload,
        });

        toast.success("Tarjeta actualizada correctamente.");
      } else {
        const payload = CreateCardSchema.parse({
          ...data,
          spaceId,
        });

        await createMutation.mutateAsync(payload);

        toast.success("Tarjeta creada correctamente.");
      }

      onOpenChange(false);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="gap-6 rounded-2xl border-slate-200 p-6 sm:max-w-lg">
        <DialogHeader className="text-left">
          <FormDialogHeader
            icon={<CreditCard className="size-6" />}
            title={isEditing ? "Editar tarjeta" : "Agregar tarjeta"}
            description={
              isEditing
                ? "Actualizá los datos de esta tarjeta."
                : "Completá los datos para agregar una tarjeta al espacio."
            }
          />
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            label="Nombre de la tarjeta"
            htmlFor="card-name"
            error={errors.name?.message}
          >
            <Input
              id="card-name"
              autoFocus
              autoComplete="off"
              maxLength={100}
              placeholder="Ej. Visa Galicia"
              aria-invalid={!!errors.name}
              {...register("name")}
              className="border-slate-200 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
            />
          </FormField>

          <FormField
            label="Descripción"
            htmlFor="card-description"
            error={errors.description?.message}
          >
            <Input
              id="card-description"
              maxLength={500}
              placeholder="Ej. Tarjeta principal"
              aria-invalid={!!errors.description}
              {...register("description")}
              className="border-slate-200 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
            />
          </FormField>

          <FormField
            label="Últimos 4 números"
            htmlFor="card-last-digits"
            error={errors.lastFourDigits?.message}
            description="No ingreses el número completo de la tarjeta."
          >
            <Input
              id="card-last-digits"
              inputMode="numeric"
              maxLength={4}
              placeholder="1234"
              aria-invalid={!!errors.lastFourDigits}
              {...register("lastFourDigits")}
              onChange={(event) =>
                setValue(
                  "lastFourDigits",
                  event.target.value.replace(/\D/g, "").slice(0, 4),
                  { shouldDirty: true },
                )
              }
              className="border-slate-200 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
            />
          </FormField>

          <FormField
            label="Límite de crédito (ARS)"
            htmlFor="card-limit"
            error={errors.limit?.message}
          >
            <Input
              id="card-limit"
              type="number"
              min="0"
              step="0.01"
              placeholder="Ej. 1500000"
              aria-invalid={!!errors.limit}
              {...register("limit")}
              className="border-slate-200 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
            />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField
              label="Día de cierre"
              htmlFor="card-closing-day"
              error={errors.closingDay?.message}
            >
              <Input
                id="card-closing-day"
                type="number"
                min="1"
                max="31"
                step="1"
                placeholder="1 - 31"
                aria-invalid={!!errors.closingDay}
                {...register("closingDay")}
                className="border-slate-200 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
              />
            </FormField>

            <FormField
              label="Día de vencimiento"
              htmlFor="card-due-day"
              error={errors.dueDay?.message}
            >
              <Input
                id="card-due-day"
                type="number"
                min="1"
                max="31"
                step="1"
                placeholder="1 - 31"
                aria-invalid={!!errors.dueDay}
                {...register("dueDay")}
                className="border-slate-200 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
              />
            </FormField>
          </div>

          <FormDialogFooter
            onCancel={() => handleOpenChange(false)}
            isLoading={isPending}
            submitLabel={isEditing ? "Guardar cambios" : "Crear tarjeta"}
            loadingLabel="Guardando..."
          />
        </form>
      </DialogContent>
    </Dialog>
  );
}
