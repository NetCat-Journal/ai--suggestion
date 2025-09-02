"use server";

import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function generateText(prompt: string) {
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system", content: `You are a content creator AI.Always respond in strict JSON format with two fields: 
                { "title": "short catchy title", "paragraph": "2-3 engaging sentences`},
                { role: "user", content: prompt }],
            response_format: { type: "json_object" },
        });
        const data = JSON.parse(response.choices[0].message?.content || "{}");
        return { title: data.title || "No title", paragraph: data.paragraph || "No paragraph" };
    } catch (error) {
        console.error("OpenAI Error:", error);
        return "Error contacting OpenAI";
    }
}

