export type PatientStatus =
  | "improving"
  | "stable"
  | "deteriorating"
  | "escalated";

export type Patient = {
  id: string;
  name: string;
  email: string;
  initials: string;
  healthIssue: string;
  status: PatientStatus;
  phone: string;
  joinedAt: string;
  location: string;
  vitals: {
    bloodPressure: string;
    temperature: string;
    spo2: string;
    pulseRate: string;
  };
  appointments: {
    id: string;
    title: string;
    start: string;
    end: string;
    tone: "success" | "neutral";
  }[];
};

export const scheduleAppointments = [
  {
    id: "a1",
    title: "Check up appointment",
    startHour: 9.5,
    endHour: 11,
    tone: "dark" as const,
    initials: "AO",
  },
  {
    id: "a2",
    title: "Follow Up visit",
    startHour: 12.5,
    endHour: 13.5,
    tone: "mid" as const,
    initials: "EN",
  },
  {
    id: "a3",
    title: "Pre-op consultation",
    startHour: 15,
    endHour: 16.5,
    tone: "dark" as const,
    initials: "KA",
  },
];

export const scheduleHours = [9, 10, 11, 12, 13, 14, 15, 16, 17];
export const currentTimeHour = 13;

export const dashboardStats = [
  {
    id: "earnings",
    label: "Monthly Earnings",
    value: "₦253,000",
    hint: "+18% vs last month",
    hintTone: "positive" as const,
    icon: "wallet" as const,
  },
  {
    id: "patients",
    label: "Total Patients",
    value: "24",
    hint: "4 new this month",
    hintTone: "positive" as const,
    icon: "users" as const,
  },
  {
    id: "visits",
    label: "Visits This Month",
    value: "37",
    hint: "vs 39 last month",
    hintTone: "negative" as const,
    icon: "calendar" as const,
  },
  {
    id: "response",
    label: "Avg. Response Time",
    value: "< 2 Hours",
    hint: "Booking to confirmation",
    hintTone: "muted" as const,
    icon: "timer" as const,
  },
];

export const patientProgress = [
  { label: "Improving", value: 48, color: "#22C55E" },
  { label: "Stable", value: 28, color: "#94A3B8" },
  { label: "Deteriorating", value: 16, color: "#F59E0B" },
  { label: "Escalated", value: 8, color: "#EF4444" },
];

export const analyticsSeries = {
  thisWeek: [42, 55, 48, 70, 62, 78, 74],
  lastWeek: [35, 48, 52, 45, 58, 60, 55],
};
export const analyticsDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const appointmentDates = [
  { day: "09", weekday: "Mon" },
  { day: "10", weekday: "Tue" },
  { day: "11", weekday: "Wed", selected: true },
  { day: "12", weekday: "Thu" },
  { day: "13", weekday: "Fri" },
  { day: "14", weekday: "Sat" },
  { day: "15", weekday: "Sun" },
];

export const patients: Patient[] = [
  {
    id: "001",
    name: "Adaobi Okafor",
    email: "adaobi.okafor@email.com",
    initials: "AO",
    healthIssue: "Hypertension",
    status: "deteriorating",
    phone: "+234 803 112 4401",
    joinedAt: "02.08.2026",
    location: "Ikeja, Lagos State",
    vitals: {
      bloodPressure: "142/90",
      temperature: "36.8°C",
      spo2: "96%",
      pulseRate: "88 bpm",
    },
    appointments: [
      {
        id: "p1a1",
        title: "BP review",
        start: "10:00",
        end: "10:30",
        tone: "neutral",
      },
    ],
  },
  {
    id: "002",
    name: "Emeka Nwosu",
    email: "emeka.nwosu@email.com",
    initials: "EN",
    healthIssue: "Arrhythmia",
    status: "improving",
    phone: "+234 810 554 2290",
    joinedAt: "08.08.2026",
    location: "72129 Lekki, Lagos State",
    vitals: {
      bloodPressure: "117/76",
      temperature: "36.6°C",
      spo2: "99%",
      pulseRate: "74 bpm",
    },
    appointments: [
      {
        id: "p2a1",
        title: "Blood transfusion",
        start: "09:00",
        end: "10:50",
        tone: "success",
      },
      {
        id: "p2a2",
        title: "Cardioversion procedure",
        start: "11:00",
        end: "12:30",
        tone: "neutral",
      },
      {
        id: "p2a3",
        title: "Consultation about tachycardia",
        start: "14:00",
        end: "14:30",
        tone: "neutral",
      },
    ],
  },
  {
    id: "003",
    name: "Kemi Adebayo",
    email: "kemi.adebayo@email.com",
    initials: "KA",
    healthIssue: "Diabetes Type 2",
    status: "stable",
    phone: "+234 701 998 3344",
    joinedAt: "12.07.2026",
    location: "Yaba, Lagos State",
    vitals: {
      bloodPressure: "120/80",
      temperature: "36.5°C",
      spo2: "98%",
      pulseRate: "72 bpm",
    },
    appointments: [
      {
        id: "p3a1",
        title: "Glucose follow-up",
        start: "13:00",
        end: "13:30",
        tone: "neutral",
      },
    ],
  },
  {
    id: "004",
    name: "Chinedu Okeke",
    email: "chinedu.okeke@email.com",
    initials: "CO",
    healthIssue: "Asthma",
    status: "escalated",
    phone: "+234 809 221 7788",
    joinedAt: "21.06.2026",
    location: "Surulere, Lagos State",
    vitals: {
      bloodPressure: "128/84",
      temperature: "37.1°C",
      spo2: "93%",
      pulseRate: "96 bpm",
    },
    appointments: [
      {
        id: "p4a1",
        title: "Respiratory urgent review",
        start: "08:30",
        end: "09:15",
        tone: "success",
      },
    ],
  },
  {
    id: "005",
    name: "Fatima Bello",
    email: "fatima.bello@email.com",
    initials: "FB",
    healthIssue: "Post-op recovery",
    status: "improving",
    phone: "+234 802 445 1199",
    joinedAt: "30.07.2026",
    location: "Victoria Island, Lagos",
    vitals: {
      bloodPressure: "118/78",
      temperature: "36.7°C",
      spo2: "99%",
      pulseRate: "70 bpm",
    },
    appointments: [
      {
        id: "p5a1",
        title: "Wound check",
        start: "15:00",
        end: "15:30",
        tone: "neutral",
      },
    ],
  },
];
