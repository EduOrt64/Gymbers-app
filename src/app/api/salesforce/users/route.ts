import { NextResponse } from "next/server";
import salesforceConn from "@/lib/salesforce";

export async function GET() {
  try {
    const conn = await salesforceConn();
    const result = await conn.query('SELECT Id, Name, Phone FROM Account');

    return NextResponse.json(result);
  } catch (err) {
    console.error("SF ERROR:", err);
    return NextResponse.json({ error: "Failed to load data" }, { status: 500 });
  }
}

