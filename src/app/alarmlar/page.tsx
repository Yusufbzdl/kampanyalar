import { connection } from "next/server";
import { readDb } from "@/lib/db";
import { AlertsClient } from "@/components/AlertsClient";

export default async function AlertsPage() {
  await connection();
  const db = readDb();
  return (
    <AlertsClient
      initialAlerts={db.alerts}
      deals={db.deals}
      stores={db.stores}
      categories={db.categories}
    />
  );
}
