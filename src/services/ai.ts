import { GoogleGenAI } from "@google/genai";

export async function generateAiResponse(prompt: string) {

    const geminiApiKey = process.env.GEMINI_API_KEY;

    if (geminiApiKey) {
        try {
            const ai = new GoogleGenAI({
                apiKey: geminiApiKey,
            });

            const response = await ai.models.generateContent({
                model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
                contents: prompt,
            });

            return response.text;
        } catch (e) {
            console.warn(
                "Gemini failed, falling back to OpenRouter",
                e
            )
        }
    }

    // falling back to OpenRouter
    const result = await fetch(
        'https://openrouter.ai/api/v1/chat/completions',
        {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model:
                    process.env.OPENROUTER_MODEL ||
                    'google/gemini-2.5-flash',
                messages: [
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
            }),
        }
    );

    if (!result.ok) {
        throw new Error(`OpenRouter error: ${result.status}`);
    }

    const data = await result.json();
    return data.choices?.[0]?.message?.content;
}