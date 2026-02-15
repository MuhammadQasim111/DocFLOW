import { DocumentStatus, ExtractedField } from "@/types";

interface JobRecord {
    id: string;
    documentName: string;
    status: DocumentStatus;
    extractedData: ExtractedField[];
    costs: number;
    extractedText?: string;
}

// Simple in-memory storage for the POC
const jobsDb = new Map<string, JobRecord>();

export function saveJob(job: JobRecord) {
    jobsDb.set(job.id, job);
}

export function getJob(id: string): JobRecord | undefined {
    return jobsDb.get(id);
}

export function updateJob(id: string, updates: Partial<JobRecord>) {
    const job = jobsDb.get(id);
    if (job) {
        jobsDb.set(id, { ...job, ...updates });
        return true;
    }
    return false;
}
