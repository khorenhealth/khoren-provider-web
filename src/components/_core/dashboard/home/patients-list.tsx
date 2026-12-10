"use client";

import { ExternalLink, MoreHorizontal, Search } from "lucide-react";

import type { Patient } from "@/components/_core/dashboard/home/data";
import {
  getStatusLabel,
  statusBadgeClass,
} from "@/components/_core/dashboard/home/status";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

type PatientsListProps = {
  patients: Patient[];
  selectedId: string;
  onSelect: (id: string) => void;
  query: string;
  onQueryChange: (value: string) => void;
};

export function PatientsList({
  patients,
  selectedId,
  onSelect,
  query,
  onQueryChange,
}: PatientsListProps) {
  return (
    <Card className="rounded-2xl border-0 bg-white shadow-sm ring-1 ring-black/5">
      <CardHeader className="flex flex-col gap-3 space-y-0 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle className="text-base font-semibold text-healiu-dark-dark">
          Patients list
        </CardTitle>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="relative min-w-0 flex-1 sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-healiu-dark" />
            <Input
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search for patient here"
              className="h-10 rounded-full border-healiu-neutral-active bg-healiu-neutral pl-9"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-10 shrink-0 rounded-full"
            aria-label="Export"
          >
            <ExternalLink className="size-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <Table>
          <TableHeader>
            <TableRow className="border-healiu-neutral-active hover:bg-transparent">
              <TableHead className="pl-6 text-healiu-dark">ID</TableHead>
              <TableHead className="text-healiu-dark">Patient Info</TableHead>
              <TableHead className="text-healiu-dark">Health Issue</TableHead>
              <TableHead className="text-healiu-dark">Status</TableHead>
              <TableHead className="pr-6 text-right text-healiu-dark">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.map((patient, index) => {
              const selected = patient.id === selectedId;

              return (
                <TableRow
                  key={patient.id}
                  onClick={() => onSelect(patient.id)}
                  className={cn(
                    "cursor-pointer border-healiu-neutral-active transition-colors",
                    selected
                      ? "bg-healiu-blue text-white hover:bg-healiu-blue"
                      : index % 2 === 1
                        ? "bg-healiu-blue-light/40 hover:bg-healiu-blue-light/60"
                        : "hover:bg-healiu-neutral",
                  )}
                >
                  <TableCell
                    className={cn(
                      "pl-6 font-medium",
                      selected ? "text-white" : "text-healiu-dark-dark",
                    )}
                  >
                    #{patient.id}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-9 after:border-white/20">
                        <AvatarFallback
                          className={cn(
                            "text-xs font-semibold",
                            selected
                              ? "bg-white/20 text-white"
                              : "bg-healiu-blue-light text-healiu-blue-dark",
                          )}
                        >
                          {patient.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p
                          className={cn(
                            "truncate text-sm font-medium",
                            selected ? "text-white" : "text-healiu-dark-dark",
                          )}
                        >
                          {patient.name}
                        </p>
                        <p
                          className={cn(
                            "truncate text-xs",
                            selected ? "text-white/75" : "text-healiu-dark",
                          )}
                        >
                          {patient.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell
                    className={cn(
                      selected ? "text-white" : "text-healiu-dark-dark",
                    )}
                  >
                    {patient.healthIssue}
                  </TableCell>
                  <TableCell>
                    <span className={statusBadgeClass(patient.status, selected)}>
                      {getStatusLabel(patient.status)}
                    </span>
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className={cn(
                        "size-8 rounded-full",
                        selected
                          ? "text-white hover:bg-white/15 hover:text-white"
                          : "text-healiu-dark",
                      )}
                      aria-label={`Actions for ${patient.name}`}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>

        <div className="flex items-center justify-end gap-1 border-t border-healiu-neutral-active px-4 py-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-healiu-dark"
          >
            Prev
          </Button>
          {[1, 2, 3].map((page) => (
            <Button
              key={page}
              type="button"
              size="sm"
              variant={page === 1 ? "default" : "ghost"}
              className={cn(
                "size-8 rounded-full p-0",
                page === 1 && "bg-healiu-blue text-white hover:bg-healiu-blue-hover",
              )}
            >
              {page}
            </Button>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-healiu-dark"
          >
            Next
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
