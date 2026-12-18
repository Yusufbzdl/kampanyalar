import { connection } from "next/server";
import { readDb } from "@/lib/db";
import { ShareDealClient } from "@/components/ShareDealClient";

export default async function ShareDealPage() {
  await connection();
  const db = readDb();
  return <ShareDealClient stores={db.stores} categories={db.categories} />;
}
