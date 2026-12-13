import { db, ensureDbReady } from "./index";
import { seedDatabaseIfEmpty } from "./seed-data";

async function main() {
  await ensureDbReady();
  const force = process.argv.includes("--force");
  const seeded = await seedDatabaseIfEmpty(db, force);
  if (seeded) {
    console.log("Database seeded successfully.");
  } else {
    console.log("Database already populated. Pass --force to re-seed.");
  }
  process.exit(0);
}

main().catch((err) => {
  console.error("Failed to seed database:", err);
  process.exit(1);
});
