"use server";

import { ExtractedField, DocumentStatus } from "@/types";
import { getJob, updateJob, db } from "@/lib/db";
import { jobs } from "@/lib/db-schema";
import { desc } from "drizzle-orm";

export async function getJobDetailsAction(jobId: string) {
    const dbJob = await getJob(jobId);

    if (!dbJob) {
        throw new Error(`Job session ${jobId} not found in the Intellect Engine.`);
    }

    return {
        id: dbJob.id,
        documentName: dbJob.documentName,
        status: dbJob.status as DocumentStatus,
        extractedData: dbJob.extractedData as ExtractedField[],
        costs: dbJob.costs ?? 0
    };
}

export async function updateFieldValueAction(jobId: string, fieldId: string, newValue: any) {
    const job = await getJob(jobId);
    if (job) {
        const currentData = (job.extractedData as ExtractedField[]) || [];
        const newData = currentData.map(f =>
            f.id === fieldId ? { ...f, value: newValue, confidence: 1.0 } : f
        );
        await updateJob(jobId, { extractedData: newData });
    }

    return {
        success: true,
        confidence: 1.0,
        validationError: newValue === "" ? "Required field" : undefined
    };
}

export async function approveJobAction(jobId: string) {
    console.log(`[DB] Approving job ${jobId}`);
    await updateJob(jobId, { status: 'APPROVED' as DocumentStatus });
    return { success: true };
}

export async function getAllJobsAction() {
    const allJobs = await db.select().from(jobs).orderBy(desc(jobs.createdAt));
    return allJobs;
}
