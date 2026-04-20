import app from "./app.js";
import env from "./config/env.js";
import { connectDb } from "./config/db.js";
import { seedAdminUser } from "./utils/seedAdmin.js";

async function start() {
  await connectDb();
  await seedAdminUser();

  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});
