"use client";

import { Metric } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { LineChart, Line, ResponsiveContainer, YAxis } from "recharts";

interface MetricCardProps {
    metric: Metric;
}

// Random data for the sparkline
const data = [
    { value: 400 }, { value: 300 }, { value: 500 }, { value: 450 },
    { value: 600 }, { value: 550 }, { value: 700 }, { value: 650 },
    { value: 800 }, { value: 750 }, { value: 900 }
];

export function MetricCard({ metric }: MetricCardProps) {
    const isPositive = (metric.trend ?? 0) > 0;
    const isZero = (metric.trend ?? 0) === 0;

    return (
        <Card className="overflow-hidden border-slate-200 shadow-sm transition-all hover:shadow-md h-[140px] flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                    {metric.label}
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between">
                <div className="flex items-end justify-between">
                    <div>
                        <div className="text-2xl font-bold text-slate-900">{metric.value}</div>
                        <div className="mt-1 flex items-center gap-1">
                            {metric.trend !== undefined && (
                                <div
                                    className={cn(
                                        "flex items-center text-xs font-semibold",
                                        isZero ? "text-slate-500" : isPositive ? "text-emerald-600" : "text-rose-600"
                                    )}
                                >
                                    {isPositive ? (
                                        <ArrowUpRight className="h-3 w-3" />
                                    ) : isZero ? (
                                        <Minus className="h-3 w-3" />
                                    ) : (
                                        <ArrowDownRight className="h-3 w-3" />
                                    )}
                                    {Math.abs(metric.trend)}%
                                </div>
                            )}
                            <p className="text-xs text-slate-500">{metric.description}</p>
                        </div>
                    </div>

                    <div className="h-10 w-24">
                        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                            <LineChart data={data}>
                                <YAxis hide domain={['dataMin', 'dataMax']} />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke={isPositive ? "#10b981" : "#f43f5e"}
                                    strokeWidth={2}
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
