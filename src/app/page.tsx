import { connection } from "next/server";
import { readDb } from "@/lib/db";
import { HomeFeed } from "@/components/HomeFeed";

export default async function HomePage() {
  await connection();
  const db = readDb();
  return (
    <HomeFeed
      initialDeals={db.deals}
      stores={db.stores}
      categories={db.categories}
    />
  );
}
