import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/** The Swappoint logo, used exactly as supplied. `onDark` uses the cut-out version for dark backgrounds. */
export function LogoMark({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <img
      src={onDark ? "/logo-dark.png" : "/logo.png"}
      alt="Swappoint logo"
      width={512}
      height={512}
      className={cn("h-10 w-10 select-none object-contain", className)}
      draggable={false}
    />
  );
}

export function Logo({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2.5", className)} aria-label="Swappoint home">
      <LogoMark onDark={onDark} className="h-10 w-10 drop-shadow-sm" />
      <span
        className={cn(
          "font-display text-xl font-bold tracking-tight",
          onDark ? "text-ink-foreground" : "text-foreground",
        )}
      >
        Swap<span className="text-primary">point</span>
      </span>
    </Link>
  );
}
