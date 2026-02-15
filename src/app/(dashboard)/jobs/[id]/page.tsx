import { Suspense } from "react";
import { getJobDetailsAction } from "@/actions/jobs";
import { WorkspaceHeader } from "./workspace-header";
import { DocumentViewer } from "./document-viewer";
import { FieldTable } from "./field-table";
import { Skeleton } from "@/components/ui/skeleton";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function JobDetailsPage({ params }: PageProps) {
    const { id } = await params;
    const job = await getJobDetailsAction(id);

    return (
        <div className="fixed inset-0 z-50 flex flex-col bg-white overflow-hidden">
            <WorkspaceHeader
                jobId={job.id}
                documentName={job.documentName}
                status={job.status}
                cost={job.costs}
            />

            <div className="flex-1 flex overflow-hidden">
                {/* Left: Document View */}
                <div className="flex-1 min-w-0">
                    <DocumentViewer documentName={job.documentName} />
                </div>

                {/* Right: Field Table */}
                <div className="w-[400px] flex-shrink-0 animate-in slide-in-from-right duration-500">
                    <Suspense fallback={<FieldTableSkeleton />}>
                        <FieldTable jobId={job.id} initialFields={job.extractedData} />
                    </Suspense>
                </div>
            </div>
        </div>
    );
}

function FieldTableSkeleton() {
    return (
        <div className="w-[400px] border-l p-4 space-y-4 bg-white">
            <Skeleton className="h-10 w-full" />
            {[...Array(8)].map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
            ))}
        </div>
    );
}
