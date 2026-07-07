"use client";

import { useQuery } from "@tanstack/react-query";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { apiFetch } from "@/lib/api-client";
import { logger } from "@/lib/logger";
import { exampleColumns, type ExampleRow } from "./columns";

const exampleData: ExampleRow[] = [
  { name: "배치 작업 A", status: "성공", updatedAt: "2026-07-07 09:00" },
  { name: "배치 작업 B", status: "대기", updatedAt: "2026-07-07 08:30" },
];

/** 백엔드 헬스체크 결과를 보여주는 예시 대시보드 페이지 */
export default function DashboardPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["health"],
    queryFn: () => apiFetch<{ status: string }>("/api/health"),
  });

  if (isError) {
    logger.error("백엔드 헬스체크 요청 실패");
  }

  const table = useReactTable({
    data: exampleData,
    columns: exampleColumns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <main className="flex flex-1 flex-col gap-6 p-8">
      <Card>
        <CardHeader>
          <CardTitle>백엔드 상태</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading && <p>확인 중...</p>}
          {isError && <Badge variant="destructive">연결 실패</Badge>}
          {data && <Badge>{data.status}</Badge>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>예시 테이블</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}
