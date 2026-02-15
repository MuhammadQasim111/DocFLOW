"use client";

import React, { useState } from "react";
import {
    Search,
    Filter,
    Download,
    Calendar,
    MoreVertical,
    Eye,
    Trash2,
    FileCheck,
    AlertCircle,
    Loader2,
    CheckCircle2,
    XCircle
} from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { toast } from "sonner";
import { getAllJobsAction } from "@/actions/jobs";

export default function JobsPage() {
    const [jobs, setJobs] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    React.useEffect(() => {
        async function fetchJobs() {
            try {
                const data = await getAllJobsAction();
                setJobs(data);
            } catch (error) {
                toast.error("Failed to load job history");
            } finally {
                setIsLoading(false);
            }
        }
        fetchJobs();
    }, []);

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'PROCESSING':
                return (
                    <Badge className="bg-indigo-50 text-indigo-700 border-indigo-200 animate-pulse">
                        <Loader2 className="mr-1.5 h-3 w-3 animate-spin" /> Processing
                    </Badge>
                );
            case 'COMPLETED':
                return (
                    <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
                        <CheckCircle2 className="mr-1.5 h-3 w-3" /> Completed
                    </Badge>
                );
            case 'PENDING_REVIEW':
                return (
                    <Badge className="bg-amber-50 text-amber-700 border-amber-200">
                        <AlertCircle className="mr-1.5 h-3 w-3" /> Review Req.
                    </Badge>
                );
            case 'FAILED':
                return (
                    <Badge className="bg-rose-50 text-rose-700 border-rose-200">
                        <XCircle className="mr-1.5 h-3 w-3" /> Failed
                    </Badge>
                );
            default: return null;
        }
    };

    return (
        <div className="space-y-8 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Job History</h1>
                    <p className="text-slate-500">View and manage all your document processing jobs.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="border-slate-200">
                        <Download className="mr-2 h-4 w-4" /> Export CSV
                    </Button>
                    <Link href="/upload">
                        <Button className="bg-indigo-600 hover:bg-indigo-700">New Job</Button>
                    </Link>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                        placeholder="Search by job ID, file name or type..."
                        className="pl-10 bg-white border-slate-200"
                    />
                </div>
                <Button variant="outline" className="border-slate-200">
                    <Filter className="mr-2 h-4 w-4" /> Filter
                </Button>
                <Button variant="outline" className="border-slate-200">
                    <Calendar className="mr-2 h-4 w-4" /> Date Range
                </Button>
            </div>

            <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
                <Table>
                    <TableHeader className="bg-slate-50">
                        <TableRow>
                            <TableHead className="font-semibold text-slate-700 italic">Job ID</TableHead>
                            <TableHead className="font-semibold text-slate-700">Document Name</TableHead>
                            <TableHead className="font-semibold text-slate-700">Status</TableHead>
                            <TableHead className="font-semibold text-slate-700">Type</TableHead>
                            <TableHead className="font-semibold text-slate-700 text-right">Credits Used</TableHead>
                            <TableHead className="font-semibold text-slate-700 text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-20">
                                    <Loader2 className="h-8 w-8 text-indigo-600 animate-spin mx-auto mb-2" />
                                    <p className="text-slate-500">Loading your engine data...</p>
                                </TableCell>
                            </TableRow>
                        ) : jobs.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-20">
                                    <AlertCircle className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                                    <p className="text-slate-500">No jobs found. Start by uploading a document!</p>
                                </TableCell>
                            </TableRow>
                        ) : (
                            jobs.map((job) => (
                                <TableRow key={job.id} className="group hover:bg-slate-50/50">
                                    <TableCell className="font-mono text-xs text-slate-400">{job.id}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-slate-900">{job.documentName}</span>
                                            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                                                {new Date(job.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell>{getStatusBadge(job.status)}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="text-slate-500 font-medium">
                                            Auto-Detect
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right font-bold text-slate-700">
                                        {job.costs > 0 ? `-$${job.costs.toFixed(2)}` : '$0.00'}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500">
                                                    <MoreVertical size={16} />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <Link href={`/jobs/${job.id}`}>
                                                    <DropdownMenuItem className="cursor-pointer">
                                                        <Eye className="mr-2 h-4 w-4" /> View Workspace
                                                    </DropdownMenuItem>
                                                </Link>
                                                <DropdownMenuItem className="cursor-pointer">
                                                    <Download className="mr-2 h-4 w-4" /> Download Result
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="cursor-pointer text-rose-600 focus:text-rose-600 focus:bg-rose-50">
                                                    <Trash2 className="mr-2 h-4 w-4" /> Delete Job
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500">Showing {jobs.length} jobs</p>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" disabled>Previous</Button>
                    <Button variant="outline" size="sm">Next</Button>
                </div>
            </div>
        </div>
    );
}
