import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Non-sensitive deployment identity for automated staging verification.
 * It intentionally exposes only the source revision embedded into the image.
 */
export function GET() {
  return NextResponse.json(
    {
      revision: process.env.APP_REVISION ?? "unknown",
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
