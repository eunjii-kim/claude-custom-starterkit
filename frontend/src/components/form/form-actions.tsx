import { Loader2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";

type FormActionsProps = {
  isSubmitting?: boolean;
  submitLabel?: string;
  cancelLabel?: string;
  onCancel?: () => void;
};

/** 폼 하단 저장/취소 버튼 바 */
export function FormActions({
  isSubmitting,
  submitLabel = "저장",
  cancelLabel = "취소",
  onCancel,
}: FormActionsProps) {
  return (
    <div className="flex justify-end gap-2">
      {onCancel && (
        <Button type="button" variant="outline" onClick={onCancel}>
          {cancelLabel}
        </Button>
      )}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting && <Loader2Icon className="animate-spin" />}
        {submitLabel}
      </Button>
    </div>
  );
}
