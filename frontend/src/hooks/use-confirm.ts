"use client";

import { useCallback, useRef, useState } from "react";

export type ConfirmOptions = {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "default" | "destructive";
};

/**
 * Promise 기반 확인창 훅. `await confirm({ title: "삭제할까요?" })`처럼 쓰고,
 * 반환된 상태는 <ConfirmDialog />에 그대로 전달한다.
 */
export function useConfirm() {
  const [options, setOptions] = useState<ConfirmOptions | null>(null);
  const resolver = useRef<(value: boolean) => void>(null);

  const confirm = useCallback((opts: ConfirmOptions) => {
    setOptions(opts);
    return new Promise<boolean>((resolve) => {
      resolver.current = resolve;
    });
  }, []);

  const settle = useCallback((result: boolean) => {
    resolver.current?.(result);
    setOptions(null);
  }, []);

  return {
    confirm,
    options,
    onConfirm: () => settle(true),
    onCancel: () => settle(false),
  };
}
