import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/**
 * The Swappoint logo, used exactly as supplied.
 * `full` shows the original file with its white surround; the default is the
 * clean cut-out (transparent corners) that sits on both white and dark backgrounds.
 */
export function LogoMark({ className, full = false }: { className?: string; full?: boolean }) {
  return (
    <img
      src={full ? "/logo.png" : "/logo-dark.png"}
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
      <LogoMark className="h-10 w-10 drop-shadow-sm" />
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
