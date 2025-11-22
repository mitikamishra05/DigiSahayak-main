// app/api/admin/schemes/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  // fetch schemes from DB - placeholder
  const schemes = [
    { id: 1, title: "Scheme A", status: "active" },
    { id: 2, title: "Scheme B", status: "inactive" },
  ];
  return NextResponse.json(schemes);
}

export async function POST(req: Request) {
  const data = await req.json();
  // validate and save to DB
  return NextResponse.json({ message: "created", scheme: data }, { status: 201 });
}
