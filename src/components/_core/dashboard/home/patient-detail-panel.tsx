"use client";

import {
  CalendarDays,
  MapPin,
  Phone,
  X,
} from "lucide-react";

import type { Patient } from "@/components/_core/dashboard/home/data";
import {
  analyticsDays,
  analyticsSeries,
  appointmentDates,
} from "@/components/_core/dashboard/home/data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PatientDetailPanelProps = {
  patient: Patient;
  onClose?: () => void;
  className?: string;
};

const vitalsConfig = [
  { key: "bloodPressure", label: "Blood Pressure" },
  { key: "temperature", label: "Temperature" },
  { key: "spo2", label: "SpO2" },
  { key: "pulseRate", label: "Pulse Rate" },
] as const;

const sparkBars = [40, 55, 35, 70, 50, 65, 45, 80];

function SparkBars() {
  return (
    <div className="mt-3 flex h-8 items-end gap-1">
      {sparkBars.map((height, index) => (
        <span
          key={`${height}-${index}`}
          className="w-1.5 rounded-sm bg-healiu-blue/70"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

function AnalyticsChart() {
  const width = 280;
  const height = 140;
  const padding = 16;
  const max = 100;

  const toPoints = (values: number[]) =>
    values
      .map((value, index) => {
        const x =
          padding +
          (index * (width - padding * 2)) / Math.max(values.length - 1, 1);
        const y = height - padding - (value / max) * (height - padding * 2);
        return `${x},${y}`;
      })
      .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-36 w-full">
      {[0, 25, 50, 75, 100].map((tick) => {
        const y = height - padding - (tick / max) * (height - padding * 2);
        return (
          <g key={tick}>
            <line
              x1={padding}
              x2={width - padding}
              y1={y}
              y2={y}
              stroke="#E5EAF0"
              strokeWidth="1"
            />
            <text
              x={4}
              y={y + 3}
              className="fill-healiu-dark text-[9px]"
            >
              {tick}
            </text>
          </g>
        );
      })}
      <polyline
        fill="none"
        stroke="#0B69C9"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={toPoints(analyticsSeries.lastWeek)}
      />
      <polyline
        fill="none"
        stroke="#90CB22"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={toPoints(analyticsSeries.thisWeek)}
      />
      {analyticsDays.map((day, index) => {
        const x =
          padding +
          (index * (width - padding * 2)) /
            Math.max(analyticsDays.length - 1, 1);
        return (
          <text
            key={day}
            x={x}
            y={height - 2}
            textAnchor="middle"
            className="fill-healiu-dark text-[9px]"
          >
            {day}
          </text>
        );
      })}
    </svg>
  );
}

export function PatientDetailPanel({
  patient,
  onClose,
  className,
}: PatientDetailPanelProps) {
  return (
    <aside
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5",
        className,
      )}
    >
      <div className="relative bg-healiu-blue-dark px-4 pt-4 pb-6 text-white">
        <div className="mb-5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-healiu-blue-light px-3 py-1 text-xs font-medium text-healiu-blue-dark">
              Overview
            </span>
            <span className="rounded-full border border-white/40 px-3 py-1 text-xs font-medium text-white">
              Report
            </span>
          </div>
          {onClose ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8 rounded-full text-white hover:bg-white/15 hover:text-white"
              aria-label="Close patient details"
              onClick={onClose}
            >
              <X className="size-4" />
            </Button>
          ) : null}
        </div>

        <div className="flex flex-col items-center text-center">
          <Avatar className="mb-3 size-20 after:border-white/30">
            <AvatarFallback className="bg-healiu-blue text-lg font-semibold text-white">
              {patient.initials}
            </AvatarFallback>
          </Avatar>
          <h2 className="text-lg font-semibold">{patient.name}</h2>
          <div className="mt-3 space-y-1.5 text-sm text-white/85">
            <p className="inline-flex items-center gap-2">
              <Phone className="size-3.5" />
              {patient.phone}
            </p>
            <p className="inline-flex items-center gap-2">
              <CalendarDays className="size-3.5" />
              {patient.joinedAt}
            </p>
            <p className="inline-flex items-center gap-2">
              <MapPin className="size-3.5" />
              {patient.location}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-3">
          {vitalsConfig.map((vital) => (
            <div
              key={vital.key}
              className="rounded-xl bg-healiu-neutral px-3 py-3"
            >
              <p className="text-xs text-healiu-dark">{vital.label}</p>
              <p className="mt-1 text-sm font-semibold text-healiu-dark-dark">
                {patient.vitals[vital.key]}
              </p>
              <SparkBars />
            </div>
          ))}
        </div>

        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-healiu-dark-dark">
              Analytics
            </h3>
            <div className="flex flex-wrap gap-1">
              {["Heart rate", "Blood pressure", "Glucose"].map((tab, index) => (
                <span
                  key={tab}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-medium",
                    index === 0
                      ? "bg-healiu-blue text-white"
                      : "bg-healiu-neutral text-healiu-dark",
                  )}
                >
                  {tab}
                </span>
              ))}
            </div>
          </div>
          <div className="mb-2 flex items-center gap-3 text-xs text-healiu-dark">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-healiu-green" />
              This Week
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-healiu-blue" />
              Last Week
            </span>
          </div>
          <AnalyticsChart />
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-healiu-dark-dark">
            Patient Appointments
          </h3>
          <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
            {appointmentDates.map((date) => (
              <button
                key={`${date.day}-${date.weekday}`}
                type="button"
                className={cn(
                  "flex size-12 shrink-0 flex-col items-center justify-center rounded-full text-xs",
                  date.selected
                    ? "bg-healiu-blue text-white"
                    : "bg-healiu-neutral text-healiu-dark",
                )}
              >
                <span className="font-semibold">{date.day}</span>
                <span className="text-[10px] opacity-80">{date.weekday}</span>
              </button>
            ))}
          </div>

          <ul className="space-y-3">
            {patient.appointments.map((appointment) => (
              <li
                key={appointment.id}
                className="flex gap-3 rounded-xl bg-healiu-neutral px-3 py-3"
              >
                <span
                  className={cn(
                    "w-1 shrink-0 rounded-full",
                    appointment.tone === "success"
                      ? "bg-healiu-green"
                      : "bg-slate-300",
                  )}
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-healiu-dark-dark">
                    {appointment.title}
                  </p>
                  <p className="text-xs text-healiu-dark">
                    {appointment.start} – {appointment.end}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
