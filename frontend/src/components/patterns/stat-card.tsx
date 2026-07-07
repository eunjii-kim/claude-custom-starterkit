"use client";

import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import { Line, LineChart, ResponsiveContainer } from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatCardProps = {
  label: string;
  value: string;
  delta?: {
    value: string;
    direction: "up" | "down";
    /** 상승이 긍정적 신호인지 (예: 매출은 up이 좋음, 오류율은 down이 좋음) */
    upIsGood?: boolean;
  };
  trend?: number[];
};

/**
 * KPI 스탯 타일. label(문장체, 콜론 없음) + value(강조 숫자) + delta(방향·색상)
 * + trend(12포인트 스파크라인, 마지막 포인트만 강조) 구성.
 */
export function StatCard({ label, value, delta, trend }: StatCardProps) {
  const isGood = delta && (delta.direction === "up") === (delta.upIsGood ?? true);

  return (
    <Card>
      <CardContent className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-semibold tabular-nums">{value}</p>
          {delta && (
            <div
              className={cn(
                "flex items-center gap-1 text-sm",
                isGood ? "text-primary" : "text-destructive"
              )}
            >
              {delta.direction === "up" ? (
                <ArrowUpIcon className="size-3.5" />
              ) : (
                <ArrowDownIcon className="size-3.5" />
              )}
              {delta.value}
            </div>
          )}
        </div>
        {trend && trend.length > 1 && (
          <div className="h-10 w-24 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={trend.map((v, i) => ({ value: v, isLast: i === trend.length - 1 }))}
              >
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="var(--muted-foreground)"
                  strokeWidth={2}
                  dot={(props) => {
                    const { cx, cy, payload, key } = props;
                    if (!payload.isLast) return <g key={key} />;
                    return (
                      <circle
                        key={key}
                        cx={cx}
                        cy={cy}
                        r={2.5}
                        fill="var(--primary)"
                        stroke="none"
                      />
                    );
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
