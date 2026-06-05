import {NextRequest} from "next/server";
import {generateAiResponse} from "@/services/ai";

// ---------------------------------------------------------------------------
// Mock classifier — replace with a real AI call (e.g. OpenAI, Anthropic, etc.)
// ---------------------------------------------------------------------------
function makePrompt(message: string) {

    return `You are a senior customer support representative.
   Your task is to classify the following customer message into one of the following categories:
   Billing, Technical, General Inquiry, Complaint, Feature Request. 
   Also, determine the priority of the message as Urgent, High, Medium, or Low.
   Your response should be in JSON and in the following format: 
   {"category": [Category], "priority": [Priority], "suggested_reply": [Suggested Reply],
    "estimated_resolution_time": [Estimated Resolution Time]}.
   For example: {"category": Billing, "priority": High, "suggested_reply": Thank you for your patience,
   "estimated_resolution_time": 1 business day}. Now, classify the following message: ${message}`;
}

function extractJson(text: string) {
    try {
        // First try parsing directly
        return JSON.parse(text);
    } catch {}

    // gemini returns in markdown style json
    const match = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);

    if (!match) {
        throw new Error('No JSON found');
    }

    return JSON.parse(match[1]);
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const message: string | undefined = body?.message;

        if (!message || message.trim().length < 10) {
            return Response.json(
                {error: "Message must be at least 10 characters long."},
                {status: 400}
            );
        }

        const prompt = makePrompt(message.trim());

        const result = await generateAiResponse(prompt);

        const response = extractJson(result);

        if (response) {
            return Response.json(response, {status: 200});
        }

        return Response.json(
            {error: "Failed to classify the ticket. Please try again."},
            {status: 500}
        );

    } catch {
        return Response.json(
            {error: "Failed to classify the ticket. Please try again."},
            {status: 500}
        );
    }
}
