import { CalendarDays } from "lucide-react";

import {
  currentTimeHour,
  scheduleAppointments,
  scheduleHours,
} from "@/components/_core/dashboard/home/data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const dayStart = 9;
const dayEnd = 17;
const daySpan = dayEnd - dayStart;

function hourToPercent(hour: number) {
  return ((hour - dayStart) / daySpan) * 100;
}

export function AppointmentSchedule() {
  const nowLeft = hourToPercent(currentTimeHour);

  return (
    <Card className="rounded-2xl border-0 bg-white shadow-sm ring-1 ring-black/5">
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0 pb-2">
        <CardTitle className="text-base font-semibold text-healiu-dark-dark">
          Appointment schedule
        </CardTitle>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full bg-healiu-neutral px-3 py-1.5 text-sm text-healiu-dark-dark"
        >
          August 15, 2026
          <CalendarDays className="size-4 text-healiu-blue" />
        </button>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="relative overflow-x-auto pb-2">
          <div className="min-w-[640px]">
            <div className="mb-3 grid grid-cols-9 text-xs text-healiu-dark">
              {scheduleHours.map((hour) => (
                <div key={hour} className="text-center">
                  {String(hour).padStart(2, "0")}:00
                </div>
              ))}
            </div>

            <div className="relative h-16 rounded-xl bg-healiu-neutral/80">
              {/* Current time marker */}
              <div
                className="absolute top-0 bottom-0 z-20 w-px bg-healiu-blue"
                style={{ left: `${nowLeft}%` }}
              >
                <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-healiu-blue ring-2 ring-white" />
              </div>

              {scheduleAppointments.map((item) => {
                const left = hourToPercent(item.startHour);
                const width = hourToPercent(item.endHour) - left;

                return (
                  <div
                    key={item.id}
                    className={cn(
                      "absolute top-2 bottom-2 z-10 flex items-center gap-2 overflow-hidden rounded-xl px-2.5 text-white shadow-sm",
                      item.tone === "dark"
                        ? "bg-healiu-blue-dark"
                        : "bg-healiu-blue",
                    )}
                    style={{ left: `${left}%`, width: `${width}%` }}
                  >
                    <Avatar className="size-7 shrink-0 after:border-white/30">
                      <AvatarFallback className="bg-white/20 text-[10px] text-white">
                        {item.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="truncate text-xs font-medium sm:text-sm">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
