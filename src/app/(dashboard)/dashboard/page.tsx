import { Suspense } from "react";
import { getDashboardMetrics, getRecentDocuments } from "@/actions/dashboard";
import { MetricCard } from "./metric-card";
import { RecentActivityTable } from "./recent-activity";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Upload, Plus, Download } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
    const metrics = await getDashboardMetrics();
    const recentDocuments = await getRecentDocuments();

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
                    <p className="text-slate-500">Welcome back! Here's what's happening with your documents.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="hidden sm:flex">
                        <Download className="mr-2 h-4 w-4" /> Export Data
                    </Button>
                    <Link href="/upload">
                        <Button className="bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200">
                            <Plus className="mr-2 h-4 w-4" /> New Upload
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {metrics.map((metric, i) => (
                    <MetricCard key={i} metric={metric} />
                ))}
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-900">Recent Activity</h2>
                    <Button variant="link" className="text-indigo-600 font-semibold p-0">
                        View All
                    </Button>
                </div>
                <Suspense fallback={<TableSkeleton />}>
                    <RecentActivityTable initialDocuments={recentDocuments} />
                </Suspense>
            </div>
        </div>
    );
}

function TableSkeleton() {
    return (
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="h-12 bg-slate-50 border-b border-slate-200" />
            <div className="p-4 space-y-4">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-4">
                        <Skeleton className="h-10 w-full" />
                    </div>
                ))}
            </div>
        </div>
    );
}
