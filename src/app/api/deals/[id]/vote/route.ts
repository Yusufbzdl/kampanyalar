import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { computeSuccessScore } from "@/lib/seed";
import type { VoteChoice } from "@/lib/types";

export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await req.json();
  const vote = body.vote as VoteChoice;

  if (!["working", "not_working", "expired"].includes(vote)) {
    return NextResponse.json({ error: "Geçersiz oy tipi." }, { status: 400 });
  }

  const db = readDb();
  const deal = db.deals.find((d) => d.id === id);
  if (!deal) {
    return NextResponse.json({ error: "Fırsat bulunamadı." }, { status: 404 });
  }

  if (vote === "working") deal.working_votes += 1;
  if (vote === "not_working") deal.failed_votes += 1;
  if (vote === "expired") deal.expired_votes += 1;

  const { score, shouldArchive } = computeSuccessScore(deal);
  deal.success_score = score;
  if (shouldArchive) {
    deal.status = "archived";
  } else if (deal.status === "archived" && score >= 30) {
    deal.status = "active";
  }

  writeDb(db);
  return NextResponse.json({ deal, archived: shouldArchive });
}
