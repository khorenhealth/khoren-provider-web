"use client";

import { useMemo, useState } from "react";

import { AppointmentSchedule } from "@/components/_core/dashboard/home/appointment-schedule";
import { patients as patientData } from "@/components/_core/dashboard/home/data";
import { PatientDetailPanel } from "@/components/_core/dashboard/home/patient-detail-panel";
import { PatientProgress } from "@/components/_core/dashboard/home/patient-progress";
import { PatientsList } from "@/components/_core/dashboard/home/patients-list";
import { StatsGrid } from "@/components/_core/dashboard/home/stats-grid";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";

export function DashboardHome() {
  const [selectedId, setSelectedId] = useState(patientData[1]?.id ?? patientData[0].id);
  const [query, setQuery] = useState("");
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  const filteredPatients = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return patientData;

    return patientData.filter((patient) =>
      [patient.name, patient.email, patient.healthIssue, patient.id]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [query]);

  const selectedPatient =
    filteredPatients.find((patient) => patient.id === selectedId) ??
    patientData.find((patient) => patient.id === selectedId) ??
    patientData[0];

  function handleSelect(id: string) {
    setSelectedId(id);
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 1279px)").matches
    ) {
      setMobileDetailOpen(true);
    }
  }

  return (
    <>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-start">
        <div className="space-y-4">
          <AppointmentSchedule />

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(240px,0.8fr)]">
            <StatsGrid />
            <PatientProgress />
          </div>

          <PatientsList
            patients={filteredPatients}
            selectedId={selectedPatient.id}
            onSelect={handleSelect}
            query={query}
            onQueryChange={setQuery}
          />
        </div>

        <div className="hidden xl:sticky xl:top-4 xl:block xl:self-start">
          <div className="h-[calc(100vh-2rem)] min-h-[640px]">
            <PatientDetailPanel patient={selectedPatient} />
          </div>
        </div>
      </div>

      <Sheet open={mobileDetailOpen} onOpenChange={setMobileDetailOpen}>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="w-[min(100%,380px)] border-0 bg-transparent p-3 shadow-none sm:max-w-[380px] xl:hidden"
        >
          <SheetTitle className="sr-only">Patient details</SheetTitle>
          <SheetDescription className="sr-only">
            Overview, vitals, analytics, and appointments for the selected patient
          </SheetDescription>
          <PatientDetailPanel
            patient={selectedPatient}
            onClose={() => setMobileDetailOpen(false)}
            className="h-full"
          />
        </SheetContent>
      </Sheet>
    </>
  );
}
