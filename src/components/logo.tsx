import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <div className="bg-primary p-2 rounded-full">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          className="h-6 w-6"
          fill="none"
          stroke="hsl(var(--primary-foreground))"
          strokeWidth="8"
        >
          <circle cx="50" cy="50" r="45" />
          <path d="M50 5 L50 95 M5 50 L95 50" />
          <path d="M22 22 A 38 38 0 0 0 78 22" strokeWidth="10" />
          <path d="M22 78 A 38 38 0 0 1 78 78" strokeWidth="10" />
        </svg>
      </div>
      <span className="text-xl font-bold tracking-tighter">BranchBot</span>
    </div>
  );
}
