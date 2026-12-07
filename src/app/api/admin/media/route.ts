import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/auth";
import { listMedia } from "@/lib/media";

export async function GET() {
  if (!(await getAdmin())) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  return NextResponse.json({ files: await listMedia(true) });
}
