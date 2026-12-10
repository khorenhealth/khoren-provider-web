import { patientProgress } from "@/components/_core/dashboard/home/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    "M",
    start.x,
    start.y,
    "A",
    r,
    r,
    0,
    largeArc,
    0,
    end.x,
    end.y,
  ].join(" ");
}

export function PatientProgress() {
  const total = patientProgress.reduce((sum, item) => sum + item.value, 0);
  let angle = 0;
  const radius = 42;
  const cx = 56;
  const cy = 56;

  const arcs = patientProgress.map((item) => {
    const sweep = (item.value / total) * 360;
    const startAngle = angle;
    const endAngle = angle + sweep - 1.5;
    angle += sweep;

    return {
      ...item,
      path: describeArc(cx, cy, radius, startAngle, Math.max(startAngle, endAngle)),
    };
  });

  return (
    <Card className="h-full rounded-2xl border-0 bg-white shadow-sm ring-1 ring-black/5">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-healiu-dark-dark">
          Patient Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
        <svg viewBox="0 0 112 112" className="size-28 shrink-0">
          {arcs.map((arc) => (
            <path
              key={arc.label}
              d={arc.path}
              fill="none"
              stroke={arc.color}
              strokeWidth="14"
              strokeLinecap="round"
            />
          ))}
          <circle cx={cx} cy={cy} r="28" fill="white" />
        </svg>

        <ul className="grid w-full grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {patientProgress.map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-healiu-dark">{item.label}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
