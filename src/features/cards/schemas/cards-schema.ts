import { z } from "zod";
import type { IPurchase } from "@/src/features/purchase/types/purchase.types";

const optionalAmount = z.number().nonnegative().nullable().optional();

const optionalDay = z
  .number()
  .int()
  .min(1, "El día mínimo es 1.")
  .max(31, "El día máximo es 31.")
  .nullable()
  .optional();

export const CreateCardSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "El nombre es obligatorio.")
      .max(100, "El nombre no puede superar los 100 caracteres."),

    description: z
      .string()
      .trim()
      .max(500, "La descripción no puede superar los 500 caracteres.")
      .nullable()
      .optional(),

    lastFourDigits: z
      .string()
      .regex(/^\d{4}$/, "Ingresá exactamente 4 dígitos.")
      .nullable()
      .optional(),

    limit: optionalAmount,

    closingDay: optionalDay,

    dueDay: optionalDay,

    spaceId: z.string().uuid(),
  })
  .strict();

export const UpdateCardSchema = CreateCardSchema.omit({
  spaceId: true,
})
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debés modificar al menos un campo.",
  });

export type ICreateCard = z.output<typeof CreateCardSchema>;

export type IUpdateCard = z.output<typeof UpdateCardSchema>;

export interface ICard {
  id: string;
  name: string;
  description: string | null;
  lastFourDigits: string | null;
  limit: number | string | null;
  closingDay: number | null;
  dueDay: number | null;
  ownerId: string;
  spaceId: string;
  createdAt: string;
  updatedAt: string;
  purchases: IPurchase[];
}

// Schema for Create Card Form
export const CreateCardFormSchema = z
  .object({
    name: z.string(),
    description: z.string(),
    lastFourDigits: z.string(),
    limit: z.string(),
    closingDay: z.string(),
    dueDay: z.string(),
  })
  .transform((values) => ({
    name: values.name,
    description: values.description.trim() || null,
    lastFourDigits: values.lastFourDigits.trim() || null,
    limit: values.limit.trim() ? Number(values.limit) : null,
    closingDay: values.closingDay.trim() ? Number(values.closingDay) : null,
    dueDay: values.dueDay.trim() ? Number(values.dueDay) : null,
  }))
  .superRefine((data, ctx) => {
    const parsed = CreateCardSchema.omit({ spaceId: true }).safeParse(data);

    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        ctx.addIssue({
          code: "custom",
          path: issue.path,
          message: issue.message,
        });
      });
    }
  });

export type ICreateCardFormValues = z.input<typeof CreateCardFormSchema>;