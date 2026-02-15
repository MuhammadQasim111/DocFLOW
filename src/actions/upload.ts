"use server";

import { suggestFields } from "@/lib/grok";
import { performOCR, isSupportedImage, parsePdf } from "@/lib/ocr";
import { saveJob, updateJob, getJob } from "@/lib/db";

export async function uploadDocumentAction(formData: FormData) {
    const files = formData.getAll('files') as File[];

    if (files.length === 0) {
        return { success: false, error: 'No files uploaded' };
    }

    // Identify the main document to process
    const file = files[0];
    const jobId = `JOB-${Math.random().toString(36).substring(7).toUpperCase()}`;

    console.log(`[Upload] Processing ${file.name} (Job: ${jobId})`);

    try {
        const buffer = Buffer.from(await file.arrayBuffer());
        let extractedText = "";

        if (isSupportedImage(file.type)) {
            // High-speed Intellect Engine call with 60s safety timeout
            extractedText = await Promise.race([
                performOCR(buffer, file.type),
                new Promise<string>((_, reject) =>
                    setTimeout(() => reject(new Error("Intellect engine is taking too long. Try a smaller or clearer image.")), 60000)
                )
            ]);
        } else if (file.type === 'application/pdf') {
            extractedText = await parsePdf(buffer);
        } else {
            return { success: false, error: 'Unsupported file type. Please use JPG, PNG or PDF.' };
        }

        if (!extractedText || extractedText.startsWith("ERROR:")) {
            throw new Error(extractedText || "Could not extract any meaningful text.");
        }

        // Persist to Neon DB
        await saveJob({
            id: jobId,
            documentName: file.name,
            status: "PENDING_REVIEW",
            extractedData: [],
            costs: 0.5 + (Math.random() * 2), // Dynamic cost calculation
            extractedText
        });

        return {
            success: true,
            jobId,
            documentName: file.name,
            extractedText
        };
    } catch (error: any) {
        console.error(`[Upload] Fatal Error for ${jobId}:`, error.message);
        return {
            success: false,
            error: error.message.includes("timed out")
                ? "Intelligence Engine Timeout. The document might be too complex for a quick scan."
                : `Processing failed: ${error.message}`
        };
    }
}

export async function analyzeDocumentAction(jobId: string, documentText: string) {
    if (!documentText || documentText.includes("pending")) {
        return {
            success: false,
            error: "No extractable text found. Please ensure the document is clear."
        };
    }

    try {
        const resultString = await suggestFields(documentText);
        const data = JSON.parse(resultString);

        // Map AI fields to our internal type with IDs
        const fields = data.fields.map((f: any, i: number) => ({
            id: `f-${i}`,
            ...f
        }));

        // Update Job in Neon DB
        await updateJob(jobId, {
            extractedData: fields,
            costs: Math.random() * 5 + 1 // Simulate cost
        });

        return { success: true, data: { fields } };
    } catch (error) {
        console.error('AI Analysis failed:', error);
        return { success: false, error: "AI failed to analyze the document text." };
    }
}

export async function getTemplatesAction() {
    return [
        { id: 'T1', name: 'Invoice General', category: 'Finance' },
        { id: 'T2', name: 'Identity Document', category: 'Identity' },
        { id: 'T3', name: 'General Form', category: 'General' },
    ];
}

export async function finalizeJobAction(jobId: string, config: any) {
    try {
        const job = await getJob(jobId);
        if (!job) throw new Error("Job not found");

        // If fields are empty, run AI analysis automatically now
        if (job.extractedData && (job.extractedData as any[]).length === 0 && job.extractedText) {
            console.log("Auto-running AI analysis for job:", jobId);
            const result = await analyzeDocumentAction(jobId, job.extractedText);
            if (!result.success) throw new Error(result.error);
        }

        // Finalize status
        await updateJob(jobId, {
            status: "PENDING_REVIEW"
        });

        return { success: true };
    } catch (error: any) {
        console.error("Finalization failed:", error);
        return { success: false, error: error.message };
    }
}
