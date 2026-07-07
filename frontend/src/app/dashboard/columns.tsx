"use client";

import { ColumnDef } from "@tanstack/react-table";

export type ExampleRow = {
  name: string;
  status: string;
  updatedAt: string;
};

/** 예시 테이블 컬럼 정의 — 실제 데이터 스키마에 맞게 교체해서 사용 */
export const exampleColumns: ColumnDef<ExampleRow>[] = [
  { accessorKey: "name", header: "이름" },
  { accessorKey: "status", header: "상태" },
  { accessorKey: "updatedAt", header: "갱신 시각" },
];
