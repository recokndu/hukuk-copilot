import { NextResponse } from "next/server";
import { DEFAULT_MODEL, getOpenAIClient } from "@/lib/openai";
import { chatRequestSchema } from "@/lib/schema";
import { buildSystemPrompt } from "@/lib/prompt";
import { searchStatutes } from "@/lib/retrieval";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = chatRequestSchema.parse(body);

    const messages = parsed.messages;
    const latestUserMessage = [...messages]
      .reverse()
      .find((message) => message.role === "user")?.content;

    const statutes = latestUserMessage ? searchStatutes(latestUserMessage, 6) : [];
    const systemPrompt = buildSystemPrompt(statutes, parsed.caseContext?.summary);

    const client = getOpenAIClient();

    const completion = await client.chat.completions.create({
      model: DEFAULT_MODEL,
      temperature: 0.2,
      top_p: 0.8,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.map((message) => ({
          role: message.role,
          content: message.content
        }))
      ]
    });

    const answer = completion.choices[0]?.message?.content ?? "";

    return NextResponse.json({
      answer,
      citations: statutes.map((statute) => ({
        id: statute.id,
        law: statute.law,
        article: statute.article,
        text: statute.text
      })),
      model: DEFAULT_MODEL
    });
  } catch (error) {
    console.error("[chat-api]", error);
    const message = error instanceof Error ? error.message : "Bilinmeyen hata";
    return NextResponse.json(
      {
        error: "Yanıt oluşturulurken bir hata oluştu.",
        details: message
      },
      { status: 500 }
    );
  }
}
