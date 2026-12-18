import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import type { UserAlert } from "@/lib/types";

export async function GET() {
  const db = readDb();
  return NextResponse.json({ alerts: db.alerts });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const keyword = String(body.keyword ?? "").trim();
  if (!keyword) {
    return NextResponse.json({ error: "Anahtar kelime zorunludur." }, { status: 400 });
  }

  const db = readDb();
  const alert: UserAlert = {
    id: `al-${Date.now()}`,
    keyword,
    max_price: body.max_price ? Number(body.max_price) : null,
    category_id: body.category_id || null,
    store_id: body.store_id || null,
    channel: body.channel || "push",
    is_active: true,
    created_at: new Date().toISOString(),
  };

  db.alerts.unshift(alert);
  writeDb(db);

  return NextResponse.json({ alert }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "id gerekli." }, { status: 400 });
  }

  const db = readDb();
  db.alerts = db.alerts.filter((a) => a.id !== id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
