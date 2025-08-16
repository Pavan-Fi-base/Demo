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
          <path d="M12 22V12" />
          <path d="M12 12H2L4.5 20.29A2 2 0 0 1 6.47 22H12" />
          <path d="M12 12H22L19.5 20.29A2 2 0 0 0 17.53 22H12" />
          <path d="M12 12V2" />
          <path d="M12 2L4.5 3.71A2 2 0 0 1 3 5.67V12" />
          <path d="M12 2L19.5 3.71A2 2 0 0 0 21 5.67V12" />
        </svg>
      </div>
      <span className="text-xl font-bold tracking-tighter">BranchBot</span>
    </div>
  );
}
