import { NextResponse } from "next/server";
import { getActivity } from "@/lib/activity";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({ records: await getActivity() });
}
