"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Search, UserPlus, X } from "lucide-react";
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

import { getApiErrorMessage, getInvitationErrorMessage } from "../../utils/space-utils";
import { useSendSpaceInvitation } from "@/src/features/space-invitation/services/space-invitation-mutations";
import {
  CreateSpaceInvitationSchema,
  type ICreateSpaceInvitation,
} from "@/src/features/space-invitation/schemas/space-invitation-schemas";
import { useSearchUsers } from "@/src/features/users/services/users-queries";
import type { IUserSearchResult } from "@/src/features/users/types/user.types";
import { getInitials } from "@/src/util/get-initials";

interface AddSpaceMemberFormProps {
  spaceId: string;
}

export function AddSpaceMemberForm({ spaceId }: AddSpaceMemberFormProps) {
  const [search, setSearch] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [selectedUser, setSelectedUser] = useState<IUserSearchResult | null>(
    null,
  );

  const invitationMutation = useSendSpaceInvitation();

  const form = useForm<ICreateSpaceInvitation>({
    resolver: zodResolver(CreateSpaceInvitationSchema),
    defaultValues: {
      spaceId,
      inviteeId: "",
    },
  });

  const {
    data: searchResponse,
    isFetching: isSearching,
    isError: isSearchError,
  } = useSearchUsers(searchEmail, !selectedUser && !!searchEmail);

  const users = searchResponse?.success === true ? searchResponse.data : [];

  const zEmailIsValid = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSearch = () => {
    const email = search.trim().toLowerCase();

    if (!zEmailIsValid(email)) {
      toast.error("Ingresá un email válido para buscar.");
      return;
    }

    setSelectedUser(null);
    form.setValue("inviteeId", "");
    setSearchEmail(email);
  };

  const handleSelectUser = (user: IUserSearchResult) => {
    setSelectedUser(user);
    setSearchEmail("");
    setSearch("");

    form.setValue("inviteeId", user.id, {
      shouldValidate: true,
    });
  };

  const handleRemoveSelectedUser = () => {
    setSelectedUser(null);
    setSearchEmail("");

    form.setValue("inviteeId", "", {
      shouldValidate: true,
    });
  };

  const handleSendInvitation = async (values: ICreateSpaceInvitation) => {
    try {
      await invitationMutation.mutateAsync(values);

      form.reset({
        spaceId,
        inviteeId: "",
      });

      setSelectedUser(null);
      setSearch("");
      setSearchEmail("");

      toast.success("Invitación enviada correctamente.");
    } catch (error) {
      toast.error(getInvitationErrorMessage(error));
    }
  };

  const showResults = !!searchEmail && !isSearching && !isSearchError;

  return (
    <Card className="rounded-2xl border-slate-200 bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base text-slate-900">
          <span className="flex size-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <UserPlus className="size-4" />
          </span>
          Invitar miembros
        </CardTitle>

        <CardDescription className="text-slate-500">
          Ingresá el email completo de la persona que querés invitar a este
          espacio.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={form.handleSubmit(handleSendInvitation)}
          className="space-y-4"
        >
          <input type="hidden" {...form.register("spaceId")} />
          <input type="hidden" {...form.register("inviteeId")} />

          <FormField
            label="Email del usuario"
            htmlFor="space-invitation-search"
            className="space-y-1.5"
          >
            <div className="flex gap-2">
              <Input
                id="space-invitation-search"
                type="email"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setSearchEmail("");
                  setSelectedUser(null);

                  form.setValue("inviteeId", "");
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !selectedUser) {
                    event.preventDefault();
                    handleSearch();
                  }
                }}
                placeholder="persona@ejemplo.com"
                disabled={invitationMutation.isPending || isSearching}
                autoComplete="off"
                className="border-slate-200 bg-white focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
              />

              <Button
                type="button"
                onClick={handleSearch}
                disabled={
                  !search.trim() || invitationMutation.isPending || isSearching
                }
                variant="outline"
                className="shrink-0 border-slate-200"
              >
                {isSearching ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Search className="size-4" />
                )}
                <span className="ml-2 hidden sm:inline">Buscar</span>
              </Button>
            </div>
          </FormField>

          {isSearching && (
            <div className="flex items-center gap-2 py-2 text-sm text-slate-500">
              <Loader2 className="size-4 animate-spin" />
              Buscando cuenta...
            </div>
          )}

          {isSearchError && (
            <p className="py-2 text-sm text-red-600">
              No pudimos realizar la búsqueda. Intentá nuevamente.
            </p>
          )}

          {showResults && users.length === 0 && (
            <p className="py-2 text-sm text-slate-500">
              No encontramos una cuenta verificada con ese email.
            </p>
          )}

          {showResults && users.length > 0 && !selectedUser && (
            <div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200">
              {users.map((user) => (
                <button
                  key={user.id}
                  type="button"
                  onClick={() => handleSelectUser(user)}
                  className="flex w-full items-center gap-3 p-3 text-left transition-colors hover:bg-slate-50"
                >
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name}
                      className="size-9 shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                      {getInitials(user.name)}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-500">Cuenta encontrada</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {selectedUser && (
            <div className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50/50 p-3">
              <div className="flex min-w-0 items-center gap-3">
                {selectedUser.image ? (
                  <img
                    src={selectedUser.image}
                    alt={selectedUser.name}
                    className="size-9 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                    {getInitials(selectedUser.name)}
                  </div>
                )}

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {selectedUser.name}
                  </p>
                  <p className="text-xs text-slate-500">Usuario seleccionado</p>
                </div>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={handleRemoveSelectedUser}
                disabled={invitationMutation.isPending}
                aria-label="Quitar usuario seleccionado"
                className="size-8 shrink-0 text-slate-500 hover:text-red-600"
              >
                <X className="size-4" />
              </Button>
            </div>
          )}

          <Button
            type="submit"
            size="sm"
            disabled={!selectedUser || invitationMutation.isPending}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            {invitationMutation.isPending ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <UserPlus className="mr-2 size-4" />
            )}
            Enviar invitación
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
