import {
  CalendarDays,
  FolderOpen,
  Timer,
  Wallet,
} from "lucide-react";

import { dashboardStats } from "@/components/_core/dashboard/home/data";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const icons = {
  wallet: Wallet,
  users: FolderOpen,
  calendar: CalendarDays,
  timer: Timer,
};

export function StatsGrid() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {dashboardStats.map((stat) => {
        const Icon = icons[stat.icon];

        return (
          <Card
            key={stat.id}
            className="rounded-2xl border-0 bg-white shadow-sm ring-1 ring-black/5"
          >
            <CardContent className="flex items-start justify-between gap-3 pt-4">
              <div className="min-w-0 space-y-1">
                <p className="text-xs text-healiu-dark">{stat.label}</p>
                <p className="text-xl font-semibold tracking-tight text-healiu-dark-dark">
                  {stat.value}
                </p>
                <p
                  className={cn(
                    "text-xs font-medium",
                    stat.hintTone === "positive" && "text-emerald-600",
                    stat.hintTone === "negative" && "text-red-500",
                    stat.hintTone === "muted" && "text-healiu-dark",
                  )}
                >
                  {stat.hint}
                </p>
              </div>
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-healiu-blue-light text-healiu-blue">
                <Icon className="size-4" />
              </span>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
