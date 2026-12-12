import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "AI assistant is not configured yet." },
      { status: 503 }
    );
  }

  const body = await request.json();
  const concept = String(body.concept ?? "").trim();

  if (concept.length < 10 || concept.length > 3000) {
    return NextResponse.json(
      { error: "Concept must be between 10 and 3000 characters." },
      { status: 400 }
    );
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-6-luna",
      instructions:
        "You are a concise creative assistant for game and interactive-world creators. Give practical, original suggestions organized under Characters, Locations, Objectives, Game Mechanics, and Story Hooks. Keep the response under 500 words.",
      input: concept,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    return NextResponse.json(
      { error: result?.error?.message ?? "AI request failed." },
      { status: response.status }
    );
  }

  const outputText =
    result.output_text ??
    result.output
      ?.flatMap((item: { content?: Array<{ text?: string }> }) => item.content ?? [])
      .map((item: { text?: string }) => item.text ?? "")
      .filter(Boolean)
      .join("\n") ??
    "";

  return NextResponse.json({ suggestion: outputText });
}
