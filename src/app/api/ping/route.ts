import { NextRequest } from "next/server";

// Ensure this route runs on the Node.js runtime (not Edge), so Node inspector can pause on `debugger;`.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const searchParams = url.searchParams;
  const input = searchParams.get("x") ?? "(none)";

  const serverVariables = {
    input,
    nowIso: new Date().toISOString(),
    randomNumber: Math.random(),
    pathname: url.pathname,
  };

  // Server-side breakpoint example. Attach Node debugger to hit this.
  debugger;

  return Response.json({ ok: true, serverVariables });
}


