import { z } from "zod";

const positiveAmount = z.number().positive("El importe debe ser mayor a cero.");

const baseFields = {
  name: z
    .string()
    .trim()
    .min(1, "El nombre es obligatorio.")
    .max(120, "El nombre no puede superar los 120 caracteres."),

  description: z
    .string()
    .trim()
    .max(500, "La descripción no puede superar los 500 caracteres.")
    .nullable()
    .optional(),

  date: z.iso.date("Ingresá una fecha válida."),
};

export const CreatePurchaseSchema = z.discriminatedUnion("isMonthly", [
  // Gasto mensual
  z
    .object({
      ...baseFields,

      isMonthly: z.literal(true),

      cardId: z.string().uuid(),

      installments: z.null().optional(),

      totalAmount: z.null().optional(),

      installmentAmount: positiveAmount,
    })
    .strict(),

  // Compra tradicional
  z
    .object({
      ...baseFields,

      isMonthly: z.literal(false),

      cardId: z.string().uuid(),

      installments: z
        .number()
        .int()
        .min(1, "Debe tener al menos una cuota.")
        .max(120, "No puede superar las 120 cuotas."),

      totalAmount: positiveAmount.optional(),

      installmentAmount: positiveAmount.optional(),
    })
    .strict()
    .refine(
      (data) =>
        Number(data.totalAmount !== undefined) +
          Number(data.installmentAmount !== undefined) ===
        1,
      {
        message:
          "Ingresá el importe total o el importe de cada cuota, pero no ambos.",
        path: ["totalAmount"],
      },
    ),
]);

export const UpdatePurchaseSchema = z
  .object({
    name: baseFields.name.optional(),

    description: baseFields.description,

    date: baseFields.date.optional(),

    installments: z
      .number()
      .int()
      .min(1, "Debe haber al menos una cuota.")
      .max(120, "No puede superar las 120 cuotas.")
      .optional(),

    totalAmount: positiveAmount.optional(),

    installmentAmount: positiveAmount.optional(),
  })
  .strict()
  .refine(
    (data) =>
      !(data.totalAmount !== undefined && data.installmentAmount !== undefined),
    {
      message:
        "No podés modificar el importe total y el importe de cuota al mismo tiempo.",
      path: ["totalAmount"],
    },
  )
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debés modificar al menos un campo.",
  });

export type ICreatePurchase = z.output<typeof CreatePurchaseSchema>;

export type IUpdatePurchase = z.output<typeof UpdatePurchaseSchema>;

export const createPurchaseFormSchema = (
  isEditing: boolean,
  isMonthlyPurchase: boolean,
  cardId: string,
) =>
  z
    .object({
      name: z.string(),
      description: z.string(),
      date: z.string(),
      isMonthly: z.boolean(),
      installments: z.string(),
      totalAmount: z.string(),
      installmentAmount: z.string(),
    })
    .superRefine((values, ctx) => {
      const installmentAmount = Number(values.installmentAmount);
      const installments = Number(values.installments);
      const description = values.description.trim() || null;

      const result = isEditing
        ? UpdatePurchaseSchema.safeParse({
            name: values.name,
            description,
            date: values.date,
            ...(isMonthlyPurchase ? {} : { installments }),
            installmentAmount,
          })
        : CreatePurchaseSchema.safeParse(
            values.isMonthly
              ? {
                  name: values.name,
                  description,
                  date: values.date,
                  isMonthly: true,
                  cardId,
                  installments: null,
                  totalAmount: null,
                  installmentAmount,
                }
              : {
                  name: values.name,
                  description,
                  date: values.date,
                  isMonthly: false,
                  cardId,
                  installments,
                  ...(values.totalAmount.trim()
                    ? { totalAmount: Number(values.totalAmount) }
                    : { installmentAmount }),
                },
          );

      if (!result.success) {
        result.error.issues.forEach((issue) => {
          ctx.addIssue({
            code: "custom",
            path: issue.path,
            message: issue.message,
          });
        });
      }
    });
