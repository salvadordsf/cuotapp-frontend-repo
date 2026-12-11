import { CreditCard } from "lucide-react";
import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

export function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof CreditCard;
  label: string;
  value: ReactNode;
}) {
  return (
    <Card className="rounded-2xl border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <CardContent className="flex items-center gap-4 p-5">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Icon className="size-5" />
        </div>

        <div className="min-w-0 space-y-1">
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <div className="truncate text-base font-semibold text-slate-900">
            {value}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
