import { cn } from "@/lib/utils";

export function Loader({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-full w-full items-center justify-center", className)} role="status">
      <div className="size-10 animate-spin rounded-full border-2 border-border border-t-foreground" aria-hidden="true" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
