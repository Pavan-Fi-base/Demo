import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <div className="bg-primary p-2 rounded-full">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="hsl(var(--primary-foreground))"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 12L7 7" />
          <path d="M12 12L17 7" />
          <path d="M12 12L7 17" />
          <path d="M12 12L17 17" />
        </svg>
      </div>
      <span className="text-xl font-bold tracking-tighter">BranchBot</span>
    </div>
  );
}
