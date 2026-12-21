import "dotenv/config";
import app, { seed } from "./src/app.js";
import connectDB from "./src/config/db.config.js";

const PORT = process.env.PORT || 3000;

async function start() {
  await connectDB();
  await seed();
  app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error("[server] failed to start:", err.message);
  process.exit(1);
});
