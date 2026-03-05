interface DashboardStatCardProps {
  label: string;
  value: string | number;
}

export function DashboardStatCard({ label, value }: DashboardStatCardProps) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/70 p-5 shadow-glass backdrop-blur">
      <p className="text-sm text-foreground/65">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}

