"use client";

import { ColumnDef } from "@tanstack/react-table";
import { DataTableColumnHeader } from "@/components/patterns/data-table/column-header";
import { StatusBadge, type StatusTone } from "@/components/patterns/status-badge";

export type ExampleRow = {
  name: string;
  status: string;
  tone: StatusTone;
  updatedAt: string;
};

/** 예시 테이블 컬럼 정의 — 실제 데이터 스키마에 맞게 교체해서 사용 */
export const exampleColumns: ColumnDef<ExampleRow>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => <DataTableColumnHeader column={column} title="이름" />,
  },
  {
    accessorKey: "status",
    header: ({ column }) => <DataTableColumnHeader column={column} title="상태" />,
    cell: ({ row }) => (
      <StatusBadge label={row.original.status} tone={row.original.tone} />
    ),
  },
  {
    accessorKey: "updatedAt",
    header: ({ column }) => <DataTableColumnHeader column={column} title="갱신 시각" />,
  },
];
