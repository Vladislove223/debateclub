import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { DEBATE_SYSTEM_PROMPT, debateUserPrompt } from '@/prompts/debate';
import { DebateResult } from '@/lib/types';

const Body = z.object({
  motion: z.string().min(8).max(400),
  difficulty: z.number().min(1).max(3)
});

export async function POST(req: NextRequest) {
  try {
    const body = Body.parse(await req.json());
    const payload = {
      model: "gpt-5-thinking",
      messages: [
        { role: "system", content: DEBATE_SYSTEM_PROMPT },
        { role: "user", content: debateUserPrompt(body.motion, body.difficulty) }
      ],
      temperature: 0.7,
      response_format: { type: "json_object" }
    };

    // Call OpenAI Chat Completions API
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const text = await res.text();
      return new NextResponse(text || "Upstream error", { status: 500 });
    }
    const data = await res.json();
    const content = data.choices?.[0]?.message?.content ?? "{}";
    const json = JSON.parse(content) as DebateResult;

    // Basic shape check
    if (!json?.openings?.pro || !json?.openings?.con) {
      return NextResponse.json({ error: "Malformed response" }, { status: 502 });
    }
    return NextResponse.json(json);
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Bad Request" }, { status: 400 });
  }
}
