"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { cuisine, era, region } = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a culinary historian. Provide a detailed historical exploration of the cuisine including: geographic origins and evolution, key historical events that shaped the cuisine, signature ingredients and their history, cooking techniques unique to the cuisine, cultural significance and traditions, how it spread globally, and notable historical figures associated with it. Make it engaging and historically accurate." },
        { role: "user", content: `Cuisine: ${cuisine}\nEra: ${era}\nRegion: ${region}` },
      ],
      temperature: 0.75, max_tokens: 2048,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
