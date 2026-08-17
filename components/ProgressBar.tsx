import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  label,
  detail,
  className,
}: {
  value: number;
  label?: string;
  detail?: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {(label || detail) && (
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">{label}</span>
          <span className="text-muted-foreground tabular-nums">{detail ?? `${value}%`}</span>
        </div>
      )}
      <Progress value={value} />
    </div>
  );
}
