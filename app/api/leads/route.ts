import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function asTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  const name = asTrimmedString(payload.name);
  const phone = asTrimmedString(payload.phone);
  const email = asTrimmedString(payload.email);
  const city = asTrimmedString(payload.city);
  const source = asTrimmedString(payload.source) || "guide_popup";

  if (!name || !phone || !email || !city || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Name, phone, email, and city are required." },
      { status: 400 },
    );
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    console.warn("GOOGLE_SHEETS_WEBHOOK_URL is unset; lead was accepted without forwarding.");
    return NextResponse.json({ ok: true, configured: false });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        phone,
        email,
        city,
        source,
        createdAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Lead webhook failed." }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ error: "Lead webhook failed." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
