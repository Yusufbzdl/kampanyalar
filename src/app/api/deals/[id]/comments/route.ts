import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await req.json();
  const authorName = String(body.author_name ?? "Topluluk Üyesi").trim() || "Topluluk Üyesi";
  const commentBody = String(body.body ?? "").trim();

  if (!commentBody) {
    return NextResponse.json({ error: "Yorum metni boş olamaz." }, { status: 400 });
  }

  const db = readDb();
  const deal = db.deals.find((d) => d.id === id);
  if (!deal) {
    return NextResponse.json({ error: "Fırsat bulunamadı." }, { status: 404 });
  }

  const comment = {
    id: `cm-${Date.now()}`,
    deal_id: id,
    author_name: authorName,
    body: commentBody,
    created_at: new Date().toISOString(),
  };

  deal.comments.unshift(comment);

  const existingLeader = db.leaderboard.find(
    (u) => u.username.toLowerCase() === authorName.toLowerCase()
  );
  if (existingLeader) {
    existingLeader.points += 10;
    existingLeader.helpful_comments += 1;
  }

  writeDb(db);

  return NextResponse.json({ comment }, { status: 201 });
}
