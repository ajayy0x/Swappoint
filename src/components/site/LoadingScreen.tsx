import { LogoMark } from "./Logo";
import { cn } from "@/lib/utils";

export function LoadingScreen({ label = "Loading Swappoint…", inline = false }: { label?: string; inline?: boolean }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center gap-5 bg-background",
        inline ? "py-16" : "min-h-[70vh]",
      )}
    >
      <div className="relative">
        <span className="absolute inset-0 animate-ping rounded-3xl bg-primary/25" />
        <LogoMark className="relative h-20 w-20 animate-float" />
      </div>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}
