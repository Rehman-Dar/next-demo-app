import { NextResponse } from "next/server";
import records from "@/data/records.json";

export async function GET() {
  return NextResponse.json(records);
}
