export async function grokChat(prompt: string, systemPrompt?: string, visualData?: { mimeType: string, base64: string }) {
    const apiKey = process.env.GROK_API_KEY;
    // Switch to stable vision model and allow override
    const model = visualData
        ? (process.env.GROK_VISION_MODEL || 'meta-llama/llama-4-scout-17b-16e-instruct')
        : (process.env.GROK_MODEL || 'llama-3.1-8b-instant');

    if (!apiKey) {
        throw new Error('GROK_API_KEY is not set');
    }

    if (visualData) {
        console.log(`[Grok] Sending Vision request (${model}). Payload size: ${Math.round(visualData.base64.length / 1024)} KB`);
    } else {
        console.log(`[Grok] Sending Text request (${model}).`);
    }

    let messages: any[] = [];
    if (systemPrompt) {
        messages.push({ role: 'system', content: systemPrompt });
    }

    if (visualData) {
        messages.push({
            role: 'user',
            content: [
                { type: 'text', text: prompt },
                {
                    type: 'image_url',
                    image_url: {
                        url: `data:${visualData.mimeType};base64,${visualData.base64}`
                    }
                }
            ]
        });
    } else {
        messages.push({ role: 'user', content: prompt });
    }

    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: model,
                messages: messages,
                response_format: prompt.includes("JSON") || (systemPrompt && systemPrompt.includes("JSON")) ? { type: 'json_object' } : undefined,
                temperature: 0.1,
                max_tokens: 2048
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("[Grok] API Error Payload:", errorText);

            let message = "Unknown API error";
            try {
                const errorJson = JSON.parse(errorText);
                message = errorJson.error?.message || message;
            } catch (e) { }

            throw new Error(`Grok API Error (${response.status}): ${message}`);
        }

        const data = await response.json();
        return data;
    } catch (error: any) {
        console.error("[Grok] Fetching Error:", error.message);
        throw error;
    }
}

/**
 * Specifically for analyzing document data and suggesting fields.
 */
export async function suggestFields(documentContent: string) {
    const systemPrompt = `
    You are an expert document analyst. Analyze the provided text from a document and suggest the most relevant fields to extract.
    Provide the output in JSON format with a "fields" array.
    Each field should have: "name", "type" (one of: TEXT, NUMBER, DATE, EMAIL, CURRENCY), "confidence" (0-1), and "value" (the extracted value from the text).
    Return ONLY the JSON object.
  `;

    const result = await grokChat(documentContent, systemPrompt);
    return result.choices[0].message.content;
}
