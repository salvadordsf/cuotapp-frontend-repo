"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { CalendarDays, CreditCard, Receipt, Repeat } from "lucide-react";

import {
  createPurchaseFormSchema,
  CreatePurchaseSchema,
  UpdatePurchaseSchema,
  type ICreatePurchase,
  type IUpdatePurchase,
} from "@/src/features/purchase/schemas/purchase-schema";

import type { IPurchase } from "@/src/features/purchase/types/purchase.types";

import {
  useCreatePurchase,
  useUpdatePurchase,
} from "@/src/features/purchase/services/purchase-mutations";

import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { FormField } from "@/src/components/forms/form-field";
import { FormDialogHeader } from "@/src/components/forms/form-dialog-header";
import { FormDialogFooter } from "@/src/components/forms/form-dialog-footer";
import { getDateValue } from "@/src/util/get-date-value";

interface PurchaseFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  spaceId: string;
  cardId: string;
  purchase?: IPurchase | null;
}

type PurchaseFormValues = {
  name: string;
  description: string;
  date: string;
  isMonthly: boolean;
  installments: string;
  totalAmount: string;
  installmentAmount: string;
};

export const PurchaseFormDialog = ({
  open,
  onOpenChange,
  spaceId,
  cardId,
  purchase,
}: PurchaseFormDialogProps) => {
  const isEditing = Boolean(purchase);

  const createMutation = useCreatePurchase();
  const updateMutation = useUpdatePurchase();

  const isPending = createMutation.isPending || updateMutation.isPending;

  const schema = useMemo(
    () =>
      createPurchaseFormSchema(isEditing, purchase?.isMonthly ?? false, cardId),
    [isEditing, purchase?.isMonthly, cardId],
  );

  const form = useForm<PurchaseFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      description: "",
      date: getDateValue(),
      isMonthly: false,
      installments: "1",
      totalAmount: "",
      installmentAmount: "0",
    },
  });

  const isMonthly = form.watch("isMonthly");
  const installments = form.watch("installments");
  const totalAmount = form.watch("totalAmount");

  useEffect(() => {
    if (!open) return;

    if (purchase) {
      form.reset({
        name: purchase.name,
        description: purchase.description ?? "",
        date: getDateValue(purchase.date),
        isMonthly: purchase.isMonthly,
        installments: String(purchase.installments ?? 1),
        totalAmount:
          purchase.totalAmount !== null ? String(purchase.totalAmount) : "",
        installmentAmount: String(purchase.installmentAmount ?? 0),
      });
    } else {
      form.reset({
        name: "",
        description: "",
        date: getDateValue(),
        isMonthly: false,
        installments: "1",
        totalAmount: "",
        installmentAmount: "0",
      });
    }
  }, [open, purchase, form]);

  useEffect(() => {
    if (isMonthly || !totalAmount.trim()) return;

    const total = Number(totalAmount);
    const quantity = Number(installments);

    if (
      Number.isFinite(total) &&
      total > 0 &&
      Number.isInteger(quantity) &&
      quantity > 0
    ) {
      form.setValue("installmentAmount", (total / quantity).toFixed(2), {
        shouldValidate: true,
      });
    }
  }, [totalAmount, installments, isMonthly, form]);

  const onSubmit = (values: PurchaseFormValues) => {
    if (isEditing && purchase) {
      const data: IUpdatePurchase = {
        name: values.name,
        description: values.description.trim() || null,
        date: values.date,
        ...(purchase.isMonthly
          ? {
              installmentAmount: Number(values.installmentAmount),
            }
          : {
              installments: Number(values.installments),
              installmentAmount: Number(values.installmentAmount),
            }),
      };

      updateMutation.mutate(
        {
          id: purchase.id,
          data,
          spaceId,
        },
        {
          onSuccess: () => onOpenChange(false),
        },
      );

      return;
    }

    const purchaseData = values.isMonthly
      ? {
          name: values.name,
          description: values.description.trim() || null,
          date: values.date,
          isMonthly: true as const,
          cardId,
          installments: null,
          totalAmount: null,
          installmentAmount: Number(values.installmentAmount),
        }
      : {
          name: values.name,
          description: values.description.trim() || null,
          date: values.date,
          isMonthly: false as const,
          cardId,
          installments: Number(values.installments),
          ...(values.totalAmount.trim()
            ? { totalAmount: Number(values.totalAmount) }
            : { installmentAmount: Number(values.installmentAmount) }),
        };

    const parsed = CreatePurchaseSchema.parse(purchaseData);

    createMutation.mutate(
      {
        data: parsed as ICreatePurchase,
        spaceId,
      },
      {
        onSuccess: () => onOpenChange(false),
      },
    );
  };

  const handleTypeChange = (monthly: boolean) => {
    form.setValue("isMonthly", monthly);
    form.clearErrors();
  };

  const errors = form.formState.errors;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] gap-6 overflow-y-auto rounded-2xl border-slate-200 p-6 sm:max-w-lg">
        <DialogHeader className="text-left">
          <FormDialogHeader
            icon={
              isEditing ? (
                <Receipt className="size-6" />
              ) : (
                <CreditCard className="size-6" />
              )
            }
            title={isEditing ? "Editar compra" : "Nueva compra o gasto"}
            description="Registrá una compra en cuotas o un gasto mensual."
          />
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            label="Nombre"
            htmlFor="purchase-name"
            error={errors.name?.message}
          >
            <Input
              id="purchase-name"
              {...form.register("name")}
              placeholder="Ej. Televisor"
              className="border-slate-200 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
            />
          </FormField>

          <FormField
            label="Descripción"
            htmlFor="purchase-description"
            error={errors.description?.message}
          >
            <Textarea
              id="purchase-description"
              {...form.register("description")}
              placeholder="Descripción opcional..."
              rows={2}
              className="resize-none border-slate-200 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
            />
          </FormField>

          <FormField
            label="Fecha de compra"
            htmlFor="purchase-date"
            error={errors.date?.message}
          >
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

              <Input
                id="purchase-date"
                type="date"
                {...form.register("date")}
                className="border-slate-200 pl-10 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
              />
            </div>
          </FormField>

          {!isEditing && (
            <div className="space-y-2.5">
              <p className="text-sm font-medium text-slate-700">
                Tipo de gasto
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleTypeChange(false)}
                  aria-pressed={!isMonthly}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium transition-colors ${
                    !isMonthly
                      ? "border-blue-200 bg-blue-50 text-blue-700 ring-1 ring-blue-100"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <CreditCard className="size-4" />
                  En cuotas
                </button>

                <button
                  type="button"
                  onClick={() => handleTypeChange(true)}
                  aria-pressed={isMonthly}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium transition-colors ${
                    isMonthly
                      ? "border-blue-200 bg-blue-50 text-blue-700 ring-1 ring-blue-100"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Repeat className="size-4" />
                  Mensual
                </button>
              </div>
            </div>
          )}

          {isMonthly ? (
            <FormField
              label="Importe mensual"
              htmlFor="purchase-monthly-amount"
              error={errors.installmentAmount?.message}
            >
              <Input
                id="purchase-monthly-amount"
                type="number"
                min="0.01"
                step="0.01"
                {...form.register("installmentAmount")}
                className="border-slate-200 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
              />
            </FormField>
          ) : (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <FormField
                label="Cantidad de cuotas"
                htmlFor="purchase-installments"
                error={errors.installments?.message}
              >
                <Input
                  id="purchase-installments"
                  type="number"
                  min="1"
                  max="120"
                  {...form.register("installments")}
                  disabled={isEditing && purchase?.isMonthly}
                  className="border-slate-200 bg-white focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                />
              </FormField>

              <FormField
                label="Importe total (opcional)"
                htmlFor="purchase-total-amount"
                error={errors.totalAmount?.message}
              >
                <Input
                  id="purchase-total-amount"
                  type="number"
                  min="0.01"
                  step="0.01"
                  {...form.register("totalAmount")}
                  placeholder="Ej. 120000"
                  className="border-slate-200 bg-white focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                />
              </FormField>

              <FormField
                label="Importe de cada cuota"
                htmlFor="purchase-installment-amount"
                error={errors.installmentAmount?.message}
              >
                <Input
                  id="purchase-installment-amount"
                  type="number"
                  min="0.01"
                  step="0.01"
                  {...form.register("installmentAmount", {
                    onChange: () => {
                      if (form.getValues("totalAmount")) {
                        form.setValue("totalAmount", "");
                      }
                    },
                  })}
                  className="border-slate-200 bg-white focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                />
              </FormField>

              <p className="text-xs leading-relaxed text-slate-500">
                Podés ingresar el importe total o el importe de cada cuota. Si
                ingresás el total, calculamos automáticamente el valor de cada
                cuota.
              </p>
            </div>
          )}

          <FormDialogFooter
            onCancel={() => onOpenChange(false)}
            isLoading={isPending}
            submitLabel={isEditing ? "Guardar cambios" : "Crear compra"}
            loadingLabel="Guardando..."
          />
        </form>
      </DialogContent>
    </Dialog>
  );
};
