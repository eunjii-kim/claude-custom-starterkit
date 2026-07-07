import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { ConfirmOptions } from "@/hooks/use-confirm";

type ConfirmDialogProps = {
  options: ConfirmOptions | null;
  onConfirm: () => void;
  onCancel: () => void;
};

/** use-confirm.ts의 상태를 받아 실제 AlertDialog를 렌더링 */
export function ConfirmDialog({ options, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <AlertDialog open={!!options} onOpenChange={(open) => !open && onCancel()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{options?.title}</AlertDialogTitle>
          {options?.description && (
            <AlertDialogDescription>{options.description}</AlertDialogDescription>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onCancel}>
            {options?.cancelLabel ?? "취소"}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className={
              options?.variant === "destructive"
                ? "bg-destructive text-white hover:bg-destructive/90"
                : undefined
            }
          >
            {options?.confirmLabel ?? "확인"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
