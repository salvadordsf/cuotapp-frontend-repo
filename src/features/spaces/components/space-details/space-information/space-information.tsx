import { CreditCard, Crown, Users } from "lucide-react";
import type { ISpace } from "../../../schemas/spaces-schema";
import { getSpaceCardsCount } from "../../../utils/space-utils";
import { SpaceMembers } from "../space-members";
import { StatCard } from "./stat-card";

interface SpaceInformationProps {
  space: ISpace;
}

export function SpaceInformation({ space }: SpaceInformationProps) {
  const cardCount = getSpaceCardsCount(space);

  if (space.isPersonal) {
    return (
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <StatCard
          icon={CreditCard}
          label="Tarjetas"
          value={`${cardCount} ${cardCount === 1 ? "tarjeta" : "tarjetas"}`}
        />

        <StatCard icon={Crown} label="Tipo de espacio" value="Personal" />
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <StatCard
        icon={Crown}
        label="Dueño"
        value={space.owner?.name || "Usuario"}
      />

      <StatCard
        icon={Users}
        label="Miembros"
        value={<SpaceMembers members={space.members} />}
      />

      <StatCard
        icon={CreditCard}
        label="Tarjetas"
        value={`${cardCount} ${cardCount === 1 ? "tarjeta" : "tarjetas"}`}
      />
    </section>
  );
}
