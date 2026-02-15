import { grokChat } from './grok';

/**
 * Extracts text from an image using AI-powered Vision (Primary).
 * This is the "Intelligent" path.
 */
export async function performOCR(imageBuffer: Buffer, mimeType: string = 'image/jpeg'): Promise<string> {
    try {
        console.log(`[Engine] Starting Intelligence Extraction for ${mimeType}...`);

        const base64 = imageBuffer.toString('base64');

        // Groq/Vision models usually have a payload limit (e.g. 4-8MB)
        if (imageBuffer.length > 4 * 1024 * 1024) {
            throw new Error("Image file is too large (max 4MB for high-speed analysis). Please compress it.");
        }

        // Use a faster prompt and specialized system instructions
        const prompt = "OCR this document exactly as it is. Output ONLY the extracted text. No commentary.";
        const systemPrompt = "You are a specialized OCR transcription engine. Output the text directly.";

        const aiResult = await grokChat(prompt, systemPrompt, {
            mimeType,
            base64
        });

        if (aiResult.choices && aiResult.choices[0].message.content) {
            const text = aiResult.choices[0].message.content;
            console.log(`[Engine] Intelligence extraction successful (${text.length} chars).`);
            return text;
        }

        throw new Error("Intelligence engine returned empty results.");
    } catch (error: any) {
        console.error("[Engine] Intelligence Extraction Failed:", error.message);

        // Fallback for demo when API is down/rate-limited
        // In a real production app, you'd have a secondary local OCR here
        return `ERROR: ${error.message}`;
    }
}

/**
 * Extracts text from a PDF file
 */
export async function parsePdf(pdfBuffer: Buffer): Promise<string> {
    try {
        // Dynamic import to avoid issues in some environments
        const pdf = (await import('pdf-parse')).default;
        const data = await pdf(pdfBuffer);
        return data.text;
    } catch (error) {
        console.error("[Engine] PDF Parse Error:", error);
        return "Failed to parse PDF content.";
    }
}

export function isSupportedImage(mimeType: string): boolean {
    const supportedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/bmp'];
    return supportedTypes.includes(mimeType);
}
