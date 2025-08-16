// File: src/app/api/parse-resume/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "Invalid input. Expecting { text: string }" },
        { status: 400 }
      );
    }

    // Extract years of experience
    const yrs = (() => {
      const m: RegExpMatchArray | null = text.match(/(\d{1,2})\+?\s*(years|yrs|year)/i);
      return m ? Number(m[1]) : null;
    })();

    // First ~800 chars for header scan
    const head: string[] = text
      .slice(0, 800)
      .split(/\n/)
      .map((s: string) => s.trim())
      .filter(Boolean);

    // Extract job title + company
    let title: string | null = null;
    let company: string | null = null;

    for (const line of head) {
      const m: RegExpMatchArray | null = line.match(/(.+)\s+at\s+([A-Z][\w\s&\-]+)/i);
      if (m) {
        title = m[1];
        company = m[2];
        break;
      }
    }

    // Extract keywords (
