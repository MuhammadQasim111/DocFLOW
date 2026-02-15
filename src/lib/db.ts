import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { jobs } from "@/lib/db-schema";
import { eq } from 'drizzle-orm';
import { DocumentStatus, ExtractedField } from "@/types/index";

if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set');
}

const sql = neon(process.env.DATABASE_URL);
export const db = drizzle(sql, { schema: { jobs } });

export interface JobRecord {
    id: string;
    documentName: string;
    status: DocumentStatus | string;
    extractedData: ExtractedField[] | any[];
    costs: number;
    extractedText?: string;
}

export async function saveJob(jobData: JobRecord) {
    try {
        await db.insert(jobs).values({
            id: jobData.id,
            documentName: jobData.documentName,
            status: jobData.status,
            extractedData: jobData.extractedData,
            costs: jobData.costs,
            extractedText: jobData.extractedText,
        });
        console.log(`[DB] Job ${jobData.id} saved.`);
    } catch (error) {
        console.error(`[DB] Failed to save job ${jobData.id}:`, error);
        throw error;
    }
}

export async function getJob(id: string) {
    try {
        const result = await db.select().from(jobs).where(eq(jobs.id, id)).limit(1);
        return result[0] || null;
    } catch (error) {
        console.error(`[DB] Failed to get job ${id}:`, error);
        return null;
    }
}

export async function updateJob(id: string, updates: Partial<JobRecord>) {
    try {
        await db.update(jobs).set({
            ...updates,
            updatedAt: new Date(),
        }).where(eq(jobs.id, id));
        console.log(`[DB] Job ${id} updated.`);
        return true;
    } catch (error) {
        console.error(`[DB] Failed to update job ${id}:`, error);
        return false;
    }
}
