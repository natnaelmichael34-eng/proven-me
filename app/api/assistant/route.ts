import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    if (!message) return NextResponse.json({ error: "Enter a message to get started." }, { status: 400 });
    if (message.length > 1000) return NextResponse.json({ error: "Please keep your message under 1,000 characters." }, { status: 400 });

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        reply: "The NOVIX AI demo is ready, but its AI connection has not been configured yet. Add OPENAI_API_KEY to the Vercel project environment variables to activate generated replies."
      });
    }

    const result = await generateText({
      model: openai("gpt-4o-mini"),
      system: "You are the NOVIX AI website demo assistant. Explain practical AI website assistants, customer enquiry handling, appointment request capture, and simple business automations for small service businesses. Be concise, helpful, and honest. Never claim an appointment was booked, a payment was taken, or customer records were accessed. Do not request sensitive personal information. For pricing, integrations, or capabilities not specified, explain that the team would need to confirm details.",
      prompt: message,
      maxOutputTokens: 250,
    });

    return NextResponse.json({ reply: result.text });
  } catch {
    return NextResponse.json({ error: "The assistant could not process that message. Please try again." }, { status: 500 });
  }
}
