import { notFound } from "next/navigation";
import { connection } from "next/server";
import { readDb } from "@/lib/db";
import { DealDetailClient } from "@/components/DealDetailClient";

export default async function DealDetailPage(props: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await props.params;
  const db = readDb();
  const deal = db.deals.find((d) => d.id === id);

  if (!deal) {
    notFound();
  }

  const store = db.stores.find((s) => s.id === deal.store_id);
  return <DealDetailClient initialDeal={deal} store={store} />;
}
