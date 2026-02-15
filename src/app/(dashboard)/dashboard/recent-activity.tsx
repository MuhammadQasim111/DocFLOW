"use client";

import { useActionState, useOptimistic, useTransition } from "react";
import { Document, DocumentStatus } from "@/types";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    MoreVertical,
    Eye,
    Download,
    Trash2,
    Loader2,
    Clock,
    CheckCircle2,
    XCircle,
    AlertCircle
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";
import { deleteDocumentAction } from "@/actions/dashboard";
import { cn } from "@/lib/utils";

interface RecentActivityTableProps {
    initialDocuments: Document[];
}

const statusConfig: Record<DocumentStatus, { label: string; icon: any; variant: string }> = {
    PROCESSING: { label: "Processing", icon: Loader2, variant: "secondary" },
    COMPLETED: { label: "Completed", icon: CheckCircle2, variant: "success" },
    FAILED: { label: "Failed", icon: XCircle, variant: "destructive" },
    PENDING_REVIEW: { label: "Review Required", icon: AlertCircle, variant: "warning" },
    APPROVED: { label: "Approved", icon: CheckCircle2, variant: "success" },
};

export function RecentActivityTable({ initialDocuments }: RecentActivityTableProps) {
    const [optimisticDocs, removeOptimisticDoc] = useOptimistic(
        initialDocuments,
        (state, id: string) => state.filter((doc) => doc.id !== id)
    );

    const [isPending, startTransition] = useTransition();

    const handleDelete = async (id: string, name: string) => {
        startTransition(async () => {
            removeOptimisticDoc(id);
            const result = await deleteDocumentAction(id);
            if (result.success) {
                toast.success(`Document deleted`, {
                    description: `${name} has been removed from your workspace.`,
                    action: {
                        label: "Undo",
                        onClick: () => console.log("Undo delete"),
                    },
                });
            } else {
                toast.error("Failed to delete document");
            }
        });
    };

    return (
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <Table>
                <TableHeader className="bg-slate-50">
                    <TableRow>
                        <TableHead className="font-semibold text-slate-700">Document Name</TableHead>
                        <TableHead className="font-semibold text-slate-700">Status</TableHead>
                        <TableHead className="font-semibold text-slate-700">Processed At</TableHead>
                        <TableHead className="text-right font-semibold text-slate-700">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {optimisticDocs.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={4} className="h-64 text-center">
                                <div className="flex flex-col items-center justify-center gap-2 text-slate-500">
                                    <div className="rounded-full bg-slate-100 p-4">
                                        <Clock className="h-8 w-8 text-slate-400" />
                                    </div>
                                    <p className="font-medium text-slate-900">No documents found</p>
                                    <p className="text-sm">Upload a document to start processing.</p>
                                </div>
                            </TableCell>
                        </TableRow>
                    ) : (
                        optimisticDocs.map((doc) => {
                            const config = statusConfig[doc.status];
                            const StatusIcon = config.icon;

                            return (
                                <TableRow key={doc.id} className="group hover:bg-slate-50/50 transition-colors">
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-slate-900">{doc.name}</span>
                                            <span className="text-xs text-slate-500">{doc.size}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={(config.variant === "success" || config.variant === "warning") ? "outline" : (config.variant as any)}
                                            className={cn(
                                                "flex w-fit items-center gap-1.5 font-medium",
                                                config.variant === "success" && "border-emerald-200 bg-emerald-50 text-emerald-700",
                                                config.variant === "warning" && "border-amber-200 bg-amber-50 text-amber-700",
                                                doc.status === "PROCESSING" && "animate-pulse"
                                            )}
                                        >
                                            <StatusIcon className={cn("h-3.5 w-3.5", doc.status === "PROCESSING" && "animate-spin")} />
                                            {config.label}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-sm text-slate-600">
                                        {formatDistanceToNow(new Date(doc.processedAt), { addSuffix: true })}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-900">
                                                    <MoreVertical size={16} />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem className="cursor-pointer">
                                                    <Eye className="mr-2 h-4 w-4" /> View
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="cursor-pointer">
                                                    <Download className="mr-2 h-4 w-4" /> Download
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
                                                    onClick={() => handleDelete(doc.id, doc.name)}
                                                >
                                                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            );
                        })
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
