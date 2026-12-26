import { NextResponse } from "next/server";
import { getRates } from "@/lib/rates";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const rates = await getRates(url.searchParams.get("refresh") === "1");
    return NextResponse.json(rates, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Rates unavailable" },
      { status: 500 },
    );
  }
}
