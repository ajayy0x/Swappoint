import { Gauge, ShieldAlert, ShieldCheck } from "lucide-react";
import type { Confidence } from "@/lib/valuation";
import { cn } from "@/lib/utils";

const styles: Record<Confidence, string> = {
  High: "bg-primary text-primary-foreground",
  Medium: "bg-primary-soft text-primary-deep",
  Low: "border border-border bg-background text-muted-foreground",
};

export function ConfidenceBadge({ level, compact = false }: { level: Confidence; compact?: boolean }) {
  const Icon = level === "High" ? ShieldCheck : level === "Medium" ? Gauge : ShieldAlert;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-semibold",
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs",
        styles[level],
      )}
    >
      <Icon className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} />
      {level}
      {!compact && " confidence"}
    </span>
  );
}

/** A labelled money figure. Keeps AI value / asking / offer / agreed / difference visually distinct. */
export function MoneyStat({
  label,
  value,
  icon: Icon,
  tone = "default",
  hint,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  tone?: "default" | "primary" | "deep";
  hint?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl p-4",
        tone === "primary" && "bg-primary-soft",
        tone === "deep" && "bg-gradient-deep text-primary-foreground",
        tone === "default" && "border border-border bg-card",
      )}
    >
      <p
        className={cn(
          "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide",
          tone === "deep" ? "text-primary-foreground/75" : "text-muted-foreground",
        )}
      >
        <Icon className={cn("h-4 w-4", tone === "deep" ? "text-primary" : "text-primary")} />
        {label}
      </p>
      <p className="mt-1.5 font-display text-xl font-bold">{value}</p>
      {hint && (
        <p className={cn("mt-1 text-xs", tone === "deep" ? "text-primary-foreground/70" : "text-muted-foreground")}>
          {hint}
        </p>
      )}
    </div>
  );
}
