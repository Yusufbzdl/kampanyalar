import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function POST(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const db = readDb();
  const deal = db.deals.find((d) => d.id === id);
  if (!deal) {
    return NextResponse.json({ error: "Fırsat bulunamadı." }, { status: 404 });
  }
  deal.click_count += 1;
  writeDb(db);
  return NextResponse.json({ click_count: deal.click_count, affiliate_url: deal.affiliate_url });
}
