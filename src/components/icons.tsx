import type { Oficio } from "@/lib/data";

type P = { size?: number; className?: string };

const svg = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className,
  "aria-hidden": true,
});

export function AlbanilIcon({ size = 16, className }: P) {
  return (
    <svg {...svg(size, className)}>
      <path d="M3 8h18M3 16h18" />
      <path d="M8 4v4M15 4v4M5 12v4M12 12v4M19 12v4M12 20v-4" />
      <rect x="3" y="4" width="18" height="16" rx="1" />
    </svg>
  );
}

export function ElectricistaIcon({ size = 16, className }: P) {
  return (
    <svg {...svg(size, className)}>
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
    </svg>
  );
}

export function PlomeroIcon({ size = 16, className }: P) {
  return (
    <svg {...svg(size, className)}>
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6a1.5 1.5 0 0 0 2 2l6-6a4 4 0 0 0 5.4-5.4l-2.6 2.6-2-2 2.6-2.6Z" />
    </svg>
  );
}

export function GasistaIcon({ size = 16, className }: P) {
  return (
    <svg {...svg(size, className)}>
      <path d="M12 3c1 3-2 4-2 7a2 2 0 0 0 4 0c0-1 0-1 .5-2 1 2 2.5 3 2.5 5.5a5 5 0 1 1-10 0C7 9 12 8 12 3Z" />
    </svg>
  );
}

export function PintorIcon({ size = 16, className }: P) {
  return (
    <svg {...svg(size, className)}>
      <rect x="3" y="4" width="14" height="6" rx="1.5" />
      <path d="M17 7h2.5A1.5 1.5 0 0 1 21 8.5V11a1 1 0 0 1-1 1h-8a1 1 0 0 0-1 1v1" />
      <rect x="9.5" y="14" width="3" height="6" rx="1" />
    </svg>
  );
}

export function OficioIcon({
  oficio,
  size = 16,
  className,
}: P & { oficio: Oficio }) {
  const map = {
    albanileria: AlbanilIcon,
    electricidad: ElectricistaIcon,
    plomeria: PlomeroIcon,
    gas: GasistaIcon,
    pintura: PintorIcon,
  } as const;
  const Cmp = map[oficio];
  return <Cmp size={size} className={className} />;
}

export function SearchIcon({ size = 16, className }: P) {
  return (
    <svg {...svg(size, className)}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function HeartIcon({
  size = 16,
  className,
  filled,
}: P & { filled?: boolean }) {
  return (
    <svg {...svg(size, className)} fill={filled ? "currentColor" : "none"}>
      <path d="M12 20s-7-4.35-7-9.5A3.5 3.5 0 0 1 12 7a3.5 3.5 0 0 1 7 3.5c0 5.15-7 9.5-7 9.5Z" />
    </svg>
  );
}

