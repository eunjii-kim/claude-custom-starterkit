"use client";

import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/patterns/confirm-dialog";
import { DataTable } from "@/components/patterns/data-table/data-table";
import { PageHeader } from "@/components/patterns/page-header";
import { StatCard } from "@/components/patterns/stat-card";
import { useConfirm } from "@/hooks/use-confirm";
import { apiFetch } from "@/lib/api-client";
import { logger } from "@/lib/logger";
import { toast } from "@/lib/toast";
import { exampleColumns, type ExampleRow } from "./columns";

const exampleData: ExampleRow[] = [
  { name: "배치 작업 A", status: "성공", tone: "success", updatedAt: "2026-07-07 09:00" },
  { name: "배치 작업 B", status: "대기", tone: "pending", updatedAt: "2026-07-07 08:30" },
  { name: "배치 작업 C", status: "실패", tone: "error", updatedAt: "2026-07-06 22:10" },
];

/** 백엔드 헬스체크 + 예시 KPI/테이블/확인창을 보여주는 대시보드 페이지 */
export default function DashboardPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["health"],
    queryFn: () => apiFetch<{ status: string }>("/api/health"),
  });
  const { confirm, options, onConfirm, onCancel } = useConfirm();

  if (isError) {
    logger.error("백엔드 헬스체크 요청 실패");
  }

  const handleDelete = async () => {
    const ok = await confirm({
      title: "배치 작업을 삭제할까요?",
      description: "삭제하면 되돌릴 수 없습니다.",
      confirmLabel: "삭제",
      variant: "destructive",
    });
    if (ok) toast.success("삭제되었습니다");
  };

  return (
    <main className="flex flex-1 flex-col gap-6 p-8">
      <PageHeader
        title="대시보드"
        description="스타터킷 패턴 컴포넌트 사용 예시"
        actions={
          <Button variant="outline" onClick={handleDelete}>
            삭제 예시
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="이번 주 배치 실행"
          value="128"
          delta={{ value: "+12%", direction: "up", upIsGood: true }}
          trend={[4, 6, 5, 8, 7, 9, 12]}
        />
        <StatCard
          label="실패율"
          value="2.4%"
          delta={{ value: "-0.6%p", direction: "down", upIsGood: false }}
          trend={[5, 4, 4, 3, 3, 2, 2]}
        />
        <StatCard label="평균 처리 시간" value="3.2분" trend={[3, 3.5, 3, 3.1, 3.4, 3.2, 3.2]} />
      </div>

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
          <DataTable
            columns={exampleColumns}
            data={exampleData}
            searchColumnId="name"
            searchPlaceholder="이름 검색..."
          />
        </CardContent>
      </Card>

      <ConfirmDialog options={options} onConfirm={onConfirm} onCancel={onCancel} />
    </main>
  );
}
