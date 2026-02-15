"use server";

import { ExtractedField, DocumentStatus } from "@/types";
import { getJob, updateJob } from "@/lib/db";

export async function getJobDetailsAction(jobId: string) {
    // Check our mock DB first
    const dbJob = getJob(jobId);

    if (dbJob) {
        return {
            id: dbJob.id,
            documentName: dbJob.documentName,
            status: dbJob.status,
            extractedData: dbJob.extractedData,
            costs: dbJob.costs
        };
    }

    // Fallback for demo purposes if ID doesn't exist in memory after refresh
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
        id: jobId,
        documentName: "Invoice-Q4-Acme.pdf",
        status: "PENDING_REVIEW" as DocumentStatus,
        extractedData: [
            { id: "f1", name: "Invoice Number", value: "INV-2024-001", type: "TEXT", confidence: 0.98 },
            { id: "f2", name: "Date", value: "2024-02-15", type: "DATE", confidence: 0.95 },
            { id: "f3", name: "Vendor Name", value: "Acme Corp", type: "TEXT", confidence: 0.92 },
            { id: "f4", name: "Email", value: "billing@acme.com", type: "EMAIL", confidence: 0.88 },
            { id: "f5", name: "Total Amount", value: "1250.50", type: "CURRENCY", confidence: 0.72 },
            { id: "f6", name: "Tax Amount", value: "100.00", type: "CURRENCY", confidence: 0.65 },
            { id: "f7", name: "Reference", value: "PO-789", type: "TEXT", confidence: 0.99 },
        ] as ExtractedField[],
        costs: 2.5
    };
}

export async function updateFieldValueAction(jobId: string, fieldId: string, newValue: any) {
    const job = getJob(jobId);
    if (job) {
        const newData = job.extractedData.map(f =>
            f.id === fieldId ? { ...f, value: newValue, confidence: 1.0 } : f
        );
        updateJob(jobId, { extractedData: newData });
    }

    return {
        success: true,
        confidence: 1.0,
        validationError: newValue === "" ? "Required field" : undefined
    };
}

export async function approveJobAction(jobId: string) {
    // Simulate approval
    console.log(`Approving job ${jobId}`);
    return { success: true };
}
