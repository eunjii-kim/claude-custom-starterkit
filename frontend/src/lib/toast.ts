import { toast as sonnerToast } from "sonner";

/** 앱 전역에서 문구 톤을 통일해서 쓰는 토스트 래퍼 */
export const toast = {
  success: (message: string) => sonnerToast.success(message),
  error: (message: string) => sonnerToast.error(message),
  info: (message: string) => sonnerToast.info(message),
  loading: (message: string) => sonnerToast.loading(message),
};
