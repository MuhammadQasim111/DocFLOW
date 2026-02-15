"use client";

import React, { useTransition } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Check, Download, Send, RefreshCw, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { approveJobAction } from "@/actions/jobs";

interface WorkspaceHeaderProps {
    jobId: string;
    documentName: string;
    status: string;
    cost: number;
}

export function WorkspaceHeader({ jobId, documentName, status, cost }: WorkspaceHeaderProps) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const handleApprove = () => {
        startTransition(async () => {
            const result = await approveJobAction(jobId);
            if (result.success) {
                toast.success("Job Approved", {
                    description: "Data has been successfully finalized."
                });
                router.push('/dashboard');
            }
        });
    };

    return (
        <div className="h-16 border-b bg-white px-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
                    <ChevronLeft size={20} />
                </Button>
                <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                        <h2 className="font-bold text-slate-900">{documentName}</h2>
                        <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200">
                            {status.replace('_', ' ')}
                        </Badge>
                    </div>
                    <p className="text-[10px] text-slate-500 font-mono tracking-tighter uppercase">Job ID: {jobId}</p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <div className="mr-4 text-right hidden lg:block">
                    <div className="text-[10px] text-slate-400 font-semibold uppercase">Cost Estimation</div>
                    <div className="text-sm font-bold text-slate-900">-{cost.toFixed(2)} Credits</div>
                </div>

                <Button variant="outline" size="sm" className="hidden sm:flex">
                    <RefreshCw className="mr-2 h-4 w-4" /> Re-run
                </Button>
                <Button variant="outline" size="sm" className="hidden sm:flex">
                    <Download className="mr-2 h-4 w-4" /> Export
                </Button>

                <div className="w-px h-6 bg-slate-200 mx-2" />

                <Button
                    className="bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-200"
                    size="sm"
                    onClick={handleApprove}
                    disabled={isPending}
                >
                    {isPending ? (
                        <RefreshCw className="h-4 w-4 animate-spin" />
                    ) : (
                        <>
                            <Check className="mr-2 h-4 w-4" /> Approve & Export
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
}
