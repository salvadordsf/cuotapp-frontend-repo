"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Pencil } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { FormField } from "@/src/components/forms/form-field";

import {
  ISpace,
  IUpdateSpace,
  UpdateSpaceSchema,
} from "../../schemas/spaces-schema";
import { useUpdateSpace } from "../../services/spaces-mutations";
import { getApiErrorMessage } from "../../utils/space-utils";

interface EditSpaceNameFormProps {
  space: ISpace;
}

export function EditSpaceNameForm({ space }: EditSpaceNameFormProps) {
  const updateMutation = useUpdateSpace(space.id);

  const form = useForm<IUpdateSpace>({
    resolver: zodResolver(UpdateSpaceSchema),
    defaultValues: {
      name: space.name,
    },
  });

  const name = form.watch("name");

  useEffect(() => {
    form.reset({ name: space.name });
  }, [space.name, form.reset]);

  const handleRename = async (values: IUpdateSpace) => {
    try {
      await updateMutation.mutateAsync(values);
      toast.success("Nombre del espacio actualizado.");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  const nameError = form.formState.errors.name?.message;

  return (
    <Card className="rounded-2xl border-slate-200 bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base text-slate-900">
          <span className="flex size-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Pencil className="size-4" />
          </span>
          Nombre del espacio
        </CardTitle>

        <CardDescription className="text-slate-500">
          Podés cambiar el nombre cuando quieras.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={form.handleSubmit(handleRename)} className="space-y-4">
          <FormField
            label="Nombre"
            htmlFor="edit-space-name"
            error={nameError}
            className="space-y-1.5"
          >
            <Input
              id="edit-space-name"
              {...form.register("name")}
              maxLength={100}
              aria-invalid={Boolean(nameError)}
              className="border-slate-200 bg-white focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
            />
          </FormField>

          <Button
            type="submit"
            size="sm"
            disabled={updateMutation.isPending || name?.trim() === space.name}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            {updateMutation.isPending && (
              <Loader2 className="mr-2 size-4 animate-spin" />
            )}
            Guardar nombre
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
