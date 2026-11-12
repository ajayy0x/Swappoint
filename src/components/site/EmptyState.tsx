import { LogoMark } from "./Logo";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col items-center overflow-hidden rounded-3xl border border-dashed border-border bg-surface px-6 py-16 text-center">
      <LogoMark className="pointer-events-none absolute -right-10 -bottom-10 h-56 w-56 opacity-[0.07] grayscale-0" />
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-background text-primary shadow-card">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="relative mt-4 font-display text-lg font-semibold">{title}</h3>
      <p className="relative mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
      {action && <div className="relative mt-6">{action}</div>}
    </div>
  );
}
