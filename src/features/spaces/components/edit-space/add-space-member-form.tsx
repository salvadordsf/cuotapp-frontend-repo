"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Plus, UserPlus } from "lucide-react";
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

import { useAddSpaceMember } from "../../services/spaces-mutations";
import {
  ISpaceMemberInput,
  SpaceMemberSchema,
} from "../../schemas/spaces-schema";
import { getApiErrorMessage } from "../../utils/space-utils";

interface AddSpaceMemberFormProps {
  spaceId: string;
}

export function AddSpaceMemberForm({ spaceId }: AddSpaceMemberFormProps) {
  const addMemberMutation = useAddSpaceMember(spaceId);

  const form = useForm<ISpaceMemberInput>({
    resolver: zodResolver(SpaceMemberSchema),
    defaultValues: {
      userId: "",
    },
  });

  const handleAddMember = async (values: ISpaceMemberInput) => {
    try {
      await addMemberMutation.mutateAsync(values);

      form.reset({ userId: "" });
      toast.success("Miembro agregado al espacio.");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  const userIdError = form.formState.errors.userId?.message;

  return (
    <Card className="rounded-2xl border-slate-200 bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base text-slate-900">
          <span className="flex size-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <UserPlus className="size-4" />
          </span>
          Agregar miembros
        </CardTitle>

        <CardDescription className="text-slate-500">
          Por ahora necesitás el identificador UUID del usuario.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={form.handleSubmit(handleAddMember)}
          className="space-y-4"
        >
          <FormField
            label="ID del usuario"
            htmlFor="space-member-id"
            error={userIdError}
            className="space-y-1.5"
          >
            <Input
              id="space-member-id"
              placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
              {...form.register("userId")}
              aria-invalid={Boolean(userIdError)}
              className="border-slate-200 bg-white font-mono text-xs focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
            />
          </FormField>

          <Button
            type="submit"
            size="sm"
            disabled={addMemberMutation.isPending}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            {addMemberMutation.isPending ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <Plus className="mr-2 size-4" />
            )}
            Agregar miembro
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
