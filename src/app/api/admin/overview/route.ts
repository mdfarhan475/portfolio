import { requireAdminApi } from "@/lib/auth";
import { getAdminAnalytics } from "@/lib/data";
import { NextResponse } from "next/server";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.errorResponse) return auth.errorResponse;

  const analytics = await getAdminAnalytics();
  return NextResponse.json(analytics);
}
