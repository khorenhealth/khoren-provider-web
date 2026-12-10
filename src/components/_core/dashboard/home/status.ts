import type { PatientStatus } from "@/components/_core/dashboard/home/data";
import { cn } from "@/lib/utils";

const statusLabel: Record<PatientStatus, string> = {
  improving: "Improving",
  stable: "Stable",
  deteriorating: "Deteriorating",
  escalated: "Escalated",
};

const statusClass: Record<PatientStatus, string> = {
  improving: "bg-emerald-100 text-emerald-700",
  stable: "bg-slate-100 text-slate-600",
  deteriorating: "bg-amber-100 text-amber-700",
  escalated: "bg-red-100 text-red-600",
};

export function getStatusLabel(status: PatientStatus) {
  return statusLabel[status];
}

export function statusBadgeClass(status: PatientStatus, selected = false) {
  if (selected) {
    return cn(
      "rounded-full px-2.5 py-0.5 text-xs font-medium",
      status === "improving" && "bg-white/20 text-white",
      status === "stable" && "bg-white/20 text-white",
      status === "deteriorating" && "bg-white/20 text-white",
      status === "escalated" && "bg-white/20 text-white",
    );
  }

  return cn(
    "rounded-full px-2.5 py-0.5 text-xs font-medium",
    statusClass[status],
  );
}
