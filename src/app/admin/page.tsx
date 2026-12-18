import { connection } from "next/server";
import { readDb } from "@/lib/db";
import { AdminClient } from "@/components/AdminClient";

export default async function AdminPage() {
  await connection();
  const db = readDb();
  const pendingDeals = db.deals.filter(
    (d) => d.status === "pending" || (d.status === "active" && d.success_score < 60)
  );
  const brokenLinks = db.deals.filter(
    (d) => d.is_broken_link && d.status !== "archived" && d.status !== "rejected"
  );
  const topDeals = [...db.deals].sort((a, b) => b.click_count - a.click_count).slice(0, 5);

  const storeRevenue = db.stores.map((store) => {
    const storeDeals = db.deals.filter((d) => d.store_id === store.id);
    const totalClicks = storeDeals.reduce((sum, d) => sum + d.click_count, 0);
    const estimatedRevenue = Math.round(totalClicks * 0.045 * 1150 * (store.commission_rate / 100));
    return {
      store,
      totalClicks,
      dealCount: storeDeals.length,
      estimatedRevenue,
    };
  });

  return (
    <AdminClient
      initialBots={db.botRuns}
      initialPending={pendingDeals}
      brokenLinks={brokenLinks}
      topDeals={topDeals}
      storeRevenue={storeRevenue}
    />
  );
}
