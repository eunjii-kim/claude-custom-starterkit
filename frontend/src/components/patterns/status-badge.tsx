import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type StatusTone = "success" | "pending" | "error" | "neutral";

const TONE_CLASS: Record<StatusTone, string> = {
  success: "bg-primary/10 text-primary border-transparent",
  pending: "bg-muted text-muted-foreground border-transparent",
  error: "bg-destructive/10 text-destructive border-transparent",
  neutral: "",
};

type StatusBadgeProps = {
  label: string;
  tone: StatusTone;
};

/** 상태값을 색상 톤에 매핑해 보여주는 뱃지 (성공/대기/실패 등) */
export function StatusBadge({ label, tone }: StatusBadgeProps) {
  return <Badge className={cn(TONE_CLASS[tone])}>{label}</Badge>;
}
